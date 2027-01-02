import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Apple,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Globe,
  HardDriveDownload,
  Layers,
  Lock,
  Monitor,
  Shield,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { usePageMeta } from '../components/Layout';
import { formatFileBytes, formatMetadataField, formatReleaseDate } from '../services/releaseService';
import { ReleaseCatalog } from '../types/release';

const SCREENSHOTS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    caption: 'AURON Liquid Glass dashboard, quick search, storage usage & studio launchers',
    src: '/screenshots/dashboard.png?v=260',
  },
  {
    id: 'studios',
    label: 'All Studios',
    caption: 'PDF, AI PDF Studio, Templates Gallery, Utility Tools, Labs & Workflows',
    src: '/screenshots/studios.png?v=260',
  },
  {
    id: 'pdf',
    label: 'PDF Studio',
    caption: 'Offline PDF rendering, annotations, permanent redaction & AURON AI assist',
    src: '/screenshots/pdf-studio.png?v=260',
  },
  {
    id: 'convert',
    label: 'Conversion',
    caption: '11-format on-device & cloud conversion queue with ZIP archive export',
    src: '/screenshots/convert-studio.png?v=260',
  },
  {
    id: 'tools',
    label: 'Utility Tools',
    caption: '8 instant offline tools: Counter, PDF Pages, JSON, CSV, Diff, SHA-256 & Naming',
    src: '/screenshots/tools.png?v=260',
  },
  {
    id: 'vault',
    label: 'Vault',
    caption: 'Cloud documents, version history restore & encrypted offline cache',
    src: '/screenshots/vault.png?v=260',
  },
] as const;

export const HomePage: React.FC<{
  catalog: ReleaseCatalog;
  liveSource: 'github_api' | 'static_manifest' | 'fallback';
  loading: boolean;
}> = ({ catalog, liveSource, loading }) => {
  usePageMeta(
    'AURON Download Center — Your Documents. Your Studio. Everywhere.',
    'Download AURON (OmniDoc Studio Mobile v2.6.0) with verified SHA-256 Android APK & AAB releases, genuine v2.6.0 screenshots, iOS PWA install, and Web Studio access.',
    '/'
  );

  const [activeShotIdx, setActiveShotIdx] = useState(0);
  const [copiedSha, setCopiedSha] = useState(false);

  const latestStable =
    catalog.releases.find((r) => r.channel === 'stable') || catalog.releases[0] || null;

  const displayVersion = latestStable?.version || null;
  const displayVersionCode = latestStable?.versionCode ?? null;
  const displaySize = latestStable?.apk?.sizeBytes ?? null;
  const displaySha = latestStable?.apk?.sha256 || null;
  const displayMinOs = latestStable?.minAndroidVersion || null;
  const displayDate = formatReleaseDate(latestStable?.releaseDate || null);
  const liveApkUrl = latestStable?.apk?.downloadUrl || null;
  const liveAabUrl = latestStable?.aab?.downloadUrl || null;

  const copyChecksum = async () => {
    if (!displaySha) return;
    try {
      await navigator.clipboard.writeText(displaySha);
      setCopiedSha(true);
      setTimeout(() => setCopiedSha(false), 2000);
    } catch {
      // clipboard blocked
    }
  };

  const activeShot = SCREENSHOTS[activeShotIdx];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      {/* Hero Section */}
      <section className="pt-12 pb-16 lg:pt-20 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-xs text-sky-200 border border-sky-300/25">
            <img src="/brand/auron-emblem.svg?v=260" alt="" className="w-4 h-4 rounded-sm" />
            <span>
              AURON · {displayVersion ? `v${displayVersion}` : 'Not provided'}
            </span>
            <span className="text-slate-500">·</span>
            <span className="text-sky-300/90">
              {loading
                ? 'Checking releases…'
                : liveSource === 'github_api'
                  ? 'Live GitHub Releases'
                  : 'Manifest Synced'}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
            Your Documents. Your Studio.{' '}
            <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-sky-400 bg-clip-text text-transparent">
              Everywhere.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
            Access OmniDoc Studio on your devices with a secure, unified document workspace.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {liveApkUrl ? (
              <a
                href={liveApkUrl}
                download
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors shadow-[0_0_35px_-6px_rgba(56,189,248,0.65)]"
              >
                <Download className="w-4 h-4" />
                Download for Android
              </a>
            ) : (
              <a
                href="#android-card"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors shadow-[0_0_35px_-6px_rgba(56,189,248,0.65)]"
              >
                <Download className="w-4 h-4" />
                Download for Android
              </a>
            )}

            <a
              href="#ios-card"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl glass-panel text-slate-100 hover:border-sky-300/40 font-medium text-sm transition-colors"
            >
              <Apple className="w-4 h-4 text-sky-200" />
              Get OmniDoc for iOS
            </a>

            <a
              href={catalog.webAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl glass-panel text-sky-200 hover:border-sky-300/40 font-medium text-sm transition-colors"
            >
              <Globe className="w-4 h-4" />
              Explore Web Version
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-xs">
            <div className="glass-panel rounded-2xl p-3">
              <div className="text-slate-400">Latest Version</div>
              <div className="text-white font-semibold mt-0.5">
                {displayVersion ? `v${displayVersion}` : 'Not provided'}
              </div>
            </div>
            <div className="glass-panel rounded-2xl p-3">
              <div className="text-slate-400">Android Package</div>
              <div className="text-white font-semibold mt-0.5">
                {displaySize ? `${(displaySize / (1024 * 1024)).toFixed(2)} MB APK` : 'Not provided'}
              </div>
            </div>
            <div className="glass-panel rounded-2xl p-3">
              <div className="text-slate-400">Shared Cloud Sync</div>
              <div className="text-sky-300 font-semibold mt-0.5">FastAPI + Postgres</div>
            </div>
            <div className="glass-panel rounded-2xl p-3">
              <div className="text-slate-400">Signing Verification</div>
              <div className="text-emerald-300 font-semibold mt-0.5">SHA-256 + v1/v2</div>
            </div>
          </div>
        </div>

        {/* Genuine Mobile App Screenshots Frame */}
        <div className="lg:col-span-5">
          <div className="glass-panel rounded-3xl p-4 sm:p-5 border border-sky-200/20">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-xs font-medium text-slate-200">
                  Genuine AURON v{displayVersion || '2.6.0'} App Capture
                </span>
              </div>
              <span className="text-[11px] text-sky-300/90 font-mono">390 × 844</span>
            </div>

            <div className="mx-auto max-w-[270px] rounded-[28px] p-2 bg-slate-950/90 border border-sky-300/20 shadow-2xl">
              <img
                src={activeShot.src}
                alt={`AURON (OmniDoc Studio Mobile) — ${activeShot.label} genuine screenshot`}
                className="w-full h-auto rounded-[20px] block object-cover"
              />
            </div>

            <p className="text-xs text-slate-400 text-center mt-3 min-h-[32px]">
              {activeShot.caption}
            </p>

            <div className="grid grid-cols-3 gap-1.5 mt-3">
              {SCREENSHOTS.map((shot, idx) => (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => setActiveShotIdx(idx)}
                  className={`px-2 py-2 rounded-xl text-[11px] font-medium transition-colors ${
                    idx === activeShotIdx
                      ? 'bg-sky-400/20 text-sky-200 border border-sky-300/40'
                      : 'bg-slate-900/60 text-slate-400 border border-transparent hover:text-slate-200'
                  }`}
                >
                  {shot.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Platform Download Cards */}
      <section id="platforms" className="py-12 scroll-mt-20 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
              Platform Distribution
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Download OmniDoc Studio for Your Device
            </h2>
          </div>
          <Link
            to="/releases"
            className="inline-flex items-center gap-1.5 text-sm text-sky-300 hover:text-sky-200 font-medium"
          >
            View full release history <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ANDROID CARD */}
          <article id="android-card" className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-emerald-300" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Android</h3>
                    <p className="text-xs text-slate-400">
                      AURON · Signed R8 Release APK &amp; Play App Bundle · studio.omnidoc.mobile
                    </p>
                  </div>
                </div>
                {liveApkUrl ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified Release
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-500/15 text-amber-200 border border-amber-400/30">
                    <AlertTriangle className="w-3.5 h-3.5" /> Release Asset Pending Upload
                  </span>
                )}
              </div>

              <dl className="grid grid-cols-2 gap-3 text-xs bg-slate-950/55 rounded-2xl p-4 border border-sky-200/10">
                <div>
                  <dt className="text-slate-400">Latest Version</dt>
                  <dd className="text-white font-semibold mt-0.5">
                    {displayVersion ? `v${displayVersion}` : 'Not provided'}{' '}
                    {displayVersionCode !== null ? `(Build ${displayVersionCode})` : '(Build: Not provided)'}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">APK Size</dt>
                  <dd className="text-white font-semibold mt-0.5">{formatFileBytes(displaySize ?? 0)}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Minimum OS</dt>
                  <dd className="text-white font-semibold mt-0.5">{formatMetadataField(displayMinOs)}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Release Date</dt>
                  <dd className="text-white font-semibold mt-0.5">{displayDate}</dd>
                </div>
              </dl>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">Verified APK SHA-256 Checksum</span>
                  {displaySha && (
                    <button
                      type="button"
                      onClick={copyChecksum}
                      className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-200"
                    >
                      {copiedSha ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedSha ? 'Copied' : 'Copy SHA-256'}
                    </button>
                  )}
                </div>
                <code className="block w-full break-all text-[11px] font-mono text-sky-200 bg-slate-950/80 border border-sky-300/15 rounded-xl p-3">
                  {formatMetadataField(displaySha)}
                </code>
              </div>

              <div className="rounded-2xl bg-sky-950/30 border border-sky-300/15 p-3.5 text-xs text-slate-300 flex gap-2.5">
                <Shield className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                <div>
                  Download only from official OmniDoc channels. Android requires enabling{' '}
                  <strong className="text-white">Install unknown apps</strong> for direct APK
                  sideloading, and Google Play publication has not been submitted yet.
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-sky-200/10">
              <div className="flex flex-wrap gap-3">
                {liveApkUrl ? (
                  <a
                    href={liveApkUrl}
                    download
                    className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors"
                  >
                    <HardDriveDownload className="w-4 h-4" />
                    {displaySize
                      ? `Download APK (${(displaySize / (1024 * 1024)).toFixed(2)} MB)`
                      : 'Download APK'}
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-800/80 text-slate-400 font-semibold text-sm border border-slate-700 cursor-not-allowed"
                  >
                    <Download className="w-4 h-4" />
                    APK Unavailable Until GitHub Release Upload
                  </button>
                )}

                {liveAabUrl && (
                  <a
                    href={liveAabUrl}
                    download
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl glass-panel text-sky-200 hover:border-sky-300/40 text-sm font-medium"
                  >
                    AAB Bundle
                  </a>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-sky-300 pt-1">
                <Link to="/install/android" className="hover:text-sky-200 underline underline-offset-4">
                  Installation Instructions
                </Link>
                <Link to="/releases" className="hover:text-sky-200 underline underline-offset-4">
                  View Release Notes
                </Link>
                <a
                  href={`${catalog.sourceRepository}/releases`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-sky-200"
                >
                  GitHub Releases <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </article>

          {/* iOS CARD */}
          <article id="ios-card" className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-sky-400/15 border border-sky-300/30 flex items-center justify-center">
                    <Apple className="w-6 h-6 text-sky-200" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">iOS (iPhone &amp; iPad)</h3>
                    <p className="text-xs text-slate-400">
                      Capacitor iOS Xcode Workspace + Keychain Vault Prepared
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-sky-400/15 text-sky-200 border border-sky-300/30">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                  Mobile Web App Ready · IPA Pending Signing
                </span>
              </div>

              <dl className="grid grid-cols-2 gap-3 text-xs bg-slate-950/55 rounded-2xl p-4 border border-sky-200/10">
                <div>
                  <dt className="text-slate-400">iOS PWA App</dt>
                  <dd className="text-emerald-300 font-semibold mt-0.5">
                    {catalog.ios.version ? `v${catalog.ios.version}` : 'Live PWA'} (Safari Install Ready)
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Supported iOS</dt>
                  <dd className="text-white font-semibold mt-0.5">{catalog.ios.minOs}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">TestFlight / Native IPA</dt>
                  <dd className="text-amber-200 font-semibold mt-0.5">Pending Apple Signing</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Direct IPA Download</dt>
                  <dd className="text-slate-300 font-semibold mt-0.5">Not Distributed Publicly</dd>
                </div>
              </dl>

              <div className="rounded-2xl bg-slate-950/60 border border-sky-200/10 p-4 text-xs text-slate-300 leading-relaxed space-y-2">
                <p className="text-slate-200 font-medium">Instant iOS Install &amp; Apple Distribution Policy</p>
                <p>{catalog.ios.notes}</p>
                <p className="text-slate-400">
                  In iPhone Safari, tap <strong className="text-white">Share</strong> -&gt;{' '}
                  <strong className="text-white">Add to Home Screen</strong> on the mobile app link below
                  to install the standalone 5-tab studio now.
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-sky-200/10">
              <div className="flex flex-wrap gap-3">
                <a
                  href={catalog.ios.pwaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors"
                >
                  <Apple className="w-4 h-4" />
                  Install iOS Mobile App (PWA)
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                {catalog.ios.testFlightUrl ? (
                  <a
                    href={catalog.ios.testFlightUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl glass-panel text-sky-200 text-sm font-medium"
                  >
                    TestFlight <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <a
                    href={catalog.webAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl glass-panel text-sky-200 hover:border-sky-300/40 text-sm font-medium"
                  >
                    Web Studio
                  </a>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-sky-300 pt-1">
                <Link to="/install/ios" className="hover:text-sky-200 underline underline-offset-4">
                  iOS Installation &amp; Apple Signing Guide
                </Link>
                <Link to="/faq" className="hover:text-sky-200 underline underline-offset-4">
                  Why is there no public IPA?
                </Link>
              </div>
            </div>
          </article>
        </div>

        {/* Desktop Coming Soon Cards (Honest Status) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel rounded-2xl p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-sky-200/15 flex items-center justify-center">
                <Monitor className="w-5 h-5 text-sky-300" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Windows Desktop</h3>
                <p className="text-xs text-slate-400">
                  Native installer coming soon · Use Web Studio today in any browser
                </p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700 shrink-0">
              Coming Soon
            </span>
          </div>

          <div className="glass-panel rounded-2xl p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-sky-200/15 flex items-center justify-center">
                <Monitor className="w-5 h-5 text-sky-300" />
              </div>
              <div>
                <h3 className="font-semibold text-white">macOS Desktop</h3>
                <p className="text-xs text-slate-400">
                  Native DMG coming soon · Use Web Studio today in Safari / Chrome
                </p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700 shrink-0">
              Coming Soon
            </span>
          </div>
        </div>
      </section>

      {/* Unified Features */}
      <section id="features" className="py-12 scroll-mt-20 space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
            One Workspace Across Every Screen
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Full Studio Engineering Synced to Your Shared Account
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: <Sparkles className="w-5 h-5 text-sky-300" />,
              title: '4 Mobile Layouts & AURON AI',
              desc: 'Switch between Minimal, Liquid Glass, Professional & Creative layouts with Dark/Light themes, AI PDF Studio, RAG Q&A, and multi-agent workflows.',
            },
            {
              icon: <Layers className="w-5 h-5 text-sky-300" />,
              title: 'Full Studios, Templates & 8 Offline Tools',
              desc: 'PDF editing & real redaction, Word, Slides, Sheets, OCR, Starter & Cloud Templates, 11-format conversions, Workflow Pipelines, and 8 client-side utility tools.',
            },
            {
              icon: <Lock className="w-5 h-5 text-sky-300" />,
              title: 'Hardware Vault, Auth & Signed Updates',
              desc: 'In-app Google Sign-In via Chrome Custom Tabs, AndroidKeyStore / iOS Keychain token vault, SHA-256 verified direct APK upgrades, and Google Play In-App Updates.',
            },
          ].map((feat) => (
            <div key={feat.title} className="glass-panel rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sky-400/10 border border-sky-300/25 flex items-center justify-center">
                {feat.icon}
              </div>
              <h3 className="font-semibold text-white">{feat.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>

        {/* Genuine Screenshot Strip */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {SCREENSHOTS.map((shot) => (
            <figure key={shot.id} className="glass-panel rounded-2xl p-3 space-y-2.5">
              <img
                src={shot.src}
                alt={`AURON (OmniDoc Studio Mobile) ${shot.label}`}
                loading="lazy"
                className="w-full h-auto rounded-xl border border-sky-200/15"
              />
              <figcaption className="text-xs text-slate-300 font-medium text-center">
                {shot.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
};
