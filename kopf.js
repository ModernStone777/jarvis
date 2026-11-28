/* Jarvis-Kopf (gemeinsam für GitHub-Seite und n8n-Seite) */
/* ---------- JARVIS-Kopf: echtes Gesicht als Neuronengeflecht, aus dem Universum ----------
Gesichtsgeometrie: MediaPipe Canonical Face Model (Google, Apache-2.0). Schädel, Hals, Gehirn: berechnet. */
var GESICHT = 'https://modernstone777.github.io/jarvis/gesicht.obj';
function objLesen(t) { var v = [], f = []; String(t || '').split('\n').forEach(function (l) { var p = l.trim().split(/\s+/);
if (p[0] === 'v' && p.length >= 4) v.push(+p[1], +p[2], +p[3]); else if (p[0] === 'f' && p.length >= 4) f.push(parseInt(p[1], 10) - 1, parseInt(p[2], 10) - 1, parseInt(p[3], 10) - 1); });
return { v: v, f: f }; }
function kopfDaten(o) {
var v = o.v, f = o.f, P = [], A = [], E = [], kenn = {};
var zz = 7; function rnd() { zz = (zz * 16807) % 2147483647; return zz / 2147483647; }
var S = 1 / 11.5, MY = .5;
function add(x, y, z, a) { P.push([x * S, (y - MY) * S, z * S]); A.push(a); return P.length - 1; }
for (var i = 0; i < v.length; i += 3) add(v[i], v[i + 1], v[i + 2], 'g');
function kante(a, b) { var k = a < b ? a + ',' + b : b + ',' + a; if (!kenn[k]) { kenn[k] = 1; E.push([a, b]); } }
for (var t = 0; t < f.length; t += 3) { kante(f[t], f[t + 1]); kante(f[t + 1], f[t + 2]); kante(f[t + 2], f[t]); }
var gEnde = P.length;
// Schädel
var n = 1100;
for (var k = 0; k < n; k++) { var yy = 1 - (k + .5) / n * 2, r = Math.sqrt(1 - yy * yy), ph = k * 2.39996;
var x = Math.cos(ph) * r * 8.4, y = 2.4 + yy * 10.6, z = -2.6 + Math.sin(ph) * r * 10.4;
if (y < -5.5) continue; if (z > -.3 && y < 7.8) continue; if (z > -.3 && y < 9.4 && Math.abs(x) < 5.5) continue;
add(x, y, z, 's'); }
// Hals – löst sich nach unten in Sterne auf
for (var h = 0; h < 150; h++) { var hy = -5.5 - Math.pow(rnd(), 1.3) * 10, w = rnd() * 6.283, rr = 4.3 + (-5.5 - hy) * .06; add(Math.cos(w) * rr, hy, -2.2 + Math.sin(w) * rr * .95, 'h'); }
var bStart = P.length;
// Gehirn
for (var g = 0; g < 230; g++) { var dx = rnd() * 2 - 1, dy = rnd() * 2 - 1, dz = rnd() * 2 - 1, l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1, rad = Math.cbrt(rnd());
add(dx / l * 5.4 * rad, 6.2 + dy / l * 4 * rad, -2.6 + dz / l * 6.4 * rad, 'b'); }
function plexus(von, bis, kmax, dmax) {
for (var a = von; a < bis; a++) { var best = [];
for (var b = von; b < bis; b++) { if (a === b) continue; var d = abst(a, b); if (d < dmax) best.push([d, b]); }
best.sort(function (p, q) { return p[0] - q[0]; });
for (var c = 0; c < Math.min(kmax, best.length); c++) kante(a, best[c][1]); } }
function abst(a, b) { var p = P[a], q = P[b]; return Math.sqrt((p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1]) + (p[2] - q[2]) * (p[2] - q[2])); }
plexus(gEnde, bStart, 3, 3.2 * S); plexus(bStart, P.length, 3, 2.6 * S);
for (var s = gEnde; s < bStart; s++) { if (A[s] !== 's') continue; var bj = -1, bd = 2.4 * S; for (var q = 0; q < gEnde; q++) { var dd = abst(q, s); if (dd < bd) { bd = dd; bj = q; } } if (bj >= 0) kante(bj, s); }
var AUGE = [33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246,263,249,390,373,374,380,381,382,362,398,384,385,386,387,388,466,468,469,470,471,472,473,474,475,476,477];
var LIPPE = [61,146,91,181,84,17,314,405,321,375,291,409,270,269,267,0,37,39,40,185,78,95,88,178,87,14,317,402,318,324,308,415,310,311,312,13,82,81,80,191];
var auge = {}, lippe = {}; AUGE.forEach(function (i) { auge[i] = 1; }); LIPPE.forEach(function (i) { lippe[i] = 1; });
var KONTUR = {
lippe: [[61,146,91,181,84,17,314,405,321,375,291],[61,185,40,39,37,0,267,269,270,409,291],[78,95,88,178,87,14,317,402,318,324,308],[78,191,80,81,82,13,312,311,310,415,308]],
auge: [[33,7,163,144,145,153,154,155,133],[33,246,161,160,159,158,157,173,133],[263,249,390,373,374,380,381,382,362],[263,466,388,387,386,385,384,398,362]],
braue: [[46,53,52,65,55],[70,63,105,66,107],[276,283,282,295,285],[300,293,334,296,336]],
nase: [[168,6,197,195,5,4,1,19,94,2],[98,97,2,326,327],[129,49,131,134,51,5,281,363,360,279,358]],
oval: [[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109,10]] };
var mitte = function (l) { var x = 0, y = 0, z = 0; l.forEach(function (i) { x += P[i][0]; y += P[i][1]; z += P[i][2]; }); return [x / l.length, y / l.length, z / l.length]; };
var hatG = gEnde > 400, mY = hatG ? (P[13][1] + P[14][1]) / 2 : 0;
return { P: P, A: A, E: E, auge: auge, lippe: lippe, tri: hatG ? f : [], kontur: hatG ? KONTUR : null, mundY: mY,
augen: hatG ? [mitte(KONTUR.auge[0].concat(KONTUR.auge[1])), mitte(KONTUR.auge[2].concat(KONTUR.auge[3]))] : [] };
}
function kopf(cv) {
if (!cv || !cv.getContext) return;
var gz = window.JGESICHT;
if (gz && gz.indexOf('|') > 0) { var gt = gz.split('|'); kopfStart(cv, { v: gt[0].split(',').map(Number), f: gt[1].split(',').map(function (n) { return +n - 1; }) }); return; }
fetch(GESICHT, { cache: 'force-cache' }).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; }).then(function (t) { kopfStart(cv, objLesen(t)); });
}
function kopfStart(cv, obj) {
var x = null; try { x = cv.getContext('2d'); } catch (e) {} if (!x) return;
var K = kopfDaten(obj), P = K.P, A = K.A, E = K.E, N = P.length, d = Math.min(2, window.devicePixelRatio || 1), W, H;
function groesse() { var r = cv.getBoundingClientRect(); W = cv.width = Math.max(10, r.width * d); H = cv.height = Math.max(10, r.height * d); }
groesse(); addEventListener('resize', groesse);
// Panzer-Platten: Gesicht in Platten geteilt, die beim Start einklappen (eigenes Design)
var GR = P.map(function (p, i) { if (A[i] !== 'g') return 5; if (p[1] > .32) return 1; if (p[1] < -.3 && Math.abs(p[0]) < .42) return 4; if (p[0] < -.2) return 2; if (p[0] > .2) return 3; return 0; });
var START = [.2, .45, .65, .65, .85, 0], DAUER = .65;
var naht = []; E.forEach(function (e) { var a = GR[e[0]], b = GR[e[1]]; if (a !== b && a < 5 && b < 5) naht.push(e); });
function backOut(t) { return t * t * t * (t * (6 * t - 15) + 10) + Math.sin(Math.min(1, t) * Math.PI) * .05; }
var GAL = []; for (var gi = 0; gi < 150; gi++) { var gt = Math.pow(Math.random(), .7); GAL.push({ t: gt, w: (gi % 2) * Math.PI + gt * 4.6 + (Math.random() - .5) * .7 * (1 - gt * .5), r: .6 + Math.random() * 1.1, f: Math.random() }); }
var gold = P.map(function () { return Math.random() < .06; });
var brainK = [], restK = []; E.forEach(function (e) { (A[e[0]] === 'b' ? brainK : restK).push(e); });
var nachbarn = P.map(function () { return []; }); E.forEach(function (e, i) { nachbarn[e[0]].push(i); nachbarn[e[1]].push(i); });
var Funken = []; for (var f = 0; f < 46; f++) Funken.push({ e: E[Math.floor(Math.random() * E.length)], t: Math.random(), v: .012 + Math.random() * .02, b: f % 3 === 0 });
var Strom = []; // Sternenstaub, der vom Rand in den Kopf fliegt
var holder = cv.parentElement, still = false, t0 = performance.now(), Q = new Array(N);
function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3); }
(function bild(now) {
if (!cv.isConnected) return;
requestAnimationFrame(bild);
if (document.hidden) return;
var zeit = (now - t0) / 1000, cls = holder.classList, denkt = cls.contains('denkt'), hoert = cls.contains('hoert'), spricht = cls.contains('spricht');
var pg = window.JPEGEL || { ein: 0, aus: 0 }, mund = Math.min(1, (pg.aus || 0) * 1.4);
var ry = still ? .3 : Math.sin(zeit * .21) * .42 + .05, rx = still ? .05 : .05 + Math.sin(zeit * .17) * .07;
var cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx), sk = Math.min(W * .6, H * .48), mX = W / 2, mY = H * .5, F = 2.7;
var herz = Math.pow(Math.max(0, Math.sin(zeit * 5.4)), 6) * .35 + Math.pow(Math.max(0, Math.sin(zeit * 5.4 - .9)), 8) * .2;
for (var i = 0; i < N; i++) {
var p = P[i], g = GR[i], roh = still ? 1 : Math.max(0, (zeit - START[g]) / DAUER), u = roh >= 1 ? 1 : backOut(roh), k = Math.min(1, roh * 2.5), px = p[0], py = p[1], pz = p[2];
if (mund && A[i] === 'g' && py < K.mundY && Math.abs(px) < .5) py -= mund * .05 * Math.min(1, (K.mundY - py) * 30 + .35) * Math.max(0, 1 - Math.abs(px) * 1.6);
if (u < 1) { var o = 1 - u, dx0, dy0, dz0, ca, sa;
if (g === 2 || g === 3) { var hx = g === 2 ? -.67 : .67, ph = (g === 2 ? 1.05 : -1.05) * o; ca = Math.cos(ph); sa = Math.sin(ph); dx0 = px - hx; dz0 = pz + .2; px = hx + dx0 * ca - dz0 * sa; pz = -.2 + dx0 * sa + dz0 * ca; }
else if (g === 1) { var ps = -1.2 * o; ca = Math.cos(ps); sa = Math.sin(ps); dy0 = py - .67; dz0 = pz + .1; py = .67 + dy0 * ca - dz0 * sa; pz = -.1 + dy0 * sa + dz0 * ca; }
else if (g === 4) { var pk = 1.1 * o; ca = Math.cos(pk); sa = Math.sin(pk); dy0 = py + .86; dz0 = pz - .37; py = -.86 + dy0 * ca - dz0 * sa; pz = .37 + dy0 * sa + dz0 * ca; }
else if (g === 0) { pz += .55 * o; }
else { pz -= .8 * o; py += .15 * o; } }
var X = px * cy + pz * sy, Z = -px * sy + pz * cy, Y = py * cx - Z * sx; Z = py * sx + Z * cx;
var sc = F / (F - Z); Q[i] = [mX + X * sk * sc, mY - Y * sk * sc, Z, sc, k, X, Y];
}
x.clearRect(0, 0, W, H);
// Aura
var ag = x.createRadialGradient(mX, mY - sk * .1, 0, mX, mY - sk * .1, sk * 1.25);
ag.addColorStop(0, 'rgba(200,25,70,' + (.16 + herz * .16 + (denkt ? .08 : 0)) + ')'); ag.addColorStop(1, 'rgba(200,25,70,0)');
x.fillStyle = ag; x.fillRect(0, 0, W, H);
var bz = (6.2 - .5) / 11.5, bzz = -2.6 / 11.5, bZ0 = bzz * cy, bY = bz * cx - bZ0 * sx, bZ = bz * sx + bZ0 * cx, bs = F / (F - bZ), kx = mX + bzz * sy * sk * bs, ky = mY - bY * sk * bs;
var kg = x.createRadialGradient(kx, ky, 0, kx, ky, sk * .42); kg.addColorStop(0, 'rgba(255,214,150,' + (.16 + herz * .35 + (denkt ? .15 : 0)).toFixed(3) + ')'); kg.addColorStop(1, 'rgba(255,214,150,0)'); x.globalCompositeOperation = 'lighter'; x.fillStyle = kg; x.fillRect(0, 0, W, H);
var bl = still ? 0 : Math.max(0, 1 - Math.abs(zeit - 1.55) * 3); if (bl > 0) { var fl = x.createRadialGradient(mX, mY, 0, mX, mY, sk * 1.1); fl.addColorStop(0, 'rgba(255,225,235,' + (bl * .6).toFixed(3) + ')'); fl.addColorStop(1, 'rgba(200,20,70,0)'); x.fillStyle = fl; x.fillRect(0, 0, W, H); }
x.globalCompositeOperation = 'source-over';
// Haut aus Licht: Gesichtsflächen schattiert (macht das Gesicht plastisch)
var Lx = -.35, Ly = .45, Lz = .82;
for (var ti = 0; ti < K.tri.length; ti += 3) { var ta = Q[K.tri[ti]], tb = Q[K.tri[ti + 1]], tc = Q[K.tri[ti + 2]]; if (!ta || !tb || !tc) continue;
var kk = Math.min(ta[4], tb[4], tc[4]); if (kk < .7) continue; if (zeit < 1.55 && !still && (GR[K.tri[ti]] !== GR[K.tri[ti + 1]] || GR[K.tri[ti]] !== GR[K.tri[ti + 2]])) continue;
var ux = tb[5] - ta[5], uy = tb[6] - ta[6], uz = tb[2] - ta[2], vx = tc[5] - ta[5], vy = tc[6] - ta[6], vz = tc[2] - ta[2];
var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
var lam = Math.abs(nx * Lx + ny * Ly + nz * Lz) / nl, tz = (ta[2] + tb[2] + tc[2]) / 3;
var alf = (.07 + Math.pow(lam, 2.4) * .55) * (kk - .7) / .3 * Math.max(.25, Math.min(1, tz * 2.2 + .6));
x.fillStyle = 'rgba(' + Math.round(120 + 135 * lam) + ',' + Math.round(8 + 70 * Math.pow(lam, 3)) + ',' + Math.round(38 + 80 * Math.pow(lam, 2)) + ',' + alf.toFixed(3) + ')';
x.beginPath(); x.moveTo(ta[0], ta[1]); x.lineTo(tb[0], tb[1]); x.lineTo(tc[0], tc[1]); x.closePath(); x.fill(); }
// Linien
x.lineWidth = .6 * d;
for (var j = 0; j < E.length; j++) { var e = E[j], a = Q[e[0]], b = Q[e[1]], art = A[e[0]];
var tf = (a[2] + b[2]) * .6 + .5; tf = tf < .06 ? .06 : tf > 1 ? 1 : tf; tf *= Math.min(a[4], b[4]);
var al, col;
if (art === 'b') { col = '227,196,135'; al = tf * (denkt ? .75 : .38); }
else { var mv = .5 + .5 * Math.sin(zeit * .7 + P[e[0]][1] * 4 + P[e[0]][0] * 2); col = Math.round(235 + 20 * mv) + ',' + Math.round(60 + 60 * mv) + ',' + Math.round(95 + 60 * mv); al = tf * (art === 'g' ? .42 : .3) * (1 + herz); if (art === 'h') al *= Math.max(0, Math.min(1, (P[e[0]][1] + 1.3) / .6)); }
if (al < .02) continue;
x.strokeStyle = 'rgba(' + col + ',' + al.toFixed(3) + ')'; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); }
// Plattennähte – blitzen beim Einrasten auf
var rast = 0; for (var ri = 0; ri < 5; ri++) { var dt = zeit - START[ri] - DAUER; if (dt > 0 && dt < .35) rast = Math.max(rast, 1 - dt / .35); }
x.globalCompositeOperation = 'lighter'; x.lineWidth = (1 + rast * 1.5) * d;
for (var ni = 0; ni < naht.length; ni++) { var na = Q[naht[ni][0]], nb2 = Q[naht[ni][1]]; var nt = Math.max(.1, Math.min(1, (na[2] + nb2[2]) * .9 + .5)) * Math.min(na[4], nb2[4]);
x.strokeStyle = 'rgba(255,175,195,' + ((.08 + rast * .9) * nt).toFixed(3) + ')'; x.beginPath(); x.moveTo(na[0], na[1]); x.lineTo(nb2[0], nb2[1]); x.stroke(); }
x.globalCompositeOperation = 'source-over';
// Punkte
for (var m = 0; m < N; m++) { var q = Q[m], art2 = A[m], tf2 = q[2] * .7 + .6; tf2 = tf2 < .08 ? .08 : tf2 > 1 ? 1 : tf2;
var r = .95 * d * q[3] * q[3], c = '255,185,205';
if (art2 === 'h') tf2 *= Math.max(0, Math.min(1, (P[m][1] + 1.3) / .6));
if (art2 === 'b') { c = '240,210,150'; r = .9 * d * q[3]; tf2 *= denkt ? 1 : .7; }
else if (K.auge[m] && art2 === 'g') { c = hoert || spricht ? '255,255,255' : '200,250,255'; r = 1.5 * d * q[3]; tf2 = Math.min(1, tf2 + .35 + (hoert ? .3 : 0)); }
else if (K.lippe[m] && art2 === 'g' && spricht) { c = '255,225,190'; r = 1.3 * d * q[3]; tf2 = Math.min(1, tf2 + .25 + mund * .4); }
else if (gold[m]) { c = '246,231,196'; r = (1.5 + Math.sin(zeit * 2.2 + m) * .6) * d * q[3]; }
x.fillStyle = 'rgba(' + c + ',' + tf2.toFixed(3) + ')'; x.fillRect(q[0] - r, q[1] - r, r * 2, r * 2); }
// Gesichtszüge: Augenlider, Brauen, Nase, Lippen, Gesichtskontur – hell nachgezogen
if (K.kontur) { x.globalCompositeOperation = 'lighter'; x.lineCap = 'round'; x.lineJoin = 'round';
var zug = function (liste, breite, farbe, staerke) { liste.forEach(function (l) { x.beginPath(); var ok = true;
for (var li = 0; li < l.length; li++) { var qq = Q[l[li]]; if (!qq || qq[4] < .9) { ok = false; break; } if (li) x.lineTo(qq[0], qq[1]); else x.moveTo(qq[0], qq[1]); }
if (!ok) return; var zt = Q[l[0]][2] * 1.6 + .75; x.lineWidth = breite * d; x.strokeStyle = 'rgba(' + farbe + ',' + (staerke * Math.max(.15, Math.min(1, zt))).toFixed(3) + ')'; x.stroke(); }); };
zug(K.kontur.oval, 2, '255,95,135', .75);
zug(K.kontur.braue, 2.6, '255,170,190', .9);
zug(K.kontur.nase, 2, '255,160,185', .8);
zug(K.kontur.auge, 2.2, '210,250,255', 1);
zug(K.kontur.lippe, spricht ? 2.6 : 2.1, spricht ? '255,226,170' : '255,150,175', spricht ? 1 : .85);
// Augen: Galaxie-Augen, blinzeln ab und zu
var blink = (zeit % 5.3) < .14 ? .15 : 1;
K.augen.forEach(function (ac) { var px = ac[0], py = ac[1], pz = ac[2] + .012;
var X2 = px * cy + pz * sy, Z2 = -px * sy + pz * cy, Y2 = py * cx - Z2 * sx; Z2 = py * sx + Z2 * cx; var s2 = F / (F - Z2), ex = mX + X2 * sk * s2, ey = mY - Y2 * sk * s2;
var ab = Math.min(Q[0][4], 1); if (ab < .9) return; var ir = sk * .066 * s2, an = (hoert || spricht ? 1 : .9) * blink, puls = .85 + .15 * Math.sin(zeit * 2.6);
var gl = x.createRadialGradient(ex, ey, 0, ex, ey, ir * 6); gl.addColorStop(0, 'rgba(235,252,255,' + (an * puls).toFixed(3) + ')'); gl.addColorStop(.18, 'rgba(120,235,255,' + (.8 * an * puls).toFixed(3) + ')'); gl.addColorStop(.5, 'rgba(60,170,255,' + (.25 * an).toFixed(3) + ')'); gl.addColorStop(1, 'rgba(60,170,255,0)');
x.fillStyle = gl; x.fillRect(ex - ir * 6, ey - ir * 6, ir * 12, ir * 12);
var lf = x.createLinearGradient(ex - ir * 14, ey, ex + ir * 14, ey); lf.addColorStop(0, 'rgba(150,240,255,0)'); lf.addColorStop(.5, 'rgba(240,253,255,' + (.85 * an * puls).toFixed(3) + ')'); lf.addColorStop(1, 'rgba(150,240,255,0)'); x.fillStyle = lf; x.fillRect(ex - ir * 14, ey - ir * .07, ir * 28, ir * .14); x.fillRect(ex - ir * .05, ey - ir * 2.2, ir * .1, ir * 4.4);
x.save(); x.translate(ex, ey); x.scale(Math.max(.35, cy), blink);
// Galaxie-Auge: dunkler Schacht, Tiefenebenen mit Parallaxe, Spiralarme, heller Kern
x.globalCompositeOperation = 'source-over';
var tief = x.createRadialGradient(0, 0, 0, 0, 0, ir * 1.15); tief.addColorStop(0, 'rgba(2,4,14,' + (.95 * an).toFixed(3) + ')'); tief.addColorStop(.75, 'rgba(6,10,30,' + (.85 * an).toFixed(3) + ')'); tief.addColorStop(1, 'rgba(6,10,30,0)');
x.fillStyle = tief; x.beginPath(); x.arc(0, 0, ir * 1.15, 0, 6.3); x.fill();
x.globalCompositeOperation = 'lighter';
var pox = -Math.sin(ry) * ir * .45, poy = Math.sin(rx) * ir * .45, dreh = zeit * (spricht ? .9 : .45);
for (var ebn = 1; ebn <= 4; ebn++) { var ef = ebn / 4; x.strokeStyle = 'rgba(' + Math.round(120 + 60 * ef) + ',' + Math.round(200 - 90 * ef) + ',255,' + (.16 * an).toFixed(3) + ')'; x.lineWidth = .8 * d; x.beginPath(); x.arc(pox * ef, poy * ef, ir * (1.02 - ef * .2), 0, 6.3); x.stroke(); }
for (var gj = 0; gj < GAL.length; gj++) { var gs = GAL[gj], gw = gs.w + dreh, grr = ir * (.06 + gs.t * .95), tiefe = 1 - gs.t;
var gx = Math.cos(gw) * grr + pox * tiefe, gy = Math.sin(gw) * grr * .82 + poy * tiefe;
var gc = gs.t < .25 ? '255,236,200' : gs.t < .6 ? (gs.f < .5 ? '190,150,255' : '150,210,255') : '120,235,255';
x.fillStyle = 'rgba(' + gc + ',' + ((.35 + .65 * (1 - gs.t * .6)) * an * (.6 + .4 * Math.sin(zeit * 3 + gj))).toFixed(3) + ')';
var gr2 = gs.r * d * .7; x.fillRect(gx - gr2, gy - gr2, gr2 * 2, gr2 * 2); }
var kern = x.createRadialGradient(pox, poy, 0, pox, poy, ir * .32); kern.addColorStop(0, 'rgba(255,250,235,' + an.toFixed(3) + ')'); kern.addColorStop(.35, 'rgba(255,220,170,' + (.6 * an).toFixed(3) + ')'); kern.addColorStop(1, 'rgba(160,120,255,0)');
x.fillStyle = kern; x.beginPath(); x.arc(pox, poy, ir * .32, 0, 6.3); x.fill();
x.strokeStyle = 'rgba(210,250,255,' + (an * puls).toFixed(3) + ')'; x.lineWidth = 2 * d; x.beginPath(); x.arc(0, 0, ir * 1.05, 0, 6.3); x.stroke();
x.restore(); x.globalCompositeOperation = 'lighter'; });
x.globalCompositeOperation = 'source-over'; }
// Augen-Glühen beim Zuhören
if (hoert || spricht) { x.globalCompositeOperation = 'lighter';
[159, 386].forEach(function (i) { var q = Q[i]; if (!q || A[i] !== 'g') return; var gg = x.createRadialGradient(q[0], q[1], 0, q[0], q[1], 14 * d); gg.addColorStop(0, 'rgba(200,250,255,.7)'); gg.addColorStop(1, 'rgba(200,250,255,0)'); x.fillStyle = gg; x.beginPath(); x.arc(q[0], q[1], 14 * d, 0, 6.3); x.fill(); });
x.globalCompositeOperation = 'source-over'; }
// Gedanken-Funken
x.globalCompositeOperation = 'lighter';
var tempo = denkt ? 3 : spricht ? 1.8 : 1;
for (var fi = 0; fi < Funken.length; fi++) { var fu = Funken[fi]; fu.t += fu.v * tempo;
if (fu.t >= 1) { fu.t = 0; if (fu.b && brainK.length) fu.e = brainK[Math.floor(Math.random() * brainK.length)];
else { var nb = nachbarn[fu.e[1]]; fu.e = nb.length ? E[nb[Math.floor(Math.random() * nb.length)]] : restK[Math.floor(Math.random() * restK.length)]; } }
var A1 = Q[fu.e[0]], B1 = Q[fu.e[1]]; if (Math.min(A1[4], B1[4]) < 1) continue;
var fx = A1[0] + (B1[0] - A1[0]) * fu.t, fy = A1[1] + (B1[1] - A1[1]) * fu.t, fr = 7 * d;
var fg = x.createRadialGradient(fx, fy, 0, fx, fy, fr); fg.addColorStop(0, fu.b ? 'rgba(255,230,170,.95)' : 'rgba(255,200,215,.9)'); fg.addColorStop(1, 'rgba(0,0,0,0)');
x.fillStyle = fg; x.beginPath(); x.arc(fx, fy, fr, 0, 6.3); x.fill(); }
// Sternenstaub aus dem All
if (!still && zeit > 1 && Strom.length < (denkt ? 60 : 28) && Math.random() < .5) { var zi = Math.floor(Math.random() * N), ang = Math.random() * 6.283, rr2 = Math.max(W, H) * .7;
Strom.push({ x: mX + Math.cos(ang) * rr2, y: mY + Math.sin(ang) * rr2, z: zi, t: 0, v: .006 + Math.random() * .01 }); }
for (var si = Strom.length - 1; si >= 0; si--) { var st = Strom[si]; st.t += st.v * (denkt ? 2.2 : 1); var ziel = Q[st.z];
var px2 = st.x + (ziel[0] - st.x) * ease(st.t), py2 = st.y + (ziel[1] - st.y) * ease(st.t);
x.fillStyle = 'rgba(255,190,210,' + (Math.sin(Math.min(1, st.t) * 3.14) * .8).toFixed(3) + ')'; x.fillRect(px2 - d, py2 - d, 2 * d, 2 * d);
if (st.t >= 1) Strom.splice(si, 1); }
x.globalCompositeOperation = 'source-over';
})(performance.now());
}
/* ---------- Universum im Hintergrund ---------- */
function all() {
var c = document.getElementById('all'); if (!c || !c.getContext) return; var x = null; try { x = c.getContext('2d'); } catch (e) {} if (!x) return;
var d = Math.min(2, window.devicePixelRatio || 1), W, H, S = [];
function groesse() { W = c.width = innerWidth * d; H = c.height = innerHeight * d; }
groesse(); addEventListener('resize', groesse);
for (var i = 0; i < (innerWidth < 600 ? 160 : 280); i++) S.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.2 + .2, p: Math.random() * 6.3, v: Math.random() * .00004 + .00001, g: Math.random() < .12 });
var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
(function z(now) { requestAnimationFrame(z); if (document.hidden) return; var t = now / 1000;
x.clearRect(0, 0, W, H);
for (var i = 0; i < S.length; i++) { var s = S[i]; if (!still) { s.y -= s.v; if (s.y < 0) s.y = 1; }
var a = .35 + Math.sin(t * 1.3 + s.p) * .3; x.fillStyle = s.g ? 'rgba(246,231,196,' + a.toFixed(3) + ')' : 'rgba(191,235,255,' + a.toFixed(3) + ')';
x.beginPath(); x.arc(s.x * W, s.y * H, s.r * d, 0, 6.3); x.fill(); }
})(performance.now());
}
