import fs from 'node:fs';
import path from 'node:path';
import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { AppRoutes } from '../App';
import {
  FALLBACK_CATALOG,
  formatMetadataField,
  isTrustedReleaseAssetUrl,
  parseGitHubReleasesPayload,
} from '../services/releaseService';
import { ReleaseCatalog } from '../types/release';

afterEach(() => {
  cleanup();
});

const SAMPLE_CERT_SHA =
  'fb82c807d4b6fd61a2ff0ac981324e15bfb5a328ad54cd594d019cd588ad4f48';

describe('OmniDoc Download Center', () => {
  it('renders exact hero copy, Not provided for absent fields, iOS PWA CTA, and Coming Soon desktop cards', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes catalog={FALLBACK_CATALOG} liveSource="static_manifest" loading={false} />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(
      'Your Documents. Your Studio. Everywhere.'
    );
    expect(
      screen.getByText(
        'Access OmniDoc Studio on your devices with a secure, unified document workspace.'
      )
    ).toBeTruthy();

    expect(screen.getByText('Download for Android')).toBeTruthy();
    expect(screen.getByText('Get OmniDoc for iOS')).toBeTruthy();
    expect(screen.getByText('Explore Web Version')).toBeTruthy();
    expect(screen.getByText('Pending Apple Signing')).toBeTruthy();
    expect(screen.getAllByText('Not provided').length).toBeGreaterThanOrEqual(3);
    const iosPwaLink = screen.getByRole('link', { name: /Install iOS Mobile App \(PWA\)/i });
    expect(iosPwaLink.getAttribute('href')).toBe('https://omnidoc-studio-mobile.vercel.app/');
    expect(screen.getAllByText('Coming Soon').length).toBe(2);
  });

  it('never injects hardcoded versionCode, minOS, or signing fingerprints when metadata fields are absent', () => {
    expect(formatMetadataField(null)).toBe('Not provided');
    expect(formatMetadataField('')).toBe('Not provided');
    expect(formatMetadataField('  ')).toBe('Not provided');

    expect(
      isTrustedReleaseAssetUrl(
        'https://github.com/albin170/omnidoc-studio-mobile/releases/download/v2.3.0/omnidoc-studio-v2.3.0.apk'
      )
    ).toBe(true);
    expect(isTrustedReleaseAssetUrl('https://evil.example.com/fake.apk')).toBe(false);

    const parsedWithoutManifest = parseGitHubReleasesPayload([
      {
        tag_name: 'v2.2.0',
        name: 'OmniDoc Studio Mobile v2.2.0',
        draft: false,
        prerelease: false,
        published_at: '2026-11-27T13:00:00Z',
        html_url: 'https://github.com/albin170/omnidoc-studio-mobile/releases/tag/v2.2.0',
        body: 'APK SHA-256: be1c0b9b1a65a7fde8ab6a3804325205688113b29b8e2d5931d7152db85c18ed',
        assets: [
          {
            name: 'omnidoc-studio-v2.2.0.apk',
            size: 3271700,
            browser_download_url:
              'https://github.com/albin170/omnidoc-studio-mobile/releases/download/v2.2.0/omnidoc-studio-v2.2.0.apk',
          },
        ],
      },
    ]);

    expect(parsedWithoutManifest).toHaveLength(1);
    expect(parsedWithoutManifest[0].versionCode).toBeNull();
    expect(parsedWithoutManifest[0].minAndroidVersion).toBeNull();
    expect(parsedWithoutManifest[0].signingCertificateSha256).toBeNull();
    expect(parsedWithoutManifest[0].apk?.sha256).toBe(
      'be1c0b9b1a65a7fde8ab6a3804325205688113b29b8e2d5931d7152db85c18ed'
    );

    const populatedCatalog: ReleaseCatalog = {
      ...FALLBACK_CATALOG,
      releases: [
        {
          ...parsedWithoutManifest[0],
          versionCode: 4,
          minAndroidVersion: 'Android 6.0+ (API 23)',
          signingCertificateSha256: SAMPLE_CERT_SHA,
        },
      ],
    };

    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes catalog={populatedCatalog} liveSource="github_api" loading={false} />
      </MemoryRouter>
    );
    const dlLink = screen.getByRole('link', { name: /Download APK/i });
    expect(dlLink.getAttribute('href')).toBe(
      'https://github.com/albin170/omnidoc-studio-mobile/releases/download/v2.2.0/omnidoc-studio-v2.2.0.apk'
    );
  });

  it('renders all 10 routes cleanly without errors', () => {
    const routes = [
      '/',
      '/releases',
      '/whats-new',
      '/install/android',
      '/install/ios',
      '/security',
      '/faq',
      '/support',
      '/privacy',
      '/terms',
    ];

    for (const route of routes) {
      cleanup();
      render(
        <MemoryRouter initialEntries={[route]}>
          <AppRoutes catalog={FALLBACK_CATALOG} liveSource="static_manifest" loading={false} />
        </MemoryRouter>
      );
      expect(screen.getByRole('heading', { level: 1 })).toBeTruthy();
    }
  });

  it('never bundles APK, AAB, IPA, or signing keystore binaries inside the download website repo', () => {
    const forbiddenExts = new Set(['.apk', '.aab', '.ipa', '.jks', '.keystore', '.p12']);
    const repoRoot = path.resolve(process.cwd());

    function walk(dir: string): string[] {
      const violations: string[] = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist') continue;
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          violations.push(...walk(full));
        } else if (forbiddenExts.has(path.extname(entry.name).toLowerCase())) {
          violations.push(full);
        }
      }
      return violations;
    }

    expect(walk(repoRoot)).toEqual([]);
  });

  it('includes all 6 genuine v2.6.0 AURON screenshots and official emblem asset', () => {
    const repoRoot = path.resolve(process.cwd());
    const expectedFiles = [
      'public/brand/auron-emblem.svg',
      'public/favicon.svg',
      'public/og-cover.svg',
      'public/screenshots/dashboard.png',
      'public/screenshots/studios.png',
      'public/screenshots/pdf-studio.png',
      'public/screenshots/convert-studio.png',
      'public/screenshots/tools.png',
      'public/screenshots/vault.png',
    ];
    for (const rel of expectedFiles) {
      const full = path.join(repoRoot, rel);
      expect(fs.existsSync(full), `Missing asset: ${rel}`).toBe(true);
      expect(fs.statSync(full).size, `Empty asset: ${rel}`).toBeGreaterThan(0);
    }
  });
});
