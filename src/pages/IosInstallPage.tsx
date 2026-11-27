import React from 'react';
import { Apple, CheckCircle2, ExternalLink, Info, Share, Smartphone } from 'lucide-react';
import { usePageMeta } from '../components/Layout';
import { ReleaseCatalog } from '../types/release';

export const IosInstallPage: React.FC<{ catalog: ReleaseCatalog }> = ({ catalog }) => {
  usePageMeta(
    'iOS Installation Guide — OmniDoc Studio Download Center',
    'Install OmniDoc Studio Mobile as an iOS PWA on iPhone and iPad via Safari Add to Home Screen, and review native TestFlight / IPA signing status.',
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

      <section className="glass-panel rounded-3xl p-6 space-y-4 border border-sky-300/25">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-emerald-300 font-semibold text-sm">
            <CheckCircle2 className="w-4 h-4" /> Instant Install Available: iOS Mobile App (PWA)
          </div>
          <a
            href={catalog.ios.pwaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs transition-colors"
          >
            <Smartphone className="w-3.5 h-3.5" />
            Open iOS Mobile App <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <ol className="space-y-3 text-sm text-slate-300 list-decimal pl-5">
          <li>
            Open{' '}
            <a
              href={catalog.ios.pwaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-300 underline"
            >
              {catalog.ios.pwaUrl}
            </a>{' '}
            in <strong>Safari</strong> on your iPhone or iPad (must be Safari on iOS for Home Screen install).
          </li>
          <li>
            Tap Safari&apos;s <Share className="inline w-4 h-4 text-sky-300 mx-0.5" /> <strong>Share</strong> icon in the bottom toolbar.
          </li>
          <li>
            Scroll down and tap <strong>Add to Home Screen</strong> -&gt; <strong>Add</strong>. OmniDoc Studio Mobile launches fullscreen from your iOS Home Screen using your shared OmniDoc account.
          </li>
        </ol>
      </section>

      <div className="glass-panel rounded-3xl p-6 space-y-3 border border-sky-300/15">
        <div className="flex items-center gap-2 text-sky-200 font-semibold text-sm">
          <Info className="w-4 h-4" /> Native `.ipa` / TestFlight Status: Awaiting Apple Developer Signing
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">{catalog.ios.notes}</p>
      </div>

      <section className="glass-panel rounded-3xl p-6 space-y-3">
        <h2 className="text-lg font-bold text-white">Why Direct Public IPA Downloads Are Not Provided</h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          Apple iOS enforces mandatory cryptographic code signing paired with an Apple Provisioning
          Profile. Standard iOS devices refuse arbitrary unsigned <code>.ipa</code> links downloaded from a browser.
          Official native distribution happens exclusively through:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-300">
          <li><strong>Apple TestFlight</strong> (beta invitations once signed archives are uploaded to App Store Connect)</li>
          <li><strong>Apple App Store</strong> (public review approval)</li>
          <li><strong>Ad Hoc Provisioning</strong> (only on developer-registered device UDIDs)</li>
        </ul>
      </section>
    </div>
  );
};
