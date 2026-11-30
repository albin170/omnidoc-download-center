import { PublishedMobileRelease, ReleaseCatalog } from '../types/release';

const GITHUB_RELEASE_DOWNLOAD_PREFIX = 'https://github.com/albin170/omnidoc-studio-mobile/releases/download/';
const GITHUB_RELEASES_API = 'https://api.github.com/repos/albin170/omnidoc-studio-mobile/releases';

export const FALLBACK_CATALOG: ReleaseCatalog = {
  generatedAt: '2026-11-30T00:00:00.000Z',
  sourceRepository: 'https://github.com/albin170/omnidoc-studio-mobile',
  webRepository: 'https://github.com/albin170/omnidoc-studio',
  webAppUrl: 'https://omnidoc-studio-jet.vercel.app/',
  syncStatus: 'static_fallback',
  syncWarning: null,
  releases: [],
  ios: {
    status: 'pwa_ready_awaiting_apple_signing',
    version: null,
    buildNumber: null,
    minOs: 'iOS 15.0+',
    pwaUrl: 'https://omnidoc-studio-mobile.vercel.app/',
    testFlightUrl: null,
    appStoreUrl: null,
    ipaDownloadUrl: null,
    notes:
      'Install the live iOS Mobile App (PWA) directly via Safari -> Share -> Add to Home Screen with full mobile 5-tab UI and shared backend sync. Native .ipa / TestFlight distribution requires macOS Xcode archiving with Apple Developer signing credentials.',
  },
  desktop: {
    windows: 'coming_soon',
    macos: 'coming_soon',
  },
};

export function nonEmptyString(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function formatMetadataField(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return 'Not provided';
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : 'Not provided';
  }
  return Number.isFinite(value) ? String(value) : 'Not provided';
}

export function isTrustedReleaseAssetUrl(url: string | null | undefined): boolean {
  if (!url || typeof url !== 'string') return false;
  return url.startsWith(GITHUB_RELEASE_DOWNLOAD_PREFIX);
}

export function extractShaFromNotes(body: string, kind: 'apk' | 'aab'): string | null {
  if (!body) return null;
  const regex =
    kind === 'apk'
      ? /APK\s+SHA-256[:\s*`]+([a-fA-F0-9]{64})/i
      : /AAB\s+SHA-256[:\s*`]+([a-fA-F0-9]{64})/i;
  const match = body.match(regex);
  return match ? match[1].toLowerCase() : null;
}

export function extractVersionCodeFromNotes(body: string): number | null {
  if (!body) return null;
  const match = body.match(/Version\s+Code[:\s*`]+(\d+)/i);
  return match ? Number.parseInt(match[1], 10) : null;
}

export function extractMinAndroidFromNotes(body: string): string | null {
  if (!body) return null;
  const match = body.match(/Min\s+Android[:\s*`]+([^\r\n`]+)/i);
  return nonEmptyString(match ? match[1] : null);
}

export function extractSigningShaFromNotes(body: string): string | null {
  if (!body) return null;
  const match = body.match(/Signing\s+Certificate\s+SHA-256[:\s*`]+([a-fA-F0-9]{64})/i);
  return match ? match[1].toLowerCase() : null;
}

export function parseGitHubReleasesPayload(rawReleases: unknown): PublishedMobileRelease[] {
  if (!Array.isArray(rawReleases)) return [];

  const parsed: PublishedMobileRelease[] = [];
  for (const item of rawReleases) {
    if (!item || typeof item !== 'object') continue;
    const rel = item as Record<string, unknown>;
    if (rel.draft) continue;

    const tag = String(rel.tag_name || '').trim();
    if (!tag) continue;

    const rawAssets = Array.isArray(rel.assets) ? (rel.assets as Record<string, unknown>[]) : [];
    const apkRaw = rawAssets.find((a) => String(a.name || '').endsWith('.apk'));
    const aabRaw = rawAssets.find((a) => String(a.name || '').endsWith('.aab'));
    const body = String(rel.body || '');

    const apkUrl = apkRaw ? String(apkRaw.browser_download_url || '') : '';
    const aabUrl = aabRaw ? String(aabRaw.browser_download_url || '') : '';

    const apkSize = apkRaw ? Number(apkRaw.size) || 0 : 0;
    const aabSize = aabRaw ? Number(aabRaw.size) || 0 : 0;

    parsed.push({
      tag,
      name: String(rel.name || `OmniDoc Studio Mobile ${tag}`),
      version: tag.replace(/^v/, '').split('-')[0] || 'unknown',
      versionCode: extractVersionCodeFromNotes(body),
      channel: rel.prerelease || tag.includes('-') ? 'beta' : 'stable',
      releaseDate: nonEmptyString(rel.published_at) || nonEmptyString(rel.created_at),
      notes: body,
      htmlUrl: String(rel.html_url || `https://github.com/albin170/omnidoc-studio-mobile/releases/tag/${tag}`),
      minAndroidVersion: extractMinAndroidFromNotes(body),
      targetSdkVersion: null,
      signingCertificateSha256: extractSigningShaFromNotes(body),
      apk:
        apkRaw && isTrustedReleaseAssetUrl(apkUrl)
          ? {
              filename: String(apkRaw.name),
              downloadUrl: apkUrl,
              sizeBytes: apkSize,
              sha256: extractShaFromNotes(body, 'apk'),
            }
          : null,
      aab:
        aabRaw && isTrustedReleaseAssetUrl(aabUrl)
          ? {
              filename: String(aabRaw.name),
              downloadUrl: aabUrl,
              sizeBytes: aabSize,
              sha256: extractShaFromNotes(body, 'aab'),
            }
          : null,
    });
  }

  return parsed;
}

export async function loadReleaseCatalog(): Promise<{
  catalog: ReleaseCatalog;
  liveSource: 'github_api' | 'static_manifest' | 'fallback';
}> {
  let baseCatalog: ReleaseCatalog = FALLBACK_CATALOG;
  let liveSource: 'github_api' | 'static_manifest' | 'fallback' = 'fallback';

  try {
    const manifestRes = await fetch('/release-index.json', { cache: 'no-cache' });
    if (manifestRes.ok) {
      const json = (await manifestRes.json()) as ReleaseCatalog;
      if (json && Array.isArray(json.releases)) {
        baseCatalog = json;
        liveSource = 'static_manifest';
      }
    }
  } catch {
    // keep fallback cleanly
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    const ghRes = await fetch(GITHUB_RELEASES_API, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (ghRes.ok) {
      const raw = await ghRes.json();
      const liveReleases = parseGitHubReleasesPayload(raw);
      const mergedReleases = liveReleases.map((live) => {
        const matched = baseCatalog.releases.find((r) => r.tag === live.tag);
        if (!matched) return live;
        return {
          ...live,
          versionCode: matched.versionCode ?? live.versionCode,
          minAndroidVersion: nonEmptyString(matched.minAndroidVersion) ?? live.minAndroidVersion,
          targetSdkVersion: matched.targetSdkVersion ?? live.targetSdkVersion,
          signingCertificateSha256:
            nonEmptyString(matched.signingCertificateSha256) ?? live.signingCertificateSha256,
          apk: live.apk
            ? {
                ...live.apk,
                sha256: nonEmptyString(live.apk.sha256) ?? nonEmptyString(matched.apk?.sha256),
                checksumVerified: matched.apk?.checksumVerified ?? live.apk.checksumVerified,
              }
            : matched.apk,
          aab: live.aab
            ? {
                ...live.aab,
                sha256: nonEmptyString(live.aab.sha256) ?? nonEmptyString(matched.aab?.sha256),
                checksumVerified: matched.aab?.checksumVerified ?? live.aab.checksumVerified,
              }
            : matched.aab,
        };
      });

      const latestStable =
        mergedReleases.find((r) => r.channel === 'stable') || mergedReleases[0] || null;

      return {
        catalog: {
          ...baseCatalog,
          releases: mergedReleases,
          syncStatus: mergedReleases.length > 0 ? 'synced' : 'no_published_releases_yet',
          ios: {
            ...baseCatalog.ios,
            version: latestStable?.version || baseCatalog.ios.version,
            buildNumber: latestStable?.versionCode || baseCatalog.ios.buildNumber,
          },
        },
        liveSource: 'github_api',
      };
    }
  } catch {
    // Fallback cleanly to synced static manifest
  }

  return { catalog: baseCatalog, liveSource };
}

export function formatFileBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return 'Not provided';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(2)} MB (${bytes.toLocaleString('en-US')} B)`;
  const kb = bytes / 1024;
  return `${kb.toFixed(1)} KB`;
}

export function formatReleaseDate(iso: string | null): string {
  if (!iso || !iso.trim()) return 'Not provided';
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return 'Not provided';
    return dt.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return iso;
  }
}
