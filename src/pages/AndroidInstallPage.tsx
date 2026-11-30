import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Smartphone, Terminal } from 'lucide-react';
import { usePageMeta } from '../components/Layout';
import { formatMetadataField } from '../services/releaseService';
import { ReleaseCatalog } from '../types/release';

export const AndroidInstallPage: React.FC<{ catalog: ReleaseCatalog }> = ({ catalog }) => {
  usePageMeta(
    'Android Installation Guide — OmniDoc Studio Download Center',
    'Step-by-step instructions to verify SHA-256 checksums, enable Install Unknown Apps safely, and install OmniDoc Studio APK on Android.',
    '/install/android'
  );

  const latest =
    catalog.releases.find((r) => r.channel === 'stable') || catalog.releases[0] || null;
  const apkFilename = latest?.apk?.filename || 'omnidoc-studio-latest.apk';
  const apkSha = latest?.apk?.sha256 || null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center">
          <Smartphone className="w-6 h-6 text-emerald-300" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">Android Setup</p>
          <h1 className="text-3xl font-bold text-white">Android Installation Guide</h1>
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-4 border border-amber-400/25 flex gap-3 text-xs text-slate-200">
        <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0" />
        <div>
          Only install OmniDoc Studio APKs downloaded from this official portal or{' '}
          <a
            href={`${catalog.sourceRepository}/releases`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-300 underline"
          >
            github.com/albin170/omnidoc-studio-mobile/releases
          </a>
          . Never install modified APK mirrors from third-party file sites.
        </div>
      </div>

      <ol className="space-y-5">
        <li className="glass-panel rounded-3xl p-6 space-y-2">
          <h2 className="text-lg font-semibold text-white">1. Requirements &amp; Preparation</h2>
          <p className="text-sm text-slate-300">
            Minimum OS:{' '}
            <strong>{formatMetadataField(latest?.minAndroidVersion)}</strong> · Target SDK:{' '}
            <strong>{formatMetadataField(latest?.targetSdkVersion)}</strong>. If upgrading from an
            earlier OmniDoc Studio Mobile build signed by the same upload certificate, your session
            and AndroidKeyStore entries upgrade seamlessly.
          </p>
        </li>

        <li className="glass-panel rounded-3xl p-6 space-y-3">
          <h2 className="text-lg font-semibold text-white">2. Verify the SHA-256 Checksum</h2>
          <p className="text-sm text-slate-300">
            Compare the downloaded APK&apos;s SHA-256 digest before installing:
          </p>
          <div className="bg-slate-950/80 border border-sky-200/15 rounded-2xl p-4 font-mono text-xs text-sky-200 space-y-2">
            <div className="flex items-center gap-2 text-slate-400">
              <Terminal className="w-3.5 h-3.5" /> macOS / Linux / Android Termux
            </div>
            <code>sha256sum {apkFilename}</code>
            <div className="flex items-center gap-2 text-slate-400 pt-2">
              <Terminal className="w-3.5 h-3.5" /> Windows PowerShell
            </div>
            <code>(Get-FileHash {apkFilename} -Algorithm SHA256).Hash.ToLower()</code>
            <div className="pt-2 text-emerald-300 break-all">
              Expected {latest ? `v${latest.version}` : 'checksum'}: {formatMetadataField(apkSha)}
            </div>
          </div>
        </li>

        <li className="glass-panel rounded-3xl p-6 space-y-2">
          <h2 className="text-lg font-semibold text-white">
            3. Allow &ldquo;Install Unknown Apps&rdquo; for Your Browser / Files App
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            When opening the downloaded <code>.apk</code> on Android, tap <strong>Settings</strong> on the
            system prompt, enable <strong>Allow from this source</strong> for Chrome or your Files
            manager, and confirm <strong>Install</strong>. We recommend turning that permission back
            off immediately after installation completes.
          </p>
        </li>

        <li className="glass-panel rounded-3xl p-6 space-y-2">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            4. Sign In With Your Existing OmniDoc Account
          </h2>
          <p className="text-sm text-slate-300">
            Launch <strong>OmniDoc Studio</strong> and sign in with your existing web account. Your
            documents, workspaces, organization roles, and consents synchronize automatically.
          </p>
        </li>
      </ol>

      <div className="text-sm text-sky-300 flex gap-6">
        <Link to="/security" className="hover:text-sky-200 underline underline-offset-4">
          Read Security &amp; Signature Verification
        </Link>
        <Link to="/releases" className="hover:text-sky-200 underline underline-offset-4">
          Go to Releases
        </Link>
      </div>
    </div>
  );
};
