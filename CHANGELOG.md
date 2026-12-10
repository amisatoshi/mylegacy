# Changelog

## 1.16.0 — December 2026

### Faraid
- Rewrote the calculator to use exact fractions, with 126 textbook test cases across the four schools (`npm test`).
- Fixed: daughters no longer exclude brothers and sisters. Brothers take the residue, and sisters inherit as residuaries alongside daughters.
- Fixed: al-ʿUmariyyatan now applies in all four schools, not only Maliki and Shafiʿi.
- Fixed: a grandfather with daughters keeps his 1/6 as well as the residue.
- Fixed: full and paternal siblings are treated separately (exclusion by a full brother, 1/6 to complete two-thirds).
- Grandfather with siblings follows Zayd ibn Thabit in full (best of muqāsama, 1/3 or 1/6; muʿādda; al-Akdariyya).
- Added grandchildren through a son, maternal half-siblings, the paternal grandmother (with the Hanbali rule), up to four wives, and al-Mushtaraka.
- Results list excluded relatives and the reason, and explain radd as each school treats it.
- Results table fits on a phone screen.

### Inheritance Tax
- The estimate now deducts debts and funeral costs, exempts the spouse's share and charitable wasiyyah, tapers the residence band above £2m, and applies the 36% rate only when the 10% charity test is met.

### Will
- Added a cover sheet, a page footer (document reference, date generated, page X of Y, initials) and a witness attestation clause.
- Signature date lines are left blank for completion at signing.
- Corrected the wasiyyah consent wording.
- User input is escaped before printing.

### Interface
- Rebuilt the interface: new unlock screen, a home screen showing Will progress, a tab bar (Home, Will, Faraid, Settings), a section bar for the Will, step chips for the calculator, and a fixed Back/Continue bar.
- New Faraid results: a chart of the shares and a list of heirs with fraction, percentage and amount (and per-person amounts where a share is split).
- The madhab can be switched on the Heirs step as well as in Settings.
- A UK tax summary card above the detailed Inheritance Tax breakdown, and a "UK tax check" shortcut on the home screen.
- Lock button, and a dark mode that covers every screen.
- Larger touch targets, labelled form fields, screen-reader labels on icon buttons and switches, and reduced motion respected.

### Will signing
- Removed on-screen signature drawing. A drawn or typed signature doesn't make a Will valid in England and Wales, and it risked people thinking it did. Step 7 is now "Print and sign", with clear instructions for signing in ink in front of two witnesses. Witness names and addresses can still be typed in, or left blank to fill in by hand.
- Signatures drawn in earlier versions are removed from saved data on first unlock and are never printed.

### App
- Removed the Recharts library (about 500 KB from a CDN); the chart is now drawn by the app itself.
- New icons, including maskable icons so the Android launcher no longer crops the logo.
- Service worker now pre-caches the same CDN files the app loads.
- Added a build script and a new landing page.
