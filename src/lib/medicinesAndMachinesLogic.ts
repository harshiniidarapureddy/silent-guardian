import type { AssistiveDeviceVisualKey } from "../types";
import type { StockStatus } from "./specialDevicesLogic";

export type MedicationTimeSlot = "Morning" | "Afternoon" | "Evening" | "Night";

export interface DailyMedicationItem {
  id: string;
  name: string;
  strength: string;
  doseLabel: string;
  doseMl?: number;
  maxScaleMl?: number;
  isLiquidSyrup: boolean;
  timeSlot: MedicationTimeSlot;
  purposeTag: string;
  timingInstruction: string;
  takenToday: boolean;
  safetyNote: string;
  readAloudScript: string;
  photoUrl?: string;
  photoAlt?: string;
}

export const REAL_MEDICINE_PHOTO_PATHS = {
  oralSyrup: "/src/assets/images/real_medicine_oral_syrup_1795631320826.jpg",
  orsSachet: "/src/assets/images/real_medicine_ors_sachet_1795631347948.jpg",
  antacidSyrup: "/src/assets/images/real_medicine_antacid_syrup_1795631551404.jpg",
} as const;

export function getMedicinePhotoPath(nameOrPurpose: string): string {
  const lower = (nameOrPurpose || "").toLowerCase();
  if (lower.includes("ors") || lower.includes("hydrat") || lower.includes("electrolyte")) {
    return REAL_MEDICINE_PHOTO_PATHS.orsSachet;
  }
  if (
    lower.includes("antacid") ||
    lower.includes("acid") ||
    lower.includes("cough") ||
    lower.includes("throat") ||
    lower.includes("gastr") ||
    lower.includes("gel")
  ) {
    return REAL_MEDICINE_PHOTO_PATHS.antacidSyrup;
  }
  return REAL_MEDICINE_PHOTO_PATHS.oralSyrup;
}

export interface SyrupGaugeMetrics {
  doseMl: number;
  maxScaleMl: number;
  fillPercent: number;
  teaspoonConversion: string;
  ticks: number[];
  safetyReminder: string;
}

export interface MedicalMonitoringMachine {
  id: string;
  name: string;
  shortName: string;
  manufacturer: string;
  visualKey: AssistiveDeviceVisualKey;
  guideId: string;
  altText: string;
  summary: string;
  normalRangeLabel: string;
  unit: string;
  inputPlaceholder: string;
  secondaryInputPlaceholder?: string;
  usageSteps: string[];
  estimatedPriceRange: string;
}

export interface VitalLogEntry {
  id: string;
  machineId: string;
  machineName: string;
  readingDisplay: string;
  status: "Normal" | "Elevated" | "Critical";
  guidance: string;
  recordedAt: string;
}

export interface ClinicalInventoryItem {
  id: string;
  category: "medicines_syrups" | "medical_machines";
  name: string;
  specification: string;
  wardLocation: string;
  totalStock: number;
  assignedUnits: number;
  lowStockThreshold: number;
  guideId?: string;
  lastAudited: string;
}

export const DAILY_MEDS_STORAGE_KEY = "cp_daily_medications_v2";
export const VITAL_LOGS_STORAGE_KEY = "cp_medical_machine_logs_v1";
export const HOSPITAL_MEDS_MACHINES_KEY = "cp_hospital_meds_machines_stock_v1";

export const WHO_SYRUP_SAFETY_REMINDER =
  "Shake well. Measure in mL with the provided dosing cap/syringe—never a kitchen spoon.";

export const CLINICAL_STANDARDS_ATTRIBUTION = [
  {
    id: "who",
    name: "WHO Medication Safety",
    scope: "Calibrated mL liquid dosing & look-alike safety checks",
    url: "https://www.who.int/initiatives/medication-without-harm",
  },
  {
    id: "esi-sbar",
    name: "ESI & SBAR Protocols",
    scope: "Emergency Severity Index triage & structured clinical handoffs",
    url: "https://www.ahrq.gov/patient-safety/settings/emergency-dept/esi.html",
  },
  {
    id: "aha",
    name: "American Heart Association (AHA)",
    scope: "110 BPM hands-only CPR & blood pressure classification thresholds",
    url: "https://www.heart.org/",
  },
  {
    id: "notto",
    name: "NOTTO Guidelines",
    scope: "National Organ & Tissue Transplant ethical donor directives",
    url: "https://notto.mohfw.gov.in/",
  },
] as const;

export const INITIAL_DAILY_MEDICATIONS: DailyMedicationItem[] = [
  {
    id: "med-paracetamol-syrup",
    name: "Paracetamol Oral Suspension 250mg/5mL",
    strength: "250 mg / 5 mL",
    doseLabel: "5 mL After Food",
    doseMl: 5,
    maxScaleMl: 10,
    isLiquidSyrup: true,
    timeSlot: "Morning",
    purposeTag: "Fever Relief",
    timingInstruction: "After Food",
    takenToday: false,
    safetyNote: WHO_SYRUP_SAFETY_REMINDER,
    readAloudScript:
      "Morning dose: Paracetamol Oral Suspension 250 milligrams per 5 milliliters. Shake the bottle well and measure exactly 5 milliliters, equal to 1 standard teaspoon, using the calibrated oral syringe. Take after food for fever relief.",
    photoUrl: REAL_MEDICINE_PHOTO_PATHS.oralSyrup,
    photoAlt: "Amber oral suspension medicine bottle with calibrated 5 mL oral syringe and measuring cup",
  },
  {
    id: "med-ors-solution",
    name: "ORS Hydration Solution",
    strength: "WHO Low-Osmolarity Formula",
    doseLabel: "200 mL SOS",
    doseMl: 7.5,
    maxScaleMl: 10,
    isLiquidSyrup: false,
    timeSlot: "Afternoon",
    purposeTag: "Hydration",
    timingInstruction: "SOS",
    takenToday: false,
    safetyNote:
      "Dissolve 1 full sachet in 1 liter of clean boiled and cooled water. Sip 200 mL slowly after loose stools or heat fatigue.",
    readAloudScript:
      "Afternoon hydration plan: WHO Oral Rehydration Solution. Sip 200 milliliters slowly as needed for hydration. Prepare fresh every 24 hours.",
    photoUrl: REAL_MEDICINE_PHOTO_PATHS.orsSachet,
    photoAlt: "WHO Oral Rehydration Salts electrolyte sachets next to a glass of clean drinking water",
  },
  {
    id: "med-cough-throat-syrup",
    name: "Dextromethorphan + Honey Oral Syrup 10mg/5mL",
    strength: "10 mg / 5 mL Soothing Liquid",
    doseLabel: "5 mL Before Food",
    doseMl: 5,
    maxScaleMl: 10,
    isLiquidSyrup: true,
    timeSlot: "Evening",
    purposeTag: "Cough & Throat",
    timingInstruction: "Before Food",
    takenToday: false,
    safetyNote: WHO_SYRUP_SAFETY_REMINDER,
    readAloudScript:
      "Evening dose: Dextromethorphan and Honey Oral Syrup. Shake gently and measure exactly 5 milliliters using the calibrated oral syringe before dinner for dry cough and throat relief.",
    photoUrl: REAL_MEDICINE_PHOTO_PATHS.antacidSyrup,
    photoAlt: "Soothing liquid cough and throat relief bottle with calibrated 10 mL dosing cup",
  },
  {
    id: "med-antacid-gel",
    name: "Antacid Gel Suspension",
    strength: "Aluminium & Magnesium Hydroxide",
    doseLabel: "10 mL After Food",
    doseMl: 10,
    maxScaleMl: 10,
    isLiquidSyrup: true,
    timeSlot: "Night",
    purposeTag: "Acidity",
    timingInstruction: "After Food",
    takenToday: false,
    safetyNote: WHO_SYRUP_SAFETY_REMINDER,
    readAloudScript:
      "Night dose: Antacid Gel Suspension. Shake well and measure exactly 10 milliliters, equal to 2 teaspoons, with the dosing cup after dinner before sleep for acidity relief.",
    photoUrl: REAL_MEDICINE_PHOTO_PATHS.antacidSyrup,
    photoAlt: "Clinical liquid antacid suspension bottle beside calibrated transparent measuring cup",
  },
];

export const MEDICAL_MONITORING_MACHINES: MedicalMonitoringMachine[] = [
  {
    id: "mm-bp-monitor",
    name: "Digital Blood Pressure (BP) Monitor",
    shortName: "BP Monitor",
    manufacturer: "Omron / Rossmax Clinical",
    visualKey: "bp_monitor",
    guideId: "bp-monitor",
    altText:
      "Upper-arm automatic digital blood pressure monitor with high-contrast LCD and voice readout",
    summary:
      "Oscillometric upper-arm cuff monitor with irregular heartbeat detection, cuff-wrap check, and spoken readout for home & clinic tracking.",
    normalRangeLabel: "Normal: 90–120 / 60–80 mmHg",
    unit: "mmHg",
    inputPlaceholder: "Systolic (e.g. 118)",
    secondaryInputPlaceholder: "Diastolic (e.g. 76)",
    usageSteps: [
      "Sit quietly with feet flat and back supported for 5 minutes.",
      "Wrap the cuff snugly on your bare upper arm at heart level.",
      "Press Start and remain still while the cuff inflates and reads aloud.",
    ],
    estimatedPriceRange: "₹1,800 – ₹4,500 ($22 – $55 USD)",
  },
  {
    id: "mm-pulse-oximeter",
    name: "Fingertip Pulse Oximeter (SpO2 & Heart Rate)",
    shortName: "Pulse Oximeter",
    manufacturer: "Dr. Trust / ChoiceMMed",
    visualKey: "pulse_oximeter",
    guideId: "pulse-oximeter",
    altText:
      "Fingertip pulse oximeter displaying SpO2 blood oxygen percentage and pulse rate plethysmograph",
    summary:
      "Dual-wavelength optical clip measuring arterial blood oxygen saturation (SpO2 %) and resting pulse rate (BPM) in under 8 seconds.",
    normalRangeLabel: "Normal: 95% – 100% SpO2",
    unit: "% SpO2",
    inputPlaceholder: "SpO2 % (e.g. 98)",
    secondaryInputPlaceholder: "Pulse BPM (e.g. 72)",
    usageSteps: [
      "Warm your hands and remove dark nail polish from the index or middle finger.",
      "Insert your finger fully into the optical sensor chamber.",
      "Hold steady for 10 seconds until the pleth waveform stabilizes.",
    ],
    estimatedPriceRange: "₹900 – ₹2,500 ($12 – $32 USD)",
  },
  {
    id: "mm-glucometer",
    name: "Blood Glucose Monitor (Glucometer)",
    shortName: "Glucometer",
    manufacturer: "Accu-Chek / OneTouch",
    visualKey: "glucometer",
    guideId: "glucometer",
    altText:
      "Compact digital blood glucose meter with high-contrast mg/dL screen and capillary test strip",
    summary:
      "Rapid 5-second capillary blood sugar analyzer with color-coded range indicators for fasting and post-meal diabetes monitoring.",
    normalRangeLabel: "Fasting Normal: 70 – 100 mg/dL",
    unit: "mg/dL",
    inputPlaceholder: "Glucose mg/dL (e.g. 96)",
    usageSteps: [
      "Wash and dry hands thoroughly before inserting a fresh test strip.",
      "Prick the side of a clean fingertip using a sterile lancet.",
      "Touch the blood droplet to the strip tip and record the 5-second mg/dL value.",
    ],
    estimatedPriceRange: "₹1,100 – ₹2,800 ($15 – $35 USD)",
  },
  {
    id: "mm-thermometer",
    name: "Digital / Infrared Thermometer",
    shortName: "IR Thermometer",
    manufacturer: "Braun / Rossmax",
    visualKey: "ir_thermometer",
    guideId: "ir-thermometer",
    altText:
      "Non-contact infrared forehead clinical thermometer displaying 98.6 degrees Fahrenheit",
    summary:
      "1-second non-contact forehead infrared thermometer with fever color backlight and silent night mode for pediatric and adult triage.",
    normalRangeLabel: "Normal: 97.0°F – 99.5°F",
    unit: "°F",
    inputPlaceholder: "Temp °F (e.g. 98.6)",
    usageSteps: [
      "Hold the sensor 2–3 cm from the center of a clean, dry forehead.",
      "Press the trigger once and wait 1 second for the confirmation beep.",
      "Retake in 15 minutes if above 100.4°F and check hydration.",
    ],
    estimatedPriceRange: "₹650 – ₹2,400 ($8 – $30 USD)",
  },
  {
    id: "mm-nebulizer-ecg",
    name: "Portable Nebulizer & Compact ECG Monitor",
    shortName: "Nebulizer & ECG",
    manufacturer: "Omron Mesh / AliveCor Kardia",
    visualKey: "nebulizer_ecg",
    guideId: "nebulizer-ecg",
    altText:
      "Ultrasonic portable mesh nebulizer alongside a pocket 30-second single-lead ECG monitor",
    summary:
      "Silent ultrasonic mesh nebulizer for fast bronchodilator mist delivery paired with a 30-second single-lead pocket ECG heart rhythm recorder.",
    normalRangeLabel: "Normal Resting HR: 60 – 100 BPM (NSR)",
    unit: "BPM (ECG)",
    inputPlaceholder: "Heart Rate BPM (e.g. 74)",
    usageSteps: [
      "For Nebulizer: Fill chamber with prescribed respule, sit upright, and breathe calmly.",
      "For Compact ECG: Rest two fingers from each hand on the metal electrodes for 30 seconds.",
      "Share any abnormal rhythm alerts immediately with your physician or AI Triage.",
    ],
    estimatedPriceRange: "₹2,400 – ₹12,500 ($30 – $150 USD)",
  },
];

export const INITIAL_VITAL_LOGS: VitalLogEntry[] = [
  {
    id: "vlog-1",
    machineId: "mm-bp-monitor",
    machineName: "Digital Blood Pressure (BP) Monitor",
    readingDisplay: "118 / 76 mmHg",
    status: "Normal",
    guidance: "Optimal resting blood pressure within AHA normal range.",
    recordedAt: "Today · 08:15 AM",
  },
  {
    id: "vlog-2",
    machineId: "mm-pulse-oximeter",
    machineName: "Fingertip Pulse Oximeter (SpO2 & Heart Rate)",
    readingDisplay: "98% SpO2 · 72 BPM",
    status: "Normal",
    guidance: "Healthy arterial oxygen saturation and resting pulse.",
    recordedAt: "Today · 08:17 AM",
  },
];

export const INITIAL_HOSPITAL_MEDS_MACHINES_STOCK: ClinicalInventoryItem[] = [
  // Category 1: Essential Medicines & Syrups
  {
    id: "hm-paracetamol-syrup",
    category: "medicines_syrups",
    name: "Paracetamol Oral Suspension 250mg/5mL",
    specification: "100 mL bottles with calibrated 5 mL oral syringes",
    wardLocation: "Pediatric & ER Pharmacy Bay A1",
    totalStock: 120,
    assignedUnits: 42,
    lowStockThreshold: 25,
    lastAudited: "Today · 08:00",
  },
  {
    id: "hm-ors-sachets",
    category: "medicines_syrups",
    name: "WHO ORS Hydration Solution Packs",
    specification: "Low-osmolarity 20.5 g sachets (1 L reconstitution)",
    wardLocation: "Triage Hydration Station B2",
    totalStock: 240,
    assignedUnits: 95,
    lowStockThreshold: 40,
    lastAudited: "Today · 08:15",
  },
  {
    id: "hm-antacid-gel",
    category: "medicines_syrups",
    name: "Antacid Gel Suspension (200 mL)",
    specification: "Mint-free clinical suspension with 10 mL dosing cup",
    wardLocation: "General Medicine Pharmacy A3",
    totalStock: 68,
    assignedUnits: 56,
    lowStockThreshold: 15,
    lastAudited: "Today · 07:45",
  },
  {
    id: "hm-salbutamol-respules",
    category: "medicines_syrups",
    name: "Salbutamol Nebulizer Respules 2.5mg/2.5mL",
    specification: "Unit-dose respiratory bronchodilator vials",
    wardLocation: "Respiratory & ER Bay C1",
    totalStock: 90,
    assignedUnits: 34,
    lowStockThreshold: 20,
    lastAudited: "Today · 08:30",
  },
  // Category 2: 5 Medical Monitoring Machines
  {
    id: "hm-bp-monitor",
    category: "medical_machines",
    name: "Digital Blood Pressure (BP) Monitor",
    specification: "Upper-arm oscillometric cuff with voice readout",
    wardLocation: "ER Triage & General Ward",
    totalStock: 28,
    assignedUnits: 19,
    lowStockThreshold: 6,
    guideId: "bp-monitor",
    lastAudited: "Today · 08:40",
  },
  {
    id: "hm-pulse-oximeter",
    category: "medical_machines",
    name: "Fingertip Pulse Oximeter (SpO2 & Heart Rate)",
    specification: "Clinical dual-wavelength OLED plethysmograph",
    wardLocation: "Triage Desk & Respiratory ICU",
    totalStock: 42,
    assignedUnits: 34,
    lowStockThreshold: 8,
    guideId: "pulse-oximeter",
    lastAudited: "Today · 08:45",
  },
  {
    id: "hm-glucometer",
    category: "medical_machines",
    name: "Blood Glucose Monitor (Glucometer)",
    specification: "5-second point-of-care capillary kit + strips",
    wardLocation: "Endocrinology & ER Bay",
    totalStock: 22,
    assignedUnits: 18,
    lowStockThreshold: 5,
    guideId: "glucometer",
    lastAudited: "Today · 08:20",
  },
  {
    id: "hm-ir-thermometer",
    category: "medical_machines",
    name: "Digital / Infrared Thermometer",
    specification: "1-second non-contact fever triage scanner",
    wardLocation: "Main Intake & Pediatric Wing",
    totalStock: 35,
    assignedUnits: 21,
    lowStockThreshold: 7,
    guideId: "ir-thermometer",
    lastAudited: "Today · 08:10",
  },
  {
    id: "hm-nebulizer-ecg",
    category: "medical_machines",
    name: "Portable Nebulizer & Compact ECG Monitor",
    specification: "Ultrasonic mesh nebulizer + 30s single-lead ECG",
    wardLocation: "Pulmonary & Cardiac Telemetry",
    totalStock: 14,
    assignedUnits: 11,
    lowStockThreshold: 4,
    guideId: "nebulizer-ecg",
    lastAudited: "Today · 07:55",
  },
];

export function calculateSyrupGauge(
  doseMl: number,
  maxScaleMl = 10
): SyrupGaugeMetrics {
  const safeMax = Math.max(5, maxScaleMl);
  const clampedDose = Math.max(0.5, Math.min(safeMax, Number(doseMl) || 5));
  const fillPercent = Math.round((clampedDose / safeMax) * 100);
  const tspValue = Number((clampedDose / 5).toFixed(2));
  const teaspoonConversion =
    clampedDose === 5
      ? "5 mL = 1 tsp · WHO calibrated oral syringe"
      : `${clampedDose} mL = ${tspValue} tsp (5 mL = 1 tsp)`;
  return {
    doseMl: clampedDose,
    maxScaleMl: safeMax,
    fillPercent,
    teaspoonConversion,
    ticks: [2.5, 5, 7.5, 10],
    safetyReminder: WHO_SYRUP_SAFETY_REMINDER,
  };
}

export function evaluateVitalReading(
  machineId: string,
  primaryRaw: string,
  secondaryRaw?: string
): {
  valid: boolean;
  status: "Normal" | "Elevated" | "Critical";
  readingDisplay: string;
  guidance: string;
} {
  const p = Number(primaryRaw);
  const s = secondaryRaw !== undefined && secondaryRaw.trim() !== "" ? Number(secondaryRaw) : NaN;

  if (!Number.isFinite(p) || p <= 0) {
    return {
      valid: false,
      status: "Normal",
      readingDisplay: "",
      guidance: "Enter a valid numeric reading to log vitals.",
    };
  }

  if (machineId === "mm-bp-monitor") {
    const dia = Number.isFinite(s) && s > 0 ? s : 76;
    const display = `${Math.round(p)} / ${Math.round(dia)} mmHg`;
    if (p >= 180 || dia >= 120 || p < 85 || dia < 55) {
      return {
        valid: true,
        status: "Critical",
        readingDisplay: display,
        guidance:
          "Critical blood pressure range detected. Sit calmly, recheck in 5 minutes, and contact emergency care or AI Triage immediately if symptomatic.",
      };
    }
    if (p >= 130 || dia >= 85) {
      return {
        valid: true,
        status: "Elevated",
        readingDisplay: display,
        guidance:
          "Elevated blood pressure (AHA Stage 1/2). Track morning & evening logs and review with your physician.",
      };
    }
    return {
      valid: true,
      status: "Normal",
      readingDisplay: display,
      guidance: "Healthy blood pressure within AHA target range.",
    };
  }

  if (machineId === "mm-pulse-oximeter") {
    const pr = Number.isFinite(s) && s > 0 ? Math.round(s) : 72;
    const display = `${Math.round(p)}% SpO2 · ${pr} BPM`;
    if (p < 92 || pr > 125 || pr < 45) {
      return {
        valid: true,
        status: "Critical",
        readingDisplay: display,
        guidance:
          "Low oxygen saturation (<92% SpO2) or critical heart rate. Seek urgent medical attention immediately.",
      };
    }
    if (p < 95 || pr > 100) {
      return {
        valid: true,
        status: "Elevated",
        readingDisplay: display,
        guidance:
          "Borderline oxygen saturation or elevated resting pulse. Rest upright, breathe steadily, and re-measure in 3 minutes.",
      };
    }
    return {
      valid: true,
      status: "Normal",
      readingDisplay: display,
      guidance: "Normal arterial blood oxygen saturation and pulse.",
    };
  }

  if (machineId === "mm-glucometer") {
    const display = `${Math.round(p)} mg/dL`;
    if (p < 70 || p >= 250) {
      return {
        valid: true,
        status: "Critical",
        readingDisplay: display,
        guidance:
          p < 70
            ? "Hypoglycemia alert (<70 mg/dL). Consume 15g fast-acting glucose and recheck in 15 minutes."
            : "Severe hyperglycemia (>=250 mg/dL). Hydrate and contact your clinician promptly.",
      };
    }
    if (p > 140) {
      return {
        valid: true,
        status: "Elevated",
        readingDisplay: display,
        guidance:
          "Above fasting target (>140 mg/dL). Note meal timing and discuss trends with your doctor.",
      };
    }
    return {
      valid: true,
      status: "Normal",
      readingDisplay: display,
      guidance: "Blood glucose is within safe clinical range.",
    };
  }

  if (machineId === "mm-thermometer") {
    const display = `${p.toFixed(1)}°F`;
    if (p >= 103.0 || p < 95.0) {
      return {
        valid: true,
        status: "Critical",
        readingDisplay: display,
        guidance:
          "High fever (>=103°F) or hypothermia (<95°F) alert. Seek prompt medical evaluation.",
      };
    }
    if (p >= 100.4) {
      return {
        valid: true,
        status: "Elevated",
        readingDisplay: display,
        guidance:
          "Fever detected (>=100.4°F). Maintain ORS hydration and follow calibrated mL antipyretic dosing.",
      };
    }
    return {
      valid: true,
      status: "Normal",
      readingDisplay: display,
      guidance: "Normal core body temperature.",
    };
  }

  // Portable Nebulizer & Compact ECG Monitor
  const display = `${Math.round(p)} BPM · Compact ECG`;
  if (p < 48 || p > 130) {
    return {
      valid: true,
      status: "Critical",
      readingDisplay: display,
      guidance:
        "Critical heart rhythm rate detected on ECG. Rest immediately and trigger urgent clinical review.",
    };
  }
  if (p > 100 || p < 55) {
    return {
      valid: true,
      status: "Elevated",
      readingDisplay: display,
      guidance:
        "Slightly outside standard 60–100 BPM resting sinus rhythm. Repeat a 30-second resting strip.",
    };
  }
  return {
    valid: true,
    status: "Normal",
    readingDisplay: display,
    guidance: "Normal Sinus Rhythm (NSR) rate recorded cleanly.",
  };
}

export function toggleMedicationTaken(
  items: DailyMedicationItem[],
  id: string
): DailyMedicationItem[] {
  return items.map((m) => (m.id === id ? { ...m, takenToday: !m.takenToday } : m));
}

export function addScheduledMedication(
  items: DailyMedicationItem[],
  input: {
    name: string;
    strength?: string;
    doseLabel: string;
    doseMl?: number;
    isLiquidSyrup: boolean;
    timeSlot: MedicationTimeSlot;
    purposeTag: string;
    timingInstruction: string;
  }
): DailyMedicationItem[] {
  const doseMl = input.isLiquidSyrup ? input.doseMl || 5 : undefined;
  const created: DailyMedicationItem = {
    id: `med-${Date.now()}`,
    name: input.name.trim(),
    strength: input.strength?.trim() || (input.isLiquidSyrup ? "Oral Liquid Suspension" : "Standard Dose"),
    doseLabel: input.doseLabel.trim(),
    doseMl,
    maxScaleMl: 10,
    isLiquidSyrup: input.isLiquidSyrup,
    timeSlot: input.timeSlot,
    purposeTag: input.purposeTag.trim() || "Daily Care",
    timingInstruction: input.timingInstruction.trim() || "After Food",
    takenToday: false,
    safetyNote: input.isLiquidSyrup
      ? WHO_SYRUP_SAFETY_REMINDER
      : "Follow prescribed schedule and check expiry date before use.",
    readAloudScript: `${input.timeSlot} dose: ${input.name.trim()}, ${input.doseLabel.trim()}, ${input.timingInstruction.trim()} for ${input.purposeTag.trim() || "daily care"}.`,
    photoUrl: getMedicinePhotoPath(`${input.name} ${input.purposeTag}`),
    photoAlt: `${input.name.trim()} clinical medicine photograph`,
  };
  return [created, ...items];
}

export function computeInventoryStatus(
  item: ClinicalInventoryItem
): { available: number; status: StockStatus } {
  const available = Math.max(0, item.totalStock - item.assignedUnits);
  const status: StockStatus =
    available <= 0
      ? "Out of Stock"
      : available <= item.lowStockThreshold
      ? "Low Stock"
      : "In Stock";
  return { available, status };
}

export function adjustClinicalInventoryStock(
  items: ClinicalInventoryItem[],
  id: string,
  delta: number
): ClinicalInventoryItem[] {
  return items.map((item) => {
    if (item.id !== id) return item;
    const nextTotal = Math.max(item.assignedUnits, item.totalStock + delta);
    return { ...item, totalStock: nextTotal, lastAudited: "Updated just now" };
  });
}

export function assignClinicalInventoryUnit(
  items: ClinicalInventoryItem[],
  id: string
): ClinicalInventoryItem[] {
  return items.map((item) => {
    if (item.id !== id) return item;
    if (item.totalStock - item.assignedUnits <= 0) return item;
    return {
      ...item,
      assignedUnits: item.assignedUnits + 1,
      lastAudited: "Assigned just now",
    };
  });
}

export function returnClinicalInventoryUnit(
  items: ClinicalInventoryItem[],
  id: string
): ClinicalInventoryItem[] {
  return items.map((item) => {
    if (item.id !== id) return item;
    if (item.assignedUnits <= 0) return item;
    return {
      ...item,
      assignedUnits: item.assignedUnits - 1,
      lastAudited: "Returned just now",
    };
  });
}

interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

export function loadDailyMedications(storage?: StorageLike | null): DailyMedicationItem[] {
  const store =
    storage !== undefined
      ? storage
      : typeof window !== "undefined"
      ? window.localStorage
      : null;
  if (!store) return INITIAL_DAILY_MEDICATIONS;
  try {
    const raw = store.getItem(DAILY_MEDS_STORAGE_KEY);
    if (!raw) return INITIAL_DAILY_MEDICATIONS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // fallback
  }
  return INITIAL_DAILY_MEDICATIONS;
}

export function saveDailyMedications(
  items: DailyMedicationItem[],
  storage?: StorageLike | null
): void {
  const store =
    storage !== undefined
      ? storage
      : typeof window !== "undefined"
      ? window.localStorage
      : null;
  if (!store) return;
  try {
    store.setItem(DAILY_MEDS_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

export function loadVitalLogs(storage?: StorageLike | null): VitalLogEntry[] {
  const store =
    storage !== undefined
      ? storage
      : typeof window !== "undefined"
      ? window.localStorage
      : null;
  if (!store) return INITIAL_VITAL_LOGS;
  try {
    const raw = store.getItem(VITAL_LOGS_STORAGE_KEY);
    if (!raw) return INITIAL_VITAL_LOGS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // fallback
  }
  return INITIAL_VITAL_LOGS;
}

export function saveVitalLogs(
  logs: VitalLogEntry[],
  storage?: StorageLike | null
): void {
  const store =
    storage !== undefined
      ? storage
      : typeof window !== "undefined"
      ? window.localStorage
      : null;
  if (!store) return;
  try {
    store.setItem(VITAL_LOGS_STORAGE_KEY, JSON.stringify(logs));
  } catch {
    // ignore
  }
}

export function loadHospitalMedsMachinesStock(
  storage?: StorageLike | null
): ClinicalInventoryItem[] {
  const store =
    storage !== undefined
      ? storage
      : typeof window !== "undefined"
      ? window.localStorage
      : null;
  if (!store) return INITIAL_HOSPITAL_MEDS_MACHINES_STOCK;
  try {
    const raw = store.getItem(HOSPITAL_MEDS_MACHINES_KEY);
    if (!raw) return INITIAL_HOSPITAL_MEDS_MACHINES_STOCK;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length >= 5) return parsed;
  } catch {
    // fallback
  }
  return INITIAL_HOSPITAL_MEDS_MACHINES_STOCK;
}

export function saveHospitalMedsMachinesStock(
  items: ClinicalInventoryItem[],
  storage?: StorageLike | null
): void {
  const store =
    storage !== undefined
      ? storage
      : typeof window !== "undefined"
      ? window.localStorage
      : null;
  if (!store) return;
  try {
    store.setItem(HOSPITAL_MEDS_MACHINES_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}
