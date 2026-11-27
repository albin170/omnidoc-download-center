# OmniDoc Studio Download Center & Mobile Release — Security Report

**Download Center Repo:** `https://github.com/albin170/omnidoc-download-center`  
**Live Deployment:** `https://omnidoc-download-center.vercel.app/`  
**Mobile Repo:** `https://github.com/albin170/omnidoc-studio-mobile` (`v2.2.0`, `versionCode: 3`)

---

## 1. Website Security Controls (`vercel.json`)

Every response served from `https://omnidoc-download-center.vercel.app/` enforces:
- **HTTPS + HSTS:** `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- **Content Security Policy:** `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://api.github.com https://github.com https://*.githubusercontent.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests`
- **Clickjacking & MIME Sniffing:** `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- **No Binary Uploads or Secrets:** `.gitignore` and automated Vitest verification assert zero `.apk`, `.aab`, `.ipa`, `.jks`, `.keystore`, or `.p12` files exist inside the website repository or Vercel bundle.

---

## 2. Mobile Binary Signing & Integrity Verification (`v2.2.0`)

- **APK (`omnidoc-studio-v2.2.0.apk`, `3,271,700` bytes — published GitHub Release):**
  - **SHA-256 Checksum:** `be1c0b9b1a65a7fde8ab6a3804325205688113b29b8e2d5931d7152db85c18ed`
  - **Cryptographic Signature (`apksigner verify`):** `Verifies` (`v1`: true, `v2`: true; RSA-2048 cert SHA-256 `fb82c807d4b6fd61a2ff0ac981324e15bfb5a328ad54cd594d019cd588ad4f48`).
- **AAB (`omnidoc-studio-v2.2.0.aab`, `4,076,719` bytes — published GitHub Release):**
  - **SHA-256 Checksum:** `2554b40a9050e82a630eba8c9650a4b25c91a9c52e643210b03419a5d6870b9d`
  - **Cryptographic Signature (`jarsigner -verify`):** `jar verified.`
- **Client & Backend Audit:** `npm audit --omit=dev` reports **`0` vulnerabilities** in both `omnidoc-studio-mobile` and `omnidoc-download-center`. Upload keystore resides strictly outside Git (`~/.omnidoc-signing/omnidoc-release.jks`), and automated CI release signing rejects missing secrets rather than publishing unsigned builds.
