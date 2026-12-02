// Renders every HTML table in the cross-posted posts as a PNG, for the cross-post copies: Medium's importer drops tables
// and Substack's flattens them into one paragraph. npm run tables [-- slug ...]
// Pictures go to src/content/images/tables/<slug>-<n>.png and are listed in src/_data/tableImages.json by the
// table's text key (tables.mjs), so the tablesAsPictures filter can swap each table for its picture. Run it after
// adding or changing a table; a table without a picture falls back to one line per row.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import * as cheerio from 'cheerio';
import { tableKey, tableRows, isCrosspost, textBefore, TABLE_PATTERN } from './tables.mjs';

const repo = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const postsDir = path.join(repo, 'src/posts');
const outDir = path.join(repo, 'src/content/images/tables');
const manifestFile = path.join(repo, 'src/_data/tableImages.json');
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sagix-tables-'));
const only = process.argv.slice(2);

const WIDTH = 760; // CSS pixels; rendered at 2x, shown at about 680 on Medium and Substack
const SCALE = 2;

const css = `
  * { margin:0; padding:0; box-sizing:border-box; }
  html, body { background:#fff; }
  body { width:${WIDTH}px; padding:20px 16px; font-family:"Helvetica Neue", Helvetica, Arial, sans-serif; color:#15171a; -webkit-font-smoothing:antialiased; }
  table { width:100%; border-collapse:collapse; font-size:17px; line-height:1.4; }
  th { text-align:left; font-weight:700; padding:10px 12px; border-bottom:2px solid #15171a; vertical-align:bottom; }
  td { padding:10px 12px; border-bottom:1px solid #dcdfe3; vertical-align:top; }
  tbody tr:nth-child(even) td { background:#f6f7f8; }
  tr:last-child td { border-bottom:none; }
  a { color:inherit; text-decoration:none; }
  strong, b { font-weight:700; }
`;

// Keeps the table's text and inline emphasis; drops the post's own classes and inline styles.
function cleanTable(html) {
  const $ = cheerio.load(html, null, false);
  $('*').removeAttr('style').removeAttr('class').removeAttr('width').removeAttr('height').removeAttr('bgcolor').removeAttr('align');
  $('colgroup, col').remove();
  return $.html();
}

function chromeRun(args) {
  return execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--virtual-time-budget=2000', ...args], { stdio: ['ignore', 'pipe', 'ignore'] }).toString();
}

function render(tableHtml, file) {
  const htmlFile = path.join(tmp, path.basename(file, '.png') + '.html');
  const measure = `<script>addEventListener('load',()=>{document.body.setAttribute('data-h',Math.ceil(document.body.getBoundingClientRect().height))})</script>`;
  fs.writeFileSync(htmlFile, `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${cleanTable(tableHtml)}${measure}</body></html>`);
  const dom = chromeRun([`--window-size=${WIDTH},4000`, '--dump-dom', 'file://' + htmlFile]);
  const height = Number(dom.match(/data-h="(\d+)"/)?.[1]);
  if (!height) throw new Error(`could not measure ${file}`);
  chromeRun([`--force-device-scale-factor=${SCALE}`, `--window-size=${WIDTH},${height}`, `--screenshot=${file}`, 'file://' + htmlFile]);
  return { width: WIDTH * SCALE, height: height * SCALE };
}

const manifest = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, 'utf8')) : {};
fs.mkdirSync(outDir, { recursive: true });
const files = fs.readdirSync(postsDir).filter((f) => f.endsWith('.md')).sort();
for (const f of files) {
  const slug = f.replace(/\.md$/, '');
  if (only.length && !only.includes(slug)) continue;
  const source = fs.readFileSync(path.join(postsDir, f), 'utf8');
  if (!isCrosspost(source)) continue;
  const tables = [...source.matchAll(TABLE_PATTERN)];
  // Forget this post's old pictures, so an edited table gets a fresh one.
  for (const [key, entry] of Object.entries(manifest)) if (entry.slug === slug) delete manifest[key];
  tables.forEach(({ 0: table, index }, i) => {
    const name = `${slug}-${i + 1}.png`;
    const size = render(table, path.join(outDir, name));
    manifest[tableKey(table)] = { slug, src: `/content/images/tables/${name}`, ...size, after: textBefore(source, index).slice(-100) };
    console.log(`${name} ${size.width}x${size.height}`);
  });
}
const sorted = Object.fromEntries(Object.entries(manifest).sort(([, a], [, b]) => a.src.localeCompare(b.src, 'en', { numeric: true })));
fs.writeFileSync(manifestFile, JSON.stringify(sorted, null, 2) + '\n');
fs.rmSync(tmp, { recursive: true, force: true });
