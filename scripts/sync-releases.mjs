import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const OUT_FILE = path.join(ROOT, 'public', 'release-index.json');
const MOBILE_REPO = 'albin170/omnidoc-studio-mobile';

function nonEmpty(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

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

async function computeRemoteSha256AndSize(url, headers = {}) {
  const res = await fetch(url, { headers, redirect: 'follow' });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} downloading ${url} for SHA-256 verification`);
  }
  const hash = createHash('sha256');
  let sizeBytes = 0;

  if (res.body && typeof res.body.getReader === 'function') {
    const reader = res.body.getReader();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value && value.byteLength > 0) {
        hash.update(value);
        sizeBytes += value.byteLength;
      }
    }
  } else {
    const buf = new Uint8Array(await res.arrayBuffer());
    hash.update(buf);
    sizeBytes = buf.byteLength;
  }

  return { sha256: hash.digest('hex').toLowerCase(), sizeBytes };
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
    const rawAssets = Array.isArray(rel.assets) ? rel.assets : [];

    let shaMap = {};
    let manifestJson = null;

    const checksumAsset = rawAssets.find((a) => a.name === 'SHA256SUMS.txt');
    if (checksumAsset?.browser_download_url) {
      try {
        const txtRes = await fetch(checksumAsset.browser_download_url, { headers });
        if (txtRes.ok) shaMap = parseShaMap(await txtRes.text());
      } catch {
        // leave empty cleanly
      }
    }

    const manifestAsset = rawAssets.find((a) => a.name === 'release-manifest.json');
    if (manifestAsset?.browser_download_url) {
      try {
        manifestJson = await fetchJson(manifestAsset.browser_download_url, headers);
      } catch {
        // leave null cleanly
      }
    }

    const version =
      nonEmpty(manifestJson?.version) ||
      tag.replace(/^v/, '').split('-')[0] ||
      'unknown';

    const apkRaw = rawAssets.find((a) => String(a.name || '').endsWith('.apk'));
    const aabRaw = rawAssets.find((a) => String(a.name || '').endsWith('.aab'));

    let apkMeta = null;
    if (apkRaw?.browser_download_url) {
      const declaredApkSha =
        nonEmpty(manifestJson?.apk?.sha256)?.toLowerCase() ||
        nonEmpty(shaMap[apkRaw.name])?.toLowerCase() ||
        extractBodySha(rel.body, 'apk');
      let actualSha = declaredApkSha;
      let actualSize = Number(apkRaw.size) || 0;
      let checksumVerified = false;
      try {
        const computed = await computeRemoteSha256AndSize(apkRaw.browser_download_url, {
          'User-Agent': headers['User-Agent'],
        });
        if (declaredApkSha && computed.sha256 !== declaredApkSha) {
          throw new Error(
            `Checksum mismatch for ${apkRaw.name}: expected ${declaredApkSha}, downloaded ${computed.sha256}`
          );
        }
        actualSha = computed.sha256;
        actualSize = computed.sizeBytes || actualSize;
        checksumVerified = true;
      } catch (err) {
        if (String(err?.message || '').includes('Checksum mismatch')) {
          throw err;
        }
      }
      apkMeta = {
        filename: apkRaw.name,
        downloadUrl: apkRaw.browser_download_url,
        sizeBytes: actualSize,
        sha256: actualSha || null,
        checksumVerified,
      };
    }

    let aabMeta = null;
    if (aabRaw?.browser_download_url) {
      const declaredAabSha =
        nonEmpty(manifestJson?.aab?.sha256)?.toLowerCase() ||
        nonEmpty(shaMap[aabRaw.name])?.toLowerCase() ||
        extractBodySha(rel.body, 'aab');
      let actualSha = declaredAabSha;
      let actualSize = Number(aabRaw.size) || 0;
      let checksumVerified = false;
      try {
        const computed = await computeRemoteSha256AndSize(aabRaw.browser_download_url, {
          'User-Agent': headers['User-Agent'],
        });
        if (declaredAabSha && computed.sha256 !== declaredAabSha) {
          throw new Error(
            `Checksum mismatch for ${aabRaw.name}: expected ${declaredAabSha}, downloaded ${computed.sha256}`
          );
        }
        actualSha = computed.sha256;
        actualSize = computed.sizeBytes || actualSize;
        checksumVerified = true;
      } catch (err) {
        if (String(err?.message || '').includes('Checksum mismatch')) {
          throw err;
        }
      }
      aabMeta = {
        filename: aabRaw.name,
        downloadUrl: aabRaw.browser_download_url,
        sizeBytes: actualSize,
        sha256: actualSha || null,
        checksumVerified,
      };
    }

    const versionCode =
      typeof manifestJson?.versionCode === 'number' && Number.isFinite(manifestJson.versionCode)
        ? manifestJson.versionCode
        : null;

    const targetSdkVersion =
      typeof manifestJson?.targetSdkVersion === 'number' && Number.isFinite(manifestJson.targetSdkVersion)
        ? manifestJson.targetSdkVersion
        : null;

    const certSha = nonEmpty(manifestJson?.signingCertificateSha256)?.toLowerCase() || null;

    normalizedReleases.push({
      tag,
      name: rel.name || `OmniDoc Studio Mobile ${tag}`,
      version,
      versionCode,
      channel: rel.prerelease || tag.includes('-') ? 'beta' : 'stable',
      releaseDate: nonEmpty(rel.published_at) || nonEmpty(rel.created_at) || nonEmpty(manifestJson?.releaseDate),
      notes: rel.body || '',
      htmlUrl: rel.html_url || `https://github.com/${MOBILE_REPO}/releases/tag/${encodeURIComponent(tag)}`,
      minAndroidVersion: nonEmpty(manifestJson?.minAndroidVersion),
      targetSdkVersion,
      signingCertificateSha256: certSha,
      apk: apkMeta,
      aab: aabMeta,
    });
  }

  const latestStable =
    normalizedReleases.find((r) => r.channel === 'stable') || normalizedReleases[0] || null;

  const catalog = {
    generatedAt: new Date().toISOString(),
    sourceRepository: `https://github.com/${MOBILE_REPO}`,
    webRepository: 'https://github.com/albin170/omnidoc-studio',
    webAppUrl: 'https://omnidoc-studio-jet.vercel.app/',
    syncStatus: syncWarning
      ? 'degraded_offline_fallback'
      : normalizedReleases.length > 0
        ? 'synced'
        : 'no_published_releases_yet',
    syncWarning,
    releases: normalizedReleases,
    ios: {
      status: 'pwa_ready_awaiting_apple_signing',
      version: latestStable?.version || null,
      buildNumber: latestStable?.versionCode || null,
      minOs: 'iOS 15.0+',
      pwaUrl: 'https://omnidoc-studio-mobile.vercel.app/',
      testFlightUrl: null,
      appStoreUrl: null,
      ipaDownloadUrl: null,
      notes:
        'Install the live iOS Mobile App (PWA) directly via Safari -> Share -> Add to Home Screen with full mobile 5-tab UI and shared backend sync. Native Capacitor 7 Xcode project & Apple Keychain SecureVaultPlugin are prepared in source; signed .ipa / TestFlight builds require macOS Xcode archiving with Apple Developer signing credentials.',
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
