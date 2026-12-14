import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, SlidersHorizontal, X, Check } from 'lucide-react';
import {
  CookieConsentPreferences,
  getStoredConsent,
  initConsentManagement,
  saveConsentPreferences,
} from '../utils/consent';

interface CookieConsentProps {
  isModalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
}

export const CookieConsent: React.FC<CookieConsentProps> = ({
  isModalOpen,
  onOpenModal,
  onCloseModal,
}) => {
  const [savedConsent, setSavedConsent] = useState<CookieConsentPreferences | null>(null);
  const [initialized, setInitialized] = useState(false);
  const [analyticsDraft, setAnalyticsDraft] = useState(false);

  useEffect(() => {
    const existing = initConsentManagement();
    setSavedConsent(existing);
    setAnalyticsDraft(Boolean(existing?.analytics));
    setInitialized(true);
  }, []);

  useEffect(() => {
    if (isModalOpen) {
      const current = getStoredConsent();
      setAnalyticsDraft(Boolean(current?.analytics));
    }
  }, [isModalOpen]);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, onCloseModal]);

  const handleAcceptAll = () => {
    const updated = saveConsentPreferences(true, 'accepted');
    setSavedConsent(updated);
    setAnalyticsDraft(true);
    onCloseModal();
  };

  const handleRejectNonEssential = () => {
    const updated = saveConsentPreferences(false, 'rejected');
    setSavedConsent(updated);
    setAnalyticsDraft(false);
    onCloseModal();
  };

  const handleSaveCustom = () => {
    const status = analyticsDraft ? 'custom' : 'rejected';
    const updated = saveConsentPreferences(analyticsDraft, status);
    setSavedConsent(updated);
    onCloseModal();
  };

  const showBanner = initialized && !savedConsent && !isModalOpen;

  return (
    <>
      {/* Non-blocking Floating Cookie Banner */}
      {showBanner && (
        <aside
          role="region"
          aria-label="Cookie and privacy preferences"
          className="fixed bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-24 z-40 max-w-2xl pointer-events-none"
        >
          <div className="pointer-events-auto bg-[#121212]/95 backdrop-blur-md border border-[#292929] rounded-2xl p-4 sm:p-5 shadow-2xl shadow-black/70">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#D15301]/15 border border-[#D15301]/30 flex items-center justify-center shrink-0 mt-0.5 text-[#D15301]">
                <Shield className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0 space-y-3">
                <div>
                  <h2 className="text-xs sm:text-sm font-bold text-[#F5F2ED]">
                    Privacy &amp; Cookie Preferences
                  </h2>
                  <p className="text-xs text-[#A6A6A6] leading-relaxed mt-1">
                    We store your privacy choice locally and only activate optional Google Analytics
                    (via Google Tag Manager) if you choose to enable analytics. Advertising and
                    remarketing cookies are not used on this site.{' '}
                    <Link
                      to="/privacy-policy"
                      className="text-[#D15301] hover:text-[#B94700] underline underline-offset-2 font-medium"
                    >
                      Read Privacy Policy
                    </Link>
                    .
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={handleRejectNonEssential}
                    id="cookie-reject-btn"
                    className="px-3.5 py-2 rounded-lg bg-[#080808] hover:bg-[#171717] text-[#F5F2ED] border border-[#292929] hover:border-[#A6A6A6]/50 text-xs font-semibold transition-colors cursor-pointer min-h-[38px]"
                  >
                    Reject Non-Essential
                  </button>
                  <button
                    type="button"
                    onClick={onOpenModal}
                    id="cookie-manage-btn"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#080808] hover:bg-[#171717] text-[#A6A6A6] hover:text-[#F5F2ED] border border-[#292929] text-xs font-semibold transition-colors cursor-pointer min-h-[38px]"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#D15301]" />
                    <span>Manage Preferences</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    id="cookie-accept-btn"
                    className="px-4 py-2 rounded-lg bg-[#D15301] hover:bg-[#B94700] text-white text-xs font-semibold transition-colors cursor-pointer min-h-[38px]"
                  >
                    Accept All
                  </button>
                </div>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Cookie Preferences Management Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseModal();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-modal-title"
            className="w-full max-w-lg bg-[#121212] border border-[#292929] rounded-2xl shadow-2xl overflow-hidden text-[#F5F2ED]"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-[#080808] border-b border-[#292929] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Shield className="w-4 h-4 text-[#D15301]" />
                <h2 id="cookie-modal-title" className="text-sm sm:text-base font-bold text-[#F5F2ED]">
                  Manage Cookie &amp; Privacy Preferences
                </h2>
              </div>
              <button
                type="button"
                onClick={onCloseModal}
                aria-label="Close Cookie Preferences"
                className="p-1.5 rounded-lg text-[#A6A6A6] hover:text-white hover:bg-[#171717] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto text-xs leading-relaxed">
              <p className="text-[#A6A6A6]">
                Choose which optional technologies may run on <span className="text-[#F5F2ED] font-medium">aniketdubey.com</span>.
                You can revisit or withdraw your consent at any time via the{' '}
                <span className="text-[#F5F2ED]">Cookie Preferences</span> link in the website footer.{' '}
                <Link
                  to="/privacy-policy"
                  onClick={onCloseModal}
                  className="text-[#D15301] hover:text-[#B94700] underline font-medium"
                >
                  Privacy Policy
                </Link>
              </p>

              {/* Category 1: Strictly Necessary */}
              <div className="p-4 rounded-xl bg-[#080808] border border-[#292929] space-y-1.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-bold text-[#F5F2ED]">Strictly Necessary Storage</span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-semibold">
                    <Check className="w-3 h-3" />
                    Always Active
                  </span>
                </div>
                <p className="text-[#A6A6A6]">
                  Essential local browser storage (<code className="text-[#F5F2ED]">aniketdubey_cookie_consent_v1</code>)
                  used strictly to remember your privacy choices and maintain core security protections.
                  Contains no advertising identifiers or tracking profiles.
                </p>
              </div>

              {/* Category 2: Analytics */}
              <div className="p-4 rounded-xl bg-[#080808] border border-[#292929] space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <label
                      htmlFor="cookie-analytics-switch"
                      className="text-sm font-bold text-[#F5F2ED] cursor-pointer block"
                    >
                      Analytics Cookies (Optional)
                    </label>
                    <span className="text-[11px] text-[#A6A6A6]">
                      Google Analytics via Google Tag Manager
                    </span>
                  </div>
                  <button
                    id="cookie-analytics-switch"
                    type="button"
                    role="switch"
                    aria-checked={analyticsDraft}
                    onClick={() => setAnalyticsDraft((prev) => !prev)}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
                      analyticsDraft
                        ? 'bg-[#D15301] border-[#D15301]'
                        : 'bg-[#121212] border-[#292929]'
                    }`}
                  >
                    <span className="sr-only">Toggle Analytics Cookies</span>
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        analyticsDraft ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                <p className="text-[#A6A6A6]">
                  Helps measure aggregate website traffic and page engagement so we can improve
                  advisory content. Remains off unless enabled here. Switching this off removes
                  analytics cookies and prevents Google Tag Manager from loading on subsequent views.
                </p>
              </div>

              {/* Advertising disclosure */}
              <div className="p-3.5 rounded-xl bg-[#080808]/60 border border-[#292929] text-[11px] text-[#A6A6A6]">
                <span className="font-semibold text-[#F5F2ED]">Advertising &amp; Marketing Tags:</span>{' '}
                Not used. Ad storage, ad user data, and ad personalization remain set to{' '}
                <span className="text-[#F5F2ED] font-mono">denied</span> at all times.
              </div>
            </div>

            {/* Footer actions */}
            <div className="px-5 py-4 bg-[#080808] border-t border-[#292929] flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleRejectNonEssential}
                className="px-3.5 py-2 rounded-lg bg-[#121212] hover:bg-[#1a1a1a] text-[#F5F2ED] border border-[#292929] text-xs font-semibold transition-colors cursor-pointer min-h-[38px]"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={handleSaveCustom}
                className="px-3.5 py-2 rounded-lg bg-[#121212] hover:bg-[#1a1a1a] text-[#F5F2ED] border border-[#D15301]/50 hover:border-[#D15301] text-xs font-semibold transition-colors cursor-pointer min-h-[38px]"
              >
                Save Preferences
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="px-4 py-2 rounded-lg bg-[#D15301] hover:bg-[#B94700] text-white text-xs font-semibold transition-colors cursor-pointer min-h-[38px]"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
