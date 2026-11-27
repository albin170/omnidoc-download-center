import React from 'react';
import { usePageMeta } from '../components/Layout';

export const PrivacyPage: React.FC = () => {
  usePageMeta(
    'Privacy Policy — OmniDoc Studio Download Center',
    'Privacy details for the static OmniDoc Studio Download Center and the mobile consent model (version 2026.1).',
    '/privacy'
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">Legal &amp; Consent</p>
        <h1 className="text-3xl font-bold text-white mt-1">Privacy Policy</h1>
        <p className="text-xs text-slate-400 mt-1">Policy Reference: 2026.1</p>
      </div>

      <section className="glass-panel rounded-3xl p-6 space-y-4 text-sm text-slate-300 leading-relaxed">
        <div>
          <h2 className="text-base font-semibold text-white">1. Download Center Portal</h2>
          <p className="mt-1">
            This download website is a static application hosted on HTTPS. It sets no advertising cookies,
            collects no analytics trackers, and does not accept file uploads. When checking live releases,
            your browser requests public metadata from the GitHub Releases API (`api.github.com`).
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">2. OmniDoc Studio Mobile Application</h2>
          <p className="mt-1">
            During registration in OmniDoc Studio Mobile or Web, Terms of Service and Privacy Policy acceptance
            are required, whereas optional AI processing (`ai_processing`) and marketing consent default to
            disabled and are strictly respected in backend consent history records.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">3. On-Device Vault &amp; Data Deletion</h2>
          <p className="mt-1">
            Authentication tokens remain in native Android Keystore or iOS Keychain, offline caches are encrypted
            per user with WebCrypto AES-GCM, and full GDPR account export/deletion tools are available inside
            Profile &amp; Settings.
          </p>
        </div>
      </section>
    </div>
  );
};
