import React from 'react';
import { usePageMeta } from '../components/Layout';

const CHANGELOG_ITEMS = [
  {
    version: 'v2.3.0',
    subtitle: 'Website-Matched Liquid Glass UI, 5-Tab Navigation, Interactive PDF Text Editing & CI/Link Verification',
    points: [
      'Matched website Obsidian (#080D18) + Electric Azure (#3B82F6/#38BDF8) + Selective Crimson (#FF3366) design system, Space Grotesk display typography, folded prism logo, and Light/Dark theme switching.',
      'Reorganized mobile shell into 5 website-aligned primary tabs (Dashboard, Documents, Tools, Workspace, Profile) plus slide-over navigation drawer.',
      'Added interactive PDF text span editing (with underlying PDF content-stream scrubbing), Document Library sorting, list/grid toggle, multi-select batch actions, cloud document rename, and custom aspect-locked Image Resize/Rotate/Scan Boost.',
      'Fixed production /.well-known App Links / AASA JSON serving, iOS Keychain vault hardwareBacked attestation honesty, KVM-accelerated Android emulator CI, and macOS iOS Simulator + conditional IPA/TestFlight pipeline.',
    ],
  },
  {
    version: 'v2.2.0',
    subtitle: 'Android R8 Release, Capacitor iOS Keychain Platform & Automated Release Pipelines',
    points: [
      'Enabled Android R8 minification & resource shrinking with Capacitor keep rules, reducing signed APK size to 3.12 MB (3,271,703 bytes) and AAB to 3.89 MB (4,076,727 bytes).',
      'Added @capacitor/ios@^7.4.4 Xcode project with Info.plist camera/photo/files usage keys, omnidoc:// scheme, Associated Domains App Links, and native Swift Apple Keychain SecureVaultPlugin.',
      'Added GitHub Actions workflows for automated Android release signing/verification and macOS iOS Simulator + conditional Xcode Archive exports.',
    ],
  },
  {
    version: 'v2.1.0',
    subtitle: 'Security Remediation, Encrypted Offline Vault, OCR/Image Studio & Team Workspaces',
    points: [
      'Resolved all npm audit advisories (replaced xlsx@0.18.5 with @datalens-tech/xlsx@^0.20.3 and applied image-size@^2.2.0 override).',
      'Encrypted user-scoped offline caches with WebCrypto AES-GCM 256-bit and switched native file I/O to 384 KB chunked streaming.',
      'Implemented destructive PDF content-stream redaction (pako FlateDecode & TJ kerning scrubbing) verified by binary and PDF.js extraction.',
      'Shipped OCR & Image Studio, 15-endpoint Team Workspaces collaboration, and server /api/v1/admin/me guarded Admin Console.',
    ],
  },
  {
    version: 'v2.0.0',
    subtitle: 'Full Studio Parity & Deep-Link Architecture',
    points: [
      'Launched Word Studio, PowerPoint Slides Studio, Batch Conversion Queue with ZIP archiving, inline Library Preview modal, and unified 5-tab mobile navigation.',
    ],
  },
];

export const WhatsNewPage: React.FC = () => {
  usePageMeta(
    "What's New — OmniDoc Studio Download Center",
    'Explore what changed in OmniDoc Studio Mobile v2.2.0, v2.1.0, and v2.0.0.',
    '/whats-new'
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">Product Evolution</p>
        <h1 className="text-3xl font-bold text-white mt-1">What&apos;s New in OmniDoc Studio Mobile</h1>
        <p className="text-sm text-slate-400 mt-1">
          Every improvement connects to the shared OmniDoc Studio FastAPI backend and PostgreSQL database.
        </p>
      </div>

      <div className="space-y-6">
        {CHANGELOG_ITEMS.map((item) => (
          <section key={item.version} className="glass-panel rounded-3xl p-6 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-400/20 text-sky-200 border border-sky-300/30">
                {item.version}
              </span>
              <h2 className="text-lg font-bold text-white">{item.subtitle}</h2>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300">
              {item.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
};
