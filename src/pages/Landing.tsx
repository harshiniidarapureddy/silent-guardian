import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import {
  Shield,
  Siren,
  ArrowRight,
  CheckCircle2,
  Lock,
  PlayCircle,
  Hospital,
  UserCheck,
  ShieldCheck,
} from "lucide-react";
import { OnboardingVideoExplainer } from "../components/patient/OnboardingVideoExplainer";
import heroClinicalImg from "../assets/images/hero_clinical_command_1795616132243.jpg";

const CAPABILITIES = [
  {
    num: "01",
    title: "Multilingual AI Health Triage",
    text: "Evaluates acute symptoms across English, Hindi, Telugu, Tamil, Bengali, and Spanish—flagging stroke or cardiac red flags immediately and guiding specialist routing.",
  },
  {
    num: "02",
    title: "Live Hospital ICU & Bed Telemetry",
    text: "Tracks real-time ICU, Emergency Room, and ventilator availability across 520+ verified hospitals prior to ambulance dispatch.",
  },
  {
    num: "03",
    title: "Family Guardian Alert Network",
    text: "Automatically notifies designated family guardians with live vitals, GPS coordinates, and ambulance handoff status during urgent clinical events.",
  },
  {
    num: "04",
    title: "Inclusive Accessibility & Assistive Hub",
    text: "Built-in Hands-Free Voice Mode, Visual-First high-contrast alerts, Smart Vision Glasses guidance, and essential home monitoring devices.",
  },
  {
    num: "05",
    title: "Emergency Blood & Organ Donor Registry",
    text: "Direct blood group donor matching alongside a verifiable Digital Organ Donor Pledge Card with next-of-kin coordination.",
  },
  {
    num: "06",
    title: "500+ Verified Medicine & First-Aid Library",
    text: "Clinical drug reference with dosage safety disclosures and step-by-step multilingual audio-visual first-aid protocols.",
  },
];

const METRICS = [
  { value: "520+", label: "Verified Hospitals & Trauma Centers" },
  { value: "480+", label: "Tracked Live ICU & ER Beds" },
  { value: "2,400+", label: "Daily Triage & Safety Assessments" },
  { value: "1,150+", label: "Coordinated 108 EMS Fleet Units" },
];

export default function Landing() {
  const [showVideoModal, setShowVideoModal] = useState(false);

  useEffect(() => {
    if (!showVideoModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowVideoModal(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showVideoModal]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-teal-700 flex items-center justify-center">
              <Shield className="text-white" size={16} aria-hidden="true" />
            </div>
            <span className="font-display font-bold text-lg text-slate-900 tracking-tight whitespace-nowrap">
              Care Preempt
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#capabilities" className="whitespace-nowrap hover:text-slate-900 transition-colors">
              Capabilities
            </a>
            <Link to="/patient" className="whitespace-nowrap hover:text-slate-900 transition-colors">
              User Portal
            </Link>
            <Link to="/hospital" className="whitespace-nowrap hover:text-slate-900 transition-colors">
              Hospital Command
            </Link>
            <Link to="/admin" className="whitespace-nowrap hover:text-slate-900 transition-colors">
              Admin Console
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link to="/auth?mode=signup">
              <Button className="rounded-lg bg-teal-700 hover:bg-teal-800 text-white h-9 px-4 text-sm font-semibold">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Editorial Clinical Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 sg-fade-in">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-800">
                Multilingual AI Triage · Family Guardian Net · 520+ Hospitals · 24/7 EMS
              </p>

              <h1
                className="font-display mt-4 font-bold text-slate-900 tracking-tight leading-[1.08]"
                style={{ fontSize: "clamp(2.25rem, 4vw, 3.5rem)" }}
              >
                Proactive care that protects before emergencies escalate.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Connect immediately to structured clinical triage, live emergency bed availability, family guardian alerts, and accessible first-aid guidance in your preferred language.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/patient/triage">
                  <Button className="rounded-lg bg-teal-700 hover:bg-teal-800 text-white h-11 px-6 text-sm font-semibold">
                    Start AI Triage
                    <ArrowRight size={16} className="ml-2" aria-hidden="true" />
                  </Button>
                </Link>
                <Link to="/patient/alerts">
                  <Button
                    variant="outline"
                    className="rounded-lg border-red-200 bg-red-50/70 text-red-700 hover:bg-red-100 hover:text-red-800 h-11 px-5 text-sm font-semibold"
                  >
                    <Siren size={16} className="mr-2" aria-hidden="true" />
                    Emergency SOS
                  </Button>
                </Link>
                <Button
                  type="button"
                  variant="ghost"
                  data-testid="landing-watch-video-btn"
                  onClick={() => setShowVideoModal(true)}
                  className="rounded-lg text-slate-700 hover:text-slate-900 h-11 px-4 text-sm font-semibold cursor-pointer"
                >
                  <PlayCircle size={17} className="mr-2 text-teal-700" aria-hidden="true" />
                  Watch 60s Guide
                </Button>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-teal-700 shrink-0" aria-hidden="true" />
                  NABH &amp; ISO-27001 Aligned
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-teal-700 shrink-0" aria-hidden="true" />
                  WCAG 2.1 AA Adaptive Modes
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-teal-700 shrink-0" aria-hidden="true" />
                  Real-Time Cloud Sync
                </span>
              </div>
            </div>

            {/* Right Column: Authentic Clinical Photography + Portal Access */}
            <div className="lg:col-span-6 space-y-4 sg-fade-in">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[16/10] shadow-sm">
                <img
                  src={heroClinicalImg}
                  alt="Physician reviewing live emergency triage telemetry on a clinical tablet inside a modern hospital coordination center"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-transparent px-5 py-4 pt-10">
                  <div className="flex items-center justify-between gap-4 text-white">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-300">
                        Unified Clinical Command
                      </div>
                      <div className="text-sm font-semibold text-white mt-0.5">
                        Coordinated user triage, EMS routing, and hospital readiness
                      </div>
                    </div>
                    <span className="font-mono text-xs text-slate-200 shrink-0 tabular-nums">
                      24/7 Active
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Role-Based Portal Gateway */}
              <div className="rounded-2xl bg-slate-900 text-white p-5 border border-slate-800">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300 flex items-center gap-1.5">
                    <Lock size={13} className="text-teal-400" aria-hidden="true" />
                    Secure Role-Based Portal Access
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    Email OTP · Google Auth
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-3.5">
                  <Link
                    to="/auth?role=patient"
                    className="flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-semibold rounded-lg bg-teal-700 hover:bg-teal-600 text-white transition-colors"
                  >
                    <UserCheck size={14} aria-hidden="true" />
                    User Portal
                  </Link>
                  <Link
                    to="/auth?role=hospital"
                    className="flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 transition-colors"
                  >
                    <Hospital size={14} aria-hidden="true" />
                    Hospital Command
                  </Link>
                  <Link
                    to="/auth?role=admin"
                    className="flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 transition-colors"
                  >
                    <ShieldCheck size={14} aria-hidden="true" />
                    Admin Console
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Network Readiness Metric Strip */}
      <section aria-label="Network Readiness Metrics" className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-slate-200">
            {METRICS.map((m) => (
              <div key={m.label} className="lg:px-6 first:lg:pl-0 last:lg:pr-0">
                <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                  {m.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-600 mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Asymmetric Clinical Capabilities Architecture */}
      <section id="capabilities" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Proof Column */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-800">
              Clinical Architecture
            </p>
            <h2 className="font-display text-3xl font-bold text-slate-900 leading-tight">
              Built for rapid clinical intervention and everyday family continuity.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Care Preempt connects users, family guardians, emergency responders, and hospital trauma desks on a single operational layer—reducing intake friction while supporting blind, hard-of-hearing, and mobility-assisted users by default.
            </p>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-800">
                Family-Centered Continuity
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                Structured pre-arrival summaries transfer blood group, active medications, accessibility needs, and verified organ donor directives cleanly to receiving hospital staff.
              </p>
              <div className="pt-2 border-t border-slate-200/80 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="font-bold text-slate-900">WHO / NOTTO Aligned</div>
                  <div className="text-slate-500 mt-0.5">Verified clinical safety standards</div>
                </div>
                <div>
                  <div className="font-bold text-slate-900">Zero-Friction Handoff</div>
                  <div className="text-slate-500 mt-0.5">Synced across User, Hospital &amp; Admin</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Numbered Editorial Capabilities List */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="font-mono text-xs font-semibold text-teal-700">{cap.num}</div>
                  <h3 className="font-display font-bold text-base text-slate-900 mt-2">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">{cap.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet Clinical Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div className="flex items-center gap-2">
            <Shield size={14} className="text-teal-700 shrink-0" aria-hidden="true" />
            <span>© 2026 Care Preempt · Predictive Healthcare Safety Net. Clinical guidance does not replace emergency 108 care.</span>
          </div>
          <div className="flex gap-5 font-medium">
            <Link to="/patient" className="hover:text-slate-900">User Portal</Link>
            <Link to="/hospital" className="hover:text-slate-900">Hospital Command</Link>
            <Link to="/admin" className="hover:text-slate-900">Admin Console</Link>
          </div>
        </div>
      </footer>

      {showVideoModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Care Preempt Multilingual Video Guide"
          data-testid="landing-video-lightbox"
          onClick={() => setShowVideoModal(false)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            className="w-full max-w-4xl py-6 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <OnboardingVideoExplainer
              backLabel="Back to Overview"
              onClose={() => setShowVideoModal(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
