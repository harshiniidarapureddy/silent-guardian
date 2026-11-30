import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  Glasses,
  Pill,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { toast } from "sonner";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import type { AssistiveTechCategory } from "../../types";
import {
  INITIAL_DAILY_MEDICATIONS,
  MEDICAL_MONITORING_MACHINES,
  WHO_SYRUP_SAFETY_REMINDER,
} from "../../lib/medicinesAndMachinesLogic";
import {
  loadAdminDeviceCatalog,
  saveAdminDeviceCatalog,
  type AdminDeviceCatalogEntry,
} from "../../lib/portalInclusiveData";

type AdminMasterSubTab = "medicines" | "machines" | "special-devices";

export function AdminMedicinesMachinesMaster() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryTab = searchParams.get("tab") as AdminMasterSubTab | null;
  const [subTab, setSubTab] = useState<AdminMasterSubTab>(
    queryTab === "machines" || queryTab === "special-devices" || queryTab === "medicines"
      ? queryTab
      : "medicines"
  );
  const [query, setQuery] = useState("");
  const [verifiedMap, setVerifiedMap] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    INITIAL_DAILY_MEDICATIONS.forEach((m) => (map[m.id] = true));
    MEDICAL_MONITORING_MACHINES.forEach((m) => (map[m.id] = true));
    return map;
  });

  // Category 3: Special Devices (9 Disability & Assistive Aids) moved out of Organ Donation
  const [specialCatalog, setSpecialCatalog] = useState<AdminDeviceCatalogEntry[]>(() =>
    loadAdminDeviceCatalog().filter(
      (entry) => entry.category !== "Vitals & Health Monitoring"
    )
  );
  const [newDevName, setNewDevName] = useState("");
  const [newDevMaker, setNewDevMaker] = useState("");
  const [newDevCategory, setNewDevCategory] =
    useState<AssistiveTechCategory>("Vision Support");
  const [newDevCompat, setNewDevCompat] = useState("");

  useEffect(() => {
    if (queryTab === "machines" || queryTab === "special-devices" || queryTab === "medicines") {
      setSubTab(queryTab);
    }
  }, [queryTab]);

  const handleTabSwitch = (nextTab: AdminMasterSubTab) => {
    setSubTab(nextTab);
    setSearchParams({ tab: nextTab }, { replace: true });
  };

  const toggleVerify = (id: string, name: string) => {
    setVerifiedMap((prev) => {
      const next = !prev[id];
      toast.success(
        next
          ? `${name} marked WHO / Clinical Standard Verified`
          : `${name} flagged for Clinical Review`
      );
      return { ...prev, [id]: next };
    });
  };

  const toggleSpecialVerified = (id: string) => {
    setSpecialCatalog((prev) => {
      const next = prev.map((c) =>
        c.id === id ? { ...c, verified: !c.verified } : c
      );
      saveAdminDeviceCatalog(next);
      return next;
    });
    toast.success("Special assistive device clinical verification updated.");
  };

  const toggleSpecialFeatured = (id: string) => {
    setSpecialCatalog((prev) => {
      const next = prev.map((c) =>
        c.id === id ? { ...c, featured: !c.featured } : c
      );
      saveAdminDeviceCatalog(next);
      return next;
    });
    toast.success("Special assistive device hub spotlight updated.");
  };

  const handleAddSpecialDevice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDevName.trim() || !newDevMaker.trim()) {
      toast.error("Please enter device name and manufacturer.");
      return;
    }
    const created: AdminDeviceCatalogEntry = {
      id: `cat-${Date.now()}`,
      name: newDevName.trim(),
      manufacturer: newDevMaker.trim(),
      category: newDevCategory,
      compatibilityNote:
        newDevCompat.trim() ||
        "Verified Bluetooth LE & Care Preempt Companion Bridge support",
      verified: true,
      active: true,
      featured: false,
      registeredCount: 0,
    };
    const next = [created, ...specialCatalog];
    setSpecialCatalog(next);
    saveAdminDeviceCatalog(next);
    setNewDevName("");
    setNewDevMaker("");
    setNewDevCompat("");
    toast.success(`Added "${created.name}" to Special Devices (Assistive Aids).`);
  };

  const q = query.trim().toLowerCase();

  return (
    <div className="space-y-6" data-testid="admin-medicines-machines-master">
      <header className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-800">
            <ShieldCheck size={14} aria-hidden="true" />
            <span>Platform Governance Registry</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
            Medicines &amp; Machines Master Catalog
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-3xl">
            Centralized clinical governance across three clean, separate categories: WHO calibrated mL syrup protocols, 5 home &amp; ward medical monitoring machines, and 9 specialized disability &amp; assistive devices.
          </p>
        </div>

        {/* Clean 3-Category Segmented Switcher */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 rounded-xl bg-slate-100 p-1 border border-slate-200 gap-1"
          role="tablist"
          aria-label="Admin Master Categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === "medicines"}
            data-testid="admin-master-tab-medicines"
            onClick={() => handleTabSwitch("medicines")}
            className={`inline-flex items-center justify-center md:justify-start gap-2 px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all text-left ${
              subTab === "medicines"
                ? "bg-white text-teal-800 shadow-xs border border-slate-200"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Pill size={14} className="shrink-0" aria-hidden="true" />
            <span>1. Medicines &amp; Syrup Standards</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === "machines"}
            data-testid="admin-master-tab-machines"
            onClick={() => handleTabSwitch("machines")}
            className={`inline-flex items-center justify-center md:justify-start gap-2 px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all text-left ${
              subTab === "machines"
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
            aria-selected={subTab === "special-devices"}
            data-testid="admin-master-tab-special-devices"
            onClick={() => handleTabSwitch("special-devices")}
            className={`inline-flex items-center justify-center md:justify-start gap-2 px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all text-left ${
              subTab === "special-devices"
                ? "bg-white text-teal-800 shadow-xs border border-slate-200"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Glasses size={14} className="shrink-0" aria-hidden="true" />
            <span>3. Special Devices ({specialCatalog.length} Assistive Aids)</span>
          </button>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-slate-600">
            Active Medication Plans:{" "}
            <strong className="text-slate-900 tabular-nums">6,420</strong> · Synced Medical &amp; Special Devices:{" "}
            <strong className="text-slate-900 tabular-nums">3,180</strong>
          </div>
          <div className="relative w-full sm:w-72">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter catalog..."
              className="pl-9 h-9 text-xs"
            />
          </div>
        </div>
      </header>

      {subTab === "medicines" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="px-5 py-3.5 bg-teal-50/70 border-b border-teal-200/70 text-xs text-teal-950 font-medium">
            <strong>Global WHO Syrup Standard Enforced:</strong> {WHO_SYRUP_SAFETY_REMINDER}
          </div>
          <div className="divide-y divide-slate-100">
            {INITIAL_DAILY_MEDICATIONS.filter(
              (m) =>
                !q ||
                m.name.toLowerCase().includes(q) ||
                m.purposeTag.toLowerCase().includes(q)
            ).map((med) => {
              const verified = verifiedMap[med.id] ?? true;
              return (
                <div
                  key={med.id}
                  className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/50"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-teal-100 text-teal-900 text-[10px] font-bold">
                        {med.purposeTag}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-semibold">
                        {med.timeSlot} · {med.doseLabel}
                      </span>
                    </div>
                    <h2 className="text-sm font-bold text-slate-900">{med.name}</h2>
                    <p className="text-xs text-slate-600">{med.safetyNote}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleVerify(med.id, med.name)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap self-start md:self-center ${
                      verified
                        ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                        : "bg-amber-50 border-amber-200 text-amber-900"
                    }`}
                  >
                    <CheckCircle2 size={13} aria-hidden="true" />
                    <span>{verified ? "WHO Verified" : "Review Pending"}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {subTab === "machines" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden divide-y divide-slate-100">
          {MEDICAL_MONITORING_MACHINES.filter(
            (m) =>
              !q ||
              m.name.toLowerCase().includes(q) ||
              m.manufacturer.toLowerCase().includes(q)
          ).map((machine) => {
            const verified = verifiedMap[machine.id] ?? true;
            return (
              <div
                key={machine.id}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/50"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold text-teal-800">
                      {machine.manufacturer}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-semibold tabular-nums">
                      {machine.normalRangeLabel}
                    </span>
                    <span className="text-[11px] text-slate-500 tabular-nums">
                      {machine.estimatedPriceRange}
                    </span>
                  </div>
                  <h2 className="text-sm font-bold text-slate-900">{machine.name}</h2>
                  <p className="text-xs text-slate-600">{machine.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleVerify(machine.id, machine.name)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap self-start md:self-center ${
                    verified
                      ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                      : "bg-amber-50 border-amber-200 text-amber-900"
                  }`}
                >
                  <CheckCircle2 size={13} aria-hidden="true" />
                  <span>{verified ? "Clinical Sync Active" : "Audit Required"}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {subTab === "special-devices" && (
        <div className="grid lg:grid-cols-12 gap-6" data-testid="admin-special-devices-panel">
          <div className="lg:col-span-8 space-y-3">
            {specialCatalog
              .filter(
                (item) =>
                  !q ||
                  item.name.toLowerCase().includes(q) ||
                  item.manufacturer.toLowerCase().includes(q) ||
                  item.category.toLowerCase().includes(q)
              )
              .map((item) => (
                <div
                  key={item.id}
                  data-testid={`admin-catalog-row-${item.id}`}
                  className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                        {item.category}
                      </span>
                      {item.verified ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                          <CheckCircle2 size={11} aria-hidden="true" />
                          Verified Compatible
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                          Unverified
                        </span>
                      )}
                      {item.featured && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-800 border border-teal-200">
                          <Sparkles size={11} aria-hidden="true" />
                          Featured in Hub
                        </span>
                      )}
                    </div>
                    <h4 className="font-display font-bold text-base text-slate-900">
                      {item.name}
                    </h4>
                    <p className="text-xs text-slate-600">
                      {item.manufacturer} · {item.compatibilityNote}
                    </p>
                    <div className="text-[11px] font-mono text-slate-500">
                      {item.registeredCount} active user pairings across network
                    </div>
                  </div>

                  <div className="flex sm:flex-col gap-2 shrink-0">
                    <Button
                      type="button"
                      size="sm"
                      variant={item.verified ? "outline" : "default"}
                      data-testid={`verify-catalog-${item.id}`}
                      onClick={() => toggleSpecialVerified(item.id)}
                      className={`h-8 text-xs rounded-lg ${
                        item.verified
                          ? "border-slate-300 text-slate-700"
                          : "bg-teal-700 hover:bg-teal-800 text-white"
                      }`}
                    >
                      {item.verified ? "Verified ✓" : "Mark Verified"}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => toggleSpecialFeatured(item.id)}
                      className="h-8 text-xs rounded-lg"
                    >
                      {item.featured ? "Unfeature" : "Feature in Hub"}
                    </Button>
                  </div>
                </div>
              ))}
          </div>

          <div className="lg:col-span-4">
            <form
              onSubmit={handleAddSpecialDevice}
              className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-3.5 sticky top-20"
            >
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Plus size={16} className="text-teal-700" aria-hidden="true" />
                <span>Add Special Assistive Device</span>
              </div>

              <div>
                <Label className="text-xs font-semibold text-slate-700">
                  Device Name *
                </Label>
                <Input
                  value={newDevName}
                  onChange={(e) => setNewDevName(e.target.value)}
                  placeholder="e.g. Braille Emergency Wristband"
                  className="mt-1 h-9 text-xs"
                />
              </div>

              <div>
                <Label className="text-xs font-semibold text-slate-700">
                  Manufacturer *
                </Label>
                <Input
                  value={newDevMaker}
                  onChange={(e) => setNewDevMaker(e.target.value)}
                  placeholder="e.g. AccessMed Labs"
                  className="mt-1 h-9 text-xs"
                />
              </div>

              <div>
                <Label className="text-xs font-semibold text-slate-700">
                  Support Category
                </Label>
                <select
                  value={newDevCategory}
                  onChange={(e) =>
                    setNewDevCategory(e.target.value as AssistiveTechCategory)
                  }
                  className="mt-1 w-full h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs"
                >
                  <option value="Vision Support">Vision Support</option>
                  <option value="Hearing Support">Hearing Support</option>
                  <option value="Hands-Free Control">Hands-Free Control</option>
                  <option value="Mobility Aids">Mobility Aids</option>
                </select>
              </div>

              <div>
                <Label className="text-xs font-semibold text-slate-700">
                  Compatibility Notes
                </Label>
                <Input
                  value={newDevCompat}
                  onChange={(e) => setNewDevCompat(e.target.value)}
                  placeholder="Bluetooth LE 5.2 / VoiceOver / TalkBack"
                  className="mt-1 h-9 text-xs"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-9 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl"
              >
                Add to Verified Catalog
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
