export type AwarenessLanguageCode = "en" | "hi" | "te" | "ta" | "kn" | "es";

export type AwarenessVideoCategory =
  | "Assistive Technology Guides"
  | "Inclusive Healthcare & Emergency Communication"
  | "Organ & Tissue Donation Awareness";

export interface AwarenessLanguageMeta {
  code: AwarenessLanguageCode;
  label: string;
  nativeLabel: string;
  speechLang: string;
}

export const AWARENESS_LANGUAGES: AwarenessLanguageMeta[] = [
  { code: "en", label: "English", nativeLabel: "English", speechLang: "en-IN" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", speechLang: "hi-IN" },
  { code: "te", label: "Telugu", nativeLabel: "తెలుగు", speechLang: "te-IN" },
  { code: "ta", label: "Tamil", nativeLabel: "தமிழ்", speechLang: "ta-IN" },
  { code: "kn", label: "Kannada", nativeLabel: "ಕನ್ನಡ", speechLang: "kn-IN" },
  { code: "es", label: "Spanish", nativeLabel: "Español", speechLang: "es-ES" },
];

export const AWARENESS_CATEGORIES: AwarenessVideoCategory[] = [
  "Assistive Technology Guides",
  "Inclusive Healthcare & Emergency Communication",
  "Organ & Tissue Donation Awareness",
];

export const AWARENESS_THUMBNAILS = {
  smartVisionGlasses:
    "/src/assets/images/thumb_smart_vision_glasses_1795262008680.jpg",
  hearingAidEmergency:
    "/src/assets/images/thumb_hearing_aid_emergency_1795261998240.jpg",
  inclusiveErCommunication:
    "/src/assets/images/thumb_inclusive_er_communication_1795261999876.jpg",
  organDonationFacts:
    "/src/assets/images/thumb_organ_donation_facts_1795262001150.jpg",
  cprFirstAidGuide:
    "/src/assets/images/thumb_cpr_first_aid_guide_1795262002101.jpg",
} as const;

export interface AwarenessVideoChapter {
  id: string;
  title: string;
  startSec: number;
  endSec: number;
  visualSceneTag: string;
  keyTakeaway: string;
  doAction: string;
  avoidAction: string;
  captions: Record<AwarenessLanguageCode, string>;
}

export interface AwarenessVideoItem {
  id: string;
  title: string;
  category: AwarenessVideoCategory;
  description: string;
  thumbnailUrl: string;
  youtubeEmbedId?: string;
  durationSec: number;
  durationLabel: string;
  quality: "HD 1080p" | "4K UHD";
  viewsLabel: string;
  medicalSource: string;
  clinicalInstructor?: string;
  published: boolean;
  updatedAt: string;
  languages: AwarenessLanguageCode[];
  chapters: AwarenessVideoChapter[];
}

export interface SimpleStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const AWARENESS_VIDEOS_KEY = "cp_awareness_videos_catalog_v5";

/**
 * Extracts and validates a clean 11-character YouTube video ID from a raw ID or pasted URL.
 * Returns empty string if invalid. Never emits external watch URLs.
 */
export function sanitizeYoutubeEmbedId(raw?: string | null): string {
  const input = (raw || "").trim();
  if (!input) return "";
  if (/^[A-Za-z0-9_-]{11}$/.test(input)) return input;
  const embedMatch = input.match(/(?:embed\/|v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return embedMatch ? embedMatch[1] : "";
}

/**
 * Builds a privacy-enhanced, inline-only youtube-nocookie embed URL.
 */
export function buildSafeYoutubeEmbedUrl(embedId?: string | null): string {
  const clean = sanitizeYoutubeEmbedId(embedId);
  if (!clean) return "";
  return `https://www.youtube-nocookie.com/embed/${clean}?rel=0&modestbranding=1&playsinline=1`;
}

export const PREDEFINED_AWARENESS_VIDEOS: AwarenessVideoItem[] = [
  {
    id: "vid-cpr-hands-only",
    title: "Hands-Only CPR in 90 Seconds",
    category: "Inclusive Healthcare & Emergency Communication",
    description:
      "Fast, life-saving Hands-Only CPR demonstration: check responsiveness, call emergency services on speakerphone, and push hard and fast in the center of the chest at 100–120 beats per minute.",
    thumbnailUrl: AWARENESS_THUMBNAILS.cprFirstAidGuide,
    youtubeEmbedId: "hblmFtbyYKQ",
    durationSec: 180,
    durationLabel: "03:00",
    quality: "HD 1080p",
    viewsLabel: "41.6K views",
    medicalSource: "American Heart Association",
    clinicalInstructor: "Dr. Meera Krishnan, MS · Trauma & Critical Care",
    published: true,
    updatedAt: "2026-10-28",
    languages: ["en", "hi", "te", "ta", "kn", "es"],
    chapters: [
      {
        id: "ch-cpr-1",
        title: "Check Responsiveness & Call 108 / 911 Immediately",
        startSec: 0,
        endSec: 45,
        visualSceneTag: "Step 1 · Tap Shoulder & Dial Emergency Help",
        keyTakeaway:
          "Tap firmly, shout 'Are you okay?', check for normal breathing, and dial emergency help on speakerphone right away.",
        doAction: "Tap their shoulder firmly, call 108 on speakerphone, and ask someone nearby for an AED.",
        avoidAction: "Never wait to see if the person wakes up on their own before calling emergency services.",
        captions: {
          en: "Step 1: Tap the person's shoulder firmly and shout Are you okay? If they do not respond or breathe normally, call 108 on speakerphone right away.",
          hi: "चरण 1: व्यक्ति के कंधे को थपथपाकर ज़ोर से पूछें कि क्या वे ठीक हैं। जवाब या सामान्य सांस न मिलने पर तुरंत स्पीकरफोन पर 108 पर कॉल करें।",
          te: "దశ 1: భుజాన్ని గట్టిగా తట్టి మీరు బాగున్నారా అని అడగండి. స్పందన లేదా సాధారణ శ్వాಸ లేకపోతే వెంటనే 108 కి కాల్ చేయండి.",
          ta: "படி 1: தோளைத் தட்டி நலமா எனக் கேளுங்கள். பதில் அல்லது சாதாரண மூச்சு இல்லையென்றால் உடனே 108-ஐ அழைக்கவும்.",
          kn: "ಹಂತ 1: ಭುಜವನ್ನು ತಟ್ಟಿ ನೀವು ಚೆನ್ನಾಗಿದ್ದೀರಾ ಎಂದು ಕೇಳಿ. ಪ್ರತಿಕ್ರಿಯೆ ಇಲ್ಲದಿದ್ದರೆ ತಕ್ಷಣ 108 ಕ್ಕೆ ಕರೆ ಮಾಡಿ.",
          es: "Paso 1: Toque el hombro con firmeza y pregunte en voz alta si está bien. Si no responde ni respira con normalidad, llame a emergencias en altavoz.",
        },
      },
      {
        id: "ch-cpr-2",
        title: "Place Both Hands in the Center of the Chest",
        startSec: 45,
        endSec: 95,
        visualSceneTag: "Step 2 · Heel of Hand · Locked Straight Elbows",
        keyTakeaway:
          "Place the heel of one hand on the center of the chest, interlock your other hand on top, and lock your elbows straight.",
        doAction: "Stack both hands directly on the center of the breastbone with shoulders directly over your hands.",
        avoidAction: "Do not bend your elbows or press on the upper stomach or side ribs.",
        captions: {
          en: "Step 2: Kneel beside the chest, place the heel of one hand in the center of the breastbone, interlock your second hand on top, and lock your arms straight.",
          hi: "चरण 2: छाती के ठीक बीच एक हाथ की हथेली रखें, दूसरा हाथ उसके ऊपर लॉक करें और अपनी कोहनी बिल्कुल सीधी रखें।",
          te: "దశ 2: ఛాతీ మధ్యలో ఒక చేతి అరిచేతిని ఉంచి, రెండో చేతిని దానిపై లాక్ చేసి, చేతులను నిటారుగా ఉంచండి.",
          ta: "படி 2: மார்பின் மையத்தில் ஒரு உள்ளங்கையை வைத்து, மற்றொரு கையை அதன் மேல் கோர்த்து கைகளை நேராக நீட்டவும்.",
          kn: "ಹಂತ 2: ಎದೆಯ ಮಧ್ಯದಲ್ಲಿ ಒಂದು ಅಂಗೈ ಇಟ್ಟು, ಮತ್ತೊಂದು ಕೈಯನ್ನು ಮೇಲೆ ಜೋಡಿಸಿ ತೋಳುಗಳನ್ನು ನೇರವಾಗಿಡಿ.",
          es: "Paso 2: Coloque el talón de una mano en el centro del pecho, entrelace la otra encima y mantenga los brazos completamente rectos.",
        },
      },
      {
        id: "ch-cpr-3",
        title: "Push Hard & Fast at 100–120 Compressions Per Minute",
        startSec: 95,
        endSec: 140,
        visualSceneTag: "Step 3 · 5 cm Depth · Full Chest Recoil",
        keyTakeaway:
          "Press down about 5 centimeters (2 inches) hard and fast — about two pushes every second — letting the chest rise fully each time.",
        doAction: "Push hard and fast to the rhythm of 'Stayin' Alive' (100–120 BPM) and allow full chest recoil.",
        avoidAction: "Do not lean on the chest between pushes or pause compressions unnecessarily.",
        captions: {
          en: "Step 3: Push hard and fast in the center of the chest at 100 to 120 beats per minute, pressing down five centimeters and letting the chest rise fully between pushes.",
          hi: "चरण 3: प्रति मिनट 100 से 120 बार छाती को 5 सेंटीमीटर गहराई तक मज़बूती से दबाएं और हर दबाव के बाद छाती को पूरा ऊपर आने दें।",
          te: "దశ 3: నిమిషానికి 100 నుండి 120 సార్లు వేగంగా, 5 సెంటీమీటర్ల లోతు వరకు నొక్కి, ప్రతిసారి ఛాతీ పూర్తిగా పైకి రానివ్వండి.",
          ta: "படி 3: நிமிடத்திற்கு 100 முதல் 120 முறை வேகமாக 5 செ.மீ ஆழம் வரை அழுத்தி, ஒவ்வொரு முறையும் மார்பு மேலே வர விடவும்.",
          kn: "ಹಂತ 3: ನಿಮಿಷಕ್ಕೆ 100 ರಿಂದ 120 ಬಾರಿ ವೇಗವಾಗಿ 5 ಸೆಂ.ಮೀ ಆಳಕ್ಕೆ ಒತ್ತಿ, ಪ್ರತಿ ಬಾರಿ ಎದೆ ಸಂಪೂರ್ಣ ಮೇಲೆ ಬರಲು ಬಿಡಿ.",
          es: "Paso 3: Presione fuerte y rápido de 100 a 120 veces por minuto, hundiendo unos 5 centímetros y dejando que el pecho suba por completo.",
        },
      },
      {
        id: "ch-cpr-4",
        title: "Keep Going Until Paramedics or an AED Takes Over",
        startSec: 140,
        endSec: 180,
        visualSceneTag: "Step 4 · Switch Every 2 Minutes If Helper Present",
        keyTakeaway:
          "Continuous blood flow protects the brain. Switch rescuers every 2 minutes if another person is present so pushes stay strong.",
        doAction: "Continue uninterrupted compressions until an AED analyzes or emergency paramedics arrive.",
        avoidAction: "Never stop Hands-Only CPR early unless the person clearly wakes up and breathes normally.",
        captions: {
          en: "Step 4: Keep pushing without stopping until paramedics take over or an AED tells you to pause. If another helper is there, swap every two minutes.",
          hi: "चरण 4: एम्बुलेंस टीम के आने या एईडी के निर्देश मिलने तक बिना रुके दबाव जारी रखें। कोई साथी हो तो हर 2 मिनट में बारी बदलें।",
          te: "దశ 4: పారామెడిక్స్ వచ్చేవరకు లేదా AED సూచించేవరకు ఆపకుండా కొనసాగించండి. తోడుగా ఎవరైనా ఉంటే ప్రతి 2 నిమిషాలకు మారండి.",
          ta: "படி 4: மருத்துவ குழு வரும்வரை அல்லது AED அறிவுறுத்தும் வரை தொடர்ந்து செய்யுங்கள்; துணை இருந்தால் 2 நிமிடங்களுக்கு ஒருமுறை மாறவும்.",
          kn: "ಹಂತ 4: ತುರ್ತು ವೈದ್ಯಕೀಯ ತಂಡ ಬರುವವರೆಗೆ ನಿಲ್ಲಿಸದೆ ಮುಂದುವರಿಸಿ. ಜೊತೆಯಲ್ಲಿ ಯಾರಾದರೂ ಇದ್ದರೆ ಪ್ರತಿ 2 ನಿಮಿಷಕ್ಕೆ ಬದಲಾಗಿ.",
          es: "Paso 4: Continúe sin detenerse hasta que lleguen los paramédicos o el desfibrilador indique una pausa. Si hay ayuda, túrnense cada dos minutos.",
        },
      },
    ],
  },
  {
    id: "vid-choking-first-aid",
    title: "Adult Choking First Aid — Back Blows & Abdominal Thrusts",
    category: "Inclusive Healthcare & Emergency Communication",
    description:
      "Clear emergency airway response showing how to recognize silent choking, deliver 5 firm back blows between the shoulder blades, and perform safe abdominal thrusts.",
    thumbnailUrl: AWARENESS_THUMBNAILS.inclusiveErCommunication,
    youtubeEmbedId: "MkTZlRyXQiY",
    durationSec: 190,
    durationLabel: "03:10",
    quality: "HD 1080p",
    viewsLabel: "34.2K views",
    medicalSource: "First Aid for Life",
    clinicalInstructor: "Dr. Ananya Rao, MD · Emergency Medicine",
    published: true,
    updatedAt: "2026-10-28",
    languages: ["en", "hi", "te", "ta", "kn", "es"],
    chapters: [
      {
        id: "ch-chk-1",
        title: "Ask 'Are You Choking?' & Encourage Coughing First",
        startSec: 0,
        endSec: 50,
        visualSceneTag: "Step 1 · Identify Complete Airway Blockage",
        keyTakeaway:
          "If they can cough forcefully, encourage them to keep coughing. If they cannot speak, cough, or breathe, act immediately.",
        doAction: "Stay calm, ask 'Are you choking?', and intervene right away if they cannot breathe or speak.",
        avoidAction: "Do not give water or reach blindly into the throat with your fingers.",
        captions: {
          en: "Step 1: Ask Are you choking? If they can still cough loudly, encourage coughing. If they cannot speak, breathe, or make a sound, start back blows immediately.",
          hi: "चरण 1: पूछें कि क्या गला अटक गया है। यदि वे खांस सकते हैं तो खांसने दें; यदि आवाज़ या सांस रुक गई है तो तुरंत पीठ पर थपथपाना शुरू करें।",
          te: "దశ 1: గొంతులో ఏమైనా అడ్డుపడిందా అని అడగండి. వారు మాట్లాడలేకపోయినా లేదా శ్వాస తీసుకోలేకపోయినా వెంటనే సహాయం ప్రారంభించండి.",
          ta: "படி 1: மூச்சுத் திணறலா எனக் கேளுங்கள். அவர்களால் பேசவோ மூச்சு விடவோ முடியாவிட்டால் உடனே முதுகுத் தட்டலைத் தொடங்குங்கள்.",
          kn: "ಹಂತ 1: ಉಸಿರು ಕಟ್ಟುತ್ತಿದೆಯೇ ಎಂದು ಕೇಳಿ. ಮಾತನಾಡಲು ಅಥವಾ ಉಸಿರಾಡಲು ಸಾಧ್ಯವಾಗದಿದ್ದರೆ ತಕ್ಷಣ ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ ಪ್ರಾರಂಭಿಸಿ.",
          es: "Paso 1: Pregunte si se está atragantando. Si no puede hablar, toser ni respirar, comience de inmediato los golpes en la espalda.",
        },
      },
      {
        id: "ch-chk-2",
        title: "Lean Them Forward & Deliver 5 Sharp Back Blows",
        startSec: 50,
        endSec: 100,
        visualSceneTag: "Step 2 · Heel of Hand Between Shoulder Blades",
        keyTakeaway:
          "Support their chest with one hand, lean them forward so gravity helps, and give 5 firm blows between the shoulder blades.",
        doAction: "Support the chest, bend the person forward, and give up to 5 sharp blows between the shoulder blades.",
        avoidAction: "Never hit the back while the person is leaning backward.",
        captions: {
          en: "Step 2: Stand slightly behind and to the side, support their chest, lean them forward, and give up to five firm blows between the shoulder blades with the heel of your hand.",
          hi: "चरण 2: एक हाथ से उनकी छाती को सहारा देकर आगे झुकाएं और दूसरे हाथ की हथेली से कंधों के बीच 5 मजबूत थपथपाहट दें।",
          te: "దశ 2: ఒక చేత్తో ఛాతీకి ఆధారం ఇచ్చి ముందుకు వంచి, భుజాల మధ్య భాగంలో అరచేతితో 5 సార్లు గట్టిగా తట్టండి.",
          ta: "படி 2: மார்பைத் தாங்கி முன்னோக்கி சாய்த்து, தோள்பட்டைகளுக்கு நடுவில் உள்ளங்கையால் 5 முறை உறுதியாகத் தட்டவும்.",
          kn: "ಹಂತ 2: ಎದೆಗೆ ಆಧಾರ ನೀಡಿ ಮುಂದಕ್ಕೆ ಬಾಗಿಸಿ, ಭುಜದ ಎಲುಬುಗಳ ನಡುವೆ ಅಂಗೈಯಿಂದ 5 ಬಾರಿ ದೃಢವಾಗಿ ತಟ್ಟಿ.",
          es: "Paso 2: Sostenga su pecho inclinándolos hacia adelante y dé hasta cinco golpes firmes entre los omóplatos con el talón de la mano.",
        },
      },
      {
        id: "ch-chk-3",
        title: "Give Up to 5 Inward-and-Upward Abdominal Thrusts",
        startSec: 100,
        endSec: 145,
        visualSceneTag: "Step 3 · Fist Above Navel · Pull In & Up",
        keyTakeaway:
          "Place a clenched fist just above the belly button, grasp it with your other hand, and pull sharply inward and upward.",
        doAction: "Make a fist above the navel, cover with your other hand, and pull sharply inward and upward 5 times.",
        avoidAction: "Never press on the lower tip of the breastbone or perform abdominal thrusts on pregnant adults (use chest thrusts).",
        captions: {
          en: "Step 3: If back blows do not clear the airway, stand behind them, place your fist just above the navel, grab it with your other hand, and pull inward and upward five times.",
          hi: "चरण 3: यदि रास्ता न खुले तो पीछे खड़े हों, नाभि के ठीक ऊपर मुट्ठी रखकर दूसरे हाथ से पकड़ें और अंदर व ऊपर की ओर 5 बार झटका दें।",
          te: "దశ 3: శ్వాసనాళం తెరుచుకోకపోతే వెనుక నిలబడి, బొడ్డు పైన పిడికిలి ఉంచి లోపలికి మరియు పైకి 5 సార్లు బలంగా లాగండి.",
          ta: "படி 3: தடை நீங்கவில்லை என்றால் பின்னால் நின்று தொப்புளுக்கு மேலே கைமுட்டியை வைத்து உள்ளேயும் மேலேயும் 5 முறை இழுக்கவும்.",
          kn: "ಹಂತ 3: ಅಡೆತಡೆ ತೆರವಾಗದಿದ್ದರೆ ಹಿಂದೆ ನಿಂತು, ಹೊಕ್ಕುಳಿನ ಮೇಲೆ ಮುಷ್ಟಿ ಇಟ್ಟು ಒಳಕ್ಕೆ ಮತ್ತು ಮೇಲಕ್ಕೆ 5 ಬಾರಿ ಎಳೆಯಿರಿ.",
          es: "Paso 3: Si persiste, colóquese detrás, ponga su puño justo sobre el ombligo, sujételo con la otra mano y tire hacia adentro y arriba cinco veces.",
        },
      },
      {
        id: "ch-chk-4",
        title: "Alternate 5 & 5 — Call 108 If Still Blocked",
        startSec: 145,
        endSec: 190,
        visualSceneTag: "Step 4 · Repeat Cycle or Start CPR If Unconscious",
        keyTakeaway:
          "Alternate 5 back blows and 5 abdominal thrusts until the object clears. If the person faints, lay them flat and start CPR.",
        doAction: "Keep alternating 5 back blows and 5 thrusts, call 108, and begin CPR if they lose consciousness.",
        avoidAction: "Never leave a choking person alone even after the object comes out — get checked by a doctor.",
        captions: {
          en: "Step 4: Keep alternating five back blows and five thrusts until the airway clears. Call 108 right away, and start CPR if they collapse.",
          hi: "चरण 4: गला साफ होने तक 5 पीठ थपथपाहट और 5 पेट दबाव दोहराएं। तुरंत 108 कॉल करें और बेहोश होने पर सीपीआर शुरू करें।",
          te: "దశ 4: అడ్డుపడిన వస్తువు బయటకు వచ్చేవరకు 5 వీపు తట్టడం, 5 కడుపు ఒత్తిడి మార్చి మార్చి చేయండి. 108 కి కాల్ చేయండి.",
          ta: "படி 4: தடை நீங்கும் வரை 5 முதுகு தட்டல் மற்றும் 5 வயிற்று அழுத்தத்தை மாற்றி மாற்றிச் செய்து, 108-ஐ அழைக்கவும்.",
          kn: "ಹಂತ 4: ಅಡೆತಡೆ ನಿವಾರಣೆಯಾಗುವವರೆಗೆ 5 ಬೆನ್ನು ತಟ್ಟುವಿಕೆ ಮತ್ತು 5 ಹೊಟ್ಟೆ ಒತ್ತಡ ಪುನರಾವರ್ತಿಸಿ, ತಕ್ಷಣ 108 ಕ್ಕೆ ಕರೆ ಮಾಡಿ.",
          es: "Paso 4: Alterne cinco golpes en la espalda y cinco compresiones abdominales, llame a emergencias y comience RCP si pierde el conocimiento.",
        },
      },
    ],
  },
  {
    id: "vid-safe-syrup-ml-dosing",
    title: "How to Measure Liquid Syrup Safely with an Oral Syringe (mL)",
    category: "Inclusive Healthcare & Emergency Communication",
    description:
      "Simple 4-step family guide showing how to shake a medicine bottle, measure the exact milliliter (mL) dose with an oral syringe at eye level, and avoid dangerous kitchen spoon mistakes.",
    thumbnailUrl: AWARENESS_THUMBNAILS.inclusiveErCommunication,
    youtubeEmbedId: "YPvhvKnzZW0",
    durationSec: 210,
    durationLabel: "03:30",
    quality: "HD 1080p",
    viewsLabel: "32.4K views",
    medicalSource: "SPM Medicare",
    clinicalInstructor: "Dr. Ananya Rao, MD · Emergency Medicine",
    published: true,
    updatedAt: "2026-10-28",
    languages: ["en", "hi", "te", "ta", "kn", "es"],
    chapters: [
      {
        id: "ch-syr-1",
        title: "Shake the Closed Bottle for 10 Seconds",
        startSec: 0,
        endSec: 55,
        visualSceneTag: "Step 1 · Shake Gently Before Opening",
        keyTakeaway:
          "Medicine settles at the bottom of syrup bottles. Shaking for 10 seconds mixes every drop evenly.",
        doAction: "Keep the cap tight and shake firmly for 10 full seconds.",
        avoidAction: "Never pour liquid medicine straight from an unshaken bottle.",
        captions: {
          en: "Step 1: Keep the cap closed tightly and shake the syrup bottle for ten seconds. This mixes the medicine evenly from top to bottom.",
          hi: "चरण 1: ढक्कन कसकर बंद रखें और सिरप की बोतल को 10 सेकंड तक अच्छे से हिलाएं ताकि दवा पूरी तरह मिल जाए।",
          te: "దశ 1: మూత గట్టిగా వేసి, సిరప్ బాటిల్‌ను 10 సెకన్ల పాటు బాగా కదిపితే మందు సమానంగా కలుస్తుంది.",
          ta: "படி 1: மூடியை இறுக்கமாக மூடி சிரப் பாட்டிலை 10 வினாடிகள் நன்கு குலுக்கவும்; அப்போதுதான் மருந்து சமமாகக் கலக்கும்.",
          kn: "ಹಂತ 1: ಮುಚ್ಚಳವನ್ನು ಗಟ್ಟಿಯಾಗಿ ಮುಚ್ಚಿ ಸಿರಪ್ ಬಾಟಲಿಯನ್ನು 10 ಸೆಕೆಂಡು ಚೆನ್ನಾಗಿ ಅಲ್ಲಾಡಿಸಿ.",
          es: "Paso 1: Mantenga la tapa cerrada y agite el frasco diez segundos para mezclar bien el jarabe.",
        },
      },
      {
        id: "ch-syr-2",
        title: "Use the mL Syringe or Measuring Cap — Not a Kitchen Spoon",
        startSec: 55,
        endSec: 110,
        visualSceneTag: "Step 2 · 5.0 mL = 1 Standard Teaspoon",
        keyTakeaway:
          "Kitchen spoons come in many sizes and can easily give too much or too little medicine.",
        doAction: "Always use the marked mL syringe or dosing cup that came with the bottle.",
        avoidAction: "Never guess doses using household tea or soup spoons.",
        captions: {
          en: "Step 2: Always measure with the marked milliliter syringe or dosing cup. Five milliliters equals one standard teaspoon. Never use a kitchen spoon.",
          hi: "चरण 2: हमेशा मिलीलीटर निशान वाले सिरिंज या कप से नापें। 5 मिलीलीटर एक मानक चम्मच के बराबर होता है। रसोई का चम्मच कभी न लें।",
          te: "దశ 2: ఎల్లప్పుడూ mL గుర్తులు ఉన్న సిరంజి లేదా కప్‌తోనే కొలవండి. 5 mL అంటే ఒక ప్రామాణಿಕ చెంచా. వంటగది చెంచా వాడకండి.",
          ta: "படி 2: எப்போதும் mL அளவு கொண்ட சிரிஞ்ச் அல்லது மூடியால் அளவிடவும். சமையலறை கரண்டியைப் பயன்படுத்த வேண்டாம்.",
          kn: "ಹಂತ 2: ಯಾವಾಗಲೂ mL ಗುರುತು ಇರುವ ಸಿರಿಂಜ್ ಅಥವಾ ಕ್ಯಾಪ್ ಬಳಸಿ. ಅಡುಗೆ ಚಮಚವನ್ನು ಎಂದಿಗೂ ಬಳಸಬೇಡಿ.",
          es: "Paso 2: Mida siempre con la jeringa o vaso marcado en mililitros. Cinco mililitros equivalen a una cucharadita. No use cucharas de cocina.",
        },
      },
      {
        id: "ch-syr-3",
        title: "Hold at Eye Level & Check the Exact mL Line",
        startSec: 110,
        endSec: 160,
        visualSceneTag: "Step 3 · Eye-Level Check in Bright Light",
        keyTakeaway:
          "Looking from above or below makes the liquid level look wrong. Check straight across at eye level.",
        doAction: "Hold the syringe upright at eye level in bright light and check the exact mL line.",
        avoidAction: "Do not measure in dim light or leave large air bubbles inside.",
        captions: {
          en: "Step 3: Lift the syringe up to eye level in good light. Make sure the flat liquid line matches your exact prescribed milliliter mark.",
          hi: "चरण 3: अच्छी रोशनी में सिरिंज को आंखों के सामने लाएं और जांचें कि दवा ठीक डॉक्टर द्वारा बताए गए मिलीलीटर निशान पर है।",
          te: "దశ 3: మంచి వెలుతురులో సిరంజిని కంటి స్థాయికి ఎత్తి, డాక్టర్ చెప్పిన ఖచ్చితమైన mL గుర్తును సరిచూసుకోండి.",
          ta: "படி 3: நல்ல வெளிச்சத்தில் சிரிஞ்சை கண் மட்டத்திற்கு உயர்த்தி, சரியான mL அளவை உறுதிசெய்யவும்.",
          kn: "ಹಂತ 3: ಬೆಳಕಿನಲ್ಲಿ ಸಿರಿಂಜ್ ಅನ್ನು ಕಣ್ಣಿನ ಮಟ್ಟಕ್ಕೆ ಎತ್ತಿ ಸರಿಯಾದ mL ರೇಖೆಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
          es: "Paso 3: Eleve la jeringa a la altura de los ojos con buena luz y confirme que coincide exactamente con la línea de mililitros.",
        },
      },
      {
        id: "ch-syr-4",
        title: "Give Slowly While Sitting Up & Mark as Taken",
        startSec: 160,
        endSec: 210,
        visualSceneTag: "Step 4 · Safe Swallowing & Dose Log",
        keyTakeaway:
          "Sitting upright prevents choking, and logging each dose stops accidental double-dosing.",
        doAction: "Sit upright, give slowly inside the cheek, rinse the syringe, and tap Mark as Taken.",
        avoidAction: "Never give syrup while lying flat on your back or squirt directly down the throat.",
        captions: {
          en: "Step 4: Sit upright and give the liquid slowly toward the side of the cheek. Rinse the syringe with clean water and tap Mark as Taken.",
          hi: "चरण 4: सीधे बैठकर गाल के किनारे से धीरे-धीरे दवा दें, सिरिंज को साफ पानी से धोएं और ऐप में 'दवा ली गई' दर्ज करें।",
          te: "దశ 4: నేరుగా కూర్చుని నెమ్మదిగా మందు ఇవ్వండి. సిరంజిని శుభ్రం చేసి యాప్‌లో 'Mark as Taken' నొక్కండి.",
          ta: "படி 4: நேராக அமர்ந்து மெதுவாக மருந்து கொடுக்கவும். சிரிஞ்சைக் கழுவிவிட்டு, எடுத்ததைப் பதிவு செய்யுங்கள்.",
          kn: "ಹಂತ 4: ನೇರವಾಗಿ ಕುಳಿತು ನಿಧಾನವಾಗಿ ಔಷಧಿ ನೀಡಿ. ಸಿರಿಂಜ್ ತೊಳೆದು, ಆ್ಯಪ್‌ನಲ್ಲಿ ಗುರುತು ಮಾಡಿ.",
          es: "Paso 4: Siéntese derecho, administre lentamente hacia la mejilla, enjuague la jeringa y marque la dosis como tomada.",
        },
      },
    ],
  },
  {
    id: "vid-home-bp-cuff-guide",
    title: "How to Measure Blood Pressure Accurately at Home",
    category: "Inclusive Healthcare & Emergency Communication",
    description:
      "Clear, everyday 4-step walkthrough for users and families on sitting calmly, placing the upper-arm BP cuff at heart level, and reading systolic and diastolic numbers accurately.",
    thumbnailUrl: AWARENESS_THUMBNAILS.inclusiveErCommunication,
    youtubeEmbedId: "_Q2KWJuV-70",
    durationSec: 200,
    durationLabel: "03:20",
    quality: "HD 1080p",
    viewsLabel: "26.8K views",
    medicalSource: "American Medical Association",
    clinicalInstructor: "Dr. Vikramaditya Nair, DM · Interventional Cardiology",
    published: true,
    updatedAt: "2026-10-28",
    languages: ["en", "hi", "te", "ta", "kn", "es"],
    chapters: [
      {
        id: "ch-bp-1",
        title: "Sit Quietly for 5 Minutes with Feet Flat",
        startSec: 0,
        endSec: 50,
        visualSceneTag: "Step 1 · Calm Rest Before Measuring",
        keyTakeaway:
          "Walking, talking, or crossing your legs can raise your blood pressure reading by 10 to 15 points.",
        doAction: "Sit in a chair with back supported and both feet flat on the floor for 5 minutes.",
        avoidAction: "Do not cross your legs, drink coffee, or check right after climbing stairs.",
        captions: {
          en: "Step 1: Sit quietly in a chair for five minutes with your back supported and both feet flat on the floor. Do not cross your legs.",
          hi: "चरण 1: कुर्सी पर पीठ टिकाकर और दोनों पैर ज़मीन पर सीधे रखकर 5 मिनट शांत बैठें। पैर क्रॉस न करें।",
          te: "దశ 1: కుర్చీలో వీపు ఆనించి, రెండు పాదాలు నేలపై సమానంగా ఉంచి 5 నిమిషాలు ప్రశాంతంగా కూర్చోండి.",
          ta: "படி 1: நாற்காலியில் முதுகைச் சாய்த்து, இரு கால்களையும் தரையில் நேராக வைத்து 5 நிமிடங்கள் அமைதியாக அமரவும்.",
          kn: "ಹಂತ 1: ಕುರ್ಚಿಯಲ್ಲಿ ಬೆನ್ನು ಆನಿಸಿ, ಎರಡೂ ಪಾದಗಳನ್ನು ನೆಲದ ಮೇಲೆ ಸಮವಾಗಿ ಇಟ್ಟು 5 ನಿಮಿಷ ಶಾಂತವಾಗಿ ಕುಳಿತುಕೊಳ್ಳಿ.",
          es: "Paso 1: Siéntese tranquilo durante cinco minutos con la espalda apoyada y ambos pies planos en el suelo, sin cruzar las piernas.",
        },
      },
      {
        id: "ch-bp-2",
        title: "Wrap the Cuff Snugly on a Bare Upper Arm",
        startSec: 50,
        endSec: 100,
        visualSceneTag: "Step 2 · 2 cm Above Elbow Crease",
        keyTakeaway:
          "Place the cuff directly on bare skin about two finger-widths above the bend of your elbow.",
        doAction: "Wrap on a bare upper arm 2 cm above the elbow so two fingers fit underneath.",
        avoidAction: "Never wrap the BP cuff over a thick sweater or tight rolled-up sleeve.",
        captions: {
          en: "Step 2: Wrap the cuff snugly on your bare upper arm, two finger-widths above your elbow bend. Never place it over thick clothing.",
          hi: "चरण 2: कफ को कोहनी के जोड़ से दो उंगली ऊपर खाली बांह पर बांधें। मोटे कपड़ों के ऊपर कभी कफ न लगाएं।",
          te: "దశ 2: మోచేయి కంటే రెండు వేళ్ల పైన నేరుగా చర్మంపై కఫ్‌ను బిగుతుగా చుట్టండి. మందపాటి బట్టలపై పెట్టకండి.",
          ta: "படி 2: முழங்கைக்கு இரண்டு விரல் மேலே வெறும் கையில் கஃப்பைப் பொருத்தவும்; தடிமனான ஆடையின் மேல் கட்ட வேண்டாம்.",
          kn: "ಹಂತ 2: ಮೊಣಕೈಗಿಂತ ಎರಡು ಬೆರಳು ಮೇಲೆ ಬರಿ ತೋಳಿಗೆ ಕಫ್ ಸುತ್ತಿ. ದಪ್ಪ ಬಟ್ಟೆಯ ಮೇಲೆ ಕಟ್ಟಬೇಡಿ.",
          es: "Paso 2: Coloque el brazalete directamente sobre la piel del brazo, dos dedos por encima del pliegue del codo, nunca sobre ropa gruesa.",
        },
      },
      {
        id: "ch-bp-3",
        title: "Rest Your Arm at Heart Level & Stay Still",
        startSec: 100,
        endSec: 150,
        visualSceneTag: "Step 3 · Arm Supported on Table · Press Start",
        keyTakeaway:
          "Keep your palm facing up on a flat table at heart height and remain silent while the cuff inflates.",
        doAction: "Rest your arm on a table at heart level, press Start, and breathe calmly.",
        avoidAction: "Do not talk, check your phone, or let your arm hang down while measuring.",
        captions: {
          en: "Step 3: Rest your arm on a table at heart height with your palm facing up. Press Start and stay still and quiet while the cuff inflates.",
          hi: "चरण 3: हाथ को मेज़ पर दिल की ऊंचाई पर रखें, स्टार्ट दबाएं और कफ फूलते समय बात न करें व हाथ न हिलाएं।",
          te: "దశ 3: చేతిని టేబుల్‌పై గుండె ఎత్తులో ఉంచి, స్టార్ట్ నొక్కండి. రీడింగ్ వచ్చే వరకు మాట్లాడకుండా నిశ్చలంగా ఉండండి.",
          ta: "படி 3: கையை இதய உயரத்தில் மேசையில் வைத்து, ஸ்டார்ட் அழுத்தி, அளவிடும் போது பேசாமல் அமைதியாக இருக்கவும்.",
          kn: "ಹಂತ 3: ತೋಳನ್ನು ಹೃದಯದ ಮಟ್ಟದಲ್ಲಿ ಮೇಜಿನ ಮೇಲಿಟ್ಟು ಸ್ಟಾರ್ಟ್ ಒತ್ತಿ; ಅಳೆಯುವಾಗ ಮಾತನಾಡದೆ ಸ್ಥಿರವಾಗಿರಿ.",
          es: "Paso 3: Apoye el brazo sobre la mesa a la altura del corazón, pulse Inicio y permanezca quieto y en silencio.",
        },
      },
      {
        id: "ch-bp-4",
        title: "Read Both Numbers & Log Them in Care Preempt",
        startSec: 150,
        endSec: 200,
        visualSceneTag: "Step 4 · Normal ~120/80 · Seek Help Above 180/120",
        keyTakeaway:
          "Wait 1 minute, take a second check if high, and record your reading in Medicines & Machines.",
        doAction: "Log your top and bottom numbers; call your doctor right away if above 180/120.",
        avoidAction: "Never stop taking prescribed BP tablets on your own after one normal reading.",
        captions: {
          en: "Step 4: Write down both numbers in Care Preempt. A normal reading is near 120 over 80. If it stays above 180 over 120, seek emergency help immediately.",
          hi: "चरण 4: दोनों नंबर Care Preempt में दर्ज करें। सामान्य बीपी लगभग 120/80 होता है। 180/120 से अधिक होने पर तुरंत डॉक्टर से मिलें।",
          te: "దశ 4: రెండు సంఖ్యలను Care Preempt లో నమోదు చేయండి. 180/120 కంటే ఎక్కువగా ఉంటే వెంటనే వైద్య సహాయం తీసుకోండి.",
          ta: "படி 4: இரண்டு எண்களையும் Care Preempt இல் பதிவு செய்யுங்கள். 180/120 க்கு மேல் இருந்தால் உடனே மருத்துவரை அணுகவும்.",
          kn: "ಹಂತ 4: ಎರಡೂ ಸಂಖ್ಯೆಗಳನ್ನು Care Preempt ನಲ್ಲಿ ದಾಖಲಿಸಿ. 180/120 ಕ್ಕಿಂತ ಹೆಚ್ಚಿದ್ದರೆ ತಕ್ಷಣ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
          es: "Paso 4: Anote ambos números en Care Preempt. Si supera 180 sobre 120, busque atención médica de urgencia de inmediato.",
        },
      },
    ],
  },
  {
    id: "vid-smart-vision-glasses",
    title: "How AI Smart Vision Glasses Help Blind & Low-Vision Users",
    category: "Assistive Technology Guides",
    description:
      "Plain-language 4-step walkthrough showing how wearable AI camera glasses read medicine bottles aloud, spot doorway obstacles, and send one-tap Emergency SOS alerts.",
    thumbnailUrl: AWARENESS_THUMBNAILS.smartVisionGlasses,
    youtubeEmbedId: "HYkHEVRzdTw",
    durationSec: 255,
    durationLabel: "04:15",
    quality: "HD 1080p",
    viewsLabel: "18.4K views",
    medicalSource: "Envision",
    clinicalInstructor: "Dr. Meera Krishnan, MS · Trauma & Assistive Care",
    published: true,
    updatedAt: "2026-10-28",
    languages: ["en", "hi", "te", "ta", "kn", "es"],
    chapters: [
      {
        id: "ch-svg-1",
        title: "Put On the Glasses & Check the Side Camera",
        startSec: 0,
        endSec: 65,
        visualSceneTag: "Step 1 · Clear Lens · Hands-Free Camera",
        keyTakeaway:
          "A tiny camera built into the glasses frame sees medicine bottles, signs, and doorways ahead of you.",
        doAction: "Wipe the tiny front camera lens gently and turn the frame power switch on.",
        avoidAction: "Do not cover the corner camera lens with fingers, hats, or scarves.",
        captions: {
          en: "Step 1: Put on your smart vision glasses just like normal eyewear. Make sure the tiny front camera lens is clean and uncovered.",
          hi: "चरण 1: स्मार्ट विज़न ग्लासेस को सामान्य चश्मे की तरह पहनें और ध्यान रखें कि सामने का छोटा कैमरा साफ और खुला हो।",
          te: "దశ 1: స్మార్ట్ విజన్ గ్లాసెస్‌ను సాధారణ కళ్లద్దాలలా ధరించి, ముందున్న చిన్న కెమెరా శుభ్రంగా ఉందో లేదో చూసుకోండి.",
          ta: "படி 1: ஸ்மார்ட் கண்ணாடியை சாதாரண கண்ணாடி போல அணிந்து, முன் கேமரா தெளிவாக இருப்பதை உறுதிசெய்யவும்.",
          kn: "ಹಂತ 1: ಸ್ಮಾರ್ಟ್ ವಿಷನ್ ಗ್ಲಾಸ್‌ಗಳನ್ನು ಸಾಮಾನ್ಯ ಕನ್ನಡಕದಂತೆ ಧರಿಸಿ, ಮುಂಭಾಗದ ಸಣ್ಣ ಕ್ಯಾಮೆರಾ ಸ್ವಚ್ಛವಾಗಿರುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ.",
          es: "Paso 1: Póngase las gafas inteligentes como lentes normales y asegúrese de que la pequeña cámara frontal esté limpia y libre.",
        },
      },
      {
        id: "ch-svg-2",
        title: "Hold Medicine Labels Ahead to Hear the Dose Aloud",
        startSec: 65,
        endSec: 130,
        visualSceneTag: "Step 2 · Instant Bottle & Expiry Readout",
        keyTakeaway:
          "Hold any pill box or syrup bottle at arm's length and the glasses read the name and expiry date aloud.",
        doAction: "Hold the medicine label 30 cm in front of your face in steady room light.",
        avoidAction: "Do not shake the bottle quickly or scan in complete darkness.",
        captions: {
          en: "Step 2: Hold any medicine bottle one foot in front of you. The glasses immediately read the medicine name, dose, and expiry date out loud.",
          hi: "चरण 2: दवा की बोतल को लगभग एक फुट सामने पकड़ें। ग्लासेस तुरंत दवा का नाम, खुराक और एक्सपायरी डेट बोलकर सुनाते हैं।",
          te: "దశ 2: మందుల బాటిల్‌ను అడుగు దూరంలో ఉంచితే, గ్లాసెస్ మందు పేరు, మోతాదు మరియు గడువు తేదీని వెంటనే చదివి వినిపిస్తాయి.",
          ta: "படி 2: மருந்து பாட்டிலை ஒரு அடி முன்னால் பிடித்தால், பெயர், அளவு மற்றும் காலாவதி தேதியை உடனே ஒலிவழியாகச் சொல்லும்.",
          kn: "ಹಂತ 2: ಔಷಧಿ ಬಾಟಲಿಯನ್ನು ಒಂದು ಅಡಿ ಮುಂದೆ ಹಿಡಿದರೆ, ಹೆಸರು, ಪ್ರಮಾಣ ಮತ್ತು ಮುಕ್ತಾಯ ದಿನಾಂಕವನ್ನು ಧ್ವನಿಯಲ್ಲಿ ಓದುತ್ತದೆ.",
          es: "Paso 2: Sostenga el frasco a 30 centímetros frente a usted; las gafas leerán en voz alta el nombre, la dosis y la caducidad.",
        },
      },
      {
        id: "ch-svg-3",
        title: "Listen Safely with Open-Ear Temple Speakers",
        startSec: 130,
        endSec: 195,
        visualSceneTag: "Step 3 · Private Voice · Ears Stay Open",
        keyTakeaway:
          "Sound plays gently near your ear without blocking traffic, doctors, or family voices around you.",
        doAction: "Keep your ears uncovered so you hear both the glasses and people around you.",
        avoidAction: "Avoid plugging both ears with tight earbuds while walking outdoors.",
        captions: {
          en: "Step 3: Gentle speakers near your temple read directions privately while leaving your ears completely open to hear doctors, family, and traffic.",
          hi: "चरण 3: कनपटी के पास लगे ओपन-ईयर स्पीकर आपको स्पष्ट निर्देश देते हैं ताकि आप डॉक्टर, परिवार और ट्रैफिक की आवाज़ भी सुन सकें।",
          te: "దశ 3: ఓపెన్-ఇయర్ స్పీకర్లు మీకు స్పష్టంగా సూచనలు ఇస్తూనే, చుట్టుపక్కల వైద్యులు మరియు ట్రాఫిక్ శబ్దాలను వినడానికి వీలు కల్పిస్తాయి.",
          ta: "படி 3: ஓபன்-இயர் ஸ்பீக்கர்கள் தெளிவான வழிகாட்டுதலைத் தரும் அதே வேளையில் சுற்றியுள்ள ஒலிகளையும் கேட்க உதவுகின்றன.",
          kn: "ಹಂತ 3: ಓಪನ್-ಇಯರ್ ಸ್ಪೀಕರ್‌ಗಳು ಸ್ಪಷ್ಟ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತವೆ ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ಶಬ್ದಗಳನ್ನು ಕೇಳಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ.",
          es: "Paso 3: Los altavoces de oído abierto guían en privado mientras le permiten escuchar al personal médico y el tráfico.",
        },
      },
      {
        id: "ch-svg-4",
        title: "Double-Tap the Side Frame to Send Emergency SOS",
        startSec: 195,
        endSec: 255,
        visualSceneTag: "Step 4 · Instant Family & 108 ER Alert",
        keyTakeaway:
          "One voice command or double-tap sends your exact location and health card to family and ambulances.",
        doAction: "Double-tap the right temple or say 'Trigger Emergency SOS' when you need urgent help.",
        avoidAction: "Do not let battery drop below 15% before leaving home without a backup charger.",
        captions: {
          en: "Step 4: If you feel dizzy or unsafe, double-tap the side of the glasses or say Trigger Emergency SOS to alert your family and nearest hospital.",
          hi: "चरण 4: आपात स्थिति में चश्मे के किनारे दो बार टैप करें या 'ट्रिगर इमरजेंसी एसओएस' बोलें—परिवार और अस्पताल को तुरंत लोकेशन मिल जाएगी।",
          te: "దశ 4: అత్యవసర పరిస్థితిలో ఫ్రేమ్‌పై రెండుసార్లు తట్టండి లేదా 'Trigger Emergency SOS' చెప్పండి; మీ లోకేషన్ వెంటనే వెళ్తుంది.",
          ta: "படி 4: அவசர நிலையில் பக்கவாட்டில் இருமுறை தட்டவும் அல்லது 'Trigger Emergency SOS' எனக் கூறவும்.",
          kn: "ಹಂತ 4: ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ ಫ್ರೇಮ್ ಮೇಲೆ ಎರಡು ಬಾರಿ ಟ್ಯಾಪ್ ಮಾಡಿ ಅಥವಾ 'Trigger Emergency SOS' ಎಂದು ಹೇಳಿ.",
          es: "Paso 4: En una emergencia, toque dos veces la patilla o diga Activar SOS para avisar a su familia y al hospital más cercano.",
        },
      },
    ],
  },
  {
    id: "vid-organ-gratitude-story",
    title: "Thank You for Giving Me Life — Organ Donor & Recipient Story",
    category: "Organ & Tissue Donation Awareness",
    description:
      "Real, deeply moving meeting between a kidney donor and recipient illustrating how one generous decision gives a family years of renewed life, health, and gratitude.",
    thumbnailUrl: AWARENESS_THUMBNAILS.organDonationFacts,
    youtubeEmbedId: "Zsu6hNdITak",
    durationSec: 240,
    durationLabel: "04:00",
    quality: "HD 1080p",
    viewsLabel: "38.9K views",
    medicalSource: "Penn Medicine",
    clinicalInstructor: "Dr. Priya Menon, DM · Organ Donation Coordinator",
    published: true,
    updatedAt: "2026-10-28",
    languages: ["en", "hi", "te", "ta", "kn", "es"],
    chapters: [
      {
        id: "ch-grat-1",
        title: "One Gift Transforms an Entire Family's Future",
        startSec: 0,
        endSec: 65,
        visualSceneTag: "Step 1 · Real Gratitude · Lives Restored",
        keyTakeaway:
          "1 organ donor can save up to 8 lives and restore sight or mobility to over 50 people.",
        doAction: "Learn how a voluntary donor pledge brings real hope to families waiting for a transplant.",
        avoidAction: "Never underestimate the lifelong impact a single documented pledge can create.",
        captions: {
          en: "Step 1: Watch how one selfless gift of organ donation restores life, dignity, and precious years together for families waiting on the transplant list.",
          hi: "चरण 1: देखें कि कैसे एक निस्वार्थ अंगदान किसी परिवार को नया जीवन, स्वास्थ्य और साथ बिताने के अमूल्य वर्ष लौटाता है।",
          te: "దశ 1: ఒక నిస్వార్థ అవయవ దానం ఒక కుటుంబానికి కొత్త జీవితాన్ని మరియు ఆశను ఎలా తిరిగి ఇస్తుందో చూడండి.",
          ta: "படி 1: ஒரு தன்னலமற்ற உறுப்பு தானம் ஒரு குடும்பத்திற்கு புதிய வாழ்க்கையையும் நம்பிக்கையையும் எவ்வாறு அளிக்கிறது என்பதைப் பாருங்கள்.",
          kn: "ಹಂತ 1: ಒಂದು ನಿಸ್ವಾರ್ಥ ಅಂಗಾಂಗ ದಾನವು ಒಂದು ಕುಟುಂಬಕ್ಕೆ ಹೊಸ ಜೀವನ ಮತ್ತು ಭರವಸೆಯನ್ನು ಹೇಗೆ ಮರಳಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ನೋಡಿ.",
          es: "Paso 1: Observe cómo un solo gesto generoso de donación de órganos devuelve la vida, la salud y años valiosos a toda una familia.",
        },
      },
      {
        id: "ch-grat-2",
        title: "Share Your Voluntary Pledge Openly with Next-of-Kin",
        startSec: 65,
        endSec: 130,
        visualSceneTag: "Step 2 · Talk With Your Loved Ones",
        keyTakeaway:
          "Sharing your Pledge Certificate and Digital Donor Card makes your wishes peaceful and clear for your family.",
        doAction: "Share your official Pledge Certificate and NOTTO Form 7 wishes openly with your family.",
        avoidAction: "Do not keep your voluntary donation wish unshared with your spouse or next-of-kin.",
        captions: {
          en: "Step 2: Talk openly with your next-of-kin and keep your official Care Preempt Pledge Certificate and Wallet Donor Card accessible to your family.",
          hi: "चरण 2: अपने परिवार के साथ खुलकर बात करें और अपना आधिकारिक अंगदान संकल्प प्रमाणपत्र व डिजिटल डोनर कार्ड साझा करें।",
          te: "దశ 2: మీ కుటుంబ సభ్యులతో స్పష్టంగా మాట్లాడి, మీ అధికారిక ప్రతిజ్ఞ ధృవీకరణ పత్రం మరియు డోనర్ కార్డును పంచుకోండి.",
          ta: "படி 2: உங்கள் குடும்பத்தாருடன் வெளிப்படையாகப் பேசி, அதிகாரப்பூர்வ உறுதிமொழிச் சான்றிதழ் மற்றும் நன்கொடையாளர் அட்டையைப் பகிருங்கள்.",
          kn: "ಹಂತ 2: ನಿಮ್ಮ ಕುಟುಂಬದವರೊಂದಿಗೆ ಮುಕ್ತವಾಗಿ ಮಾತನಾಡಿ, ಅಧಿಕೃತ ಪ್ರತಿಜ್ಞಾ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ದಾನಿ ಕಾರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಿ.",
          es: "Paso 2: Hable con su familia y comparta su Certificado Oficial de Compromiso y su Tarjeta Digital de Donante.",
        },
      },
      {
        id: "ch-grat-3",
        title: "Ethical, Transparent Allocation via NOTTO / SOTTO / ROTTO",
        startSec: 130,
        endSec: 190,
        visualSceneTag: "Step 3 · Zero Financial Cost · Full Medical Ethics",
        keyTakeaway:
          "Allocation occurs strictly after certified medical death through government-regulated NOTTO/SOTTO/ROTTO registries at zero cost to donor families.",
        doAction: "Verify official guidance via NOTTO (1800-11-4770) or MOHAN Foundation (1800-103-7100).",
        avoidAction: "Do not believe myths about hospital costs or reduced emergency care for registered donors.",
        captions: {
          en: "Step 3: Organ allocation follows strict ethical rules under NOTTO, SOTTO, and ROTTO only after certified medical death, with zero cost to the donor's family.",
          hi: "चरण 3: अंग आवंटन पूरी तरह नैतिक नियमों के तहत NOTTO, SOTTO और ROTTO द्वारा किया जाता है और परिवार पर कोई खर्च नहीं आता।",
          te: "దశ 3: NOTTO, SOTTO, ROTTO నైతిక నిబంధనల ప్రకారం మాత్రమే అవయవ కేటాయింపు జరుగుతుంది; కుటుంబానికి ఎలాంటి ఖర్చు ఉండదు.",
          ta: "படி 3: NOTTO, SOTTO, ROTTO நெறிமுறைகளின் கீழ் மட்டுமே உறுப்பு ஒதுக்கீடு நடைபெறும்; குடும்பத்திற்கு எந்த செலவும் இல்லை.",
          kn: "ಹಂತ 3: NOTTO, SOTTO, ROTTO ನೈತಿಕ ನಿಯಮಗಳ ಅಡಿಯಲ್ಲಿ ಮಾತ್ರ ಅಂಗಾಂಗ ಹಂಚಿಕೆ ನಡೆಯುತ್ತದೆ; ಕುಟುಂಬಕ್ಕೆ ಯಾವುದೇ ವೆಚ್ಚವಿಲ್ಲ.",
          es: "Paso 3: La asignación de órganos sigue normas éticas estrictas sin ningún costo para la familia del donante.",
        },
      },
      {
        id: "ch-grat-4",
        title: "Download & Print Your Official Pledge Certificate Anytime",
        startSec: 190,
        endSec: 240,
        visualSceneTag: "Step 4 · Printable Landscape Certificate & QR Card",
        keyTakeaway:
          "You remain 100% in control — print your Certificate of Commitment or update your organ choices anytime in Care Preempt.",
        doAction: "Download your printable landscape Pledge Certificate and keep your Wallet Donor Card handy.",
        avoidAction: "Never feel locked in — voluntary pledges can be modified or withdrawn at any time.",
        captions: {
          en: "Step 4: You stay in full control of your voluntary pledge. Print your formal Pledge Certificate, save your Wallet Card, or update your choices anytime.",
          hi: "चरण 4: आप कभी भी अपना संकल्प प्रमाणपत्र प्रिंट कर सकते हैं, वॉलेट कार्ड सेव कर सकते हैं या अपने विकल्प बदल सकते हैं।",
          te: "దశ 4: మీరు ఎప్పుడైనా మీ అధికారిక ప్రతిజ్ఞ పత్రాన్ని ప్రింట్ చేయవచ్చు, వాలెట్ కార్డు సేవ్ చేయవచ్చు లేదా మార్చుకోవచ్చు.",
          ta: "படி 4: உங்கள் உறுதிமொழிச் சான்றிதழை எப்போது வேண்டுமானாலும் அச்சிடலாம் அல்லது உங்கள் விருப்பங்களைப் புதுப்பிக்கலாம்.",
          kn: "ಹಂತ 4: ನೀವು ಯಾವಾಗ ಬೇಕಾದರೂ ನಿಮ್ಮ ಪ್ರತಿಜ್ಞಾ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಪ್ರಿಂಟ್ ಮಾಡಬಹುದು ಅಥವಾ ಆಯ್ಕೆಗಳನ್ನು ನವೀಕರಿಸಬಹುದು.",
          es: "Paso 4: Usted mantiene control total: imprima su Certificado Oficial, guarde su tarjeta o actualice su decisión en cualquier momento.",
        },
      },
    ],
  },
  {
    id: "vid-hearing-aids-emergency",
    title: "Using Hearing Aids & Pocket Amplifiers in Emergency Rooms",
    category: "Assistive Technology Guides",
    description:
      "Simple 4-step guide for hard-of-hearing users and caregivers on switching to clear-voice mode, turning on live captions, borrowing hospital amplifiers, and staying safe during MRI scans.",
    thumbnailUrl: AWARENESS_THUMBNAILS.hearingAidEmergency,
    durationSec: 220,
    durationLabel: "03:40",
    quality: "HD 1080p",
    viewsLabel: "14.2K views",
    medicalSource: "Indian Society of Audiology & ER Care",
    clinicalInstructor: "Dr. Siddharth Kulkarni, DNB · Clinical Audiology & ENT",
    published: true,
    updatedAt: "2026-10-19",
    languages: ["en", "hi", "te", "ta", "kn", "es"],
    chapters: [
      {
        id: "ch-ha-1",
        title: "Turn On Speech-Clarity Mode in Noisy Rooms",
        startSec: 0,
        endSec: 60,
        visualSceneTag: "Step 1 · Focus on the Doctor's Voice",
        keyTakeaway:
          "Speech-in-noise mode lowers sirens and background chatter so you hear the doctor standing in front of you.",
        doAction: "Switch your hearing aid to Speech-Clarity or Restaurant mode in noisy ER bays.",
        avoidAction: "Do not just turn maximum volume up, which makes background sirens painfully loud.",
        captions: {
          en: "Step 1: Emergency rooms are loud. Switch your hearing aid to Speech-Clarity mode so it reduces siren noise and focuses on the doctor's voice.",
          hi: "चरण 1: इमरजेंसी वार्ड शोरगुल वाला होता है। हियरिंग एड को 'स्पीच-क्लैरिटी' मोड में बदलें ताकि डॉक्टर की आवाज़ साफ सुनाई दे।",
          te: "దశ 1: ఎమర్జెన్సీ గదిలో శబ్దం ఎక్కువగా ఉంటుంది. హియరింగ్ ఎయిడ్‌ను స్పీచ్-క్లారిటీ మోడ్‌లో ఉంచితే డాక్టర్ మాటలు స్పష్టంగా వినిపిస్తాయి.",
          ta: "படி 1: அவசரப் பிரிவு சத்தமாக இருக்கும்; கேட்கும் கருவியை தெளிவான பேச்சு பயன்முறைக்கு மாற்றினால் மருத்துவர் குரல் தெளிவாகக் கேட்கும்.",
          kn: "ಹಂತ 1: ತುರ್ತು ವಿಭಾಗದಲ್ಲಿ ಶಬ್ದ ಹೆಚ್ಚಿರುತ್ತದೆ. ಶ್ರವಣ ಸಾಧನವನ್ನು ಸ್ಪೀಚ್-ಕ್ಲಾರಿಟಿ ಮೋಡ್‌ಗೆ ಬದಲಾಯಿಸಿ.",
          es: "Paso 1: En salas ruidosas, active el modo de enfoque de voz para reducir ruidos y escuchar claramente al médico.",
        },
      },
      {
        id: "ch-ha-2",
        title: "Turn On Live Captions Together with Audio",
        startSec: 60,
        endSec: 120,
        visualSceneTag: "Step 2 · Hearing + Reading = Zero Mistakes",
        keyTakeaway:
          "Seeing captions on screen while listening ensures you never mishear a medicine name or dose.",
        doAction: "Switch on Visual-First Mode in Care Preempt so live text appears alongside audio.",
        avoidAction: "Avoid relying on audio alone when receiving important medicine dosages.",
        captions: {
          en: "Step 2: Turn on Visual-First Mode in Care Preempt. Reading live captions while listening helps make sure no medicine instruction is ever missed.",
          hi: "चरण 2: Care Preempt में विजुअल-फर्स्ट मोड चालू करें ताकि सुनने के साथ-साथ स्क्रीन पर लाइव शब्द भी साफ दिखें।",
          te: "దశ 2: Care Preempt లో విజువల్-ఫస్ట్ మోడ్ ఆన్ చేయండి. వినడంతో పాటు స్క్రీన్‌పై చదవడం వల్ల ఏ సూచనా మిస్ అవదు.",
          ta: "படி 2: Care Preempt இல் விஷுவல்-ஃபர்ஸ்ட் பயன்முறையை இயக்கவும்; ஆடியோவுடன் எழுத்துக்களும் திரையில் தோன்றும்.",
          kn: "ಹಂತ 2: Care Preempt ನಲ್ಲಿ ವಿಷುಯಲ್-ಫಸ್ಟ್ ಮೋಡ್ ಆನ್ ಮಾಡಿ, ಧ್ವನಿಯೊಂದಿಗೆ ಲೈವ್ ಕ್ಯಾಪ್ಷನ್ ಓದಿ.",
          es: "Paso 2: Active el modo Visual-First para ver subtítulos en vivo junto al sonido y evitar errores con las dosis.",
        },
      },
      {
        id: "ch-ha-3",
        title: "Ask the Desk for a Free Hospital Pocket Amplifier",
        startSec: 120,
        endSec: 175,
        visualSceneTag: "Step 3 · Backup Loaner Unit Ready at Intake",
        keyTakeaway:
          "If your battery runs out or you left your aid at home, every hospital reception keeps clean backup units.",
        doAction: "Ask any nurse or reception desk for a sanitized hospital pocket amplifier.",
        avoidAction: "Do not nod 'yes' to doctor questions if you cannot hear them clearly.",
        captions: {
          en: "Step 3: If your hearing aid battery dies or you left it at home, ask the hospital desk for a clean backup pocket amplifier right away.",
          hi: "चरण 3: यदि बैटरी खत्म हो जाए या हियरिंग एड घर छूट जाए, तो तुरंत अस्पताल के डेस्क से साफ पॉकेट एम्पलीफायर मांगें।",
          te: "దశ 3: బ్యాటరీ అయిపోయినా లేదా ఇంట్లో మర్చిపోయినా, ఆసుపత్రి డెస్క్ వద్ద శుభ్రమైన పాకెట్ యాంప్లిఫైయర్ అడగండి.",
          ta: "படி 3: பேட்டரி தீர்ந்துவிட்டாலோ அல்லது வீட்டில் மறந்துவிட்டாலோ, மருத்துவமனை வரவேற்பறையில் பாக்கெட் ஆம்ப்ளிஃபையர் கேளுங்கள்.",
          kn: "ಹಂತ 3: ಬ್ಯಾಟರಿ ಖಾಲಿಯಾದರೆ ಅಥವಾ ಮನೆಯಲ್ಲಿ ಮರೆತಿದ್ದರೆ, ಆಸ್ಪತ್ರೆ ಡೆಸ್ಕ್‌ನಲ್ಲಿ ಪಾಕೆಟ್ ಆಂಪ್ಲಿಫೈಯರ್ ಕೇಳಿ ಪಡೆಯಿರಿ.",
          es: "Paso 3: Si se agota la batería o dejó su audífono en casa, solicite un amplificador portátil limpio en recepción.",
        },
      },
      {
        id: "ch-ha-4",
        title: "Remove Hearing Aids Safely Before an MRI Scan",
        startSec: 175,
        endSec: 220,
        visualSceneTag: "Step 4 · MRI Magnet Safety Check",
        keyTakeaway:
          "MRI machines use powerful magnets that can damage hearing aids — always store them in a labeled box first.",
        doAction: "Place hearing aids in a labeled bedside box before entering an MRI room.",
        avoidAction: "Never wear metal hearing aids or cochlear processors inside an MRI scanner.",
        captions: {
          en: "Step 4: Before an MRI scan, always remove your hearing aids, place them in a labeled container, and ask the technician to use hand signals.",
          hi: "चरण 4: एमआरआई स्कैन से पहले हियरिंग एड निकालकर नाम लिखे बॉक्स में रखें और टेक्नीशियन से हाथ के संकेतों का उपयोग करने को कहें।",
          te: "దశ 4: MRI స్కాన్ ముందు హియరింగ్ ఎయిడ్ తీసి పేరు రాసిన బాక్స్‌లో భద్రపరిచి, చేతి సైగలు వాడమని అడగండి.",
          ta: "படி 4: எம்ஆர்ஐ ஸ்கேனுக்கு முன் கருவியை அகற்றி பெயர் எழுதிய பெட்டியில் வைத்து, கை சைகைகளைப் பயன்படுத்தக் கேளுங்கள்.",
          kn: "ಹಂತ 4: ಎಂಆರ್‌ಐ ಸ್ಕ್ಯಾನ್‌ಗೆ ಮುನ್ನ ಶ್ರವಣ ಸಾಧನ ತೆಗೆದು ಹೆಸರಿರುವ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಇಡಿ.",
          es: "Paso 4: Antes de una resonancia magnética, retire su audífono, guárdelo en una caja rotulada y pida señales visuales.",
        },
      },
    ],
  },
  {
    id: "vid-assisting-deaf-patients",
    title: "Helping Deaf & Hard-of-Hearing People Clearly in Emergencies",
    category: "Inclusive Healthcare & Emergency Communication",
    description:
      "Warm, easy-to-follow 4-step communication guide for families, helpers, and nurses using good lighting, picture pain scales, clear written notes, and vibrating room pagers.",
    thumbnailUrl: AWARENESS_THUMBNAILS.inclusiveErCommunication,
    durationSec: 310,
    durationLabel: "05:10",
    quality: "HD 1080p",
    viewsLabel: "22.9K views",
    medicalSource: "National Deaf Health & Triage Alliance",
    clinicalInstructor: "Dr. Kavitha Subramanian, MD · Emergency Triage Lead",
    published: true,
    updatedAt: "2026-10-21",
    languages: ["en", "hi", "te", "ta", "kn", "es"],
    chapters: [
      {
        id: "ch-deaf-1",
        title: "Get Attention Gently & Face Them in Good Light",
        startSec: 0,
        endSec: 80,
        visualSceneTag: "Step 1 · Clear Face-to-Face View",
        keyTakeaway:
          "Stand where light falls on your face, speak normally, and always look directly at the person.",
        doAction: "Wave gently in view or tap their shoulder lightly, and face them in bright light.",
        avoidAction: "Do not shout loudly, cover your mouth, or speak only to their family companion.",
        captions: {
          en: "Step 1: Get their attention with a gentle wave or soft shoulder tap. Stand in good light facing them directly, and speak calmly without shouting.",
          hi: "चरण 1: हल्के हाथ के संकेत या कंधे पर कोमल स्पर्श से ध्यान पाएं। अच्छी रोशनी में सीधे उनकी ओर देखकर शांत आवाज़ में बात करें।",
          te: "దశ 1: సున్నితమైన సైగ లేదా భుజంపై మెల్లగా తట్టి దృష్టిని ఆకర్షించండి. మంచి వెలుతురులో నేరుగా చూస్తూ ప్రశాంతంగా మాట్లాడండి.",
          ta: "படி 1: மென்மையான சைகை மூலம் கவனம் பெற்று, நல்ல வெளிச்சத்தில் நேராகப் பார்த்து அமைதியாகப் பேசுங்கள்.",
          kn: "ಹಂತ 1: ಸೌಮ್ಯ ಸಂಕೇತದಿಂದ ಗಮನ ಸೆಳೆದು, ಉತ್ತಮ ಬೆಳಕಿನಲ್ಲಿ ನೇರವಾಗಿ ನೋಡಿ ಶಾಂತವಾಗಿ ಮಾತನಾಡಿ.",
          es: "Paso 1: Llame su atención con un gesto suave, colóquese frente a la persona con buena luz y hable con calma sin gritar.",
        },
      },
      {
        id: "ch-deaf-2",
        title: "Use Picture Charts & 1–10 Pain Cards",
        startSec: 80,
        endSec: 160,
        visualSceneTag: "Step 2 · Point to Where It Hurts",
        keyTakeaway:
          "Simple body pictures and numbered pain cards let anyone show exactly where and how much it hurts.",
        doAction: "Use a visual pain chart (1–10) or let them point to the body area on a tablet.",
        avoidAction: "Do not rush through long medical questions without visual confirmation.",
        captions: {
          en: "Step 2: Show a picture chart and a 1-to-10 pain scale so the person can point clearly to where it hurts and how strong the pain feels.",
          hi: "चरण 2: चित्र कार्ड और 1 से 10 के दर्द पैमाने का उपयोग करें ताकि व्यक्ति ठीक से दिखा सके कि दर्द कहां और कितना है।",
          te: "దశ 2: బొమ్మలు మరియు 1 నుండి 10 నొప్పి కార్డు చూపిస్తే, నొప్పి ఎక్కడ మరియు ఎంత ఉందో స్పష్టంగా చూపగలరు.",
          ta: "படி 2: உடல் படம் மற்றும் 1–10 வலி அட்டையைக் காட்டினால் வலி எங்கே, எவ்வளவு உள்ளது என்பதைத் தெளிவாகக் காட்டலாம்.",
          kn: "ಹಂತ 2: ಚಿತ್ರ ಕಾರ್ಡ್ ಮತ್ತು 1–10 ನೋವಿನ ಪ್ರಮಾಣ ಬಳಸಿದರೆ ನೋವು ಎಲ್ಲಿದೆ ಎಂದು ಸ್ಪಷ್ಟವಾಗಿ ತೋರಿಸಬಹುದು.",
          es: "Paso 2: Use dibujos y escalas de dolor del 1 al 10 para que la persona señale exactamente dónde y cuánto le duele.",
        },
      },
      {
        id: "ch-deaf-3",
        title: "Write Down Every Medicine Time & Warning Sign",
        startSec: 160,
        endSec: 235,
        visualSceneTag: "Step 3 · Short, Plain Written Notes",
        keyTakeaway:
          "Lip-reading misses many medical words. Always write down doses and follow-up dates in simple words.",
        doAction: "Write medicine doses, times, and warning signs clearly on paper or live captions.",
        avoidAction: "Never assume lip-reading caught exact numbers like '5 mL' or 'twice daily'.",
        captions: {
          en: "Step 3: Always write down medicine amounts, times, and warning signs in plain words or show them in live captions so nothing is misunderstood.",
          hi: "चरण 3: दवा की मात्रा, समय और चेतावनी के संकेत हमेशा सरल शब्दों में लिखकर या लाइव कैप्शन में दिखाएं।",
          te: "దశ 3: మందుల మోతాదు, సమయం మరియు జాగ్రత్తలను ఎల్లప్పుడూ సులభమైన పదాలలో రాసి ఇవ్వండి లేదా క్యాప్షన్స్‌లో చూపండి.",
          ta: "படி 3: மருந்து அளவு, நேரம் மற்றும் எச்சரிக்கைகளை எப்போதும் எளிய வார்த்தைகளில் எழுதி வழங்கவும்.",
          kn: "ಹಂತ 3: ಔಷಧಿ ಪ್ರಮಾಣ, ಸಮಯ ಮತ್ತು ಎಚ್ಚರಿಕೆಗಳನ್ನು ಯಾವಾಗಲೂ ಸರಳ ಪದಗಳಲ್ಲಿ ಬರೆದು ನೀಡಿ.",
          es: "Paso 3: Escriba siempre las dosis, horarios y señales de alarma en palabras sencillas o muéstrelas en subtítulos.",
        },
      },
      {
        id: "ch-deaf-4",
        title: "Give a Vibrating & Flashing Room Pager on Admission",
        startSec: 235,
        endSec: 310,
        visualSceneTag: "Step 4 · Haptic Wrist & Bedside Alert",
        keyTakeaway:
          "A vibrating pager buzzes and flashes a soft light whenever a nurse visits or an alarm sounds.",
        doAction: "Provide a vibrating & flashing ward pager right when admitting a Deaf user.",
        avoidAction: "Never rely only on overhead intercom speakers to call a Deaf user.",
        captions: {
          en: "Step 4: Give a vibrating and flashing alert pager on hospital admission so the user always knows when a nurse arrives or an alert happens.",
          hi: "चरण 4: भर्ती होते ही वाइब्रेटिंग और लाइट वाला पेजर दें ताकि नर्स आने या किसी अलर्ट की जानकारी तुरंत मिल सके।",
          te: "దశ 4: ఆసుపత్రిలో చేరిన వెంటనే వైబ్రేటింగ్ మరియు ఫ్లాషింగ్ పేజర్ ఇస్తే, నర్స్ వచ్చినప్పుడు వెంటనే తెలుస్తుంది.",
          ta: "படி 4: மருத்துவமனையில் சேரும்போதே அதிர்வுறும் ஒளி பேஜரை வழங்கினால் செவிலியர் வருகை உடனே தெரியும்.",
          kn: "ಹಂತ 4: ಆಸ್ಪತ್ರೆಗೆ ದಾಖಲಾದ ತಕ್ಷಣ ವೈಬ್ರೇಟಿಂಗ್ ಪೇಜರ್ ನೀಡುವುದರಿಂದ ನರ್ಸ್ ಭೇಟಿ ಮತ್ತು ಎಚ್ಚರಿಕೆಗಳು ತಕ್ಷಣ ತಿಳಿಯುತ್ತವೆ.",
          es: "Paso 4: Entregue un avisador vibratorio y luminoso al ingresar para que reciba avisos de enfermería con tranquilidad.",
        },
      },
    ],
  },
  {
    id: "vid-organ-donation-myths-facts",
    title: "Organ & Tissue Donation: Simple Facts Everyone Should Know",
    category: "Organ & Tissue Donation Awareness",
    description:
      "Clear, honest answers to common family questions about organ donation: saving lives always comes first, people of almost any age can pledge, and donor families never pay a rupee.",
    thumbnailUrl: AWARENESS_THUMBNAILS.organDonationFacts,
    durationSec: 290,
    durationLabel: "04:50",
    quality: "HD 1080p",
    viewsLabel: "31.5K views",
    medicalSource: "NOTTO Clinical Ethics & Transplant Advisory",
    clinicalInstructor: "Dr. Rajeshwar Reddy, MCh · Transplant Ethics Advisor",
    published: true,
    updatedAt: "2026-10-20",
    languages: ["en", "hi", "te", "ta", "kn", "es"],
    chapters: [
      {
        id: "ch-od-1",
        title: "Emergency Doctors Always Fight 100% to Save Your Life",
        startSec: 0,
        endSec: 75,
        visualSceneTag: "Step 1 · Saving You Always Comes First",
        keyTakeaway:
          "The emergency team treating you is completely separate from any transplant team.",
        doAction: "Know that ER doctors work solely to save your life regardless of donor status.",
        avoidAction: "Do not believe the myth that carrying a donor card reduces emergency care.",
        captions: {
          en: "Step 1: Emergency doctors have only one job — saving your life. Organ donation is handled by a completely separate team only after every life-saving effort ends.",
          hi: "चरण 1: आपातकालीन डॉक्टरों का एकमात्र लक्ष्य आपकी जान बचाना है। अंगदान की टीम पूरी तरह अलग होती है।",
          te: "దశ 1: అత్యవసర వైద్యుల ఏకైక లక్ష్యం మీ ప్రాణాలను కాపాడటం మాత్రమే. అవయవ దాన బృందం పూర్తిగా వేరుగా ఉంటుంది.",
          ta: "படி 1: அவசர மருத்துவர்களின் ஒரே நோக்கம் உங்கள் உயிரைக் காப்பாற்றுவதே. உறுப்பு மாற்று குழு முற்றிலும் தனிப்பட்டது.",
          kn: "ಹಂತ 1: ತುರ್ತು ವೈದ್ಯರ ಏಕೈಕ ಗುರಿ ನಿಮ್ಮ ಜೀವವನ್ನು ಉಳಿಸುವುದಾಗಿದೆ. ಅಂಗಾಂಗ ದಾನ ತಂಡವು ಸಂಪೂರ್ಣವಾಗಿ ಪ್ರತ್ಯೇಕವಾಗಿರುತ್ತದೆ.",
          es: "Paso 1: El equipo de urgencias tiene una sola misión: salvar su vida. La donación solo se evalúa cuando ya no hay posibilidad médica.",
        },
      },
      {
        id: "ch-od-2",
        title: "Almost Any Age Can Pledge — Doctors Check Health Later",
        startSec: 75,
        endSec: 150,
        visualSceneTag: "Step 2 · No Strict Upper Age Limit",
        keyTakeaway:
          "Even older adults can restore sight to two people through cornea and tissue donation.",
        doAction: "Register your wish freely at any adult age — doctors evaluate medical fit later.",
        avoidAction: "Do not rule yourself out just because of age or wearing glasses.",
        captions: {
          en: "Step 2: Almost any adult can register a donor pledge regardless of age. Even older adults regularly restore sight to others through cornea donation.",
          hi: "चरण 2: किसी भी वयस्क उम्र के व्यक्ति अंगदान का संकल्प ले सकते हैं। वरिष्ठ नागरिक भी कॉर्निया दान से दूसरों को नई रोशनी देते हैं।",
          te: "దశ 2: ఏ వయస్సు వారైనా అవయవ దాన ప్రతిజ్ఞ చేయవచ్చు. పెద్దవారి కార్నియా దానం ఇతరులకు చూపును అందిస్తుంది.",
          ta: "படி 2: எந்த வயதினரும் உறுப்பு தான உறுதிமொழி எடுக்கலாம். முதியவர்களின் கருவிழி தானம் பலருக்கு பார்வை அளிக்கிறது.",
          kn: "ಹಂತ 2: ಯಾವುದೇ ವಯಸ್ಸಿನ ವಯಸ್ಕರು ಅಂಗಾಂಗ ದಾನ ಪ್ರತಿಜ್ಞೆ ಮಾಡಬಹುದು. ಹಿರಿಯರ ಕಾರ್ನಿಯಾ ದಾನವು ಇತರರಿಗೆ ದೃಷ್ಟಿ ನೀಡುತ್ತದೆ.",
          es: "Paso 2: Casi cualquier adulto puede registrarse sin límite estricto de edad; las córneas de mayores devuelven la vista cada año.",
        },
      },
      {
        id: "ch-od-3",
        title: "Donation Never Costs Your Family Anything",
        startSec: 150,
        endSec: 220,
        visualSceneTag: "Step 3 · Zero Cost & Full Dignity",
        keyTakeaway:
          "Donor families are never charged for organ recovery, and the body is always treated with full respect.",
        doAction: "Reassure your family that donation is 100% free and handled with utmost respect.",
        avoidAction: "Do not worry about hidden hospital charges for organ or tissue recovery.",
        captions: {
          en: "Step 3: Organ and tissue recovery never costs the donor's family a single rupee, and doctors treat the body with complete care and dignity.",
          hi: "चरण 3: अंगदान प्रक्रिया का कोई खर्च परिवार पर नहीं आता, और पूरे सम्मान के साथ प्रक्रिया पूरी की जाती है।",
          te: "దశ 3: అవయవ దాన ప్రక్రియకు కుటుంబానికి ఎలాంటి ఖర్చు ఉండదు మరియు పూర్తి గౌರವంతో నిర్వహిస్తారు.",
          ta: "படி 3: உறுப்பு தான செயல்முறைக்கு குடும்பத்திற்கு எந்த செலவும் இல்லை; முழு மரியாதையுடன் செய்யப்படுகிறது.",
          kn: "ಹಂತ 3: ಅಂಗಾಂಗ ದಾನ ಪ್ರಕ್ರಿಯೆಗೆ ಕುಟುಂಬಕ್ಕೆ ಯಾವುದೇ ವೆಚ್ಚವಿರುವುದಿಲ್ಲ ಮತ್ತು ಸಂಪೂರ್ಣ ಗೌರವದಿಂದ ನಡೆಸಲಾಗುತ್ತದೆ.",
          es: "Paso 3: La donación nunca genera costos para la familia del donante y se realiza con absoluto respeto y dignidad.",
        },
      },
      {
        id: "ch-od-4",
        title: "Share Your Donor Card Openly with Your Family",
        startSec: 220,
        endSec: 290,
        visualSceneTag: "Step 4 · Tell Your Next-of-Kin",
        keyTakeaway:
          "Under NOTTO rules, family consent is required — sharing your Digital Donor Card makes your wishes clear.",
        doAction: "Share your Care Preempt Digital Donor Card with your spouse, parent, or child.",
        avoidAction: "Do not keep your organ donor pledge a secret from your close family.",
        captions: {
          en: "Step 4: Always talk openly with your family and share your Digital Donor Card so your loved ones know and peacefully honor your wishes.",
          hi: "चरण 4: अपने परिवार से खुलकर बात करें और अपना डिजिटल डोनर कार्ड साझा करें ताकि वे आपकी इच्छा का सम्मान कर सकें।",
          te: "దశ 4: మీ కుటుంబ సభ్యులతో స్పష్టంగా మాట్లాడి, మీ డిజిటల్ డోనర్ కార్డును పంచుకోండి.",
          ta: "படி 4: உங்கள் குடும்பத்தாருடன் வெளிப்படையாகப் பேசி, டிஜிட்டல் நன்கொடையாளர் அட்டையைப் பகிருங்கள்.",
          kn: "ಹಂತ 4: ನಿಮ್ಮ ಕುಟುಂಬದವರೊಂದಿಗೆ ಮುಕ್ತವಾಗಿ ಮಾತನಾಡಿ ಮತ್ತು ನಿಮ್ಮ ಡಿಜಿಟಲ್ ದಾನಿ ಕಾರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಿ.",
          es: "Paso 4: Hable abiertamente con su familia y comparta su tarjeta digital de donante para que conozcan su deseo.",
        },
      },
    ],
  },
];

export function formatVideoTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function getActiveChapterAndCaption(
  video: AwarenessVideoItem,
  currentTimeSec: number,
  language: AwarenessLanguageCode
): { chapter: AwarenessVideoChapter; caption: string; chapterIndex: number } {
  const chapters = video.chapters;
  const idx = chapters.findIndex(
    (c) => currentTimeSec >= c.startSec && currentTimeSec < c.endSec
  );
  const resolvedIndex =
    idx !== -1 ? idx : currentTimeSec >= video.durationSec ? chapters.length - 1 : 0;
  const chapter = chapters[Math.max(0, resolvedIndex)];
  const caption = chapter.captions[language] || chapter.captions.en;
  return { chapter, caption, chapterIndex: Math.max(0, resolvedIndex) };
}

export function filterAwarenessVideos(
  videos: AwarenessVideoItem[],
  filters: {
    category?: AwarenessVideoCategory | "All";
    language?: AwarenessLanguageCode | "all";
    search?: string;
    publishedOnly?: boolean;
  }
): AwarenessVideoItem[] {
  const q = (filters.search || "").trim().toLowerCase();
  return videos.filter((v) => {
    if (filters.publishedOnly && !v.published) return false;
    if (filters.category && filters.category !== "All" && v.category !== filters.category) {
      return false;
    }
    if (
      filters.language &&
      filters.language !== "all" &&
      !v.languages.includes(filters.language)
    ) {
      return false;
    }
    if (q) {
      const hay = `${v.title} ${v.description} ${v.category} ${v.medicalSource}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function toggleAwarenessVideoStatus(
  videos: AwarenessVideoItem[],
  videoId: string
): AwarenessVideoItem[] {
  return videos.map((v) =>
    v.id === videoId
      ? {
          ...v,
          published: !v.published,
          updatedAt: new Date().toISOString().slice(0, 10),
        }
      : v
  );
}

export function createAwarenessVideo(input: {
  title: string;
  category: AwarenessVideoCategory;
  description: string;
  durationSec: number;
  medicalSource: string;
  languages: AwarenessLanguageCode[];
  thumbnailUrl?: string;
  youtubeEmbedId?: string;
  published?: boolean;
}): AwarenessVideoItem {
  const safeDuration = Math.max(60, Math.min(1800, Math.round(input.durationSec || 240)));
  const half = Math.floor(safeDuration / 2);
  const langs: AwarenessLanguageCode[] =
    input.languages.length > 0 ? input.languages : ["en"];
  const cleanEmbedId = sanitizeYoutubeEmbedId(input.youtubeEmbedId);

  const defaultThumb =
    input.category === "Organ & Tissue Donation Awareness"
      ? AWARENESS_THUMBNAILS.organDonationFacts
      : input.category === "Inclusive Healthcare & Emergency Communication"
      ? AWARENESS_THUMBNAILS.inclusiveErCommunication
      : AWARENESS_THUMBNAILS.smartVisionGlasses;

  const cap1: Record<AwarenessLanguageCode, string> = {
    en: `Step 1: ${input.title}. ${input.description}`,
    hi: `चरण 1: ${input.title}। ${input.description}`,
    te: `దశ 1: ${input.title}. ${input.description}`,
    ta: `படி 1: ${input.title}. ${input.description}`,
    kn: `ಹಂತ 1: ${input.title}. ${input.description}`,
    es: `Paso 1: ${input.title}. ${input.description}`,
  };

  const cap2: Record<AwarenessLanguageCode, string> = {
    en: `Step 2: Verified clinical guidance from ${input.medicalSource}. Share these simple steps with family caregivers and emergency contacts.`,
    hi: `चरण 2: ${input.medicalSource} द्वारा सत्यापित मार्गदर्शन। इन आसान चरणों को परिवार के साथ साझा करें।`,
    te: `దశ 2: ${input.medicalSource} ద్వారా ధృవీకరించబడిన వైద్య మార్గదర్శనం. కుటుంబ సభ్యులతో పంచుకోండి.`,
    ta: `படி 2: ${input.medicalSource} சரிபார்த்த மருத்துவ வழிகாட்டுதல். குடும்பத்தாருடன் பகிருங்கள்.`,
    kn: `ಹಂತ 2: ${input.medicalSource} ದೃಢೀಕರಿಸಿದ ವೈದ್ಯಕೀಯ ಮಾರ್ಗದರ್ಶನ. ಕುಟುಂಬದವರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ.`,
    es: `Paso 2: Guía clínica verificada por ${input.medicalSource}. Compártala con su familia y contactos de emergencia.`,
  };

  return {
    id: `vid-custom-${Date.now()}`,
    title: input.title.trim(),
    category: input.category,
    description: input.description.trim(),
    thumbnailUrl: input.thumbnailUrl || defaultThumb,
    youtubeEmbedId: cleanEmbedId || undefined,
    durationSec: safeDuration,
    durationLabel: formatVideoTime(safeDuration),
    quality: "HD 1080p",
    viewsLabel: "New release",
    medicalSource: input.medicalSource.trim() || "Care Preempt Clinical Board",
    clinicalInstructor: "Care Preempt Verified Clinical Faculty",
    published: input.published ?? true,
    updatedAt: new Date().toISOString().slice(0, 10),
    languages: langs,
    chapters: [
      {
        id: `ch-c1-${Date.now()}`,
        title: "Follow the Core Safety Steps Calmly",
        startSec: 0,
        endSec: half,
        visualSceneTag: `Step 1 · ${input.category}`,
        keyTakeaway: input.description.trim(),
        doAction: "Follow each demonstrated step calmly in order and double-check details.",
        avoidAction: "Do not rush or skip essential safety verification steps.",
        captions: cap1,
      },
      {
        id: `ch-c2-${Date.now()}`,
        title: "Share This Checklist with Family & Caregivers",
        startSec: half,
        endSec: safeDuration,
        visualSceneTag: "Step 2 · Family Care Checklist",
        keyTakeaway: `Verified by ${input.medicalSource.trim() || "Care Preempt Clinical Board"}.`,
        doAction: "Save this guide and review it with family guardians ahead of emergencies.",
        avoidAction: "Do not wait for an urgent crisis to learn how to use your device.",
        captions: cap2,
      },
    ],
  };
}

function getDefaultStorage(): SimpleStorage | null {
  if (typeof localStorage === "undefined") return null;
  return localStorage;
}

export function loadAwarenessVideos(
  storage: SimpleStorage | null = getDefaultStorage()
): AwarenessVideoItem[] {
  if (!storage) return [...PREDEFINED_AWARENESS_VIDEOS];
  try {
    const raw = storage.getItem(AWARENESS_VIDEOS_KEY);
    if (!raw) {
      storage.setItem(
        AWARENESS_VIDEOS_KEY,
        JSON.stringify(PREDEFINED_AWARENESS_VIDEOS)
      );
      return [...PREDEFINED_AWARENESS_VIDEOS];
    }
    const parsed = JSON.parse(raw) as AwarenessVideoItem[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : [...PREDEFINED_AWARENESS_VIDEOS];
  } catch {
    return [...PREDEFINED_AWARENESS_VIDEOS];
  }
}

export function saveAwarenessVideos(
  videos: AwarenessVideoItem[],
  storage: SimpleStorage | null = getDefaultStorage()
): void {
  if (!storage) return;
  try {
    storage.setItem(AWARENESS_VIDEOS_KEY, JSON.stringify(videos));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("awareness-catalog-updated"));
    }
  } catch {
    // ignore quota errors
  }
}
