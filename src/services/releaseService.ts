import { PublishedMobileRelease, ReleaseCatalog, VerifiedLocalBuildBaseline } from '../types/release';

const GITHUB_RELEASE_DOWNLOAD_PREFIX = 'https://github.com/albin170/omnidoc-studio-mobile/releases/download/';
const GITHUB_RELEASES_API = 'https://api.github.com/repos/albin170/omnidoc-studio-mobile/releases';

export const DEFAULT_VERIFIED_BASELINE: VerifiedLocalBuildBaseline = {
  appId: 'studio.omnidoc.mobile',
  tag: 'v2.2.0',
  version: '2.2.0',
  versionCode: 3,
  minAndroidVersion: 'Android 6.0+ (API 23)',
  targetSdkVersion: 35,
  signingCertificateSha256: 'fb82c807d4b6fd61a2ff0ac981324e15bfb5a328ad54cd594d019cd588ad4f48',
  apk: {
    filename: 'omnidoc-studio-v2.2.0.apk',
    sizeBytes: 3271700,
    sha256: 'be1c0b9b1a65a7fde8ab6a3804325205688113b29b8e2d5931d7152db85c18ed',
  },
  aab: {
    filename: 'omnidoc-studio-v2.2.0.aab',
    sizeBytes: 4076719,
    sha256: '2554b40a9050e82a630eba8c9650a4b25c91a9c52e643210b03419a5d6870b9d',
  },
};

export const FALLBACK_CATALOG: ReleaseCatalog = {
  generatedAt: '2026-11-27T13:00:00.000Z',
  sourceRepository: 'https://github.com/albin170/omnidoc-studio-mobile',
  webRepository: 'https://github.com/albin170/omnidoc-studio',
  webAppUrl: 'https://omnidoc-studio-jet.vercel.app/',
  syncStatus: 'static_fallback',
  syncWarning: null,
  latestVerifiedBuild: DEFAULT_VERIFIED_BASELINE,
  releases: [],
  ios: {
    status: 'pwa_ready_awaiting_apple_signing',
    version: '2.2.0',
    buildNumber: 3,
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

export function isTrustedReleaseAssetUrl(url: string | null | undefined): boolean {
  if (!url || typeof url !== 'string') return false;
  return url.startsWith(GITHUB_RELEASE_DOWNLOAD_PREFIX);
}

export function extractShaFromNotes(body: string, kind: 'apk' | 'aab'): string | null {
  if (!body) return null;
  const regex =
    kind === 'apk'
      ? /APK\s+SHA-256[:\s`]+([a-fA-F0-9]{64})/i
      : /AAB\s+SHA-256[:\s`]+([a-fA-F0-9]{64})/i;
  const match = body.match(regex);
  return match ? match[1].toLowerCase() : null;
}

export function parseGitHubReleasesPayload(
  rawReleases: unknown,
  baseline: VerifiedLocalBuildBaseline = DEFAULT_VERIFIED_BASELINE
): PublishedMobileRelease[] {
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
      version: tag.replace(/^v/, '').split('-')[0] || baseline.version,
      versionCode: tag === 'v2.2.0' ? 3 : tag === 'v2.1.0' ? 2 : 1,
      channel: rel.prerelease || tag.includes('-') ? 'beta' : 'stable',
      releaseDate: rel.published_at ? String(rel.published_at) : null,
      notes: body,
      htmlUrl: String(rel.html_url || `https://github.com/albin170/omnidoc-studio-mobile/releases/tag/${tag}`),
      minAndroidVersion: baseline.minAndroidVersion,
      signingCertificateSha256: baseline.signingCertificateSha256,
      apk:
        apkRaw && isTrustedReleaseAssetUrl(apkUrl)
          ? {
              filename: String(apkRaw.name),
              downloadUrl: apkUrl,
              sizeBytes: apkSize,
              sha256:
                extractShaFromNotes(body, 'apk') ||
                (tag === baseline.tag && apkSize === baseline.apk.sizeBytes ? baseline.apk.sha256 : null),
            }
          : null,
      aab:
        aabRaw && isTrustedReleaseAssetUrl(aabUrl)
          ? {
              filename: String(aabRaw.name),
              downloadUrl: aabUrl,
              sizeBytes: aabSize,
              sha256:
                extractShaFromNotes(body, 'aab') ||
                (tag === baseline.tag && aabSize === baseline.aab.sizeBytes ? baseline.aab.sha256 : null),
            }
          : null,
    });
  }

  return parsed;
}

export async function loadReleaseCatalog(): Promise<{ catalog: ReleaseCatalog; liveSource: 'github_api' | 'static_manifest' | 'fallback' }> {
  let baseCatalog: ReleaseCatalog = FALLBACK_CATALOG;
  let liveSource: 'github_api' | 'static_manifest' | 'fallback' = 'fallback';

  try {
    const manifestRes = await fetch('/release-index.json', { cache: 'no-cache' });
    if (manifestRes.ok) {
      const json = (await manifestRes.json()) as ReleaseCatalog;
      if (json && json.latestVerifiedBuild) {
        baseCatalog = json;
        liveSource = 'static_manifest';
      }
    }
  } catch {
    // keep fallback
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
      const liveReleases = parseGitHubReleasesPayload(raw, baseCatalog.latestVerifiedBuild);
      const mergedReleases = liveReleases.map((live) => {
        const matched = baseCatalog.releases.find((r) => r.tag === live.tag);
        if (!matched) return live;
        return {
          ...live,
          versionCode: matched.versionCode || live.versionCode,
          apk: live.apk
            ? { ...live.apk, sha256: live.apk.sha256 || matched.apk?.sha256 || null }
            : matched.apk,
          aab: live.aab
            ? { ...live.aab, sha256: live.aab.sha256 || matched.aab?.sha256 || null }
            : matched.aab,
        };
      });

      return {
        catalog: {
          ...baseCatalog,
          releases: mergedReleases,
          syncStatus: mergedReleases.length > 0 ? 'synced' : 'no_published_releases_yet',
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
  if (!Number.isFinite(bytes) || bytes <= 0) return '—';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(2)} MB (${bytes.toLocaleString('en-US')} B)`;
  const kb = bytes / 1024;
  return `${kb.toFixed(1)} KB`;
}

export function formatReleaseDate(iso: string | null): string {
  if (!iso) return 'Pending GitHub Release';
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return iso;
  }
}
