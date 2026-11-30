export interface ReleaseAssetMeta {
  filename: string;
  downloadUrl: string;
  sizeBytes: number;
  sha256: string | null;
  checksumVerified?: boolean;
}

export interface PublishedMobileRelease {
  tag: string;
  name: string;
  version: string;
  versionCode: number | null;
  channel: 'stable' | 'beta';
  releaseDate: string | null;
  notes: string;
  htmlUrl: string;
  minAndroidVersion: string | null;
  targetSdkVersion: number | null;
  signingCertificateSha256: string | null;
  apk: ReleaseAssetMeta | null;
  aab: ReleaseAssetMeta | null;
}

export interface IosDistributionMeta {
  status: 'pwa_ready_awaiting_apple_signing' | 'source_ready_awaiting_apple_signing' | 'testflight' | 'app_store';
  version: string | null;
  buildNumber: number | null;
  minOs: string;
  pwaUrl: string;
  testFlightUrl: string | null;
  appStoreUrl: string | null;
  ipaDownloadUrl: string | null;
  notes: string;
}

export interface ReleaseCatalog {
  generatedAt: string;
  sourceRepository: string;
  webRepository: string;
  webAppUrl: string;
  syncStatus: string;
  syncWarning: string | null;
  releases: PublishedMobileRelease[];
  ios: IosDistributionMeta;
  desktop: {
    windows: 'coming_soon';
    macos: 'coming_soon';
  };
}
