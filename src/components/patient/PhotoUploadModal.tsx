import React, { useState } from "react";
import { X, Upload, Check, Camera } from "lucide-react";
import defaultPatientAvatar from "../../assets/images/avatar_patient_male_1795617462037.jpg";
import femalePatientAvatar from "../../assets/images/avatar_patient_default_1795616088150.jpg";

interface PhotoUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPhoto?: string;
  onSavePhoto: (photoUrl: string) => Promise<void> | void;
}

function makeMonogramSvg(initials: string, bg: string, fg: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="24" fill="${bg}"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="${fg}" font-family="system-ui, -apple-system, sans-serif" font-size="44" font-weight="700" letter-spacing="2">${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const CLINICAL_AVATARS = [
  {
    id: "portrait-default",
    label: "Standard Portrait (Male)",
    url: defaultPatientAvatar,
  },
  {
    id: "portrait-female",
    label: "Standard Portrait (Female)",
    url: femalePatientAvatar,
  },
  {
    id: "mono-teal",
    label: "Teal Clinical Monogram",
    url: makeMonogramSvg("CP", "#0F766E", "#FFFFFF"),
  },
  {
    id: "mono-slate",
    label: "Slate Identity Monogram",
    url: makeMonogramSvg("ID", "#0F172A", "#F8FAFC"),
  },
  {
    id: "mono-emerald",
    label: "Care Verified Monogram",
    url: makeMonogramSvg("MD", "#065F46", "#ECFDF5"),
  },
  {
    id: "mono-blue",
    label: "Patient Registry Badge",
    url: makeMonogramSvg("PT", "#1E3A8A", "#EFF6FF"),
  },
];

export const PhotoUploadModal: React.FC<PhotoUploadModalProps> = ({
  isOpen,
  onClose,
  currentPhoto,
  onSavePhoto,
}) => {
  const initial =
    currentPhoto && !currentPhoto.includes("dicebear.com")
      ? currentPhoto
      : CLINICAL_AVATARS[0].url;
  const [selectedPhoto, setSelectedPhoto] = useState<string>(initial);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPreviewError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setPreviewError("Please choose a valid image file (JPG, PNG, WebP).");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setPreviewError("Image size exceeds 5MB limit. Please select a smaller photo.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setSelectedPhoto(result);
      }
    };
    reader.onerror = () => {
      setPreviewError("Failed to read photo file. Please try again.");
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      await onSavePhoto(selectedPhoto);
      onClose();
    } catch {
      setPreviewError("Could not update profile photo. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
      <div
        className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="photo-modal-title"
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-teal-700 text-white rounded-lg">
              <Camera className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h3 id="photo-modal-title" className="text-base font-bold text-slate-900">
                Profile Photo &amp; Health ID Portrait
              </h3>
              <p className="text-xs text-slate-500">
                Upload a clear photo or choose an identity badge for emergency records
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200/70 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {previewError && (
            <div className="p-3 text-xs bg-red-50 text-red-700 rounded-lg border border-red-200 font-medium">
              {previewError}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center gap-5 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <div className="relative shrink-0">
              <img
                src={selectedPhoto}
                alt="Profile photo preview"
                className="w-20 h-20 rounded-xl object-cover border border-slate-300 bg-white"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = CLINICAL_AVATARS[0].url;
                }}
              />
              <div className="absolute -bottom-1 -right-1 bg-teal-700 text-white p-1 rounded-full">
                <Check className="w-3 h-3 stroke-[3]" />
              </div>
            </div>
            <div className="flex-1 text-center sm:text-left space-y-2">
              <div className="text-sm font-semibold text-slate-900">
                Active Digital Health ID Portrait
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Displayed on your patient identity card, emergency hospital intake handoff, and guardian notifications.
              </p>
              <label className="inline-flex items-center gap-2 px-3.5 py-2 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
                <span>Upload Photo (JPG, PNG, WebP)</span>
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/webp"
                  className="hidden"
                  onChange={handleFileUpload}
                />
              </label>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                Standard Portrait &amp; Privacy Monograms
              </span>
              <span className="text-[11px] text-slate-500">Select an option</span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 p-2 bg-slate-50 rounded-xl border border-slate-200">
              {CLINICAL_AVATARS.map((preset) => {
                const isSelected = selectedPhoto === preset.url;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setSelectedPhoto(preset.url);
                      setPreviewError(null);
                    }}
                    title={preset.label}
                    className={`relative rounded-xl overflow-hidden aspect-square border-2 transition-all bg-white ${
                      isSelected
                        ? "border-teal-700 ring-2 ring-teal-700/25"
                        : "border-slate-200 hover:border-slate-400"
                    }`}
                  >
                    <img
                      src={preset.url}
                      alt={preset.label}
                      className="w-full h-full object-cover"
                    />
                    <span className="sr-only">{preset.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSelectedPhoto(CLINICAL_AVATARS[0].url)}
            className="text-xs text-teal-800 hover:text-teal-900 font-semibold"
          >
            Reset to Standard Portrait
          </button>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="inline-flex items-center gap-2 px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-lg text-xs font-semibold transition-colors disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Profile Photo"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
