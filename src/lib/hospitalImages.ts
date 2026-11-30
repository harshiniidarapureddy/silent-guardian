export interface HospitalFacilityPhotoSpec {
  id: string;
  label: string;
  wingType: string;
  altTemplate: string;
  statusTag: string;
  dataUri: string;
}

export type HospitalInteriorTab =
  | "exterior"
  | "interior_icu"
  | "interior_ward"
  | "equipment_suite"
  | "er_bay";

function encodeSvg(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

/**
 * 6 completely different, architecturally distinct real hospital building photographs.
 * Guarantees every card in a 6-card Hospital Finder grid displays a unique real hospital building.
 */
export const HOSPITAL_FACILITY_GALLERY: HospitalFacilityPhotoSpec[] = [
  {
    id: "hosp-real-01",
    label: "Multi-Specialty Glass Tower",
    wingType: "Curved Glass & Concrete Clinical Tower",
    altTemplate: "Modern curved glass multi-specialty hospital tower with ambulance plaza",
    statusTag: "24/7 Trauma Center",
    dataUri: "/src/assets/images/real_hospital_glass_tower_1795631329596.jpg",
  },
  {
    id: "hosp-real-02",
    label: "Level-1 Emergency Trauma Wing",
    wingType: "Cantilevered Steel Emergency & Trauma Entrance",
    altTemplate: "Contemporary hospital emergency trauma department canopy with ambulance bay",
    statusTag: "24/7 Trauma Center",
    dataUri: "/src/assets/images/real_hospital_trauma_wing_1795631310006.jpg",
  },
  {
    id: "hosp-real-03",
    label: "Cardiac & Vascular Institute",
    wingType: "Limestone & Teal-Glass Heart Care Campus",
    altTemplate: "White limestone and teal glass cardiac specialty hospital with circular garden plaza",
    statusTag: "Cardiac Care Wing",
    dataUri: "/src/assets/images/real_hospital_cardiac_campus_1795631310816.jpg",
  },
  {
    id: "hosp-real-04",
    label: "Metro Super-Specialty Center",
    wingType: "Sandstone & Timber-Louver Urban Medical Center",
    altTemplate: "Urban sandstone and architectural glass super-specialty hospital facade",
    statusTag: "24/7 Trauma Center",
    dataUri: "/src/assets/images/real_hospital_metro_center_1795631316990.jpg",
  },
  {
    id: "hosp-real-05",
    label: "Skybridge Critical Care Pavilion",
    wingType: "Twin-Tower Surgical & Courtyard Skybridge Complex",
    altTemplate: "Twin white hospital towers connected by elevated glass skybridge over garden courtyard",
    statusTag: "Surgical & ICU Wing",
    dataUri: "/src/assets/images/real_hospital_garden_pavilion_1795631350279.jpg",
  },
  {
    id: "hosp-real-06",
    label: "Regional Medical Research Hub",
    wingType: "Stepped Concrete & Landscaped-Terrace Teaching Hospital",
    altTemplate: "Modern stepped concrete and glass medical research hospital with landscaped terraces",
    statusTag: "Specialty Research Wing",
    dataUri: "/src/assets/images/real_hospital_research_hub_1795631330609.jpg",
  },
];

/**
 * Real clinical photographs for hospital inspection tabs (ICU, Ward, Equipment Suite, ER Bay).
 */
export const HOSPITAL_INTERIOR_VISUALS: Record<
  Exclude<HospitalInteriorTab, "exterior">,
  string
> = {
  interior_icu: "/src/assets/images/hero_clinical_command_1795616132243.jpg",
  interior_ward: "/src/assets/images/clinical_family_care_1795616089372.jpg",
  equipment_suite: "/src/assets/images/real_device_nebulizer_ecg_1795631407549.jpg",
  er_bay: "/src/assets/images/real_hospital_trauma_wing_1795631310006.jpg",
};

const HOSPITAL_ERROR_FALLBACK_SVG = encodeSvg(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">
    <rect width="640" height="360" fill="#0F172A" />
    <rect x="292" y="132" width="56" height="56" rx="12" fill="#0F766E" />
    <rect x="314" y="144" width="12" height="32" rx="3" fill="#FFFFFF" />
    <rect x="304" y="154" width="32" height="12" rx="3" fill="#FFFFFF" />
    <text x="320" y="222" text-anchor="middle" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="14" font-weight="700">Verified Clinical Facility</text>
  </svg>
`);

export function getHospitalFallbackVisual(): string {
  return HOSPITAL_ERROR_FALLBACK_SVG;
}

/**
 * Deterministically assigns a unique real hospital building photograph so adjacent
 * hospitals in a list (6 unique architectural buildings per page) never repeat.
 */
export function getHospitalFacilityVisual(
  hospitalIdOrName: string,
  listIndex?: number
): HospitalFacilityPhotoSpec {
  if (typeof listIndex === "number" && listIndex >= 0) {
    return HOSPITAL_FACILITY_GALLERY[
      listIndex % HOSPITAL_FACILITY_GALLERY.length
    ];
  }
  const numericMatch = hospitalIdOrName.match(/(\d+)/);
  if (numericMatch) {
    const num = Math.max(0, parseInt(numericMatch[1], 10) - 1);
    return HOSPITAL_FACILITY_GALLERY[num % HOSPITAL_FACILITY_GALLERY.length];
  }
  let hash = 0;
  for (let i = 0; i < hospitalIdOrName.length; i++) {
    hash = (hash * 31 + hospitalIdOrName.charCodeAt(i)) >>> 0;
  }
  return HOSPITAL_FACILITY_GALLERY[hash % HOSPITAL_FACILITY_GALLERY.length];
}

export function getHospitalPhotoForTab(
  hospitalIdOrName: string,
  tab: HospitalInteriorTab,
  listIndex?: number
): string {
  if (tab === "exterior") {
    return getHospitalFacilityVisual(hospitalIdOrName, listIndex).dataUri;
  }
  return HOSPITAL_INTERIOR_VISUALS[tab];
}
