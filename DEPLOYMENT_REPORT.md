# OmniDoc Studio Mobile & Download Center — Deployment Report

## 1. Repository & Hosting Topology

| Component | Repository | Branch Strategy | Deployment Target |
| :--- | :--- | :--- | :--- |
| **Web Studio & Shared FastAPI Backend** | `https://github.com/albin170/omnidoc-studio` | `main` (untouched by deployment task) | `https://omnidoc-studio-jet.vercel.app/` |
| **Mobile App (`v2.2.0`, `versionCode: 3`)** | `https://github.com/albin170/omnidoc-studio-mobile` | `release/v2.2.0` -> `main`, tag `v2.2.0` | GitHub Releases (`SHA256SUMS.txt` + `.apk`/`.aab`) |
| **Independent Download Center** | `https://github.com/albin170/omnidoc-download-center` | `develop` -> `main` | **`https://omnidoc-download-center.vercel.app/`** (Vercel Production) |

---

## 2. Vercel Deployment & Domain Configuration

- **Vercel Project:** `albins-projects-cca81883/omnidoc-download-center` (`prj_zwQJdKkZzYbg6ocdEnCBU0CZyn0M`)
- **Latest Verified Production Deployment:** `dpl_F3SdEmcabk8jrxL66Qh2zDJ4SNKh` -> **`https://omnidoc-download-center.vercel.app`** (`READY`, HTTP `200`)
- **Build Settings (`vercel.json`):** `framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`, SPA rewrites, strict CSP & HSTS headers.
- **Custom Domain (`downloads.omnidoc-studio.com`):** Available `*.vercel.app` domain was deployed cleanly (`https://omnidoc-download-center.vercel.app`). Binding `downloads.omnidoc-studio.com` requires domain ownership DNS configuration (`CNAME downloads -> cname.vercel-dns.com`) in your DNS registrar plus `vercel domains add downloads.omnidoc-studio.com`.
- **Rollback Procedure:**
  1. Via Vercel CLI: `vercel ls omnidoc-download-center` followed by `vercel rollback <previous-deployment-url>`
  2. Via Git: `git checkout main && git revert <bad-commit> && git push origin main` (triggers Vercel automatic production rebuild).

---

## 3. Remaining Manual Action Items

1. **Publish `v2.2.0` Release Binaries on GitHub:** Upload the 4 generated files from `c:\Users\Dell\Documents\omnidoc-studio-mobile\release-artifacts\v2.2.0\` (`omnidoc-studio-v2.2.0.apk`, `omnidoc-studio-v2.2.0.aab`, `SHA256SUMS.txt`, `release-manifest.json`) to the open release form at `https://github.com/albin170/omnidoc-studio-mobile/releases/new?tag=v2.2.0`, OR add repository secrets (`OMNIDOC_KEYSTORE_BASE64`, `OMNIDOC_KEYSTORE_PASSWORD`, `OMNIDOC_KEY_ALIAS`, `OMNIDOC_KEY_PASSWORD`) for `.github/workflows/release-android.yml`. Once published, the live Download Center automatically switches the Android button to direct `.apk` download without redeploying.
2. **Apple iOS Code Signing:** Add `APPLE_CERTIFICATE_P12_BASE64`, `APPLE_CERTIFICATE_PASSWORD`, `APPLE_PROVISIONING_PROFILE_BASE64`, and `APPLE_TEAM_ID` in GitHub Secrets for `release-ios.yml`, then enroll in TestFlight / App Store Connect.
3. **Google Play Store Console:** Submit `omnidoc-studio-v2.2.0.aab` via Google Play Console when ready for public Play Store review.
