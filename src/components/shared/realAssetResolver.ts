// Static Vite asset imports for all photorealistic local photography.
// Keeps pure src/lib/* modules Node/tsx-testable while ensuring Vite bundles
// every .jpg cleanly in both dev server and production builds.

import docAnanya from "../../assets/images/real_doctor_ananya_1795631303209.jpg";
import docVikram from "../../assets/images/real_doctor_vikram_1795631314750.jpg";
import docMeera from "../../assets/images/real_doctor_meera_1795631313607.jpg";
import docRohan from "../../assets/images/real_doctor_rohan_1795631315582.jpg";
import docKavitha from "../../assets/images/real_doctor_kavitha_1795631308074.jpg";
import docSiddharth from "../../assets/images/real_doctor_siddharth_1795631312259.jpg";
import docPriya from "../../assets/images/real_doctor_priya_1795631559886.jpg";
import docDeepa from "../../assets/images/real_doctor_deepa_1795631604875.jpg";

import hospGlassTower from "../../assets/images/real_hospital_glass_tower_1795631329596.jpg";
import hospTraumaWing from "../../assets/images/real_hospital_trauma_wing_1795631310006.jpg";
import hospCardiacCampus from "../../assets/images/real_hospital_cardiac_campus_1795631310816.jpg";
import hospMetroCenter from "../../assets/images/real_hospital_metro_center_1795631316990.jpg";
import hospGardenPavilion from "../../assets/images/real_hospital_garden_pavilion_1795631350279.jpg";
import hospResearchHub from "../../assets/images/real_hospital_research_hub_1795631330609.jpg";

import clinicalHeroCommand from "../../assets/images/hero_clinical_command_1795616132243.jpg";
import clinicalFamilyCare from "../../assets/images/clinical_family_care_1795616089372.jpg";
import portraitRecipientStudent from "../../assets/images/avatar_patient_default_1795616088150.jpg";
import portraitRecipientGrandfather from "../../assets/images/avatar_patient_male_1795617462037.jpg";

import devBpMonitor from "../../assets/images/real_device_bp_monitor_1795631315849.jpg";
import devPulseOximeter from "../../assets/images/real_device_pulse_oximeter_1795631323745.jpg";
import devGlucometer from "../../assets/images/real_device_glucometer_1795631325586.jpg";
import devThermometer from "../../assets/images/real_device_thermometer_1795631325516.jpg";
import devNebulizerEcg from "../../assets/images/real_device_nebulizer_ecg_1795631407549.jpg";

import medOralSyrup from "../../assets/images/real_medicine_oral_syrup_1795631320826.jpg";
import medOrsSachet from "../../assets/images/real_medicine_ors_sachet_1795631347948.jpg";
import medAntacidSyrup from "../../assets/images/real_medicine_antacid_syrup_1795631551404.jpg";

const REAL_ASSET_MAP: Record<string, string> = {
  // Real Human Doctors (8 unique clinical portraits)
  "/src/assets/images/real_doctor_ananya_1795631303209.jpg": docAnanya,
  "/src/assets/images/real_doctor_vikram_1795631314750.jpg": docVikram,
  "/src/assets/images/real_doctor_meera_1795631313607.jpg": docMeera,
  "/src/assets/images/real_doctor_rohan_1795631315582.jpg": docRohan,
  "/src/assets/images/real_doctor_kavitha_1795631308074.jpg": docKavitha,
  "/src/assets/images/real_doctor_siddharth_1795631312259.jpg": docSiddharth,
  "/src/assets/images/real_doctor_priya_1795631559886.jpg": docPriya,
  "/src/assets/images/real_doctor_deepa_1795631604875.jpg": docDeepa,

  // Real Unique Hospital Buildings (6 architecturally distinct facilities)
  "/src/assets/images/real_hospital_glass_tower_1795631329596.jpg": hospGlassTower,
  "/src/assets/images/real_hospital_trauma_wing_1795631310006.jpg": hospTraumaWing,
  "/src/assets/images/real_hospital_cardiac_campus_1795631310816.jpg": hospCardiacCampus,
  "/src/assets/images/real_hospital_metro_center_1795631316990.jpg": hospMetroCenter,
  "/src/assets/images/real_hospital_garden_pavilion_1795631350279.jpg": hospGardenPavilion,
  "/src/assets/images/real_hospital_research_hub_1795631330609.jpg": hospResearchHub,

  // Real Clinical Care & Recipient Story Portraits
  "/src/assets/images/hero_clinical_command_1795616132243.jpg": clinicalHeroCommand,
  "/src/assets/images/clinical_family_care_1795616089372.jpg": clinicalFamilyCare,
  "/src/assets/images/avatar_patient_default_1795616088150.jpg": portraitRecipientStudent,
  "/src/assets/images/avatar_patient_male_1795617462037.jpg": portraitRecipientGrandfather,

  // Real Medical Monitoring Machines (5 studio photographs)
  "/src/assets/images/real_device_bp_monitor_1795631315849.jpg": devBpMonitor,
  "/src/assets/images/real_device_pulse_oximeter_1795631323745.jpg": devPulseOximeter,
  "/src/assets/images/real_device_glucometer_1795631325586.jpg": devGlucometer,
  "/src/assets/images/real_device_thermometer_1795631325516.jpg": devThermometer,
  "/src/assets/images/real_device_nebulizer_ecg_1795631407549.jpg": devNebulizerEcg,

  // Real Medicines & Oral Syrups (3 studio photographs)
  "/src/assets/images/real_medicine_oral_syrup_1795631320826.jpg": medOralSyrup,
  "/src/assets/images/real_medicine_ors_sachet_1795631347948.jpg": medOrsSachet,
  "/src/assets/images/real_medicine_antacid_syrup_1795631551404.jpg": medAntacidSyrup,
};

export function resolveRealAssetUrl(pathOrUri?: string | null, fallback?: string): string {
  if (!pathOrUri) {
    return fallback || hospGlassTower;
  }
  if (REAL_ASSET_MAP[pathOrUri]) {
    return REAL_ASSET_MAP[pathOrUri];
  }
  return pathOrUri;
}

export const REAL_MEDICINE_PHOTOS = {
  oralSyrup: medOralSyrup,
  orsSachet: medOrsSachet,
  antacidSyrup: medAntacidSyrup,
};

export const REAL_DOCTOR_FALLBACK_PHOTO = docAnanya;
export const REAL_HOSPITAL_FALLBACK_PHOTO = hospGlassTower;
