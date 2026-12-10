# Faraid Calculation — Methodology & Sources

**App:** My Legacy — Islamic Estate Planner  
**Version:** BETA (build ml-v16)  
**Last reviewed:** December 2026  
**Author:** Amisatoshi (Ashik Usman)

---

## Purpose of this Document

This document explains, in plain terms, how the Faraid (Islamic inheritance) calculator in My Legacy works — including its sources, its assumptions, and its known limitations. It is written to be honest rather than promotional. Anyone relying on this app for real inheritance planning should read this document in full.

> *"Give the farā'iḍ to those entitled to them, and whatever remains goes to the nearest male relative (aṣabah)."*
> — Ṣaḥīḥ al-Bukhārī, no. 6732; Ṣaḥīḥ Muslim, no. 1615

---

## 1. Primary Sources

Faraid is derived directly from the Quran, Sunnah, and the scholarly consensus (ijma') that developed around them. The calculation logic in this app is grounded in the following:

### 1.1 Quranic Verses

The three primary inheritance verses are:

**Surah al-Nisa (4:11)** — shares of children, parents  
**Surah al-Nisa (4:12)** — shares of spouses, and inheritance of a kalala (one who dies with no parents or children)  
**Surah al-Nisa (4:176)** — further rulings on the kalala case, shares of siblings

These verses establish the fixed fractional shares (farā'iḍ) directly. They are not interpreted differently across the four Sunni madhabs — the difference between schools arises in the *application* to edge cases not explicitly named in the text.

### 1.2 Hadith

The primary hadith governing the residual (aṣabah) distribution is:

> *"Give the farā'iḍ to those entitled to them; whatever remains belongs to the closest male relative."*  
> — Ṣaḥīḥ al-Bukhārī, Kitāb al-Farā'iḍ, no. 6732

This establishes the two-tier system: Quranic fixed shares are distributed first; whatever remains goes to the nearest agnatic (paternal line) relative as aṣabah.

### 1.3 Classical Fiqh Works Consulted

The following classical works were used as reference points when designing the calculation logic:

| Work | Author | Madhab | Notes |
|------|--------|--------|-------|
| *Al-Sirājiyyah fī al-Mīrāth* (السراجية) | Sirāj al-Dīn al-Sajāwandī (d. 1203) | Cross-madhab | The most widely taught classical Faraid primer; basis for much of the heir hierarchy and share assignment |
| *Al-Hidāya* | al-Marghīnānī (d. 1197) | Hanafi | Primary Hanafi reference for grandfather/sibling disputes and ʿawl |
| *Minhāj al-Ṭālibīn* | al-Nawawī (d. 1277) | Shafi'i | Shafi'i positions on radd and umariyyatan |
| *Al-Mughnī* | Ibn Qudāma (d. 1223) | Hanbali | Hanbali positions on grandfather with brothers |
| *Bidāyat al-Mujtahid* | Ibn Rushd (d. 1198) | Comparative | Comparative fiqh on points of disagreement between schools |
| *Al-Māwarith fī al-Sharīʿah al-Islāmiyyah* | Muḥammad ʿAlī al-Ṣābūnī | Contemporary | Modern comprehensive treatment across all four madhabs |

---

## 2. How the Calculation Works

All shares are computed as **exact fractions** (no rounding until money amounts are shown), so results such as 16/27 or 3/13 match the textbook figures exactly.

### 2.1 Deductions from the Gross Estate

1. **Funeral and burial expenses** (tajhīz wa-takfīn)
2. **Debts** (duyūn), including unpaid zakah and other obligations the testator lists
3. **Wasiyyah** — capped at one-third of what remains after 1 and 2. A bequest above one-third, or to an heir, takes effect only with the other heirs' consent after death.

> *"...after any bequest he may have made or any debt..."* — al-Nisa 4:11–12

### 2.2 Heirs the app models

Husband; up to four wives; sons; daughters; son's sons; son's daughters; father; mother; paternal grandfather; maternal grandmother; paternal grandmother; full, paternal (consanguine) and maternal (uterine) brothers and sisters.

### 2.3 Exclusion (ḥajb)

| Heir | Excluded by |
|---|---|
| Son's son / son's daughter | A son. Son's daughters are also excluded by two or more daughters unless a son's son is present |
| Paternal grandfather | Father |
| Maternal grandmother | Mother |
| Paternal grandmother | Mother; father (Hanafi, Maliki, Shafiʿi — **not** Hanbali) |
| Maternal siblings | Any child or son's child (male or female), father, paternal grandfather |
| Full siblings | Son, son's son, father; paternal grandfather in the Hanafi school only |
| Paternal siblings | As full siblings, plus a full brother, or a full sister inheriting as residuary with daughters. Paternal sisters are also excluded by two or more full sisters unless a paternal brother is present |

Excluded relatives are listed on the Heirs and Results screens with the reason. Siblings who are excluded still reduce the mother to 1/6 (ḥajb nuqṣān) — agreed by all four schools.

### 2.4 Fixed shares (furūḍ)

| Heir | Share |
|---|---|
| Husband | 1/2; 1/4 with descendants |
| Wife / wives | 1/4; 1/8 with descendants (shared equally) |
| Mother | 1/3; 1/6 with descendants or 2+ siblings; 1/3 of the remainder in al-ʿUmariyyatan |
| Father / grandfather | 1/6 with a male descendant; 1/6 + residue with female descendants only; residue otherwise |
| Grandmother(s) | 1/6, shared if both qualify |
| Daughters (no son) | 1/2 for one, 2/3 for two or more |
| Son's daughters (no son, no son's son) | 1/2 or 2/3 if no daughters; 1/6 with one daughter (completing 2/3) |
| Maternal siblings | 1/6 for one; 1/3 shared equally (male = female) for two or more |
| Full sisters (no full brother) | 1/2 or 2/3; residuary (ʿaṣaba maʿa al-ghayr) with daughters |
| Paternal sisters | 1/2 or 2/3; 1/6 with one full sister; residuary with daughters |

### 2.5 Residuaries (ʿaṣaba), in order

Sons (+ daughters 2:1) → son's sons (+ son's daughters 2:1) → father → paternal grandfather → full brothers (+ full sisters 2:1) → full sisters with daughters → paternal brothers (+ paternal sisters 2:1) → paternal sisters with daughters.

### 2.6 ʿAwl

If the fixed shares exceed the whole, every fixed share is reduced proportionally (all four schools). Examples in the test suite: husband + two full sisters (3/7, 4/7); husband + daughter + both parents (3/13, 6/13, 2/13, 2/13); al-Minbariyya, wife + two daughters + both parents (wife 1/9).

### 2.7 al-ʿUmariyyatan

Spouse + father + mother only: the mother takes one-third of what remains after the spouse (husband case: 1/2, 1/6, 1/3; wife case: 1/4, 1/4, 1/2). This ruling of ʿUmar is followed by **all four Sunni schools**; Ibn ʿAbbas alone gave the mother 1/3 of the whole. It does not apply when the grandfather replaces the father. *(Builds before v16 applied it to Maliki and Shafiʿi only — corrected.)*

### 2.8 Grandfather with siblings

- **Hanafi** (Abu Hanifa, following Abu Bakr): the grandfather excludes all full and paternal siblings.
- **Maliki, Shafiʿi, Hanbali** (Zayd ibn Thabit): the grandfather shares with them as a brother (muqāsama), but takes the best of:
  - with no fixed-share heirs: muqāsama or 1/3 of the estate;
  - with fixed-share heirs: muqāsama of the remainder, 1/3 of the remainder, or 1/6 of the whole.
- **Muʿādda:** paternal siblings are counted against the grandfather, then their portion passes to the full siblings; a single full sister takes up to 1/2 and any balance returns to the paternal siblings (e.g. grandfather 2/5, full sister 1/2, paternal brother 1/10).
- **al-Akdariyya:** husband + mother + grandfather + one sister → 9/27, 6/27, 8/27, 4/27.

### 2.9 al-Mushtaraka (al-Ḥimāriyya)

Husband + mother (or grandmother) + two or more maternal siblings + full brother(s): the fixed shares exhaust the estate. Hanafi and Hanbali: the full siblings receive nothing. Maliki and Shafiʿi: full and maternal siblings share the 1/3 equally.

### 2.10 Radd

A surplus with no residuary heir is returned to the fixed-share heirs in proportion to their shares, spouses excluded — the Hanafi and Hanbali position, and the later (mutaʾakhkhirūn) Maliki and Shafiʿi position where there is no properly run Bayt al-Māl, as in the UK. Where only a spouse survives, the remainder is returned to the spouse, with a note to check for distant kindred (dhawū al-arḥām) first.

---

## 3. Known Limitations

- **Not modelled:** nephews, paternal uncles and cousins (remote residuaries), dhawū al-arḥām, great-grandchildren, the missing person (mafqūd), the unborn child (ḥaml), simultaneous deaths and successive deaths (munāsakha).
- **Non-Muslim heirs** do not inherit from a Muslim in classical fiqh; leave them out of the heirs list.
- **Adopted and stepchildren** are not heirs; provide for them through wasiyyah.
- **Ibn Taymiyya and some later Hanbalis** prefer the Hanafi view on the grandfather; the app follows the official Hanbali madhab (Zayd's view).

---

## 4. Testing

`tests/faraid.test.mjs` runs 37 textbook cases against every school they apply to (126 checks), including al-Minbariyya, al-Akdariyya, al-Mushtaraka, muʿādda and al-ʿUmariyyatan. It reads the engine straight from `source/index.html`, so it always tests the code that ships. Run it with `npm test`.

---

## 5. Planned Improvements

| Feature | Priority |
|---|---|
| Nephews, uncles and cousins as remote residuaries | Medium |
| Dhawū al-arḥām (per madhab) | Low |
| Review of rulings by a qualified scholar, recorded in this document | High |

---

## 6. Changelog

| Version | Date | Changes |
|---|---|---|
| ml-v16 | December 2026 | Engine rewritten with exact fractions. Fixed: daughters no longer exclude brothers and sisters; sisters inherit as residuaries with daughters; ʿUmariyyatan applied in all four schools; grandfather keeps his 1/6 plus residue with daughters; full and paternal siblings separated; Zayd's three-way minimum, muʿādda and Akdariyya. Added: grandchildren through a son, maternal siblings, paternal grandmother (Hanbali rule), multiple wives, Mushtaraka, excluded-relative list, school-specific radd notes. IHT now deducts debts, funeral costs, the spouse's share and charitable wasiyyah, and tapers the residence band above £2m. Will gains a cover sheet, page footer and attestation clause |
| ml-v7 | March 2026 | Awl; grandfather muqāsama; umariyyatan (Maliki/Shafiʿi only); UI notices |
| ml-v6 | March 2026 | IHT awareness panel |
| ml-v5 | March 2026 | Print via Blob URL; disclaimer modal; field validation |
| ml-v4 | March 2026 | AES-256-GCM encryption; PinGate; profiles; export/import |

---

## 7. A Note on Using This App

My Legacy is a planning and awareness tool, offered freely in the hope that it benefits the Ummah. It is not a fatwa. It is not a substitute for consulting:

- A **qualified Islamic scholar or Mufti** — particularly for complex heir configurations, inter-madhab questions, or Wasiyyah legitimacy
- A **solicitor** specialising in estate planning — for the legal validity of your Will in your jurisdiction
- A **tax adviser** — for inheritance tax implications in the UK or elsewhere

The scholars of the past spent lifetimes on ʿilm al-farā'iḍ because it matters enormously — to the living and to those who have passed. Treat this app as a starting point, not an ending one.

> *"Learning the law of inheritance and teaching it to people, for it is half of knowledge and is the first thing that will be forgotten from my Ummah."*  
> — Ibn Mājah, Sunan, no. 2719 (attributed)

---

## 8. Disclaimer

The Faraid calculator in My Legacy produces estimates based on classical Sunni fiqh as implemented in software. The accuracy of results depends on:

- Correct input of heirs and their relationships
- The family configuration falling within the supported scenarios described in Section 4
- The selected madhab being accurately applied for your school

**My Legacy and its author accept no legal or religious liability for decisions made on the basis of these calculations.** Always verify with a qualified scholar and solicitor before making or enacting estate planning decisions.

---

*This document should be updated whenever the calculation logic changes. Version history is maintained in Section 6.*

*Feedback and corrections from scholars, students of fiqh, and developers are warmly welcomed at [github.com/amisatoshi/mylegacy/issues](https://github.com/amisatoshi/mylegacy/issues)*
