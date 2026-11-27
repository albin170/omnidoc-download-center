import React from 'react';
import { Apple, ExternalLink, Info } from 'lucide-react';
import { usePageMeta } from '../components/Layout';
import { ReleaseCatalog } from '../types/release';

export const IosInstallPage: React.FC<{ catalog: ReleaseCatalog }> = ({ catalog }) => {
  usePageMeta(
    'iOS Installation Guide — OmniDoc Studio Download Center',
    'iOS installation options, TestFlight availability, Apple IPA code-signing restrictions, and Web Studio access on iPhone and iPad.',
    '/install/ios'
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-sky-400/15 border border-sky-300/30 flex items-center justify-center">
          <Apple className="w-6 h-6 text-sky-200" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">iPhone &amp; iPad</p>
          <h1 className="text-3xl font-bold text-white">iOS Distribution &amp; Installation Guide</h1>
        </div>
      </div>

      <div className="glass-panel rounded-3xl p-6 space-y-3 border border-sky-300/20">
        <div className="flex items-center gap-2 text-sky-200 font-semibold text-sm">
          <Info className="w-4 h-4" /> Current iOS Release Status: Prepared in Source (Awaiting Apple Signing)
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">{catalog.ios.notes}</p>
      </div>

      <section className="glass-panel rounded-3xl p-6 space-y-3">
        <h2 className="text-lg font-bold text-white">Why Direct Public IPA Downloads Are Not Provided</h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          Apple iOS enforces mandatory cryptographic code signing paired with an Apple Provisioning
          Profile. An unsigned or arbitrary <code>.ipa</code> file cannot be installed from Safari on a
          standard iPhone. Legitimate iOS installation happens strictly through:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-300">
          <li><strong>Apple TestFlight</strong> (beta invitations once signed archives are uploaded to App Store Connect)</li>
          <li><strong>Apple App Store</strong> (public review approval)</li>
          <li><strong>Ad Hoc Provisioning</strong> (only on developer-registered device UDIDs)</li>
        </ul>
      </section>

      <section className="glass-panel rounded-3xl p-6 space-y-3">
        <h2 className="text-lg font-bold text-white">Use OmniDoc Studio on iOS Today via Web App</h2>
        <p className="text-sm text-slate-300">
          Open{' '}
          <a
            href={catalog.webAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-300 underline inline-flex items-center gap-1"
          >
            {catalog.webAppUrl} <ExternalLink className="w-3.5 h-3.5" />
          </a>{' '}
          in Safari on iPhone or iPad, tap <strong>Share</strong>, and select{' '}
          <strong>Add to Home Screen</strong> to access your exact same account and documents.
        </p>
      </section>
    </div>
  );
};
