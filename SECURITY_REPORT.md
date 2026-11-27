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

- **APK (`omnidoc-studio-v2.2.0.apk`, `3,271,703` bytes):**
  - **SHA-256 Checksum:** `036fc11c2e223fc67e776641e5f63346d8144c40dd81f20573f41049fe32e3b2`
  - **Cryptographic Signature (`apksigner verify`):** `Verifies`, `v1 scheme: true`, `v2 scheme: true`, RSA-2048 cert SHA-256 `fb82c807d4b6fd61a2ff0ac981324e15bfb5a328ad54cd594d019cd588ad4f48`.
- **AAB (`omnidoc-studio-v2.2.0.aab`, `4,076,727` bytes):**
  - **SHA-256 Checksum:** `f19f4f89738366e2d288fcb77b45141837581f6970b78e4c52c759dfd80b8b60`
  - **Cryptographic Signature (`jarsigner -verify`):** `jar verified.`
- **Client & Backend Audit:** `npm audit --omit=dev` reports **`0` vulnerabilities** in both `omnidoc-studio-mobile` and `omnidoc-download-center`. Upload keystore resides strictly outside Git (`~/.omnidoc-signing/omnidoc-release.jks`), and automated CI release signing rejects missing secrets rather than publishing unsigned builds.
