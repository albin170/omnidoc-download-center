export interface ReleaseAssetMeta {
  filename: string;
  downloadUrl: string;
  sizeBytes: number;
  sha256: string | null;
}

export interface PublishedMobileRelease {
  tag: string;
  name: string;
  version: string;
  versionCode: number;
  channel: 'stable' | 'beta';
  releaseDate: string | null;
  notes: string;
  htmlUrl: string;
  minAndroidVersion: string;
  signingCertificateSha256: string;
  apk: ReleaseAssetMeta | null;
  aab: ReleaseAssetMeta | null;
}

export interface VerifiedLocalBuildBaseline {
  appId: string;
  tag: string;
  version: string;
  versionCode: number;
  minAndroidVersion: string;
  targetSdkVersion: number;
  signingCertificateSha256: string;
  apk: {
    filename: string;
    sizeBytes: number;
    sha256: string;
  };
  aab: {
    filename: string;
    sizeBytes: number;
    sha256: string;
  };
}

export interface IosDistributionMeta {
  status: 'pwa_ready_awaiting_apple_signing' | 'source_ready_awaiting_apple_signing' | 'testflight' | 'app_store';
  version: string;
  buildNumber: number;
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
  latestVerifiedBuild: VerifiedLocalBuildBaseline;
  releases: PublishedMobileRelease[];
  ios: IosDistributionMeta;
  desktop: {
    windows: 'coming_soon';
    macos: 'coming_soon';
  };
}
