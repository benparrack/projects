// Regenerates worldmap.js from Natural Earth 1:50m (world-atlas). The app never runs this. Usage, from any folder:
//   npm i world-atlas@2 topojson-client@3 topojson-simplify@3 d3-geo@3 i18n-iso-countries@7
//   node /path/to/apps/flags/build-worldmap.mjs   (run where that node_modules is)
import fs from 'fs'; import vm from 'vm'; import { createRequire } from 'module';
const HERE = new URL('.', import.meta.url).pathname, req = createRequire(process.cwd() + '/');
const countries = req('i18n-iso-countries');
const { feature, merge } = req('topojson-client');
const { presimplify, simplify, quantile } = req('topojson-simplify');
const { geoNaturalEarth1, geoPath, geoCentroid } = await import(req.resolve('d3-geo'));
const KEEP = 0.08;
const topo0 = JSON.parse(fs.readFileSync(req.resolve('world-atlas/countries-50m.json')));
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(HERE + 'data.js', 'utf8'), ctx);
const ours = new Set(ctx.window.FLAGDATA.COUNTRIES.map(c => c.code));
const BY_NAME = { Kosovo: 'xk', Somaliland: 'so', 'N. Cyprus': 'cy' };
const codeOf = g => BY_NAME[g.properties.name] || (g.id && (countries.numericToAlpha2(g.id) || '').toLowerCase());
topo0.objects.countries.geometries = topo0.objects.countries.geometries.filter(g => g.properties.name !== 'Antarctica');
const pre = presimplify(topo0), topo = simplify(pre, quantile(pre, 1 - KEEP));
const W = 2000, H = 1000;
// Seam at 165°W so Samoa and Tonga sit beside Fiji; fitted to the land (no Antarctica), not the whole sphere.
const land = feature(topo0, topo0.objects.countries);
const proj = geoNaturalEarth1().rotate([-15, 0]).fitWidth(W - 8, land);
const [[bx0, by0], [, by1]] = geoPath(proj).bounds(land); proj.translate([proj.translate()[0] + 4 - bx0, proj.translate()[1] + 4 - by0]);
const path0 = geoPath(proj).digits(0);
// Absolute M/L path -> relative, dropping points that round onto the previous one (about a third of the size).
const compact = d => d.replace(/M([^MZ]+)Z?/g, (_, pts) => {
  const xy = pts.split('L').map(p => p.split(',').map(Number)); let [px, py] = xy[0], o = `M${px} ${py}`, n = 0;
  for (const [x, y] of xy.slice(1)) { if (x === px && y === py) continue; const dx = x - px, dy = y - py; o += `${n++ ? (dx < 0 ? '' : ' ') : 'l'}${dx}${dy < 0 ? '' : ' '}${dy}`; px = x; py = y; }
  return n >= 2 ? o + 'z' : '';
});
const path = f => compact(path0(f)); path.area = f => path0.area(f); path.bounds = f => path0.bounds(f);
const geoms = topo.objects.countries.geometries;
const out = {}, other = [], area = {};
for (const code of ours) {
  const gs = geoms.filter(g => codeOf(g) === code);
  if (!gs.length) continue;
  const f = { type: 'Feature', geometry: merge(topo, gs) };
  const d = path(f); if (d) out[code] = d; // microstates collapse to nothing at this scale and get only a dot
  area[code] = path.area(f);
}
const others = geoms.filter(g => !ours.has(codeOf(g)));
const otherPath = path({ type: 'Feature', geometry: merge(topo, others) });
// Countries too small to see get a dot; Tuvalu isn't in the 1:50m data at all.
const dots = {};
for (const code of ours) {
  if (out[code] && area[code] > 25) continue;
  const gs = geoms.filter(g => codeOf(g) === code);
  const c = gs.length ? geoCentroid(feature(topo0, { type: 'GeometryCollection', geometries: topo0.objects.countries.geometries.filter(g => codeOf(g) === code) })) : null; const at = { tv: [179.2, -8.52], ki: [173.0, 1.4] }[code] || c;
  if (!at) { console.error('no shape or dot for', code); process.exit(1); }
  dots[code] = proj(at).map(v => Math.round(v * 10) / 10);
}
const y0 = 0, y1 = by1 - by0 + 4;
const js = `// World map for the World map quiz: Natural Earth 1:50m (public domain) via world-atlas, Natural Earth projection,
// generated once by a build script (not part of the app). countries: code -> SVG path; dots: code -> [x, y] for
// countries too small to see; other: territories that aren't one of the 197 (drawn grey, never asked).
window.WORLDMAP = ${JSON.stringify({ w: W, h: Math.ceil(y1 + 4), countries: out, dots, other: otherPath })};
`;
fs.writeFileSync(HERE + 'worldmap.js', js);
console.log('keep', KEEP, 'countries', Object.keys(out).length, 'dots', Object.keys(dots).length, Object.keys(dots).join(' '), 'bytes', js.length, 'h', y0, y1);
