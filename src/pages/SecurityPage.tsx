import React from 'react';
import { CheckCircle2, FileKey2, Lock, ShieldCheck } from 'lucide-react';
import { usePageMeta } from '../components/Layout';
import { ReleaseCatalog } from '../types/release';

export const SecurityPage: React.FC<{ catalog: ReleaseCatalog }> = ({ catalog }) => {
  usePageMeta(
    'Security & Verification — OmniDoc Studio Download Center',
    'Understand SHA-256 integrity checksums versus Android APK cryptographic signatures, AndroidKeyStore/iOS Keychain token protection, and transport security.',
    '/security'
  );

  const baseline = catalog.latestVerifiedBuild;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">Trust Architecture</p>
        <h1 className="text-3xl font-bold text-white mt-1">Security &amp; Binary Verification</h1>
        <p className="text-sm text-slate-400 mt-1">
          Transparent verification controls for OmniDoc Studio Mobile releases.
        </p>
      </div>

      <section className="glass-panel rounded-3xl p-6 space-y-4">
        <div className="flex items-center gap-2.5 text-white font-semibold text-lg">
          <FileKey2 className="w-5 h-5 text-sky-300" />
          SHA-256 Checksum vs. Cryptographic APK Signature
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-slate-950/60 border border-sky-200/15 rounded-2xl p-4 space-y-2">
            <h2 className="font-semibold text-sky-200">1. SHA-256 File Checksum (Integrity)</h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Generated directly from the exact compiled release artifact (never hand-typed). Verifying
              SHA-256 confirms your downloaded bytes match our build output with zero corruption or
              network tampering.
            </p>
          </div>
          <div className="bg-slate-950/60 border border-sky-200/15 rounded-2xl p-4 space-y-2">
            <h2 className="font-semibold text-emerald-300">2. APK Signature v1/v2 (Authenticity)</h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Verified with <code>apksigner verify</code> (and <code>jarsigner</code> for AABs) using an
              RSA-2048 signing key kept outside Git. Android enforces signature continuity on every upgrade.
            </p>
          </div>
        </div>
        <div className="text-xs bg-slate-950/80 border border-sky-200/15 rounded-2xl p-4 space-y-2">
          <div className="text-slate-400">Signing Certificate SHA-256 Fingerprint (`apksigner verify --print-certs`)</div>
          <code className="block break-all font-mono text-sky-200">
            {baseline.signingCertificateSha256}
          </code>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="glass-panel rounded-2xl p-5 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-white">
            <Lock className="w-4 h-4 text-sky-300" /> Native Token &amp; Cache Encryption
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Session JWTs are stored in <code>AndroidKeyStore</code> (AES-256-GCM) on Android and Apple
            Security Keychain on iOS. Offline caches are WebCrypto AES-GCM encrypted per hashed user ID.
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-white">
            <ShieldCheck className="w-4 h-4 text-sky-300" /> Download Portal Hardening
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Served over HTTPS with Strict-Transport-Security, Content-Security-Policy, X-Frame-Options: DENY,
            and zero user-uploaded binaries or synthetic download counters.
          </p>
        </div>
      </section>

      <div className="glass-panel rounded-2xl p-5 text-xs text-slate-300 flex items-start gap-2.5">
        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <span>
          Mobile dependency security audits (<code>npm audit --omit=dev</code>) report 0 known high or
          critical vulnerabilities after migrating spreadsheets to <code>@datalens-tech/xlsx</code> and
          overriding transitive <code>image-size</code>.
        </span>
      </div>
    </div>
  );
};
