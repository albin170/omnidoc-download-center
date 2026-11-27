import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const OUT_FILE = path.join(ROOT, 'public', 'release-index.json');
const MOBILE_REPO = 'albin170/omnidoc-studio-mobile';

const VERIFIED_BUILD_BASELINE = {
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

function parseShaMap(text) {
  const map = {};
  if (!text) return map;
  for (const line of text.split(/\r?\n/)) {
    const m = line.trim().match(/^([a-fA-F0-9]{64})\s+[*]?(.+)$/);
    if (m) {
      map[path.basename(m[2].trim())] = m[1].toLowerCase();
    }
  }
  return map;
}

function extractBodySha(body, kind) {
  if (!body) return null;
  const regex =
    kind === 'apk'
      ? /APK\s+SHA-256[:\s`]+([a-fA-F0-9]{64})/i
      : /AAB\s+SHA-256[:\s`]+([a-fA-F0-9]{64})/i;
  const m = body.match(regex);
  return m ? m[1].toLowerCase() : null;
}

async function fetchJson(url, headers = {}) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${url}`);
  }
  return res.json();
}

async function main() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'omnidoc-download-center-sync',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  let githubReleases = [];
  let syncWarning = null;

  try {
    const raw = await fetchJson(`https://api.github.com/repos/${MOBILE_REPO}/releases`, headers);
    if (Array.isArray(raw)) {
      githubReleases = raw.filter((r) => !r.draft);
    }
  } catch (err) {
    syncWarning = err instanceof Error ? err.message : String(err);
  }

  const normalizedReleases = [];
  for (const rel of githubReleases) {
    const tag = String(rel.tag_name || '').trim();
    const version = tag.replace(/^v/, '').split('-')[0] || VERIFIED_BUILD_BASELINE.version;
    const rawAssets = Array.isArray(rel.assets) ? rel.assets : [];

    let shaMap = {};
    let manifestJson = null;

    const checksumAsset = rawAssets.find((a) => a.name === 'SHA256SUMS.txt');
    if (checksumAsset?.browser_download_url) {
      try {
        const txtRes = await fetch(checksumAsset.browser_download_url, { headers });
        if (txtRes.ok) shaMap = parseShaMap(await txtRes.text());
      } catch {
        // fallback cleanly
      }
    }

    const manifestAsset = rawAssets.find((a) => a.name === 'release-manifest.json');
    if (manifestAsset?.browser_download_url) {
      try {
        manifestJson = await fetchJson(manifestAsset.browser_download_url, headers);
      } catch {
        // fallback cleanly
      }
    }

    const apkRaw = rawAssets.find((a) => String(a.name || '').endsWith('.apk'));
    const aabRaw = rawAssets.find((a) => String(a.name || '').endsWith('.aab'));

    const apkSha =
      manifestJson?.apk?.sha256 ||
      (apkRaw ? shaMap[apkRaw.name] : null) ||
      extractBodySha(rel.body, 'apk') ||
      (tag === VERIFIED_BUILD_BASELINE.tag && apkRaw?.size === VERIFIED_BUILD_BASELINE.apk.sizeBytes
        ? VERIFIED_BUILD_BASELINE.apk.sha256
        : null);

    const aabSha =
      manifestJson?.aab?.sha256 ||
      (aabRaw ? shaMap[aabRaw.name] : null) ||
      extractBodySha(rel.body, 'aab') ||
      (tag === VERIFIED_BUILD_BASELINE.tag && aabRaw?.size === VERIFIED_BUILD_BASELINE.aab.sizeBytes
        ? VERIFIED_BUILD_BASELINE.aab.sha256
        : null);

    normalizedReleases.push({
      tag,
      name: rel.name || `OmniDoc Studio Mobile ${tag}`,
      version,
      versionCode: manifestJson?.versionCode || (tag === 'v2.2.0' ? 3 : 2),
      channel: rel.prerelease || tag.includes('-') ? 'beta' : 'stable',
      releaseDate: rel.published_at || rel.created_at || null,
      notes: rel.body || '',
      htmlUrl: rel.html_url || `https://github.com/${MOBILE_REPO}/releases/tag/${encodeURIComponent(tag)}`,
      minAndroidVersion: manifestJson?.minAndroidVersion || 'Android 6.0+ (API 23)',
      signingCertificateSha256:
        manifestJson?.signingCertificateSha256 || VERIFIED_BUILD_BASELINE.signingCertificateSha256,
      apk: apkRaw
        ? {
            filename: apkRaw.name,
            downloadUrl: apkRaw.browser_download_url,
            sizeBytes: Number(apkRaw.size) || 0,
            sha256: apkSha,
          }
        : null,
      aab: aabRaw
        ? {
            filename: aabRaw.name,
            downloadUrl: aabRaw.browser_download_url,
            sizeBytes: Number(aabRaw.size) || 0,
            sha256: aabSha,
          }
        : null,
    });
  }

  const catalog = {
    generatedAt: new Date().toISOString(),
    sourceRepository: `https://github.com/${MOBILE_REPO}`,
    webRepository: 'https://github.com/albin170/omnidoc-studio',
    webAppUrl: 'https://omnidoc-studio-jet.vercel.app/',
    syncStatus: syncWarning ? 'degraded_offline_fallback' : normalizedReleases.length > 0 ? 'synced' : 'no_published_releases_yet',
    syncWarning,
    latestVerifiedBuild: VERIFIED_BUILD_BASELINE,
    releases: normalizedReleases,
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
        'Install the live iOS Mobile App (PWA) directly via Safari -> Share -> Add to Home Screen with zero App Store approval delay. Native Capacitor 7 Xcode project & Apple Keychain SecureVaultPlugin are prepared in source; signed .ipa / TestFlight builds require macOS Xcode archiving with Apple Developer signing credentials.',
    },
    desktop: {
      windows: 'coming_soon',
      macos: 'coming_soon',
    },
  };

  fs.writeFileSync(OUT_FILE, JSON.stringify(catalog, null, 2) + '\n', 'utf8');
  console.log(`Synced release-index.json (${normalizedReleases.length} published releases, status=${catalog.syncStatus})`);
}

main();
