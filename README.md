# OmniDoc Studio Download Center

Independent official download portal, dynamic GitHub Release catalog, and verification guide for **OmniDoc Studio Mobile**.

- **Web Studio (Shared Backend):** https://omnidoc-studio-jet.vercel.app/
- **Mobile Source & Releases:** https://github.com/albin170/omnidoc-studio-mobile
- **Shared Web & FastAPI Backend:** https://github.com/albin170/omnidoc-studio

## Development & Verification

```bash
npm install
npm run sync:releases
npm run typecheck
npm run lint
npm test
npm run build
```

Binary installers (`.apk`, `.aab`, `.ipa`, keystores) are **never** stored in this repository or its Vercel bundle. All Android download links are dynamically resolved from published GitHub Releases (`albin170/omnidoc-studio-mobile`) with verified SHA-256 checksums.
