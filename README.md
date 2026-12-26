# Materialized Linux — project site

Marketing/documentation site for [Materialized Linux](https://github.com/Jihoo125/m3e-linux),
a Material 3 desktop distribution on Debian 13.

**This is a separate repository from the distribution itself.** The distribution lives at
`Jihoo125/m3e-linux`; this repo only holds the website.

## What is here

A plain static site — no framework, no bundler, no build step:

```
index.html              single-page site (features, screenshots, apps, download, VMs, roadmap)
styles.css              Material 3 light/dark tokens derived from the dawn wallpaper seed
app.js                  theme toggle (persisted), scroll reveal, checksum copy
assets/                 real screenshots captured by the distribution's VM acceptance harness
favicon.svg
.github/workflows/      GitHub Actions deploy to GitHub Pages
```

No analytics, no trackers, no telemetry. The only external request is the Google Fonts stylesheet.

## Deploy (GitHub Actions / GitHub Pages)

Every push to `main` runs `.github/workflows/deploy.yml`, which stages the static files
into `_site/` and publishes them via `actions/deploy-pages`.

In repository **Settings → Pages**:
- **Source:** `GitHub Actions`
- Configure any custom domain there if desired.

## Preview locally

Any static file server works:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## Updating for a new release

The site currently documents **Alpha 0.3.4** (the released version).

1. Update the version strings, ISO filename and SHA-256 in `index.html`
   (the checksum is in the `#sha` element).
2. Replace the images in `assets/` with captures from the new acceptance run:
   - `desktop.png` ← `build/vm/boot-uefi.png`
   - `input-proof.png` ← `build/vm/input-uefi.png`
   - `firefox.png` ← `build/vm/apps-uefi.png`
   - `installer.png` ← `build/vm/installer-uefi.png`
3. Move the roadmap cards along (released / in development / planned).

Only use real captures and real checksums from the distribution repository — the site
must never claim verification that did not happen.

## License

MIT, matching the distribution. See `LICENSE.md`.
