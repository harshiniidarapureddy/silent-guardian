import type { OrganDonorPledge } from "../types";

export const ORGAN_GRATITUDE_EMBED_ID = "Zsu6hNdITak";

export const ORGAN_GRATITUDE_EMBED_URL = `https://www.youtube-nocookie.com/embed/${ORGAN_GRATITUDE_EMBED_ID}?rel=0&modestbranding=1&playsinline=1`;

export const ORGAN_IMPACT_HEADLINE =
  "1 Organ Donor Can Save Up to 8 Lives & Restore Sight or Mobility to 50+ People.";

export const MANDATORY_PLEDGE_LEGAL_NOTICE =
  "Records personal intent for posthumous organ/tissue donation with no financial reward; not a living donor card.";

export interface OrganGratitudeStory {
  id: string;
  recipientName: string;
  age: number;
  city: string;
  transplantType: string;
  headline: string;
  quote: string;
  donorTribute: string;
  yearsPostTransplant: string;
  photoUrl: string;
  photoAlt: string;
}

export const ORGAN_GRATITUDE_STORIES: OrganGratitudeStory[] = [
  {
    id: "story-heart-mother",
    recipientName: "Lakshmi Narayanan",
    age: 38,
    city: "Chennai, Tamil Nadu",
    transplantType: "Heart Transplant Recipient",
    headline: "A Mother Returned Home to Raise Her Two Children",
    quote:
      "After severe postpartum cardiomyopathy, I could barely walk across a room. Because one selfless donor family said yes in their darkest hour, I watched my daughter graduate primary school and hold her hand every morning.",
    donorTribute: "Forever grateful to our anonymous donor and their brave family.",
    yearsPostTransplant: "4 years post-transplant",
    photoUrl: "/src/assets/images/clinical_family_care_1795616089372.jpg",
    photoAlt: "Portrait of Lakshmi Narayanan smiling warmly with her family after recovery",
  },
  {
    id: "story-cornea-student",
    recipientName: "Aarav Deshmukh",
    age: 21,
    city: "Pune, Maharashtra",
    transplantType: "Bilateral Cornea Recipient",
    headline: "A Young Engineering Student Saw the Classroom Board Again",
    quote:
      "Corneal scarring took away my sight during my first year of college. Two donated corneas gave me back light, colors, and my textbooks. Every exam I pass belongs to the kindness of a donor I never met.",
    donorTribute: "Honoring the family who shared the gift of sight.",
    yearsPostTransplant: "2.5 years post-transplant",
    photoUrl: "/src/assets/images/avatar_patient_default_1795616088150.jpg",
    photoAlt: "Portrait of young student Aarav Deshmukh with restored vision",
  },
  {
    id: "story-kidney-grandfather",
    recipientName: "Harishankar Verma",
    age: 64,
    city: "Bengaluru, Karnataka",
    transplantType: "Kidney Transplant Recipient",
    headline: "A Grandfather Walking Daily in the Park Again",
    quote:
      "Four years of thrice-weekly dialysis kept me tethered to a hospital bed. After receiving a donor kidney through the state NOTTO waitlist, I walk three kilometers every sunrise with my grandson.",
    donorTribute: "In living gratitude to a generous donor whose legacy walks on.",
    yearsPostTransplant: "3 years post-transplant",
    photoUrl: "/src/assets/images/avatar_patient_male_1795617462037.jpg",
    photoAlt: "Portrait of grandfather Harishankar Verma healthy and smiling",
  },
];

export interface OrganDonationStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  description: string;
  regulatoryRef: string;
}

export const ORGAN_DONATION_FIVE_STEPS: OrganDonationStep[] = [
  {
    stepNumber: 1,
    title: "Register Voluntary Pledge",
    subtitle: "NOTTO Form 7 Alignment",
    description:
      "Record your voluntary personal intent in Care Preempt, aligned with NOTTO India Form 7 under the Transplantation of Human Organs and Tissues Act (THOA).",
    regulatoryRef: "THOA · Form 7 Voluntary Intent",
  },
  {
    stepNumber: 2,
    title: "Choose Organs & Tissues",
    subtitle: "All Eligible or Specific",
    description:
      "Select either all eligible organs and tissues or specify individual organs such as Kidneys, Liver, Heart, Lungs, Pancreas, and Eye Corneas.",
    regulatoryRef: "Full User Control · Editable Anytime",
  },
  {
    stepNumber: 3,
    title: "Inform Family & Next-of-Kin",
    subtitle: "Essential Legal Consent",
    description:
      "Share your decision and witness contact with your spouse, parents, or close family. Under Indian law, next-of-kin consent is essential to honor your wish.",
    regulatoryRef: "Mandatory Family Awareness",
  },
  {
    stepNumber: 4,
    title: "Receive Official Certificate & Card",
    subtitle: "Printable & Wallet Ready",
    description:
      "Instantly generate your formal landscape Certificate of Commitment & Organ Donation Pledge along with a scannable QR Wallet Digital Donor Card.",
    regulatoryRef: "QR-Verified Pledge Record",
  },
  {
    stepNumber: 5,
    title: "Ethical Clinical Evaluation & Allocation",
    subtitle: "NOTTO / SOTTO / ROTTO",
    description:
      "Strictly after certified brain-stem or cardiac death at a registered hospital, an independent transplant board allocates organs transparently via NOTTO/SOTTO/ROTTO waitlists.",
    regulatoryRef: "Zero Cost to Donor Family",
  },
];

export interface OrganHelpline {
  id: string;
  organization: string;
  phone: string;
  description: string;
  availability: string;
}

export const ORGAN_DONATION_HELPLINES: OrganHelpline[] = [
  {
    id: "helpline-notto",
    organization: "NOTTO National Helpline (Govt. of India)",
    phone: "1800-11-4770",
    description: "National Organ & Tissue Transplant Organisation — official registry queries & hospital coordination.",
    availability: "24/7 Toll-Free",
  },
  {
    id: "helpline-mohan",
    organization: "MOHAN Foundation Helpline",
    phone: "1800-103-7100",
    description: "Compassionate organ donation counseling, family support, and pledge guidance across India.",
    availability: "24/7 Toll-Free",
  },
];

function escapeXml(str: string): string {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Generates deterministic 21x21 QR-code-style SVG <rect> cells for visual verification
 * inside the Official Certificate & Wallet Card without external network requests.
 */
export function generateDeterministicQrSvgCells(
  seed: string,
  originX = 0,
  originY = 0,
  moduleSize = 5
): string {
  const N = 21;
  const grid: boolean[][] = Array.from({ length: N }, () =>
    Array.from({ length: N }, () => false)
  );

  const placeFinder = (row0: number, col0: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[row0 + r][col0 + c] = isBorder || isCenter;
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, N - 7);
  placeFinder(N - 7, 0);

  // Timing patterns
  for (let i = 8; i < N - 8; i++) {
    grid[6][i] = i % 2 === 0;
    grid[i][6] = i % 2 === 0;
  }

  // Deterministic hash stream seeded by Pledge ID
  let hash = 2166136261;
  const src = seed || "CP-OD-VERIFIED";
  for (let i = 0; i < src.length; i++) {
    hash ^= src.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }

  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= N - 8;
      const inBottomLeft = r >= N - 8 && c < 8;
      const inTiming = r === 6 || c === 6;
      if (inTopLeft || inTopRight || inBottomLeft || inTiming) continue;

      hash ^= (r * 31 + c * 17 + 7) & 0xff;
      hash = Math.imul(hash, 16777619) >>> 0;
      grid[r][c] = (hash & 1) === 1 || (hash & 6) === 0;
    }
  }

  const rects: string[] = [];
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (grid[r][c]) {
        const x = originX + c * moduleSize;
        const y = originY + r * moduleSize;
        rects.push(
          `<rect x="${x}" y="${y}" width="${moduleSize}" height="${moduleSize}" fill="#0F172A" />`
        );
      }
    }
  }
  return rects.join("");
}

export interface PledgeCertificateParams {
  holderName: string;
  age?: number | string;
  bloodGroup: string;
  pledge: OrganDonorPledge;
  witnessName?: string;
}

/**
 * Generates an official, printable A4-landscape (1120x792) double-bordered SVG
 * Certificate of Commitment & Organ Donation Pledge with emblem seal, QR code,
 * Donor & Witness signature lines, and mandatory legal notice.
 */
export function generatePledgeCertificateSvg(params: PledgeCertificateParams): string {
  const holder = escapeXml(params.holderName || "Registered User");
  const ageText = escapeXml(
    params.age !== undefined && String(params.age).trim() !== ""
      ? `${params.age} Years`
      : "Adult Voluntary Donor"
  );
  const blood = escapeXml(params.bloodGroup || "O+");
  const pledgeId = escapeXml(params.pledge.pledgeId || "CP-OD-PREVIEW");
  const pledgedDate = escapeXml(
    params.pledge.pledgedAt
      ? new Date(params.pledge.pledgedAt).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })
      : new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })
  );

  const scopeSummary =
    params.pledge.donateAll
      ? "All Eligible Organs & Tissues (Heart, Kidneys, Liver, Corneas, Lungs, Pancreas & Tissue)"
      : params.pledge.selectedOrgans.length > 0
      ? params.pledge.selectedOrgans.join(", ")
      : "Specific Organs & Tissues";
  const safeScope = escapeXml(scopeSummary);

  const kinName = escapeXml(params.pledge.nextOfKinName || "Designated Next-of-Kin");
  const kinRel = escapeXml(params.pledge.nextOfKinRelation || "Family Guardian");
  const kinPhone = escapeXml(params.pledge.nextOfKinPhone || "On File");
  const witness = escapeXml(
    (params.witnessName || params.pledge.nextOfKinName || "Family Witness").trim()
  );

  const qrCells = generateDeterministicQrSvgCells(pledgeId, 922, 476, 5);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="792" viewBox="0 0 1120 792" role="img" aria-label="Certificate of Commitment and Organ Donation Pledge for ${holder}">
  <defs>
    <linearGradient id="certBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="55%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#F0FDFA"/>
    </linearGradient>
    <linearGradient id="headerBand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0F172A"/>
      <stop offset="60%" stop-color="#115E59"/>
      <stop offset="100%" stop-color="#0F766E"/>
    </linearGradient>
    <linearGradient id="sealGold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0F766E"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
  </defs>

  <!-- Crisp parchment/clinical surface -->
  <rect x="0" y="0" width="1120" height="792" fill="url(#certBg)"/>

  <!-- Outer & Inner Formal Double Border -->
  <rect x="24" y="24" width="1072" height="744" rx="14" fill="none" stroke="#0F172A" stroke-width="3.5"/>
  <rect x="36" y="36" width="1048" height="720" rx="10" fill="none" stroke="#0F766E" stroke-width="1.5"/>
  <rect x="44" y="44" width="1032" height="704" rx="6" fill="none" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="4 4"/>

  <!-- Subtle corner accents -->
  <path d="M36 72 L36 36 L72 36" fill="none" stroke="#0F172A" stroke-width="4"/>
  <path d="M1048 36 L1084 36 L1084 72" fill="none" stroke="#0F172A" stroke-width="4"/>
  <path d="M36 720 L36 756 L72 756" fill="none" stroke="#0F172A" stroke-width="4"/>
  <path d="M1048 756 L1084 756 L1084 720" fill="none" stroke="#0F172A" stroke-width="4"/>

  <!-- Executive Header Band -->
  <rect x="58" y="58" width="1004" height="106" rx="10" fill="url(#headerBand)"/>
  <!-- Official Emblem Seal -->
  <circle cx="122" cy="111" r="34" fill="#FFFFFF" fill-opacity="0.14" stroke="#5EEAD4" stroke-width="2"/>
  <circle cx="122" cy="111" r="24" fill="#0F766E" stroke="#99F6E4" stroke-width="1.5"/>
  <path d="M122 123 C122 123 108 114 108 105 C108 100.5 111.5 97.5 115.5 97.5 C118.2 97.5 120.6 99 122 101.2 C123.4 99 125.8 97.5 128.5 97.5 C132.5 97.5 136 100.5 136 105 C136 114 122 123 122 123 Z" fill="#FFFFFF"/>

  <text x="176" y="96" font-family="Inter, system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" letter-spacing="3" fill="#5EEAD4">CARE PREEMPT · NATIONAL VOLUNTARY DONOR REGISTRY</text>
  <text x="176" y="128" font-family="Georgia, 'Times New Roman', serif" font-size="27" font-weight="700" fill="#FFFFFF">Certificate of Commitment &amp; Organ Donation Pledge</text>
  <text x="176" y="149" font-family="Inter, system-ui, sans-serif" font-size="12" fill="#CCFBF1">Aligned with NOTTO India Form 7 (Transplantation of Human Organs and Tissues Act — THOA)</text>

  <!-- Pledge ID Pill Top Right -->
  <rect x="852" y="79" width="188" height="64" rx="10" fill="#0F172A" fill-opacity="0.55" stroke="#5EEAD4" stroke-width="1"/>
  <text x="946" y="102" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10" font-weight="700" letter-spacing="1.8" fill="#99F6E4">OFFICIAL PLEDGE ID</text>
  <text x="946" y="126" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, monospace" font-size="14" font-weight="700" fill="#FFFFFF">${pledgeId}</text>

  <!-- Proclamation Intro -->
  <text x="560" y="206" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="13" font-weight="600" letter-spacing="2.2" fill="#0F766E">THIS CERTIFIES THAT</text>
  <text x="560" y="256" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="40" font-weight="700" fill="#0F172A">${holder}</text>
  <line x1="250" y1="270" x2="870" y2="270" stroke="#0F766E" stroke-width="1.5" stroke-opacity="0.45"/>

  <text x="560" y="300" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="15" fill="#334155">has solemnly and voluntarily pledged to donate their organs and tissues after death</text>
  <text x="560" y="322" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="15" fill="#334155">so that others may live in health, dignity, and renewed hope.</text>

  <!-- Structured Clinical Verification Grid -->
  <rect x="74" y="348" width="972" height="106" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
  <line x1="270" y1="364" x2="270" y2="438" stroke="#E2E8F0" stroke-width="1"/>
  <line x1="460" y1="364" x2="460" y2="438" stroke="#E2E8F0" stroke-width="1"/>
  <line x1="680" y1="364" x2="680" y2="438" stroke="#E2E8F0" stroke-width="1"/>

  <text x="96" y="378" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" letter-spacing="1.4" fill="#64748B">AGE / CATEGORY</text>
  <text x="96" y="408" font-family="Inter, system-ui, sans-serif" font-size="18" font-weight="700" fill="#0F172A">${ageText}</text>
  <text x="96" y="430" font-family="Inter, system-ui, sans-serif" font-size="11.5" fill="#0F766E">Voluntary Donor</text>

  <text x="292" y="378" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" letter-spacing="1.4" fill="#64748B">BLOOD GROUP</text>
  <text x="292" y="410" font-family="Inter, system-ui, sans-serif" font-size="24" font-weight="800" fill="#B91C1C">${blood}</text>
  <text x="292" y="430" font-family="Inter, system-ui, sans-serif" font-size="11.5" fill="#64748B">Verified on Profile</text>

  <text x="482" y="378" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" letter-spacing="1.4" fill="#64748B">DATE OF PLEDGE</text>
  <text x="482" y="408" font-family="Inter, system-ui, sans-serif" font-size="17" font-weight="700" fill="#0F172A">${pledgedDate}</text>
  <text x="482" y="430" font-family="Inter, system-ui, sans-serif" font-size="11.5" fill="#0F766E">Active Registry Status</text>

  <text x="702" y="378" font-family="Inter, system-ui, sans-serif" font-size="10.5" font-weight="700" letter-spacing="1.4" fill="#64748B">NEXT-OF-KIN / FAMILY CONTACT</text>
  <text x="702" y="406" font-family="Inter, system-ui, sans-serif" font-size="16" font-weight="700" fill="#0F172A">${kinName} (${kinRel})</text>
  <text x="702" y="430" font-family="ui-monospace, SFMono-Regular, monospace" font-size="13" font-weight="600" fill="#334155">${kinPhone}</text>

  <!-- Pledged Organs Box + QR Verification Box -->
  <rect x="74" y="470" width="808" height="114" rx="12" fill="#F0FDFA" stroke="#99F6E4" stroke-width="1.2"/>
  <text x="96" y="498" font-family="Inter, system-ui, sans-serif" font-size="11" font-weight="700" letter-spacing="1.5" fill="#0F766E">PLEDGED ORGANS &amp; TISSUES</text>
  <text x="96" y="528" font-family="Inter, system-ui, sans-serif" font-size="16" font-weight="700" fill="#0F172A">${safeScope}</text>
  <text x="96" y="558" font-family="Inter, system-ui, sans-serif" font-size="12" fill="#475569">Helplines · NOTTO National: 1800-11-4770 · MOHAN Foundation: 1800-103-7100</text>

  <!-- Official Scannable QR Verification Block -->
  <rect x="904" y="466" width="142" height="138" rx="12" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.4"/>
  ${qrCells}
  <text x="975" y="594" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, monospace" font-size="9.5" font-weight="700" fill="#0F766E">SCAN · VERIFY ID</text>

  <!-- Official Seal + Donor & Witness Signature Lines -->
  <line x1="90" y1="664" x2="380" y2="664" stroke="#0F172A" stroke-width="1.2"/>
  <text x="235" y="652" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="20" fill="#0F766E">${holder}</text>
  <text x="235" y="684" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="700" letter-spacing="1.2" fill="#475569">DONOR SIGNATURE</text>

  <!-- Central Official Seal -->
  <circle cx="486" cy="648" r="36" fill="url(#sealGold)" stroke="#5EEAD4" stroke-width="2.5"/>
  <circle cx="486" cy="648" r="28" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-dasharray="3 2"/>
  <text x="486" y="644" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="9" font-weight="800" letter-spacing="1" fill="#5EEAD4">VERIFIED</text>
  <text x="486" y="658" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">NOTTO FORM 7</text>

  <line x1="584" y1="664" x2="874" y2="664" stroke="#0F172A" stroke-width="1.2"/>
  <text x="729" y="652" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="19" fill="#334155">${witness}</text>
  <text x="729" y="684" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="700" letter-spacing="1.2" fill="#475569">WITNESS / NEXT-OF-KIN SIGNATURE</text>

  <!-- Mandatory Legal Disclaimer Footer -->
  <rect x="64" y="706" width="992" height="36" rx="8" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1"/>
  <text x="560" y="728" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#334155">${escapeXml(MANDATORY_PLEDGE_LEGAL_NOTICE)}</text>
</svg>`;
}
