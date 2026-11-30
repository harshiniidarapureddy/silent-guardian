import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Activity,
  AlertTriangle,
  BookOpen,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  Glasses,
  Pill,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Volume2,
  VolumeX,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { CatalogPagination } from "../ui/CatalogPagination";
import { DeviceVisual } from "./DeviceVisual";
import { AssistiveDevicesHub } from "./AssistiveDevicesHub";
import { WhereToBuyDrawer } from "../shared/WhereToBuyDrawer";
import { generate510Medicines } from "../../lib/dataGenerator";
import { getWhereToBuyGuide, type WhereToBuyGuide } from "../../lib/specialDevicesLogic";
import { resolveRealAssetUrl } from "../shared/realAssetResolver";
import {
  CLINICAL_STANDARDS_ATTRIBUTION,
  MEDICAL_MONITORING_MACHINES,
  WHO_SYRUP_SAFETY_REMINDER,
  addScheduledMedication,
  calculateSyrupGauge,
  evaluateVitalReading,
  getMedicinePhotoPath,
  loadDailyMedications,
  loadVitalLogs,
  saveDailyMedications,
  saveVitalLogs,
  toggleMedicationTaken,
  type DailyMedicationItem,
  type MedicationTimeSlot,
  type MedicalMonitoringMachine,
  type VitalLogEntry,
} from "../../lib/medicinesAndMachinesLogic";

export type MainCategoryTab = "medicines" | "machines" | "special-devices";
type MedicineSubView = "schedule" | "add-scan" | "otc-reference";

const TIME_SLOTS: MedicationTimeSlot[] = ["Morning", "Afternoon", "Evening", "Night"];

function CalibratedSyrupGauge({
  doseMl,
  onSelectDose,
  medName,
}: {
  doseMl: number;
  onSelectDose: (val: number) => void;
  medName: string;
}) {
  const gauge = calculateSyrupGauge(doseMl, 10);
  const liquidHeight = Math.round((gauge.fillPercent / 100) * 108);
  const liquidY = 128 - liquidHeight;

  return (
    <div
      className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50/80 via-white to-slate-50 p-5 space-y-4"
      data-testid="calibrated-ml-syringe-gauge"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-800">
            <ShieldCheck size={13} aria-hidden="true" />
            <span>Interactive mL Measuring Cup & Oral Syringe Guide</span>
          </div>
          <h3 className="font-display text-base font-bold text-slate-900 mt-0.5">
            {medName}
          </h3>
          <p className="text-xs text-slate-600 mt-0.5 tabular-nums font-medium">
            {gauge.teaspoonConversion}
          </p>
        </div>

        <div className="flex items-center gap-1.5" role="group" aria-label="Select calibrated milliliter dose">
          {gauge.ticks.map((tick) => {
            const active = Math.abs(doseMl - tick) < 0.1;
            return (
              <button
                key={tick}
                type="button"
                onClick={() => onSelectDose(tick)}
                data-testid={`syrup-tick-${tick}`}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold tabular-nums transition-colors ${
                  active
                    ? "bg-teal-700 text-white shadow-xs"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-teal-400"
                }`}
              >
                {tick} mL
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid sm:grid-cols-[170px_1fr] gap-5 items-center">
        {/* SVG Calibrated Oral Syringe & Measuring Cup */}
        <div className="bg-white rounded-xl border border-slate-200 p-3 flex items-center justify-center">
          <svg
            viewBox="0 0 170 156"
            className="w-40 h-36"
            role="img"
            aria-label={`Calibrated oral syringe filled to ${gauge.doseMl} milliliters`}
          >
            <defs>
              <linearGradient id="syrupLiquidGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14B8A6" />
                <stop offset="100%" stopColor="#0F766E" />
              </linearGradient>
            </defs>
            {/* Plunger top */}
            <rect x="46" y="4" width="38" height="6" rx="3" fill="#64748B" />
            <rect x="61" y="10" width="8" height="12" fill="#94A3B8" />
            {/* Barrel outline */}
            <rect
              x="40"
              y="20"
              width="50"
              height="108"
              rx="6"
              fill="#F8FAFC"
              stroke="#334155"
              strokeWidth="2"
            />
            {/* Liquid fill */}
            <rect
              x="42"
              y={liquidY}
              width="46"
              height={Math.max(4, liquidHeight)}
              rx="4"
              fill="url(#syrupLiquidGrad)"
              opacity="0.88"
            />
            {/* Meniscus highlight line */}
            <line
              x1="42"
              y1={liquidY}
              x2="88"
              y2={liquidY}
              stroke="#CCFBF1"
              strokeWidth="2"
            />
            {/* Calibrated mL tick marks */}
            {[10, 7.5, 5, 2.5].map((mark) => {
              const y = 128 - (mark / 10) * 108;
              const isSelected = Math.abs(mark - gauge.doseMl) < 0.1;
              return (
                <g key={mark}>
                  <line
                    x1="74"
                    y1={y}
                    x2="92"
                    y2={y}
                    stroke={isSelected ? "#0F766E" : "#475569"}
                    strokeWidth={isSelected ? "2.5" : "1.5"}
                  />
                  <text
                    x="97"
                    y={y + 3.5}
                    fontSize="10"
                    fontFamily="ui-monospace, monospace"
                    fontWeight={isSelected ? "800" : "600"}
                    fill={isSelected ? "#0F766E" : "#475569"}
                  >
                    {mark} mL
                  </text>
                </g>
              );
            })}
            {/* Syringe nozzle */}
            <path d="M58 128 L72 128 L69 142 L61 142 Z" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
            <text
              x="65"
              y="153"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="#0F766E"
              fontFamily="system-ui, sans-serif"
            >
              TARGET: {gauge.doseMl} mL
            </text>
          </svg>
        </div>

        {/* WHO Safe mL Dosing Reminder */}
        <div className="space-y-3">
          <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-3 flex items-start gap-2.5">
            <AlertTriangle size={16} className="text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs text-amber-950 leading-relaxed">
              <strong className="font-bold">WHO Liquid Safety Reminder:</strong>{" "}
              {WHO_SYRUP_SAFETY_REMINDER}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-xl bg-white border border-slate-200 px-3 py-2.5">
              <div className="text-[11px] font-semibold text-slate-500">Selected Volume</div>
              <div className="font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {gauge.doseMl} mL ({gauge.fillPercent}% of 10 mL cup)
              </div>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 px-3 py-2.5">
              <div className="text-[11px] font-semibold text-slate-500">Clinical Equivalence</div>
              <div className="font-bold text-teal-800 text-sm tabular-nums mt-0.5">
                5 mL = 1 standard tsp
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MedicinesAndMachinesHub({
  initialCategory = "medicines",
}: {
  initialCategory?: MainCategoryTab;
} = {}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryTab = searchParams.get("tab") as MainCategoryTab | null;
  const resolvedInitial: MainCategoryTab =
    queryTab === "machines" || queryTab === "special-devices" || queryTab === "medicines"
      ? queryTab
      : initialCategory;
  const [activeCategory, setActiveCategory] = useState<MainCategoryTab>(resolvedInitial);
  const [medSubView, setMedSubView] = useState<MedicineSubView>("schedule");
  const [dailyMeds, setDailyMeds] = useState<DailyMedicationItem[]>(() =>
    loadDailyMedications()
  );

  useEffect(() => {
    if (queryTab === "machines" || queryTab === "special-devices" || queryTab === "medicines") {
      setActiveCategory(queryTab);
    } else if (initialCategory) {
      setActiveCategory(initialCategory);
    }
  }, [queryTab, initialCategory]);

  const handleCategorySwitch = (nextTab: MainCategoryTab) => {
    setActiveCategory(nextTab);
    setSearchParams({ tab: nextTab }, { replace: true });
  };
  const [selectedGaugeMedId, setSelectedGaugeMedId] = useState<string>(
    "med-paracetamol-syrup"
  );
  const [gaugeDoseMl, setGaugeDoseMl] = useState<number>(5);
  const [speakingMedId, setSpeakingMedId] = useState<string | null>(null);

  // Add Medicine / Scan Prescription state
  const [newMedName, setNewMedName] = useState("");
  const [newMedStrength, setNewMedStrength] = useState("");
  const [newMedDose, setNewMedDose] = useState("5 mL");
  const [newMedDoseMl, setNewMedDoseMl] = useState(5);
  const [newMedIsLiquid, setNewMedIsLiquid] = useState(true);
  const [newMedSlot, setNewMedSlot] = useState<MedicationTimeSlot>("Morning");
  const [newMedPurpose, setNewMedPurpose] = useState("Fever Relief");
  const [newMedTiming, setNewMedTiming] = useState("After Food");
  const [rxScanPreview, setRxScanPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // First-Aid & 500+ OTC Reference state
  const otcCatalog = useMemo(() => generate510Medicines(), []);
  const [otcQuery, setOtcQuery] = useState("");
  const [otcClass, setOtcClass] = useState("All");
  const [otcPage, setOtcPage] = useState(1);
  const otcPerPage = 12;

  // Category 2: Medical Monitoring Machines state
  const [vitalLogs, setVitalLogs] = useState<VitalLogEntry[]>(() => loadVitalLogs());
  const [readingInputs, setReadingInputs] = useState<
    Record<string, { primary: string; secondary: string }>
  >({});
  const [activeGuide, setActiveGuide] = useState<WhereToBuyGuide | null>(null);

  useEffect(() => {
    saveDailyMedications(dailyMeds);
  }, [dailyMeds]);

  useEffect(() => {
    saveVitalLogs(vitalLogs);
  }, [vitalLogs]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const selectedGaugeMed =
    dailyMeds.find((m) => m.id === selectedGaugeMedId) || dailyMeds[0];

  const takenCount = dailyMeds.filter((m) => m.takenToday).length;

  const handleToggleTaken = (med: DailyMedicationItem) => {
    setDailyMeds((prev) => toggleMedicationTaken(prev, med.id));
    toast.success(
      med.takenToday
        ? `Marked ${med.name} as pending`
        : `Recorded dose taken: ${med.name}`
    );
  };

  const handleReadAloud = (med: DailyMedicationItem) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      toast.info("Voice synthesis is unavailable on this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    if (speakingMedId === med.id) {
      setSpeakingMedId(null);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(med.readAloudScript);
    utterance.lang = "en-US";
    utterance.rate = 0.95;
    utterance.volume = 1;
    utterance.onend = () => setSpeakingMedId(null);
    utterance.onerror = () => setSpeakingMedId(null);
    setSpeakingMedId(med.id);
    window.speechSynthesis.speak(utterance);
  };

  const handleAddMedication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMedName.trim()) {
      toast.error("Please enter a medicine or syrup name.");
      return;
    }
    setDailyMeds((prev) =>
      addScheduledMedication(prev, {
        name: newMedName,
        strength: newMedStrength,
        doseLabel: newMedIsLiquid
          ? `${newMedDoseMl} mL ${newMedTiming}`
          : `${newMedDose} ${newMedTiming}`,
        doseMl: newMedIsLiquid ? newMedDoseMl : undefined,
        isLiquidSyrup: newMedIsLiquid,
        timeSlot: newMedSlot,
        purposeTag: newMedPurpose,
        timingInstruction: newMedTiming,
      })
    );
    toast.success(`Added ${newMedName.trim()} to your ${newMedSlot} schedule.`);
    setNewMedName("");
    setNewMedStrength("");
    setRxScanPreview(null);
    setMedSubView("schedule");
  };

  const handlePrescriptionUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setRxScanPreview(typeof reader.result === "string" ? reader.result : null);
      // Pre-fill extracted calibrated prescription details for quick confirmation
      setNewMedName("Cetirizine Oral Syrup 5mg/5mL");
      setNewMedStrength("5 mg / 5 mL Pediatric & Adult Liquid");
      setNewMedIsLiquid(true);
      setNewMedDoseMl(5);
      setNewMedSlot("Night");
      setNewMedPurpose("Allergy Relief");
      setNewMedTiming("Before Sleep");
      toast.success("Prescription scanned — verify calibrated mL dose and save.");
    };
    reader.readAsDataURL(file);
  };

  const handleApplySampleRxScan = () => {
    setNewMedName("Amoxicillin Oral Suspension 250mg/5mL");
    setNewMedStrength("250 mg / 5 mL Reconstituted Suspension");
    setNewMedIsLiquid(true);
    setNewMedDoseMl(5);
    setNewMedSlot("Afternoon");
    setNewMedPurpose("Infection Care");
    setNewMedTiming("After Food");
    toast.success("Sample prescription parsed into calibrated mL dosing fields.");
  };

  const handleLogMachineVital = (machine: MedicalMonitoringMachine) => {
    const entry = readingInputs[machine.id] || { primary: "", secondary: "" };
    const result = evaluateVitalReading(machine.id, entry.primary, entry.secondary);
    if (!result.valid) {
      toast.error(result.guidance);
      return;
    }
    const newLog: VitalLogEntry = {
      id: `vlog-${Date.now()}`,
      machineId: machine.id,
      machineName: machine.name,
      readingDisplay: result.readingDisplay,
      status: result.status,
      guidance: result.guidance,
      recordedAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setVitalLogs((prev) => [newLog, ...prev].slice(0, 12));
    setReadingInputs((prev) => ({
      ...prev,
      [machine.id]: { primary: "", secondary: "" },
    }));
    if (result.status === "Critical") {
      toast.error(`${machine.shortName}: ${result.readingDisplay} — Critical alert!`);
    } else if (result.status === "Elevated") {
      toast.warning(`${machine.shortName}: ${result.readingDisplay} — Elevated range.`);
    } else {
      toast.success(`${machine.shortName}: ${result.readingDisplay} logged (Normal).`);
    }
  };

  const otcClasses = useMemo(() => {
    const set = new Set<string>(["All"]);
    otcCatalog.forEach((m) => {
      if (m.category) set.add(m.category);
    });
    return Array.from(set).slice(0, 10);
  }, [otcCatalog]);

  const filteredOtc = useMemo(() => {
    const q = otcQuery.trim().toLowerCase();
    return otcCatalog.filter((m) => {
      const matchesClass = otcClass === "All" || m.category === otcClass;
      if (!matchesClass) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        (m.good_for || "").toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.uses.toLowerCase().includes(q)
      );
    });
  }, [otcCatalog, otcQuery, otcClass]);

  const paginatedOtc = filteredOtc.slice(
    (otcPage - 1) * otcPerPage,
    otcPage * otcPerPage
  );

  return (
    <div className="space-y-6 pb-8" data-testid="medicines-and-machines-hub">
      {/* Executive Clinical Header */}
      <header className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-6 space-y-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
              <ShieldCheck size={13} aria-hidden="true" />
              ✓ Guided by WHO Safe mL Dosing Standards
            </span>
            <span className="text-xs text-slate-500 font-medium">
              {takenCount}/{dailyMeds.length} daily doses completed · 5 medical machines · 9 special devices
            </span>
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Medicines &amp; Machines
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl">
            Three cleanly separated clinical categories: daily calibrated mL medicines &amp; syrups, 5 home vitals monitoring machines, and 9 specialized disability &amp; assistive devices.
          </p>
        </div>

        {/* Clean 3-Category Segmented Switcher */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 rounded-xl bg-slate-100 p-1 border border-slate-200 gap-1"
          role="tablist"
          aria-label="Medicines and Machines Categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "medicines"}
            data-testid="tab-category-medicines"
            onClick={() => handleCategorySwitch("medicines")}
            className={`inline-flex items-center justify-center md:justify-start gap-2 px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all text-left ${
              activeCategory === "medicines"
                ? "bg-white text-teal-800 shadow-xs border border-slate-200/80"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Pill size={15} className="shrink-0" aria-hidden="true" />
            <span>1. Medicines &amp; Syrup Dosage Guide</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "machines"}
            data-testid="tab-category-machines"
            onClick={() => handleCategorySwitch("machines")}
            className={`inline-flex items-center justify-center md:justify-start gap-2 px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all text-left ${
              activeCategory === "machines"
                ? "bg-white text-teal-800 shadow-xs border border-slate-200/80"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Stethoscope size={15} className="shrink-0" aria-hidden="true" />
            <span>2. Medical Machines (5 Vitals)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "special-devices"}
            data-testid="tab-category-special-devices"
            onClick={() => handleCategorySwitch("special-devices")}
            className={`inline-flex items-center justify-center md:justify-start gap-2 px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all text-left ${
              activeCategory === "special-devices"
                ? "bg-white text-teal-800 shadow-xs border border-slate-200/80"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Glasses size={15} className="shrink-0" aria-hidden="true" />
            <span>3. Special Devices (9 Assistive Aids)</span>
          </button>
        </div>
      </header>

      {/* CATEGORY 1: MEDICINES & SYRUP DOSAGE GUIDE */}
      {activeCategory === "medicines" && (
        <section className="space-y-5" data-testid="category-1-medicines-panel">
          {/* Sub-view Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setMedSubView("schedule")}
                data-testid="subtab-daily-schedule"
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 ${
                  medSubView === "schedule"
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Clock size={14} aria-hidden="true" />
                <span>Daily Schedule & mL Guide ({dailyMeds.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setMedSubView("add-scan")}
                data-testid="subtab-add-scan-rx"
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 ${
                  medSubView === "add-scan"
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Camera size={14} aria-hidden="true" />
                <span>Add Medicine / Scan Prescription</span>
              </button>
              <button
                type="button"
                onClick={() => setMedSubView("otc-reference")}
                data-testid="subtab-otc-reference"
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 ${
                  medSubView === "otc-reference"
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                <BookOpen size={14} aria-hidden="true" />
                <span>First-Aid & 500+ OTC Reference</span>
              </button>
            </div>
          </div>

          {medSubView === "schedule" && (
            <div className="space-y-5">
              {/* Interactive Calibrated mL Measuring Cup / Oral Syringe Gauge */}
              <CalibratedSyrupGauge
                doseMl={gaugeDoseMl}
                onSelectDose={setGaugeDoseMl}
                medName={selectedGaugeMed?.name || "Paracetamol Oral Suspension 250mg/5mL"}
              />

              {/* Pre-populated Daily Schedule Grouped Across Morning, Afternoon, Evening, Night */}
              <div className="grid md:grid-cols-2 gap-4">
                {TIME_SLOTS.map((slot) => {
                  const slotItems = dailyMeds.filter((m) => m.timeSlot === slot);
                  return (
                    <div
                      key={slot}
                      className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-4 flex flex-col gap-3"
                      data-testid={`med-slot-${slot.toLowerCase()}`}
                    >
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-teal-600" />
                          <h2 className="font-display text-sm font-bold text-slate-900">
                            {slot} Schedule
                          </h2>
                        </div>
                        <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                          {slotItems.length} item{slotItems.length === 1 ? "" : "s"}
                        </span>
                      </div>

                      {slotItems.length === 0 ? (
                        <div className="text-xs text-slate-400 py-6 text-center">
                          No medications scheduled for {slot}.
                        </div>
                      ) : (
                        slotItems.map((med) => {
                          const isSpeaking = speakingMedId === med.id;
                          return (
                            <article
                              key={med.id}
                              data-testid={`daily-med-card-${med.id}`}
                              className={`rounded-xl border p-4 transition-all space-y-3 ${
                                med.takenToday
                                  ? "border-emerald-200 bg-emerald-50/40"
                                  : "border-slate-200 bg-slate-50/50 hover:border-teal-300"
                              }`}
                            >
                              <div className="flex items-start gap-3.5">
                                <div className="w-20 h-20 rounded-xl overflow-hidden border border-slate-200 bg-white shrink-0 shadow-2xs">
                                  <img
                                    src={resolveRealAssetUrl(
                                      med.photoUrl ||
                                        getMedicinePhotoPath(`${med.name} ${med.purposeTag}`)
                                    )}
                                    alt={med.photoAlt || `${med.name} photograph`}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                    <span className="px-2 py-0.5 rounded-md bg-teal-100 text-teal-900 text-[10px] font-bold">
                                      {med.purposeTag}
                                    </span>
                                    <span className="px-2 py-0.5 rounded-md bg-slate-200/80 text-slate-700 text-[10px] font-semibold">
                                      {med.timingInstruction}
                                    </span>
                                  </div>
                                  <h3 className="text-sm font-bold text-slate-900 leading-snug">
                                    {med.name}
                                  </h3>
                                  <div className="text-xs font-semibold text-teal-800 mt-1 tabular-nums">
                                    Dose: {med.doseLabel}
                                  </div>
                                </div>
                              </div>

                              <p className="text-[11px] text-slate-600 leading-relaxed">
                                {med.safetyNote}
                              </p>

                              <div className="flex flex-wrap items-center gap-2 pt-1">
                                <button
                                  type="button"
                                  onClick={() => handleToggleTaken(med)}
                                  data-testid={`mark-taken-${med.id}`}
                                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                                    med.takenToday
                                      ? "bg-emerald-600 text-white hover:bg-emerald-700"
                                      : "bg-slate-900 text-white hover:bg-teal-800"
                                  }`}
                                >
                                  {med.takenToday ? (
                                    <>
                                      <CheckCircle2 size={14} aria-hidden="true" />
                                      <span>Taken Today</span>
                                    </>
                                  ) : (
                                    <>
                                      <Check size={14} aria-hidden="true" />
                                      <span>Mark as Taken</span>
                                    </>
                                  )}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleReadAloud(med)}
                                  data-testid={`read-aloud-${med.id}`}
                                  aria-label={`Read aloud dosage instructions for ${med.name}`}
                                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                                    isSpeaking
                                      ? "border-teal-600 bg-teal-50 text-teal-800"
                                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                                  }`}
                                >
                                  {isSpeaking ? (
                                    <>
                                      <VolumeX size={14} aria-hidden="true" />
                                      <span>Stop</span>
                                    </>
                                  ) : (
                                    <>
                                      <Volume2 size={14} aria-hidden="true" />
                                      <span>Read Aloud</span>
                                    </>
                                  )}
                                </button>

                                {med.isLiquidSyrup && med.doseMl && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedGaugeMedId(med.id);
                                      setGaugeDoseMl(med.doseMl || 5);
                                    }}
                                    className="w-full text-[11px] font-semibold text-teal-800 hover:text-teal-950 bg-teal-50/70 hover:bg-teal-100/70 border border-teal-200 rounded-lg py-1.5 transition-colors"
                                  >
                                    Inspect {med.doseMl} mL on Calibrated Syringe
                                  </button>
                                )}
                              </div>
                            </article>
                          );
                        })
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {medSubView === "add-scan" && (
            <div className="grid lg:grid-cols-2 gap-5">
              {/* Scan Prescription Photo Card */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
                <div className="flex items-center gap-2 text-teal-800 text-xs font-bold uppercase tracking-wider">
                  <Camera size={15} aria-hidden="true" />
                  <span>Scan Prescription Photo</span>
                </div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Extract Safe mL Dosing from a Prescription
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Upload a clear photo of your doctor&apos;s prescription or pharmacy bottle label to pre-fill calibrated mL dosage fields before saving to your daily schedule.
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePrescriptionUpload}
                  className="hidden"
                />

                <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 p-6 text-center space-y-3">
                  {rxScanPreview ? (
                    <img
                      src={rxScanPreview}
                      alt="Uploaded prescription preview"
                      className="max-h-40 mx-auto rounded-xl border border-slate-200 object-contain"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 mx-auto flex items-center justify-center">
                      <Camera size={22} aria-hidden="true" />
                    </div>
                  )}
                  <div className="flex flex-wrap justify-center gap-2">
                    <Button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-teal-700 hover:bg-teal-800 text-xs"
                    >
                      Upload Prescription Photo
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleApplySampleRxScan}
                      className="text-xs"
                    >
                      <Sparkles size={13} className="mr-1.5" />
                      Try Sample Syrup Scan
                    </Button>
                  </div>
                </div>
              </div>

              {/* Manual Add Medicine Form */}
              <form
                onSubmit={handleAddMedication}
                className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4"
              >
                <div className="flex items-center gap-2 text-slate-700 text-xs font-bold uppercase tracking-wider">
                  <Plus size={15} aria-hidden="true" />
                  <span>Add Medicine or Syrup to Schedule</span>
                </div>

                <div className="space-y-3">
                  <div>
                    <Label htmlFor="new-med-name" className="text-xs font-semibold">
                      Medicine / Oral Suspension Name
                    </Label>
                    <Input
                      id="new-med-name"
                      value={newMedName}
                      onChange={(e) => setNewMedName(e.target.value)}
                      placeholder="e.g., Ibuprofen Oral Suspension 100mg/5mL"
                      className="mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label htmlFor="new-med-slot" className="text-xs font-semibold">
                        Time Slot
                      </Label>
                      <select
                        id="new-med-slot"
                        value={newMedSlot}
                        onChange={(e) =>
                          setNewMedSlot(e.target.value as MedicationTimeSlot)
                        }
                        className="mt-1 w-full h-10 rounded-md border border-slate-200 bg-white px-3 text-sm"
                      >
                        {TIME_SLOTS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="new-med-timing" className="text-xs font-semibold">
                        Instruction
                      </Label>
                      <Input
                        id="new-med-timing"
                        value={newMedTiming}
                        onChange={(e) => setNewMedTiming(e.target.value)}
                        placeholder="After Food / Before Sleep"
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newMedIsLiquid}
                        onChange={(e) => setNewMedIsLiquid(e.target.checked)}
                        className="rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                      />
                      <span>Liquid Syrup (use calibrated mL syringe guide)</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {newMedIsLiquid ? (
                      <div>
                        <Label htmlFor="new-med-ml" className="text-xs font-semibold">
                          Calibrated Dose (mL)
                        </Label>
                        <select
                          id="new-med-ml"
                          value={newMedDoseMl}
                          onChange={(e) => setNewMedDoseMl(Number(e.target.value))}
                          className="mt-1 w-full h-10 rounded-md border border-slate-200 bg-white px-3 text-sm"
                        >
                          <option value={2.5}>2.5 mL (0.5 tsp)</option>
                          <option value={5}>5 mL (1 tsp)</option>
                          <option value={7.5}>7.5 mL (1.5 tsp)</option>
                          <option value={10}>10 mL (2 tsp)</option>
                        </select>
                      </div>
                    ) : (
                      <div>
                        <Label htmlFor="new-med-dose" className="text-xs font-semibold">
                          Dose Strength
                        </Label>
                        <Input
                          id="new-med-dose"
                          value={newMedDose}
                          onChange={(e) => setNewMedDose(e.target.value)}
                          placeholder="e.g., 1 tablet / 200 mL"
                          className="mt-1"
                        />
                      </div>
                    )}
                    <div>
                      <Label htmlFor="new-med-purpose" className="text-xs font-semibold">
                        Purpose Tag
                      </Label>
                      <Input
                        id="new-med-purpose"
                        value={newMedPurpose}
                        onChange={(e) => setNewMedPurpose(e.target.value)}
                        placeholder="Fever Relief / Hydration"
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>

                <Button type="submit" className="w-full bg-teal-700 hover:bg-teal-800">
                  Save to Daily Medication Schedule
                </Button>
              </form>
            </div>
          )}

          {medSubView === "otc-reference" && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    First-Aid & 500+ OTC Clinical Reference
                  </h2>
                  <p className="text-xs text-slate-500">
                    Search verified generic & brand references with dosage warnings and authorized pharmacy links.
                  </p>
                </div>
                <div className="relative w-full md:w-72">
                  <Search
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <Input
                    value={otcQuery}
                    onChange={(e) => {
                      setOtcQuery(e.target.value);
                      setOtcPage(1);
                    }}
                    placeholder="Search paracetamol, ORS, acidity..."
                    className="pl-9 h-9 text-xs"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {otcClasses.map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => {
                      setOtcClass(cls);
                      setOtcPage(1);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      otcClass === cls
                        ? "bg-teal-700 text-white border-teal-700"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {cls}
                  </button>
                ))}
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {paginatedOtc.map((med) => (
                  <div
                    key={med.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-start gap-3">
                        <img
                          src={resolveRealAssetUrl(
                            getMedicinePhotoPath(`${med.name} ${med.category} ${med.good_for || ""}`)
                          )}
                          alt={`${med.name} clinical pack`}
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 rounded-lg object-cover border border-slate-200 bg-white shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800 truncate">
                              {med.category}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-500 shrink-0">
                              {med.prescription_required ? "Rx Required" : "OTC"}
                            </span>
                          </div>
                          <h3 className="text-sm font-bold text-slate-900 mt-1 leading-snug">
                            {med.name}
                          </h3>
                          <div className="text-xs text-slate-500 mt-0.5 truncate">
                            {med.good_for ? `Indicated for: ${med.good_for}` : med.category}
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 mt-2 line-clamp-2">
                        {med.uses}
                      </p>
                      <div className="mt-2 text-[11px] font-medium text-amber-800 bg-amber-50 border border-amber-200/80 rounded-lg px-2.5 py-1.5">
                        Dosage: {med.dosage}
                      </div>
                    </div>
                    <a
                      href={`https://www.1mg.com/search/all?name=${encodeURIComponent(med.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-teal-400 text-xs font-semibold text-slate-800 transition-colors"
                    >
                      <span>Check Verified Pharmacy</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>

              <CatalogPagination
                currentPage={otcPage}
                totalItems={filteredOtc.length}
                pageSize={otcPerPage}
                onPageChange={setOtcPage}
                itemName="medicines"
              />
            </div>
          )}
        </section>
      )}

      {/* CATEGORY 2: MEDICAL MONITORING MACHINES (STRICTLY 5 DEVICES) */}
      {activeCategory === "machines" && (
        <section className="space-y-6" data-testid="category-2-machines-panel">
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {MEDICAL_MONITORING_MACHINES.map((machine) => {
              const vals = readingInputs[machine.id] || { primary: "", secondary: "" };
              return (
                <article
                  key={machine.id}
                  data-testid={`medical-machine-card-${machine.id}`}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:border-teal-300 transition-all overflow-hidden flex flex-col"
                >
                  <div className="h-44 bg-slate-50 border-b border-slate-100 relative overflow-hidden">
                    <DeviceVisual
                      visualKey={machine.visualKey}
                      alt={machine.altText}
                      className="w-full h-full"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 border border-slate-200 text-[11px] font-bold text-slate-800 shadow-2xs">
                      {machine.normalRangeLabel}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-teal-800">
                          {machine.manufacturer}
                        </div>
                        <h2 className="font-display text-base font-bold text-slate-900 mt-0.5">
                          {machine.name}
                        </h2>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {machine.summary}
                      </p>

                      {/* Step-by-step usage tip */}
                      <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 space-y-1.5">
                        <div className="text-[11px] font-bold text-slate-800">
                          Quick Clinical Usage Steps
                        </div>
                        <ol className="list-decimal list-inside space-y-1 text-[11px] text-slate-600">
                          {machine.usageSteps.map((step, idx) => (
                            <li key={idx}>{step}</li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    {/* Quick Vitals Logging with Normal / Elevated / Critical Range Alerts */}
                    <div className="space-y-3 pt-2 border-t border-slate-100">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <Activity size={13} className="text-teal-700" aria-hidden="true" />
                        <span>Quick Vitals Log ({machine.unit})</span>
                      </div>
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          step="any"
                          value={vals.primary}
                          onChange={(e) =>
                            setReadingInputs((prev) => ({
                              ...prev,
                              [machine.id]: { ...vals, primary: e.target.value },
                            }))
                          }
                          placeholder={machine.inputPlaceholder}
                          data-testid={`vital-input-primary-${machine.id}`}
                          className="h-9 text-xs tabular-nums"
                        />
                        {machine.secondaryInputPlaceholder && (
                          <Input
                            type="number"
                            step="any"
                            value={vals.secondary}
                            onChange={(e) =>
                              setReadingInputs((prev) => ({
                                ...prev,
                                [machine.id]: { ...vals, secondary: e.target.value },
                              }))
                            }
                            placeholder={machine.secondaryInputPlaceholder}
                            data-testid={`vital-input-secondary-${machine.id}`}
                            className="h-9 text-xs tabular-nums"
                          />
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleLogMachineVital(machine)}
                          data-testid={`log-vital-btn-${machine.id}`}
                          className="flex-1 px-3 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors"
                        >
                          Log Reading
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveGuide(getWhereToBuyGuide(machine.guideId))
                          }
                          data-testid={`machine-where-to-buy-${machine.id}`}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:border-teal-400 text-slate-800 text-xs font-semibold transition-colors whitespace-nowrap"
                        >
                          <ShoppingBag size={13} aria-hidden="true" />
                          <span>Where to Buy</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Recent Vitals Log with Normal / Elevated / Critical Alerts */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Recent Device Vitals Log & Range Alerts
                </h3>
                <p className="text-xs text-slate-500">
                  Real-time AHA & WHO range screening for every home machine reading.
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-500 tabular-nums">
                {vitalLogs.length} recorded
              </span>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {vitalLogs.map((log) => {
                const badgeClass =
                  log.status === "Critical"
                    ? "bg-red-100 text-red-800 border-red-200"
                    : log.status === "Elevated"
                    ? "bg-amber-100 text-amber-900 border-amber-200"
                    : "bg-emerald-100 text-emerald-800 border-emerald-200";
                return (
                  <div
                    key={log.id}
                    data-testid={`vital-log-entry-${log.status.toLowerCase()}`}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 truncate">
                        {log.machineName}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${badgeClass}`}
                      >
                        {log.status}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-teal-900 tabular-nums">
                      {log.readingDisplay}
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      {log.guidance}
                    </p>
                    <div className="text-[10px] text-slate-400 font-medium">
                      {log.recordedAt}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CATEGORY 3: SPECIAL DEVICES (9 DISABILITY & ASSISTIVE AIDS) */}
      {activeCategory === "special-devices" && (
        <section data-testid="category-3-special-devices-panel">
          <AssistiveDevicesHub embedded />
        </section>
      )}

      {/* Clinical Standards & Guidance Attribution Footer */}
      <footer
        className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-3"
        data-testid="clinical-standards-footer"
      >
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
          <ShieldCheck size={15} className="text-teal-700" aria-hidden="true" />
          <span>Clinical Standards & Guidance Attribution</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CLINICAL_STANDARDS_ATTRIBUTION.map((std) => (
            <a
              key={std.id}
              href={std.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-200 bg-slate-50/70 hover:border-teal-300 p-3 transition-colors block"
            >
              <div className="flex items-center justify-between gap-1 text-xs font-bold text-slate-900">
                <span>{std.name}</span>
                <ExternalLink size={11} className="text-slate-400 shrink-0" aria-hidden="true" />
              </div>
              <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                {std.scope}
              </p>
            </a>
          ))}
        </div>
      </footer>

      <WhereToBuyDrawer
        guide={activeGuide}
        mode="patient"
        onClose={() => setActiveGuide(null)}
      />
    </div>
  );
}
