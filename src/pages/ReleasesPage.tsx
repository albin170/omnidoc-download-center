import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Download, ExternalLink, Tag } from 'lucide-react';
import { usePageMeta } from '../components/Layout';
import { formatFileBytes, formatReleaseDate } from '../services/releaseService';
import { ReleaseCatalog } from '../types/release';

export const ReleasesPage: React.FC<{
  catalog: ReleaseCatalog;
  liveSource: string;
}> = ({ catalog, liveSource }) => {
  usePageMeta(
    'Release History — OmniDoc Studio Download Center',
    'Browse verified OmniDoc Studio Mobile releases, stable and beta channels, APK/AAB download links, and SHA-256 checksums.',
    '/releases'
  );

  const [channelFilter, setChannelFilter] = useState<'all' | 'stable' | 'beta'>('all');

  const filteredReleases = catalog.releases.filter((r) =>
    channelFilter === 'all' ? true : r.channel === channelFilter
  );

  const baseline = catalog.latestVerifiedBuild;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
            Version Catalog
          </p>
          <h1 className="text-3xl font-bold text-white mt-1">Release History</h1>
          <p className="text-sm text-slate-400 mt-1">
            Source: GitHub Releases ({liveSource}) · No binaries stored inside website bundle
          </p>
        </div>

        <div className="inline-flex rounded-xl glass-panel p-1 text-xs">
          {(['all', 'stable', 'beta'] as const).map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setChannelFilter(ch)}
              className={`px-3.5 py-1.5 rounded-lg capitalize font-medium transition-colors ${
                channelFilter === ch ? 'bg-sky-400 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              {ch}
            </button>
          ))}
        </div>
      </div>

      {filteredReleases.length === 0 ? (
        <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5 border border-amber-400/25">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-white">
                No Published GitHub Release Assets Found for Channel &ldquo;{channelFilter}&rdquo;
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                This portal only renders live download links when signed binaries are attached to a
                published GitHub Release under{' '}
                <a
                  href={`${catalog.sourceRepository}/releases`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-300 underline"
                >
                  {catalog.sourceRepository}/releases
                </a>
                . Verified local tag <code className="text-sky-200">{baseline.tag}</code> build
                checksums are shown below.
              </p>
            </div>
          </div>

          <div className="bg-slate-950/70 rounded-2xl p-4 border border-sky-200/10 text-xs space-y-2">
            <div className="font-semibold text-white">
              Verified Local Tag Metadata: {baseline.tag} (Version Code {baseline.versionCode})
            </div>
            <div className="text-slate-400">
              APK ({baseline.apk.filename}): {formatFileBytes(baseline.apk.sizeBytes)} · SHA-256:{' '}
              <code className="text-sky-200 break-all">{baseline.apk.sha256}</code>
            </div>
            <div className="text-slate-400">
              AAB ({baseline.aab.filename}): {formatFileBytes(baseline.aab.sizeBytes)} · SHA-256:{' '}
              <code className="text-sky-200 break-all">{baseline.aab.sha256}</code>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredReleases.map((rel) => (
            <article key={rel.tag} className="glass-panel rounded-3xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Tag className="w-5 h-5 text-sky-300" />
                  <div>
                    <h2 className="text-xl font-bold text-white">{rel.name}</h2>
                    <p className="text-xs text-slate-400">
                      Tag {rel.tag} · Version Code {rel.versionCode} ·{' '}
                      {formatReleaseDate(rel.releaseDate)}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium capitalize border ${
                    rel.channel === 'stable'
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                      : 'bg-sky-400/15 text-sky-200 border-sky-300/30'
                  }`}
                >
                  {rel.channel}
                </span>
              </div>

              {rel.notes && (
                <pre className="whitespace-pre-wrap text-xs text-slate-300 bg-slate-950/60 border border-sky-200/10 rounded-2xl p-4 font-sans leading-relaxed">
                  {rel.notes}
                </pre>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-950/70 border border-sky-200/10 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-white font-semibold">
                    <span>Android APK</span>
                    {rel.apk ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <span className="text-amber-300">Missing Asset</span>
                    )}
                  </div>
                  {rel.apk ? (
                    <>
                      <div className="text-slate-400">{formatFileBytes(rel.apk.sizeBytes)}</div>
                      {rel.apk.sha256 && (
                        <code className="block break-all text-[11px] font-mono text-sky-200">
                          SHA-256: {rel.apk.sha256}
                        </code>
                      )}
                      <a
                        href={rel.apk.downloadUrl}
                        download
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-400 text-slate-950 font-semibold mt-1"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download {rel.apk.filename}
                      </a>
                    </>
                  ) : (
                    <p className="text-slate-400">APK asset not attached to this release.</p>
                  )}
                </div>

                <div className="bg-slate-950/70 border border-sky-200/10 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-white font-semibold">
                    <span>Android App Bundle (AAB)</span>
                    {rel.aab ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <span className="text-slate-400">Not Attached</span>
                    )}
                  </div>
                  {rel.aab ? (
                    <>
                      <div className="text-slate-400">{formatFileBytes(rel.aab.sizeBytes)}</div>
                      {rel.aab.sha256 && (
                        <code className="block break-all text-[11px] font-mono text-sky-200">
                          SHA-256: {rel.aab.sha256}
                        </code>
                      )}
                      <a
                        href={rel.aab.downloadUrl}
                        download
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-panel text-sky-200 font-semibold mt-1"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download {rel.aab.filename}
                      </a>
                    </>
                  ) : (
                    <p className="text-slate-400">Play Store bundle not attached to this release.</p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1 text-sky-300">
                <Link to="/install/android" className="hover:text-sky-200">
                  How to verify &amp; install
                </Link>
                <a
                  href={rel.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-sky-200"
                >
                  Open on GitHub Releases <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
