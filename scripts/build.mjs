// Builds dist/app.js from source/index.html and updates cache-busting hashes.
// Usage: npm run build
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { transformSync } from 'esbuild';

const src = readFileSync('source/index.html', 'utf8');
const open = '<script type="text/babel">';
const start = src.indexOf(open);
if (start < 0) throw new Error('No <script type="text/babel"> block found in source/index.html');
const jsx = src.slice(start + open.length, src.indexOf('</script>', start));

// Never minify whitespace: it breaks the HTML template literals used for printing.
const { code } = transformSync(jsx, {
  loader: 'jsx',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  minifySyntax: true,
  minifyIdentifiers: true,
});
writeFileSync('dist/app.js', code);

const hash = createHash('sha256').update(code).digest('hex').slice(0, 8);

let html = readFileSync('dist/index.html', 'utf8');
html = html.replace(/app\.js\?v=[^"']*/g, `app.js?v=${hash}`);
writeFileSync('dist/index.html', html);

let sw = readFileSync('dist/sw.js', 'utf8');
const major = (sw.match(/CACHE_VERSION = 'ml-v(\d+)/) || [, '1'])[1];
sw = sw.replace(/const CACHE_VERSION = '[^']*';/, `const CACHE_VERSION = 'ml-v${major}-${hash}';`)
       .replace(/app\.js\?v=[^'"]*/g, `app.js?v=${hash}`);
writeFileSync('dist/sw.js', sw);

console.log(`dist/app.js built (${(code.length / 1024).toFixed(0)} KB), cache ml-v${major}-${hash}`);
