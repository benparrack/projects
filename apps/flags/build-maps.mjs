// Regenerates worldmap.js (Natural Earth 1:50m via world-atlas) and usmap.js (US Census via us-atlas). Both are public
// domain. The app never runs this. Usage, from any folder:
//   npm i world-atlas@2 us-atlas@3 topojson-client@3 topojson-simplify@3 d3-geo@3 i18n-iso-countries@7
//   node /path/to/apps/flags/build-maps.mjs   (run where that node_modules is)
// Output per map: w, h; shapes: id -> SVG path; dots: id -> [x, y] for places too small to see; boxes: id -> [x, y, w, h]
// around the main landmass (for zooming in); other: land that isn't asked (territories, D.C.), drawn grey.
import fs from 'fs'; import vm from 'vm'; import { createRequire } from 'module';
const HERE = new URL('.', import.meta.url).pathname, req = createRequire(process.cwd() + '/');
const countries = req('i18n-iso-countries');
const { feature, merge } = req('topojson-client');
const { presimplify, simplify, quantile } = req('topojson-simplify');
const { geoNaturalEarth1, geoIdentity, geoPath, geoCentroid } = await import(req.resolve('d3-geo'));
const load = (file, name) => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(HERE + file, 'utf8'), ctx); return ctx.window[name]; };

// Absolute M/L path -> relative, dropping points that round onto the previous one (about a third of the size).
const compact = d => (d || '').replace(/M([^MZ]+)Z?/g, (_, pts) => {
  const xy = pts.split('L').map(p => p.split(',').map(Number)); let [px, py] = xy[0], o = `M${px} ${py}`, n = 0;
  for (const [x, y] of xy.slice(1)) { if (x === px && y === py) continue; const dx = x - px, dy = y - py; o += `${n++ ? (dx < 0 ? '' : ' ') : 'l'}${dx}${dy < 0 ? '' : ' '}${dy}`; px = x; py = y; }
  return n >= 2 ? o + 'z' : '';
});

function build({ topo0, object, ids, idOf, proj, keep, dotArea, dotAt = {}, file, name, header }) {
  const pre = presimplify(topo0), topo = simplify(pre, quantile(pre, 1 - keep));
  const path0 = geoPath(proj).digits(0), path = f => compact(path0(f));
  const geoms = topo.objects[object].geometries, rawGeoms = topo0.objects[object].geometries;
  const shapes = {}, dots = {}, boxes = {};
  for (const id of ids) {
    const gs = geoms.filter(g => idOf(g) === id);
    let area = 0;
    if (gs.length) {
      const geom = merge(topo, gs), f = { type: 'Feature', geometry: geom };
      const d = path(f); if (d) shapes[id] = d; // the smallest collapse to nothing at this scale and get only a dot
      area = path0.area(f);
      // Zoom box: the drawn pieces at least a fifth the size of the biggest, so far-flung islands (or the bit of Alaska
      // past the map's seam) don't make it the whole map. Measured on the projected rings, after the seam splits them.
      const pieces = (geoPath(proj)(f) || '').split('M').filter(Boolean).map(r => {
        const pts = r.replace(/Z/g, '').split('L').map(q => q.split(',').map(Number));
        let a = 0; for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length]; a += x1 * y2 - x2 * y1; }
        return { a: Math.abs(a / 2), xs: pts.map(q => q[0]), ys: pts.map(q => q[1]) };
      });
      const big = Math.max(...pieces.map(q => q.a)), keep = pieces.filter(q => q.a >= big / 5);
      const x0 = Math.min(...keep.flatMap(q => q.xs)), y0 = Math.min(...keep.flatMap(q => q.ys)), x1 = Math.max(...keep.flatMap(q => q.xs)), y1 = Math.max(...keep.flatMap(q => q.ys));
      if (isFinite(x0)) boxes[id] = [x0, y0, x1 - x0, y1 - y0].map(Math.round);
    }
    if (shapes[id] && area > dotArea) continue;
    const raw = rawGeoms.filter(g => idOf(g) === id);
    const at = dotAt[id] || (raw.length ? geoCentroid(feature(topo0, { type: 'GeometryCollection', geometries: raw })) : null);
    if (!at) throw new Error(`no shape or dot for ${id}`);
    dots[id] = proj(at).map(v => Math.round(v * 10) / 10);
    boxes[id] = [Math.round(dots[id][0] - 6), Math.round(dots[id][1] - 6), 12, 12];
  }
  const other = path({ type: 'Feature', geometry: merge(topo, geoms.filter(g => !ids.includes(idOf(g)))) });
  const all = { type: 'Feature', geometry: merge(topo, geoms) }, [[, ], [bx1, by1]] = path0.bounds(all);
  const js = `${header}\nwindow.${name} = ${JSON.stringify({ w: Math.ceil(bx1 + 4), h: Math.ceil(by1 + 4), shapes, dots, boxes, other })};\n`;
  fs.writeFileSync(HERE + file, js);
  console.log(file, 'shapes', Object.keys(shapes).length, 'dots', Object.keys(dots).join(' '), 'bytes', js.length);
}

// ---- world: the 197 countries, Natural Earth projection with the seam at 165°W so Samoa and Tonga sit beside Fiji ----
{
  const topo0 = JSON.parse(fs.readFileSync(req.resolve('world-atlas/countries-50m.json')));
  topo0.objects.countries.geometries = topo0.objects.countries.geometries.filter(g => g.properties.name !== 'Antarctica');
  const BY_NAME = { Kosovo: 'xk', Somaliland: 'so', 'N. Cyprus': 'cy' };
  const land = feature(topo0, topo0.objects.countries);
  const proj = geoNaturalEarth1().rotate([-15, 0]).fitWidth(1992, land);
  const [[bx0, by0]] = geoPath(proj).bounds(land); proj.translate([proj.translate()[0] + 4 - bx0, proj.translate()[1] + 4 - by0]);
  build({ topo0, object: 'countries', ids: load('data.js', 'FLAGDATA').COUNTRIES.map(c => c.code),
    idOf: g => BY_NAME[g.properties.name] || (g.id && (countries.numericToAlpha2(g.id) || '').toLowerCase()),
    proj, keep: 0.08, dotArea: 25, dotAt: { tv: [179.2, -8.52], ki: [173.0, 1.4] }, // Tuvalu isn't in the 1:50m data
    file: 'worldmap.js', name: 'WORLDMAP', header: '// World map: Natural Earth 1:50m (public domain) via world-atlas. Generated by build-maps.mjs; do not edit.' });
}

// ---- US: the 50 states, already in Albers USA (Alaska and Hawaii in insets); D.C. is drawn but not asked ----
{
  const topo0 = JSON.parse(fs.readFileSync(req.resolve('us-atlas/states-albers-10m.json')));
  const ST = load('states.js', 'STATEDATA'), byName = Object.fromEntries(ST.STATES.map(s => [s.name, s.id]));
  const nation = feature(topo0, topo0.objects.nation);
  const proj = geoIdentity().fitWidth(1992, nation);
  const [[bx0, by0]] = geoPath(proj).bounds(nation); proj.translate([proj.translate()[0] + 4 - bx0, proj.translate()[1] + 4 - by0]);
  build({ topo0, object: 'states', ids: ST.STATES.map(s => s.id), idOf: g => byName[g.properties.name], proj, keep: 0.12, dotArea: 400,
    file: 'usmap.js', name: 'USMAP', header: '// US states map: US Census via us-atlas (public domain), Albers USA. Generated by build-maps.mjs; do not edit.' });
}
