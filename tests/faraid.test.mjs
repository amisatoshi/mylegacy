// Runs textbook Faraid cases against the engine in source/index.html.
// Usage: npm test
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('../source/index.html', import.meta.url), 'utf8');
const a = src.indexOf('// ── Exact rational arithmetic');
const b = src.indexOf('function FaraidCalculator(');
if (a < 0 || b < 0) throw new Error('Could not find the Faraid engine in source/index.html');
const calculateFaraid = new Function(src.slice(a, b) + '\nreturn calculateFaraid;')();

const ALL = ['hanafi', 'maliki', 'shafii', 'hanbali'];
const NON_HANAFI = ['maliki', 'shafii', 'hanbali'];
const W = { spouseExists: true, spouseType: 'wife' };
const H = { spouseExists: true, spouseType: 'husband' };
let pass = 0, fail = 0;

function t(name, heirs, expect, madhabs = ALL) {
  for (const m of madhabs) {
    const r = calculateFaraid(heirs, 100000, m);
    const got = Object.fromEntries(Object.entries(r.shares).map(([k, v]) => [k, v.fractionText]));
    const sum = Object.values(r.shares).reduce((s, x) => s + x.amount, 0);
    const ok = Object.keys(expect).length === Object.keys(got).length
      && Object.entries(expect).every(([k, v]) => got[k] === v)
      && Math.abs(sum - 100000) < 0.01;
    if (ok) pass++;
    else { fail++; console.error(`FAIL ${name} [${m}]\n  got      ${JSON.stringify(got)}\n  expected ${JSON.stringify(expect)}`); }
  }
}

t('Wife, son, daughter', { ...W, sons: 1, daughters: 1 }, { wives: '1/8', sons: '7/12', daughters: '7/24' });
t('ʿUmariyyatan (husband)', { ...H, fatherAlive: true, motherAlive: true }, { husband: '1/2', mother: '1/6', father: '1/3' });
t('ʿUmariyyatan (wife)', { ...W, fatherAlive: true, motherAlive: true }, { wives: '1/4', mother: '1/4', father: '1/2' });
t('Wife, daughter, full brother', { ...W, daughters: 1, fullBrothers: 1 }, { wives: '1/8', daughters: '1/2', fullBrothers: '3/8' });
t('Daughter, full sister', { daughters: 1, fullSisters: 1 }, { daughters: '1/2', fullSisters: '1/2' });
t("Two daughters exclude son's daughter", { daughters: 2, sonsDaughters: 1 }, { daughters: '1' });
t("Daughter and son's daughter (takmila + radd)", { daughters: 1, sonsDaughters: 1 }, { daughters: '3/4', sonsDaughters: '1/4' });
t('ʿAwl: husband, two full sisters', { ...H, fullSisters: 2 }, { husband: '3/7', fullSisters: '4/7' });
t('Mushtaraka (Maliki, Shafiʿi)', { ...H, motherAlive: true, maternalBrothers: 2, fullBrothers: 1 }, { husband: '1/2', mother: '1/6', maternalBrothers: '2/9', fullBrothers: '1/9' }, ['maliki', 'shafii']);
t('Mushtaraka (Hanafi, Hanbali)', { ...H, motherAlive: true, maternalBrothers: 2, fullBrothers: 1 }, { husband: '1/2', mother: '1/6', maternalBrothers: '1/3' }, ['hanafi', 'hanbali']);
t('Akdariyya', { ...H, motherAlive: true, grandfatherAlive: true, fullSisters: 1 }, { husband: '1/3', mother: '2/9', grandfather: '8/27', fullSisters: '4/27' }, NON_HANAFI);
t('Akdariyya case under Hanafi', { ...H, motherAlive: true, grandfatherAlive: true, fullSisters: 1 }, { husband: '1/2', mother: '1/3', grandfather: '1/6' }, ['hanafi']);
t('Grandfather, one brother', { grandfatherAlive: true, fullBrothers: 1 }, { grandfather: '1/2', fullBrothers: '1/2' }, NON_HANAFI);
t('Grandfather, three brothers', { grandfatherAlive: true, fullBrothers: 3 }, { grandfather: '1/3', fullBrothers: '2/3' }, NON_HANAFI);
t('Grandfather excludes brothers (Hanafi)', { grandfatherAlive: true, fullBrothers: 3 }, { grandfather: '1' }, ['hanafi']);
t('Wife, grandfather, two brothers', { ...W, grandfatherAlive: true, fullBrothers: 2 }, { wives: '1/4', grandfather: '1/4', fullBrothers: '1/2' }, NON_HANAFI);
t('Muʿadda: grandfather, full and paternal brother', { grandfatherAlive: true, fullBrothers: 1, paternalBrothers: 1 }, { grandfather: '1/3', fullBrothers: '2/3' }, NON_HANAFI);
t('Muʿadda: grandfather, full sister, paternal brother', { grandfatherAlive: true, fullSisters: 1, paternalBrothers: 1 }, { grandfather: '2/5', fullSisters: '1/2', paternalBrothers: '1/10' }, NON_HANAFI);
t('Full sister, paternal sister', { fullSisters: 1, paternalSisters: 1 }, { fullSisters: '3/4', paternalSisters: '1/4' });
t('Two full sisters exclude paternal sister', { fullSisters: 2, paternalSisters: 1 }, { fullSisters: '1' });
t('Paternal brother rescues paternal sister', { fullSisters: 2, paternalBrothers: 1, paternalSisters: 1 }, { fullSisters: '2/3', paternalBrothers: '2/9', paternalSisters: '1/9' });
t('Father excludes brothers; mother still 1/6', { fatherAlive: true, motherAlive: true, fullBrothers: 2 }, { mother: '1/6', father: '5/6' });
t('Mother, maternal and full brother', { motherAlive: true, maternalBrothers: 1, fullBrothers: 1 }, { mother: '1/6', maternalBrothers: '1/6', fullBrothers: '2/3' });
t('Three wives, son', { ...W, wives: 3, sons: 1 }, { wives: '1/8', sons: '7/8' });
t('Paternal grandmother with father (Hanbali)', { fatherAlive: true, paternalGrandmotherAlive: true, sons: 1 }, { paternalGrandmother: '1/6', father: '1/6', sons: '2/3' }, ['hanbali']);
t('Paternal grandmother excluded by father', { fatherAlive: true, paternalGrandmotherAlive: true, sons: 1 }, { father: '1/6', sons: '5/6' }, ['hanafi', 'maliki', 'shafii']);
t('Daughter, grandfather', { daughters: 1, grandfatherAlive: true }, { daughters: '1/2', grandfather: '1/2' });
t('Wife only (radd to spouse)', { ...W }, { wives: '1' });
t('ʿAwl: husband, daughter, both parents', { ...H, daughters: 1, fatherAlive: true, motherAlive: true }, { husband: '3/13', daughters: '6/13', father: '2/13', mother: '2/13' });
t('Minbariyya', { ...W, daughters: 2, fatherAlive: true, motherAlive: true }, { wives: '1/9', daughters: '16/27', father: '4/27', mother: '4/27' });
t('Full sister with daughter excludes paternal brother', { daughters: 1, fullSisters: 1, paternalBrothers: 1 }, { daughters: '1/2', fullSisters: '1/2' });
t("Son's son and son's daughter", { ...W, sonsSons: 1, sonsDaughters: 1 }, { wives: '1/8', sonsSons: '7/12', sonsDaughters: '7/24' });
t('Daughter, grandfather, full sister', { daughters: 1, grandfatherAlive: true, fullSisters: 1 }, { daughters: '1/2', grandfather: '1/3', fullSisters: '1/6' }, NON_HANAFI);
t('Mother, two maternal siblings', { motherAlive: true, maternalBrothers: 1, maternalSisters: 1 }, { mother: '1/3', maternalBrothers: '1/3', maternalSisters: '1/3' });
t('Husband, mother, two maternal sisters', { ...H, motherAlive: true, maternalSisters: 2 }, { husband: '1/2', mother: '1/6', maternalSisters: '1/3' });
t('Both grandmothers, son', { grandmotherAlive: true, paternalGrandmotherAlive: true, sons: 1 }, { maternalGrandmother: '1/12', paternalGrandmother: '1/12', sons: '5/6' });
t('Grandfather minimum 1/6 with ʿawl', { ...H, daughters: 2, grandfatherAlive: true, fullBrothers: 1 }, { husband: '3/13', daughters: '8/13', grandfather: '2/13' }, NON_HANAFI);

console.log(`${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
