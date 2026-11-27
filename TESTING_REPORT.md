# OmniDoc Studio Download Center & Release `v2.2.0` — Testing Report

## 1. Download Center Automated & Live Verification

| Check | Command / Tool | Result |
| :--- | :--- | :--- |
| TypeScript Strict Check | `npm run typecheck` | **PASS** (`0` errors) |
| ESLint Check | `npm run lint` | **PASS** (`0` errors) |
| Vitest Unit & Guard Suite | `npm test` (`src/tests/downloadCenter.test.tsx`) | **PASS** (`4/4` tests in `1 file`: Hero & honest states, GitHub Release URL parser + allowlist, all 10 routes, zero binaries in repo) |
| Release Manifest Sync + Vite Build | `npm run build` | **PASS** (`1,653` modules, `dist/index.html` + assets built cleanly) |
| Dependency Security Audit | `npm audit --omit=dev` | **PASS** (`found 0 vulnerabilities`) |
| Live Vercel Desktop (`1440x900`) | Chrome DevTools (`https://omnidoc-download-center.vercel.app/`) | **PASS** (HTTP `200`, `0` console errors, all 5 `<img>` rendered `naturalWidth: 780`, all 10 routes rendered H1 cleanly) |
| Live Vercel Mobile (`390x844`) | Chrome DevTools (`https://omnidoc-download-center.vercel.app/`) | **PASS** (`0` console errors, `scrollWidth=390 <= innerWidth=390`, responsive menu opens/closes cleanly) |

---

## 2. Mobile `v2.2.0` & Shared Backend Verification

| Check | Command | Result |
| :--- | :--- | :--- |
| Mobile TypeScript, ESLint & Vitest | `npm run typecheck && npm run lint && npm test` | **PASS** (`0` errors, **`32/32` Vitest tests across 4 files**) |
| Mobile Production Bundle & Audit | `npm run build && npm audit --omit=dev` | **PASS** (`1,932` modules, `found 0 vulnerabilities`) |
| Shared FastAPI Backend E2E | `npm run e2e:backend` | **PASS** (`16/16` checks against real uvicorn server: register, login, upload, download, convert/tools, projects, workspaces, consent, mobile-code, logout) |
| Android JVM Unit Tests | `.\gradlew.bat --no-daemon testDebugUnitTest` | **PASS** (`4/4` JUnit tests: `ExampleUnitTest` 1 + `SecureVaultLogicTest` 3) |
| Android R8 Signed Release Build | `.\gradlew.bat --no-daemon assembleRelease bundleRelease` | **PASS** (`omnidoc-studio-v2.2.0.apk` `3,271,703` B, `omnidoc-studio-v2.2.0.aab` `4,076,727` B) |

## 3. Unexecuted Physical / External Checks (Explicitly Disclosed)
- **Live APK Download & SHA-256 Verification from GitHub Release Asset:** Blocked solely because Chrome DevTools upload sandbox cannot attach `C:\Users\Dell\...` release binaries to GitHub Release `v2.2.0`, leaving the download center honestly displaying `Release Asset Pending Upload` until the 4 files in `release-artifacts/v2.2.0/` are attached (or `release-android.yml` secrets are set).
- **Physical Android `adb install` / Emulator Smoke Test:** Not run locally because `adb devices` has `0` connected handsets and no local AVD image is installed (`emulator -list-avds` empty). Automated via `.github/workflows/android-build.yml`.
- **iOS Physical Device / Simulator Archive:** Configured on Windows (`ios/` + `SecureVaultPlugin.swift`); live `xcodebuild` requires macOS runner + Apple Developer signing secrets (`.github/workflows/release-ios.yml`).
