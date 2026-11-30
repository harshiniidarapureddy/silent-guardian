import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Glasses,
  Minus,
  Pill,
  Plus,
  RotateCcw,
  ShoppingBag,
  Stethoscope,
  UserPlus,
} from "lucide-react";
import { toast } from "sonner";
import { WhereToBuyDrawer } from "../shared/WhereToBuyDrawer";
import {
  adjustHospitalDeviceStock,
  assignHospitalDeviceUnit,
  computeAvailableUnits,
  computeStockStatus,
  getWhereToBuyGuide,
  loadHospitalSpecialDevices,
  returnHospitalDeviceUnit,
  saveHospitalSpecialDevices,
  type HospitalSpecialDevice,
  type WhereToBuyGuide,
} from "../../lib/specialDevicesLogic";
import {
  adjustClinicalInventoryStock,
  assignClinicalInventoryUnit,
  computeInventoryStatus,
  loadHospitalMedsMachinesStock,
  returnClinicalInventoryUnit,
  saveHospitalMedsMachinesStock,
  type ClinicalInventoryItem,
} from "../../lib/medicinesAndMachinesLogic";

export type HospitalStockTab =
  | "medicines_syrups"
  | "medical_machines"
  | "special_devices";

export function HospitalMedicinesMachinesStock({
  initialTab = "medicines_syrups",
}: {
  initialTab?: HospitalStockTab;
} = {}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryTab = searchParams.get("tab") as HospitalStockTab | null;
  const resolvedInitial: HospitalStockTab =
    queryTab === "medical_machines" ||
    queryTab === "special_devices" ||
    queryTab === "medicines_syrups"
      ? queryTab
      : initialTab;

  const [activeTab, setActiveTab] = useState<HospitalStockTab>(resolvedInitial);
  const [inventory, setInventory] = useState<ClinicalInventoryItem[]>(() =>
    loadHospitalMedsMachinesStock()
  );
  const [specialDevices, setSpecialDevices] = useState<HospitalSpecialDevice[]>(() =>
    loadHospitalSpecialDevices()
  );
  const [activeGuide, setActiveGuide] = useState<WhereToBuyGuide | null>(null);

  useEffect(() => {
    if (
      queryTab === "medical_machines" ||
      queryTab === "special_devices" ||
      queryTab === "medicines_syrups"
    ) {
      setActiveTab(queryTab);
    } else if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [queryTab, initialTab]);

  useEffect(() => {
    saveHospitalMedsMachinesStock(inventory);
  }, [inventory]);

  useEffect(() => {
    saveHospitalSpecialDevices(specialDevices);
  }, [specialDevices]);

  const handleTabSwitch = (nextTab: HospitalStockTab) => {
    setActiveTab(nextTab);
    setSearchParams({ tab: nextTab }, { replace: true });
  };

  const filteredClinicalItems =
    activeTab === "special_devices"
      ? []
      : inventory.filter((item) => item.category === activeTab);

  const totalUnits =
    activeTab === "special_devices"
      ? specialDevices.reduce((acc, i) => acc + i.totalStock, 0)
      : filteredClinicalItems.reduce((acc, i) => acc + i.totalStock, 0);
  const assignedUnits =
    activeTab === "special_devices"
      ? specialDevices.reduce((acc, i) => acc + i.assignedUnits, 0)
      : filteredClinicalItems.reduce((acc, i) => acc + i.assignedUnits, 0);
  const availableUnits = Math.max(0, totalUnits - assignedUnits);

  const handleAdjust = (id: string, delta: number, name: string) => {
    setInventory((prev) => adjustClinicalInventoryStock(prev, id, delta));
    toast.success(`${delta > 0 ? "Added" : "Removed"} 1 stock unit for ${name}`);
  };

  const handleAssign = (item: ClinicalInventoryItem) => {
    const { available } = computeInventoryStatus(item);
    if (available <= 0) {
      toast.error(`No available units of ${item.name} to assign.`);
      return;
    }
    setInventory((prev) => assignClinicalInventoryUnit(prev, item.id));
    toast.success(`Assigned 1 unit of ${item.name} to User`);
  };

  const handleReturn = (item: ClinicalInventoryItem) => {
    if (item.assignedUnits <= 0) return;
    setInventory((prev) => returnClinicalInventoryUnit(prev, item.id));
    toast.success(`Returned 1 unit of ${item.name} to ward stock`);
  };

  const handleSpecialAdjust = (id: string, delta: number, name: string) => {
    setSpecialDevices((prev) => adjustHospitalDeviceStock(prev, id, delta));
    toast.success(`${delta > 0 ? "Added" : "Removed"} 1 stock unit for ${name}`);
  };

  const handleSpecialAssign = (device: HospitalSpecialDevice) => {
    const avail = computeAvailableUnits(device);
    if (avail <= 0) {
      toast.error(`No available units of ${device.name} to assign.`);
      return;
    }
    setSpecialDevices((prev) => assignHospitalDeviceUnit(prev, device.id));
    toast.success(`Assigned 1 unit of ${device.name} to User`);
  };

  const handleSpecialReturn = (device: HospitalSpecialDevice) => {
    if (device.assignedUnits <= 0) return;
    setSpecialDevices((prev) => returnHospitalDeviceUnit(prev, device.id));
    toast.success(`Returned 1 unit of ${device.name} to ward stock`);
  };

  return (
    <div className="space-y-6" data-testid="hospital-medicines-machines-stock">
      <header className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-teal-800">
            Hospital Clinical Pharmacy, Diagnostics &amp; Assistive Stock
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
            Medicines &amp; Machines Inventory
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-3xl">
            Manage three clean, separate ward inventory ledgers: Essential Medicines &amp; Calibrated Syrups, 5 Ward Medical Monitoring Machines, and 9 Specialized Disability &amp; Assistive Aids with live +/- stock controls.
          </p>
        </div>

        {/* Clean 3-Category Tab Switcher */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 rounded-xl bg-slate-100 p-1 border border-slate-200 gap-1"
          role="tablist"
          aria-label="Hospital Medicines and Machines Categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "medicines_syrups"}
            data-testid="hosp-tab-medicines"
            onClick={() => handleTabSwitch("medicines_syrups")}
            className={`inline-flex items-center justify-center md:justify-start gap-2 px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all text-left ${
              activeTab === "medicines_syrups"
                ? "bg-white text-teal-800 shadow-xs border border-slate-200"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Pill size={14} className="shrink-0" aria-hidden="true" />
            <span>1. Medicines &amp; Syrups</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "medical_machines"}
            data-testid="hosp-tab-machines"
            onClick={() => handleTabSwitch("medical_machines")}
            className={`inline-flex items-center justify-center md:justify-start gap-2 px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all text-left ${
              activeTab === "medical_machines"
                ? "bg-white text-teal-800 shadow-xs border border-slate-200"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Stethoscope size={14} className="shrink-0" aria-hidden="true" />
            <span>2. Medical Machines (5 Vitals)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "special_devices"}
            data-testid="hosp-tab-special-devices"
            onClick={() => handleTabSwitch("special_devices")}
            className={`inline-flex items-center justify-center md:justify-start gap-2 px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all text-left ${
              activeTab === "special_devices"
                ? "bg-white text-teal-800 shadow-xs border border-slate-200"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Glasses size={14} className="shrink-0" aria-hidden="true" />
            <span>3. Special Devices ({specialDevices.length} Assistive Aids)</span>
          </button>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100">
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Total Stock Units
            </div>
            <div className="text-xl font-bold text-slate-900 tabular-nums mt-0.5">
              {totalUnits}
            </div>
          </div>
          <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/80 px-4 py-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
              Available in Ward
            </div>
            <div className="text-xl font-bold text-emerald-900 tabular-nums mt-0.5">
              {availableUnits}
            </div>
          </div>
          <div className="rounded-xl bg-teal-50/70 border border-teal-200/80 px-4 py-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-teal-800">
              Assigned to Users
            </div>
            <div className="text-xl font-bold text-teal-900 tabular-nums mt-0.5">
              {assignedUnits}
            </div>
          </div>
        </div>
      </header>

      {/* Inventory Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-5">
                  {activeTab === "special_devices"
                    ? "Special Assistive Device & Clinical Support"
                    : "Item & Clinical Specification"}
                </th>
                <th className="py-3.5 px-4">Ward Location</th>
                <th className="py-3.5 px-4 text-right">Total</th>
                <th className="py-3.5 px-4 text-right">Available</th>
                <th className="py-3.5 px-4 text-right">Assigned to Users</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {activeTab !== "special_devices"
                ? filteredClinicalItems.map((item) => {
                    const { available, status } = computeInventoryStatus(item);
                    const statusBadge =
                      status === "Out of Stock"
                        ? "bg-red-100 text-red-800 border-red-200"
                        : status === "Low Stock"
                        ? "bg-amber-100 text-amber-900 border-amber-200"
                        : "bg-emerald-100 text-emerald-800 border-emerald-200";

                    return (
                      <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-4 px-5">
                          <div className="font-bold text-slate-900">{item.name}</div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {item.specification}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-xs font-medium text-slate-600">
                          <div>{item.wardLocation}</div>
                          <div className="text-[11px] text-slate-400 mt-0.5">
                            {item.lastAudited}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-right font-bold text-slate-900 tabular-nums">
                          {item.totalStock}
                        </td>
                        <td className="py-4 px-4 text-right font-bold text-emerald-700 tabular-nums">
                          {available}
                        </td>
                        <td className="py-4 px-4 text-right font-bold text-teal-800 tabular-nums">
                          {item.assignedUnits}
                        </td>
                        <td className="py-4 px-4">
                          <span
                            className={`inline-flex px-2.5 py-1 rounded-lg border text-[11px] font-bold whitespace-nowrap ${statusBadge}`}
                          >
                            {status}
                          </span>
                        </td>
                        <td className="py-4 px-5">
                          <div className="flex items-center justify-end gap-1.5 flex-wrap">
                            <button
                              type="button"
                              onClick={() => handleAdjust(item.id, -1, item.name)}
                              aria-label={`Decrease stock for ${item.name}`}
                              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700"
                            >
                              <Minus size={13} aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleAdjust(item.id, 1, item.name)}
                              aria-label={`Increase stock for ${item.name}`}
                              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700"
                            >
                              <Plus size={13} aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleAssign(item)}
                              disabled={available <= 0}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-teal-800 disabled:opacity-40 text-white text-xs font-semibold whitespace-nowrap"
                            >
                              <UserPlus size={12} aria-hidden="true" />
                              <span>Assign to User</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleReturn(item)}
                              disabled={item.assignedUnits <= 0}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-40 text-slate-700 text-xs font-semibold whitespace-nowrap"
                            >
                              <RotateCcw size={12} aria-hidden="true" />
                              <span>Return</span>
                            </button>
                            {item.guideId && (
                              <button
                                type="button"
                                onClick={() =>
                                  setActiveGuide(getWhereToBuyGuide(item.guideId!))
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-teal-200 bg-teal-50/70 hover:bg-teal-100 text-teal-900 text-xs font-semibold whitespace-nowrap"
                              >
                                <ShoppingBag size={12} aria-hidden="true" />
                                <span>Restock</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                : specialDevices.map((device) => {
                    const available = computeAvailableUnits(device);
                    const status = computeStockStatus(
                      available,
                      device.lowStockThreshold
                    );
                    const statusBadge =
                      status === "Out of Stock"
                        ? "bg-red-100 text-red-800 border-red-200"
                        : status === "Low Stock"
                        ? "bg-amber-100 text-amber-900 border-amber-200"
                        : "bg-emerald-100 text-emerald-800 border-emerald-200";

                    return (
                      <tr
                        key={device.id}
                        data-testid={`hosp-special-row-${device.id}`}
                        className="hover:bg-slate-50/60 transition-colors"
                      >
                        <td className="py-4 px-5">
                          <div className="font-bold text-slate-900">{device.name}</div>
                          <div className="text-[11px] font-semibold text-teal-800 mt-0.5">
                            {device.targetGroup}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5 max-w-md">
                            {device.clinicalUse}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-xs font-medium text-slate-600">
                          <div>{device.wardLocation}</div>
                          <div className="text-[11px] text-slate-400 mt-0.5">
                            {device.lastAudited}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-right font-bold text-slate-900 tabular-nums">
                          {device.totalStock}
                        </td>
                        <td className="py-4 px-4 text-right font-bold text-emerald-700 tabular-nums">
                          {available}
                        </td>
                        <td className="py-4 px-4 text-right font-bold text-teal-800 tabular-nums">
                          {device.assignedUnits}
                        </td>
                        <td className="py-4 px-4">
                          <span
                            className={`inline-flex px-2.5 py-1 rounded-lg border text-[11px] font-bold whitespace-nowrap ${statusBadge}`}
                          >
                            {status}
                          </span>
                        </td>
                        <td className="py-4 px-5">
                          <div className="flex items-center justify-end gap-1.5 flex-wrap">
                            <button
                              type="button"
                              onClick={() => handleSpecialAdjust(device.id, -1, device.name)}
                              aria-label={`Decrease stock for ${device.name}`}
                              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700"
                            >
                              <Minus size={13} aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSpecialAdjust(device.id, 1, device.name)}
                              aria-label={`Increase stock for ${device.name}`}
                              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700"
                            >
                              <Plus size={13} aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSpecialAssign(device)}
                              disabled={available <= 0}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-teal-800 disabled:opacity-40 text-white text-xs font-semibold whitespace-nowrap"
                            >
                              <UserPlus size={12} aria-hidden="true" />
                              <span>Assign to User</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSpecialReturn(device)}
                              disabled={device.assignedUnits <= 0}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-40 text-slate-700 text-xs font-semibold whitespace-nowrap"
                            >
                              <RotateCcw size={12} aria-hidden="true" />
                              <span>Return</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setActiveGuide(getWhereToBuyGuide(device.guideId))
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-teal-200 bg-teal-50/70 hover:bg-teal-100 text-teal-900 text-xs font-semibold whitespace-nowrap"
                            >
                              <ShoppingBag size={12} aria-hidden="true" />
                              <span>Where to Buy</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
            </tbody>
          </table>
        </div>
      </div>

      <WhereToBuyDrawer
        guide={activeGuide}
        mode="hospital"
        onClose={() => setActiveGuide(null)}
      />
    </div>
  );
}
