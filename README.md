# My Legacy

An Islamic Will creator and Faraid calculator that runs in your browser and keeps everything encrypted on your own device.

**Use it:** [mylegacywills.com](https://www.mylegacywills.com) · **Status:** beta

بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ

## What it does

- **Write a Will for England and Wales** in seven sections: personal details, declaration of faith, funeral and burial wishes, outstanding obligations (zakah, hajj, debts, kaffarah), executors, guardians and arbiters, wasiyyah and waqf. It prints with a cover sheet, numbered and dated pages, and a witness attestation clause, ready to sign in ink.
- **Work out Faraid** under the Hanafi, Maliki, Shafiʿi or Hanbali school, with exact fractions. Covers spouses (up to four wives), children, grandchildren through a son, parents, both grandmothers, the paternal grandfather, and full, paternal and maternal siblings. Applies exclusion, ʿawl and radd, and the classic cases (al-ʿUmariyyatan, al-Akdariyya, al-Mushtaraka, al-Minbariyya, the grandfather with siblings). See [FARAID_METHODOLOGY.md](FARAID_METHODOLOGY.md).
- **Estimate UK Inheritance Tax**, allowing for debts, the spouse's share, charitable wasiyyah, and the residence band with its taper.
- **Keep several profiles**, and move them between devices with an encrypted backup file.

## Privacy

Data is encrypted with AES-256-GCM using a key derived from your password (PBKDF2, SHA-256, 100,000 iterations) and stored in the browser on your device. There is no account, server, analytics or cookies. React and the fonts load from public CDNs on first visit; after that the app works offline.

If you forget your password, your data can't be recovered.

## Repository layout

```
source/index.html   The app source (React + JSX in one file). Edit this.
dist/               What gets deployed to /app/ on the website (built from source/)
site/               The landing page at the site root
tests/              Faraid test cases, run against source/index.html
scripts/build.mjs   Builds dist/app.js and updates the cache-busting hashes
```

## Development

Requires Node.js 18 or later.

```bash
npm install      # installs esbuild
npm test         # runs the Faraid test cases
npm run build    # rebuilds dist/app.js and the service-worker cache version
```

To try it locally, serve `dist/` with any static server, for example `npx serve dist`. The service worker only runs over `https://` or `localhost`.

## Deploying (Hostinger)

The live site maps to the repo like this:

```
public_html/            <- contents of site/  (index.html, assets/)
public_html/app/        <- contents of dist/
```

1. Upload the contents of `site/` to `public_html/` and the contents of `dist/` to `public_html/app/`, replacing existing files.
2. Delete files the site no longer uses: `public_html/landing.html`, `public_html/default.php`, and the old icons `icon-144.png`, `icon-152.png` and `icon-384.png` in `public_html/app/icons/`.
3. In hPanel, purge the cache (Website › Cache Manager › Purge all).

Installed copies pick up the new version the next time they're opened online.

## Disclaimer

My Legacy helps you prepare documents; it isn't legal advice or a fatwa. Have your final Will checked by a solicitor, and ask a qualified scholar about unusual family situations. A Will is only valid in England and Wales once signed in ink in front of two witnesses who are present at the same time. See [DISCLAIMER.md](DISCLAIMER.md).

## Licence

MIT. See [LICENSE](LICENSE).
