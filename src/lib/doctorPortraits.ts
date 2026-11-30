/**
 * Real photorealistic clinical doctor portraits (local verified .jpg assets).
 * Maps every physician in the Doctors Directory, Hospital Command, Triage cards,
 * and Admin rosters to an authentic human doctor photograph matching gender and role.
 */

export interface RealDoctorPortraitSpec {
  id: string;
  gender: "female" | "male";
  photoPath: string;
  label: string;
}

export const REAL_DOCTOR_PORTRAITS: RealDoctorPortraitSpec[] = [
  {
    id: "real-doc-ananya",
    gender: "female",
    photoPath: "/src/assets/images/real_doctor_ananya_1795631303209.jpg",
    label: "Emergency Medicine specialist in clinical white coat",
  },
  {
    id: "real-doc-vikram",
    gender: "male",
    photoPath: "/src/assets/images/real_doctor_vikram_1795631314750.jpg",
    label: "Senior Interventional Cardiologist in white medical coat",
  },
  {
    id: "real-doc-meera",
    gender: "female",
    photoPath: "/src/assets/images/real_doctor_meera_1795631313607.jpg",
    label: "Trauma & Critical Care surgeon in navy scrubs and white coat",
  },
  {
    id: "real-doc-rohan",
    gender: "male",
    photoPath: "/src/assets/images/real_doctor_rohan_1795631315582.jpg",
    label: "Neurology & Stroke specialist in clinical consultation wing",
  },
  {
    id: "real-doc-kavitha",
    gender: "female",
    photoPath: "/src/assets/images/real_doctor_kavitha_1795631308074.jpg",
    label: "Pediatric Critical Care physician in hospital pediatric corridor",
  },
  {
    id: "real-doc-siddharth",
    gender: "male",
    photoPath: "/src/assets/images/real_doctor_siddharth_1795631312259.jpg",
    label: "Pulmonology & Critical Care specialist in ICU corridor",
  },
  {
    id: "real-doc-priya",
    gender: "female",
    photoPath: "/src/assets/images/real_doctor_priya_1795631559886.jpg",
    label: "Endocrinology & Diabetology consultant in sunlit clinic",
  },
  {
    id: "real-doc-deepa",
    gender: "female",
    photoPath: "/src/assets/images/real_doctor_deepa_1795631604875.jpg",
    label: "Nephrology & Transplant specialist in modern hospital wing",
  },
];

const FLAGSHIP_DOCTOR_PHOTO_MAP: Record<string, string> = {
  "doc-1": "/src/assets/images/real_doctor_ananya_1795631303209.jpg",
  "doc-2": "/src/assets/images/real_doctor_vikram_1795631314750.jpg",
  "doc-3": "/src/assets/images/real_doctor_meera_1795631313607.jpg",
  "doc-4": "/src/assets/images/real_doctor_rohan_1795631315582.jpg",
  "doc-5": "/src/assets/images/real_doctor_kavitha_1795631308074.jpg",
  "doc-6": "/src/assets/images/real_doctor_siddharth_1795631312259.jpg",
  "doc-7": "/src/assets/images/real_doctor_priya_1795631559886.jpg",
  "doc-8": "/src/assets/images/real_doctor_vikram_1795631314750.jpg",
  "doc-9": "/src/assets/images/real_doctor_deepa_1795631604875.jpg",
  "doc-10": "/src/assets/images/real_doctor_rohan_1795631315582.jpg",
  "doc-11": "/src/assets/images/real_doctor_kavitha_1795631308074.jpg",
  "doc-12": "/src/assets/images/real_doctor_siddharth_1795631312259.jpg",
};

const FEMALE_DOCTOR_PHOTOS = REAL_DOCTOR_PORTRAITS.filter(
  (p) => p.gender === "female"
).map((p) => p.photoPath);

const MALE_DOCTOR_PHOTOS = REAL_DOCTOR_PORTRAITS.filter(
  (p) => p.gender === "male"
).map((p) => p.photoPath);

const ALL_DOCTOR_PHOTOS = REAL_DOCTOR_PORTRAITS.map((p) => p.photoPath);

export function getDoctorPortraitByIndex(
  index: number,
  gender?: "female" | "male"
): string {
  const pool =
    gender === "female"
      ? FEMALE_DOCTOR_PHOTOS
      : gender === "male"
      ? MALE_DOCTOR_PHOTOS
      : ALL_DOCTOR_PHOTOS;
  return pool[Math.abs(index) % pool.length] || ALL_DOCTOR_PHOTOS[0];
}

export function getDoctorPortrait(
  idOrName: string,
  gender?: "female" | "male",
  indexHint?: number
): string {
  if (FLAGSHIP_DOCTOR_PHOTO_MAP[idOrName]) {
    return FLAGSHIP_DOCTOR_PHOTO_MAP[idOrName];
  }
  if (typeof indexHint === "number" && indexHint >= 0) {
    return getDoctorPortraitByIndex(indexHint, gender);
  }
  let hash = 0;
  for (let i = 0; i < idOrName.length; i++) {
    hash = (hash * 31 + idOrName.charCodeAt(i)) >>> 0;
  }
  return getDoctorPortraitByIndex(hash, gender);
}

export const DOCTOR_PORTRAIT_COUNT = REAL_DOCTOR_PORTRAITS.length;
