import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../components/Layout';

const FAQS = [
  {
    q: 'Does OmniDoc Studio Mobile require a separate account from the web app?',
    a: 'No. Mobile and Web connect directly to the same OmniDoc Studio FastAPI backend and PostgreSQL database, preserving your organization role, workspace memberships, documents, and plan limits.',
  },
  {
    q: 'Can I edit or redact PDFs without an internet connection?',
    a: 'Yes. PDF rendering, page organization, annotations, and destructive PDF content-stream redaction run locally on-device using a bundled PDF.js worker and pdf-lib/pako.',
  },
  {
    q: 'Why does the Android card show pending release if GitHub Releases has no APK uploaded yet?',
    a: 'This Download Center verifies published binaries strictly via the GitHub Releases API. It never displays invented download links or unverified placeholder APK URLs.',
  },
  {
    q: 'Why is there no direct IPA download button for iPhone?',
    a: 'Apple requires cryptographic provisioning profiles tied to TestFlight, the App Store, or registered Ad Hoc device UDIDs. Standard iOS devices cannot install an arbitrary public IPA link from a browser. Use OmniDoc Web Studio in Safari meanwhile.',
  },
  {
    q: 'How do I verify an Android APK before installing it?',
    a: 'Run sha256sum (macOS/Linux) or Get-FileHash (Windows PowerShell) on the downloaded .apk and confirm it matches the SHA-256 checksum published on the Android card and Release History page.',
  },
];

export const FaqPage: React.FC = () => {
  usePageMeta(
    'FAQ — OmniDoc Studio Download Center',
    'Frequently asked questions covering shared accounts, offline capabilities, SHA-256 verification, Android sideloading, and iOS TestFlight status.',
    '/faq'
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">Help Center</p>
        <h1 className="text-3xl font-bold text-white mt-1">Frequently Asked Questions</h1>
      </div>

      <div className="space-y-4">
        {FAQS.map((item) => (
          <details key={item.q} open className="glass-panel rounded-2xl p-5 space-y-2">
            <summary className="cursor-pointer font-semibold text-white text-sm sm:text-base">
              {item.q}
            </summary>
            <p className="text-sm text-slate-300 leading-relaxed pt-1">{item.a}</p>
          </details>
        ))}
      </div>

      <div className="text-xs text-sky-300 flex gap-6">
        <Link to="/install/android" className="underline underline-offset-4">Android Install Guide</Link>
        <Link to="/support" className="underline underline-offset-4">Contact &amp; Issue Trackers</Link>
      </div>
    </div>
  );
};
