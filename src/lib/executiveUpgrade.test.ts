import test from "node:test";
import assert from "node:assert/strict";
import {
  ANIMATED_AVATARS,
  buildAnimatedAvatarRef,
  getAnimatedAvatarById,
  isAnimatedAvatarRef,
  loadSelectedAvatarId,
  parseAnimatedAvatarId,
  saveSelectedAvatarId,
} from "./animatedAvatars";
import {
  HOSPITAL_FACILITY_GALLERY,
  HOSPITAL_INTERIOR_VISUALS,
  getHospitalFacilityVisual,
  getHospitalFallbackVisual,
  getHospitalPhotoForTab,
} from "./hospitalImages";
import {
  CLINICAL_STANDARDS_ATTRIBUTION,
  INITIAL_DAILY_MEDICATIONS,
  INITIAL_HOSPITAL_MEDS_MACHINES_STOCK,
  INITIAL_VITAL_LOGS,
  MEDICAL_MONITORING_MACHINES,
  adjustClinicalInventoryStock,
  assignClinicalInventoryUnit,
  calculateSyrupGauge,
  evaluateVitalReading,
  returnClinicalInventoryUnit,
} from "./medicinesAndMachinesLogic";
import {
  buildLocalSyncUser,
  getLocalSyncRouteForRole,
  isUnauthorizedDomainError,
} from "./localSyncAuth";
import { inferClinicalSceneType } from "./speechNarration";
import {
  PREDEFINED_AWARENESS_VIDEOS,
  buildSafeYoutubeEmbedUrl,
  createAwarenessVideo,
  sanitizeYoutubeEmbedId,
} from "./awarenessVideoCatalog";
import {
  MANDATORY_PLEDGE_LEGAL_NOTICE,
  ORGAN_DONATION_FIVE_STEPS,
  ORGAN_DONATION_HELPLINES,
  ORGAN_GRATITUDE_EMBED_ID,
  ORGAN_GRATITUDE_EMBED_URL,
  ORGAN_GRATITUDE_STORIES,
  ORGAN_IMPACT_HEADLINE,
  generatePledgeCertificateSvg,
} from "./organCertificateLogic";

import { generate500Doctors, generate500Hospitals } from "./dataGenerator";
import { INITIAL_DOCTORS } from "./mockData";

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => (map.has(k) ? map.get(k)! : null),
    setItem: (k: string, v: string) => {
      map.set(k, v);
    },
  };
}

test("Animated Avatars catalog offers 8 unique avatars and persists selection cleanly", () => {
  assert.equal(ANIMATED_AVATARS.length, 8);
  const ids = new Set(ANIMATED_AVATARS.map((a) => a.id));
  assert.equal(ids.size, 8);
  assert.ok(ANIMATED_AVATARS.some((a) => a.name === "Pulse Guardian"));
  assert.ok(ANIMATED_AVATARS.some((a) => a.name === "Cyber Medic"));
  assert.ok(ANIMATED_AVATARS.some((a) => a.name === "Nova Responder"));

  const ref = buildAnimatedAvatarRef("nova-responder");
  assert.equal(isAnimatedAvatarRef(ref), true);
  assert.equal(parseAnimatedAvatarId(ref), "nova-responder");
  assert.equal(getAnimatedAvatarById("cyber-medic").name, "Cyber Medic");

  const storage = createMemoryStorage();
  saveSelectedAvatarId("solaris", null, storage);
  assert.equal(loadSelectedAvatarId(null, storage), "solaris");
});

test("Hospital Facility Visuals assign 6 unique real architectural building photographs with real interior tabs and SVG fallback", () => {
  assert.equal(HOSPITAL_FACILITY_GALLERY.length, 6);
  const seenUris = new Set<string>();
  for (let i = 0; i < 6; i++) {
    const spec = getHospitalFacilityVisual(`hosp-${i + 1}`, i);
    assert.ok(spec.dataUri.startsWith("/src/assets/images/real_hospital_"));
    assert.ok(spec.dataUri.endsWith(".jpg"));
    seenUris.add(spec.dataUri);
  }
  assert.equal(seenUris.size, 6);

  assert.ok(HOSPITAL_INTERIOR_VISUALS.interior_icu.endsWith(".jpg"));
  assert.ok(HOSPITAL_INTERIOR_VISUALS.er_bay.endsWith(".jpg"));
  assert.equal(
    getHospitalPhotoForTab("hosp-3", "interior_ward"),
    HOSPITAL_INTERIOR_VISUALS.interior_ward
  );
  assert.ok(getHospitalFallbackVisual().startsWith("data:image/svg+xml"));
});

test("Medicines & Machines separates Category 1 (4-slot Daily Meds + WHO mL Syrup Gauge) and Category 2 (5 Medical Machines)", () => {
  assert.equal(INITIAL_DAILY_MEDICATIONS.length, 4);
  const slots = new Set(INITIAL_DAILY_MEDICATIONS.map((m) => m.timeSlot));
  assert.deepEqual(
    ["Morning", "Afternoon", "Evening", "Night"].every((s) => slots.has(s as any)),
    true
  );
  assert.ok(
    INITIAL_DAILY_MEDICATIONS.some((m) =>
      m.name.includes("Paracetamol Oral Suspension")
    )
  );
  assert.ok(INITIAL_DAILY_MEDICATIONS.some((m) => m.name.includes("ORS")));
  assert.ok(INITIAL_DAILY_MEDICATIONS.some((m) => m.name.includes("Antacid")));
  assert.ok(
    INITIAL_DAILY_MEDICATIONS.every(
      (m) =>
        Boolean(m.photoUrl) &&
        m.photoUrl!.startsWith("/src/assets/images/real_medicine_") &&
        m.photoUrl!.endsWith(".jpg")
    )
  );

  const gauge = calculateSyrupGauge(5);
  assert.equal(gauge.doseMl, 5);
  assert.equal(gauge.fillPercent, 50);
  assert.ok(gauge.teaspoonConversion.includes("5 mL = 1 tsp"));

  assert.equal(MEDICAL_MONITORING_MACHINES.length, 5);
  assert.equal(INITIAL_VITAL_LOGS.length, 2);
  assert.equal(CLINICAL_STANDARDS_ATTRIBUTION.length, 4);

  assert.equal(evaluateVitalReading("mm-bp-monitor", "118", "76").status, "Normal");
  assert.equal(evaluateVitalReading("mm-bp-monitor", "145", "92").status, "Elevated");
  assert.equal(evaluateVitalReading("mm-bp-monitor", "185", "122").status, "Critical");
  assert.equal(evaluateVitalReading("mm-pulse-oximeter", "98", "72").status, "Normal");
  assert.equal(evaluateVitalReading("mm-pulse-oximeter", "88", "105").status, "Critical");
  assert.equal(evaluateVitalReading("mm-glucometer", "265").status, "Critical");
  assert.equal(evaluateVitalReading("mm-thermometer", "98.4").status, "Normal");
  assert.equal(evaluateVitalReading("mm-thermometer", "103.5").status, "Critical");

  // Hospital unified Medicines & Machines stock math
  const medsStock = INITIAL_HOSPITAL_MEDS_MACHINES_STOCK.filter(
    (i) => i.category === "medicines_syrups"
  );
  const machinesStock = INITIAL_HOSPITAL_MEDS_MACHINES_STOCK.filter(
    (i) => i.category === "medical_machines"
  );
  assert.ok(medsStock.length >= 3);
  assert.equal(machinesStock.length, 5);

  const firstMachine = machinesStock[0];
  const assigned = assignClinicalInventoryUnit(
    INITIAL_HOSPITAL_MEDS_MACHINES_STOCK,
    firstMachine.id
  );
  assert.equal(
    assigned.find((x) => x.id === firstMachine.id)!.assignedUnits,
    firstMachine.assignedUnits + 1
  );
  const returned = returnClinicalInventoryUnit(assigned, firstMachine.id);
  assert.equal(
    returned.find((x) => x.id === firstMachine.id)!.assignedUnits,
    firstMachine.assignedUnits
  );
  const restocked = adjustClinicalInventoryStock(returned, firstMachine.id, 4);
  assert.equal(
    restocked.find((x) => x.id === firstMachine.id)!.totalStock,
    firstMachine.totalStock + 4
  );
});

test("Local Sync Auth detects auth/unauthorized-domain and routes all 3 roles cleanly", () => {
  assert.equal(
    isUnauthorizedDomainError({
      code: "auth/unauthorized-domain",
      message: "Firebase: Error (auth/unauthorized-domain).",
    }),
    true
  );
  assert.equal(
    isUnauthorizedDomainError(
      new Error("Firebase: Error (auth/unauthorized-domain).")
    ),
    true
  );
  assert.equal(isUnauthorizedDomainError(new Error("wrong-password")), false);

  const user = buildLocalSyncUser("patient", "demo@carepreempt.in");
  assert.equal(user.role, "patient");
  assert.ok(user.created_at.length > 10);
  assert.equal(getLocalSyncRouteForRole("patient"), "/patient");
  assert.equal(getLocalSyncRouteForRole("hospital"), "/hospital");
  assert.equal(getLocalSyncRouteForRole("admin"), "/admin");
});

test("Realistic Hospitals and Doctor Profiles use authentic names and zero external stock URLs", () => {
  const hospitals = generate500Hospitals();
  assert.ok(hospitals.length >= 500);
  const first24 = hospitals.slice(0, 24);
  assert.ok(
    first24.every((h) => !h.name.includes("Branch 1") && !h.address.includes("Metro Road")),
    "Top 24 flagship hospitals must use authentic names and real street addresses"
  );
  const uniqueFirst6Photos = new Set(
    hospitals.slice(0, 6).map((h) => h.photos?.exterior)
  );
  assert.equal(uniqueFirst6Photos.size, 6);
  assert.ok(
    hospitals.slice(0, 6).every((h) => h.photos?.exterior.startsWith("/src/assets/images/real_hospital_"))
  );

  assert.ok(INITIAL_DOCTORS.length >= 12);
  assert.ok(INITIAL_DOCTORS.some((d) => d.name.includes("Dr. Ananya Rao")));
  assert.ok(INITIAL_DOCTORS.some((d) => d.name.includes("Dr. Vikramaditya Nair")));
  assert.ok(INITIAL_DOCTORS.some((d) => d.name.includes("Dr. Meera Krishnan")));
  const uniqueFirst6Doctors = new Set(
    INITIAL_DOCTORS.slice(0, 6).map((d) => d.photo_url)
  );
  assert.equal(uniqueFirst6Doctors.size, 6);
  assert.ok(
    INITIAL_DOCTORS.every(
      (d) =>
        Boolean(d.photo_url) &&
        d.photo_url!.startsWith("/src/assets/images/real_doctor_") &&
        d.photo_url!.endsWith(".jpg") &&
        !d.photo_url!.includes("unsplash.com") &&
        !d.photo_url!.includes("dicebear.com")
    )
  );

  const doctors500 = generate500Doctors();
  assert.ok(doctors500.length >= 500);
  assert.ok(
    doctors500
      .slice(0, 24)
      .every(
        (d) =>
          d.photo_url?.startsWith("/src/assets/images/real_doctor_") &&
          d.photo_url?.endsWith(".jpg")
      )
  );
});

test("Awareness catalog includes Syrup mL Dosing & Home BP Cuff videos with DO THIS / AVOID cues on every step", () => {
  const syrupVid = PREDEFINED_AWARENESS_VIDEOS.find(
    (v) => v.id === "vid-safe-syrup-ml-dosing"
  );
  assert.ok(syrupVid, "Expected Safe Liquid Oral Syrup mL Dosing video in catalog");
  assert.equal(inferClinicalSceneType(syrupVid!), "syrup_dosing");

  const bpVid = PREDEFINED_AWARENESS_VIDEOS.find(
    (v) => v.id === "vid-home-bp-cuff-guide"
  );
  assert.ok(bpVid, "Expected Home BP Cuff Measurement video in catalog");
  assert.equal(inferClinicalSceneType(bpVid!), "vitals_bp");

  assert.ok(
    PREDEFINED_AWARENESS_VIDEOS.every((v) => Boolean(v.clinicalInstructor)),
    "Every predefined awareness video must list a verified clinical instructor"
  );
  assert.ok(
    PREDEFINED_AWARENESS_VIDEOS.every((v) =>
      v.chapters.every((ch) => ch.doAction.length > 8 && ch.avoidAction.length > 8)
    ),
    "Every chapter must define clear DO THIS and AVOID callouts"
  );
});

test("Awareness Video Library includes all 6 verified inline youtube-nocookie embeds with zero external watch links", () => {
  const requiredEmbeds = [
    "hblmFtbyYKQ", // Hands-Only CPR in 90 Seconds (AHA)
    "MkTZlRyXQiY", // Adult Choking First Aid (First Aid for Life)
    "YPvhvKnzZW0", // Liquid Syrup Oral Syringe mL (SPM Medicare)
    "_Q2KWJuV-70", // Blood Pressure at Home (AMA)
    "HYkHEVRzdTw", // AI Smart Vision Glasses (Envision)
    "Zsu6hNdITak", // Organ Donor & Recipient Gratitude Story (Penn Medicine)
  ];

  for (const id of requiredEmbeds) {
    const found = PREDEFINED_AWARENESS_VIDEOS.find((v) => v.youtubeEmbedId === id);
    assert.ok(found, `Expected predefined awareness video with embedId ${id}`);
    const url = buildSafeYoutubeEmbedUrl(found!.youtubeEmbedId);
    assert.equal(
      url,
      `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1`
    );
  }

  assert.equal(sanitizeYoutubeEmbedId("hblmFtbyYKQ"), "hblmFtbyYKQ");
  assert.equal(
    sanitizeYoutubeEmbedId("https://www.youtube.com/watch?v=MkTZlRyXQiY"),
    "MkTZlRyXQiY"
  );
  assert.equal(sanitizeYoutubeEmbedId("invalid"), "");

  const adminCreated = createAwarenessVideo({
    title: "Hospital Mobility Aid Orientation",
    category: "Assistive Technology Guides",
    description: "Safe daily setup guide.",
    durationSec: 180,
    medicalSource: "Care Preempt Board",
    languages: ["en", "hi"],
    youtubeEmbedId: "hblmFtbyYKQ",
  });
  assert.equal(adminCreated.youtubeEmbedId, "hblmFtbyYKQ");
});

test("Organ Donation Gratitude section, 5-step NOTTO/THOA process, helplines, and official landscape Pledge Certificate SVG work accurately", () => {
  assert.ok(ORGAN_IMPACT_HEADLINE.includes("8 Lives"));
  assert.ok(ORGAN_IMPACT_HEADLINE.includes("50+"));
  assert.equal(
    ORGAN_GRATITUDE_EMBED_URL,
    `https://www.youtube-nocookie.com/embed/${ORGAN_GRATITUDE_EMBED_ID}?rel=0&modestbranding=1&playsinline=1`
  );
  assert.equal(ORGAN_GRATITUDE_STORIES.length, 3);
  assert.ok(
    ORGAN_GRATITUDE_STORIES.every(
      (s) => s.photoUrl.startsWith("/src/assets/images/") && s.photoUrl.endsWith(".jpg")
    )
  );

  assert.equal(ORGAN_DONATION_FIVE_STEPS.length, 5);
  assert.ok(ORGAN_DONATION_FIVE_STEPS[0].description.includes("Form 7"));
  assert.ok(ORGAN_DONATION_FIVE_STEPS[4].description.includes("NOTTO/SOTTO/ROTTO"));

  assert.ok(ORGAN_DONATION_HELPLINES.some((h) => h.phone === "1800-11-4770"));
  assert.ok(ORGAN_DONATION_HELPLINES.some((h) => h.phone === "1800-103-7100"));

  const svg = generatePledgeCertificateSvg({
    holderName: "Ananya Sharma",
    age: 34,
    bloodGroup: "B+",
    witnessName: "Rohan Sharma",
    pledge: {
      isDonor: true,
      donateAll: true,
      selectedOrgans: ["Heart", "Kidneys", "Liver", "Corneas"],
      nextOfKinName: "Rohan Sharma",
      nextOfKinRelation: "Spouse",
      nextOfKinPhone: "+91 98490 22334",
      nextOfKinInformed: true,
      pledgeId: "CP-OD-2026-8821",
      pledgedAt: "2026-10-28T10:00:00.000Z",
      updatedAt: "2026-10-28T10:00:00.000Z",
      consentAcknowledged: true,
    },
  });

  assert.ok(svg.includes("Certificate of Commitment &amp; Organ Donation Pledge"));
  assert.ok(svg.includes("Ananya Sharma"));
  assert.ok(svg.includes("34 Years"));
  assert.ok(svg.includes("B+"));
  assert.ok(svg.includes("CP-OD-2026-8821"));
  assert.ok(svg.includes("Rohan Sharma"));
  assert.ok(svg.includes("DONOR SIGNATURE"));
  assert.ok(svg.includes("WITNESS / NEXT-OF-KIN SIGNATURE"));
  assert.ok(svg.includes("SCAN · VERIFY ID"));
  assert.ok(svg.includes(MANDATORY_PLEDGE_LEGAL_NOTICE));
});
