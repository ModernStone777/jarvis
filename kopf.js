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
function kopfNetz(cv) {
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
var hatG = K.tri.length > 0;
// Männlichere Züge: breiterer, kantiger Kiefer, etwas stärkere Stirn
if (hatG) for (var mi = 0; mi < N; mi++) { if (A[mi] !== 'g') continue; var mp = P[mi];
  if (mp[1] < -.25) mp[0] *= 1 + Math.min(.13, (-.25 - mp[1]) * .26);
  if (mp[1] > .28 && mp[1] < .52) mp[2] += .018 * Math.max(0, 1 - Math.abs(mp[0]) / .6); }
// Platten, die beim Start einklappen
var GR = P.map(function (p, i) { if (A[i] !== 'g') return 5; if (p[1] > .32) return 1; if (p[1] < -.3 && Math.abs(p[0]) < .42) return 4; if (p[0] < -.2) return 2; if (p[0] > .2) return 3; return 0; });
var START = [.2, .45, .65, .65, .85, 0], DAUER = .65;
function weich(t) { return t * t * t * (t * (6 * t - 15) + 10) + Math.sin(Math.min(1, t) * Math.PI) * .05; }
function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3); }
var zz = 11; function rnd() { zz = (zz * 16807) % 2147483647; return zz / 2147483647; }
// Nachbarn im Gesicht (für Schaltkreis-Linien)
var nb = P.map(function () { return []; }); E.forEach(function (e) { if (A[e[0]] === 'g' && A[e[1]] === 'g') { nb[e[0]].push(e[1]); nb[e[1]].push(e[0]); } });
var sperr = {}; for (var ak in K.auge) sperr[ak] = 1; for (var lk in K.lippe) sperr[lk] = 1;
// Leiterbahnen: von der Stirnmitte und den Schläfen aus über das Gesicht
var BAHN = [];
function erlaubt(n, stirn) { var q0 = P[n]; return stirn ? q0[1] > .36 : (Math.abs(q0[0]) > .41 && q0[1] > -.45 && q0[1] < .36); }
if (hatG) for (var bi = 0; bi < 18; bi++) {
  var stirn = bi < 10, kand = []; for (var ci = 0; ci < 468; ci++) { var cp = P[ci]; if (stirn ? (cp[1] > .4 && cp[1] < .5 && Math.abs(cp[0]) < .3) : (Math.abs(cp[0]) > .44 && cp[1] > -.1 && cp[1] < .3)) kand.push(ci); }
  if (!kand.length) continue; var cur = kand[Math.floor(rnd() * kand.length)], weg = [cur], richt = stirn ? 1 : -1;
  for (var st = 0; st < 6 + Math.floor(rnd() * 7); st++) { var opt = nb[cur].filter(function (n) { return !sperr[n] && erlaubt(n, stirn) && weg.indexOf(n) < 0 && (P[n][1] - P[cur][1]) * richt > -.004; });
    if (!opt.length) break; cur = opt[Math.floor(rnd() * opt.length)]; weg.push(cur); }
  if (weg.length > 3) BAHN.push({ w: weg, t: rnd(), v: .25 + rnd() * .35 });
}
// Strahlen hinter dem Kopf (Leiterbahnen ins All, feste Bildschirmrichtung)
var STRAHL = []; for (var si0 = 0; si0 < 46; si0++) { var wn = si0 / 46 * 6.283 + (rnd() - .5) * .12, r0 = .78 + rnd() * .12, l1 = .12 + rnd() * .35, kn = (rnd() - .5) * .5, l2 = .1 + rnd() * .45;
  STRAHL.push({ w: wn, r0: r0, l1: l1, kn: kn, l2: l2, o: rnd() < .45, p: rnd() * 6.3 }); }
var gold = P.map(function () { return Math.random() < .05; });
var brainK = [], restK = []; E.forEach(function (e) { (A[e[0]] === 'b' ? brainK : (A[e[0]] !== 'g' ? restK : null) || []).push(e); });
var Funken = []; for (var f = 0; f < 30; f++) Funken.push({ e: brainK.length ? brainK[Math.floor(Math.random() * brainK.length)] : E[0], t: Math.random(), v: .012 + Math.random() * .02 });
var Strom = [], holder = cv.parentElement, t0 = performance.now(), Q = new Array(N), TO = [];
for (var ti0 = 0; ti0 < K.tri.length; ti0 += 3) TO.push(ti0);
var augPoly = hatG ? [K.kontur.auge[0].concat(K.kontur.auge[1].slice().reverse()), K.kontur.auge[2].concat(K.kontur.auge[3].slice().reverse())] : [];
(function bild(now) {
if (!cv.isConnected) return;
requestAnimationFrame(bild);
if (document.hidden) return;
var zeit = (now - t0) / 1000, cls = holder.classList, denkt = cls.contains('denkt'), hoert = cls.contains('hoert'), spricht = cls.contains('spricht');
var pg = window.JPEGEL || { ein: 0, aus: 0 }, mund = Math.min(1, (pg.aus || 0) * 1.4);
var ry = Math.sin(zeit * .21) * .38 + .05, rx = .05 + Math.sin(zeit * .17) * .06;
var cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx), sk = Math.min(W * .56, H * .44), mX = W / 2, mY = H * .5, F = 2.7;
var herz = Math.pow(Math.max(0, Math.sin(zeit * 5.4)), 6) * .35 + Math.pow(Math.max(0, Math.sin(zeit * 5.4 - .9)), 8) * .2;
var fertig = zeit > 1.55, ein = ease(zeit / 1.5);
for (var i = 0; i < N; i++) {
var p = P[i], g = GR[i], roh = Math.max(0, (zeit - START[g]) / DAUER), u = roh >= 1 ? 1 : weich(roh), k = Math.min(1, roh * 2.5), px = p[0], py = p[1], pz = p[2];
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
x.lineCap = 'round'; x.lineJoin = 'round';
// Aura
var ag = x.createRadialGradient(mX, mY - sk * .1, 0, mX, mY - sk * .1, sk * 1.3);
ag.addColorStop(0, 'rgba(40,110,255,' + (.2 + herz * .14 + (denkt ? .08 : 0)).toFixed(3) + ')'); ag.addColorStop(.55, 'rgba(30,60,180,.08)'); ag.addColorStop(1, 'rgba(20,40,140,0)');
x.fillStyle = ag; x.fillRect(0, 0, W, H);
// Leiterbahnen-Strahlen hinter dem Kopf
x.globalCompositeOperation = 'lighter';
for (var sj = 0; sj < STRAHL.length; sj++) { var S1 = STRAHL[sj], cw = Math.cos(S1.w), sw = Math.sin(S1.w), w2 = S1.w + S1.kn, c2 = Math.cos(w2), s2a = Math.sin(w2);
  var ax = mX + cw * S1.r0 * sk, ay = mY - .05 * sk + sw * S1.r0 * sk * 1.1, bx = ax + cw * S1.l1 * sk * ein, by = ay + sw * S1.l1 * sk * 1.1 * ein, ex2 = bx + c2 * S1.l2 * sk * ein, ey2 = by + s2a * S1.l2 * sk * 1.1 * ein;
  var fl1 = .35 + .35 * Math.sin(zeit * 1.7 + S1.p) + (denkt ? .25 : 0) + herz * .4, fc = S1.o ? '255,150,60' : '110,190,255';
  x.strokeStyle = 'rgba(' + fc + ',' + (fl1 * .5).toFixed(3) + ')'; x.lineWidth = 1.1 * d; x.beginPath(); x.moveTo(ax, ay); x.lineTo(bx, by); x.lineTo(ex2, ey2); x.stroke();
  x.fillStyle = 'rgba(' + fc + ',' + Math.min(1, fl1 + .2).toFixed(3) + ')'; x.beginPath(); x.arc(ex2, ey2, 1.8 * d, 0, 6.3); x.fill();
  var lt = (zeit * .5 + S1.p) % 1; x.fillStyle = 'rgba(255,240,210,' + (Math.sin(lt * 3.14) * .9).toFixed(3) + ')'; var lx = lt < .5 ? ax + (bx - ax) * lt * 2 : bx + (ex2 - bx) * (lt - .5) * 2, ly = lt < .5 ? ay + (by - ay) * lt * 2 : by + (ey2 - by) * (lt - .5) * 2; x.fillRect(lx - d, ly - d, 2 * d, 2 * d); }
x.globalCompositeOperation = 'source-over';
// Schädel, Hals, Gehirn (Netz)
x.lineWidth = .6 * d;
for (var j = 0; j < E.length; j++) { var e = E[j], a = Q[e[0]], b = Q[e[1]], art = A[e[0]]; if (art === 'g' && A[e[1]] === 'g' && fertig) continue;
var tf = (a[2] + b[2]) * .6 + .5; tf = tf < .06 ? .06 : tf > 1 ? 1 : tf; tf *= Math.min(a[4], b[4]);
var al, col;
if (art === 'b') { col = '255,190,110'; al = tf * (denkt ? .8 : .45); }
else { col = '120,170,255'; al = tf * (art === 'g' ? .5 : .3) * (1 + herz); if (art === 'h') al *= Math.max(0, Math.min(1, (P[e[0]][1] + 1.3) / .6)); }
if (al < .02) continue;
x.strokeStyle = 'rgba(' + col + ',' + al.toFixed(3) + ')'; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); }
for (var m = 0; m < N; m++) { var q = Q[m], art2 = A[m]; if (art2 === 'g') continue; var tf2 = q[2] * .7 + .6; tf2 = tf2 < .08 ? .08 : tf2 > 1 ? 1 : tf2;
var r = .95 * d * q[3], c = '170,200,255';
if (art2 === 'h') tf2 *= Math.max(0, Math.min(1, (P[m][1] + 1.3) / .6));
if (art2 === 'b') { c = '255,200,130'; tf2 *= denkt ? 1 : .75; } else if (gold[m]) { c = '255,170,80'; r *= 1.6; }
x.fillStyle = 'rgba(' + c + ',' + tf2.toFixed(3) + ')'; x.fillRect(q[0] - r, q[1] - r, r * 2, r * 2); }
// Gesicht: massive, blau schimmernde Oberfläche (von hinten nach vorne gezeichnet)
if (hatG) {
TO.sort(function (s1, s2) { return (Q[K.tri[s1]][2] + Q[K.tri[s1 + 1]][2] + Q[K.tri[s1 + 2]][2]) - (Q[K.tri[s2]][2] + Q[K.tri[s2 + 1]][2] + Q[K.tri[s2 + 2]][2]); });
var Lx = -.35, Ly = .5, Lz = .8, VN = new Float32Array(468 * 3);
for (var vt = 0; vt < K.tri.length; vt += 3) { var va = Q[K.tri[vt]], vb = Q[K.tri[vt + 1]], vc = Q[K.tri[vt + 2]];
  var ux0 = vb[5] - va[5], uy0 = vb[6] - va[6], uz0 = vb[2] - va[2], vx0 = vc[5] - va[5], vy0 = vc[6] - va[6], vz0 = vc[2] - va[2];
  var nx0 = uy0 * vz0 - uz0 * vy0, ny0 = uz0 * vx0 - ux0 * vz0, nz0 = ux0 * vy0 - uy0 * vx0; if (nz0 < 0) { nx0 = -nx0; ny0 = -ny0; nz0 = -nz0; }
  for (var vk = 0; vk < 3; vk++) { var vi = K.tri[vt + vk] * 3; VN[vi] += nx0; VN[vi + 1] += ny0; VN[vi + 2] += nz0; } }
var LV = new Float32Array(468), RV = new Float32Array(468);
for (var vv = 0; vv < 468; vv++) { var nxv = VN[vv * 3], nyv = VN[vv * 3 + 1], nzv = VN[vv * 3 + 2], nlv = Math.sqrt(nxv * nxv + nyv * nyv + nzv * nzv) || 1; LV[vv] = Math.max(0, (nxv * Lx + nyv * Ly + nzv * Lz) / nlv); RV[vv] = 1 - Math.abs(nzv) / nlv; }
for (var tt = 0; tt < TO.length; tt++) { var ti = TO[tt], ia = K.tri[ti], ib = K.tri[ti + 1], ic = K.tri[ti + 2], ta = Q[ia], tb = Q[ib], tc = Q[ic];
var kk = Math.min(ta[4], tb[4], tc[4]); if (kk < .3) continue; if (!fertig && (GR[ia] !== GR[ib] || GR[ia] !== GR[ic])) continue;
var ux = tb[5] - ta[5], uy = tb[6] - ta[6], uz = tb[2] - ta[2], vx = tc[5] - ta[5], vy = tc[6] - ta[6], vz = tc[2] - ta[2];
var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
var lam = (LV[ia] + LV[ib] + LV[ic]) / 3, spec = Math.pow(lam, 14), rim = (RV[ia] + RV[ib] + RV[ic]) / 3;
var R = Math.round(14 + 90 * lam * lam + 150 * spec + 40 * rim), G2 = Math.round(26 + 120 * lam * lam + 130 * spec + 80 * rim), B2 = Math.round(70 + 150 * lam + 35 * spec + 60 * rim);
x.fillStyle = 'rgba(' + Math.min(255, R) + ',' + Math.min(255, G2) + ',' + Math.min(255, B2) + ',' + (.94 * Math.min(1, (kk - .3) / .5)).toFixed(3) + ')';
x.strokeStyle = x.fillStyle; x.lineWidth = .7;
x.beginPath(); x.moveTo(ta[0], ta[1]); x.lineTo(tb[0], tb[1]); x.lineTo(tc[0], tc[1]); x.closePath(); x.fill(); x.stroke(); }
// Nähte beim Einrasten
var rast = 0; for (var ri = 0; ri < 5; ri++) { var dt = zeit - START[ri] - DAUER; if (dt > 0 && dt < .4) rast = Math.max(rast, 1 - dt / .4); }
// Leiterbahnen im Gesicht (golden-orange, mit Lichtimpulsen)
x.globalCompositeOperation = 'lighter';
for (var bj = 0; bj < BAHN.length; bj++) { var B = BAHN[bj], ok = true; for (var bw = 0; bw < B.w.length; bw++) if (Q[B.w[bw]][4] < .95) { ok = false; break; } if (!ok) continue;
  var gl2 = (.4 + .2 * Math.sin(zeit * 1.3 + bj) + herz * .3 + (denkt ? .25 : 0) + rast * .5) * Math.max(.2, Math.min(1, Q[B.w[0]][2] * 2 + .8));
  x.beginPath(); x.moveTo(Q[B.w[0]][0], Q[B.w[0]][1]); for (var bw2 = 1; bw2 < B.w.length; bw2++) x.lineTo(Q[B.w[bw2]][0], Q[B.w[bw2]][1]);
  x.strokeStyle = 'rgba(255,100,15,' + (gl2 * .22).toFixed(3) + ')'; x.lineWidth = 3 * d; x.stroke();
  x.strokeStyle = 'rgba(255,150,55,' + Math.min(.85, gl2 * .7).toFixed(3) + ')'; x.lineWidth = .9 * d; x.stroke();
  var en = Q[B.w[B.w.length - 1]]; x.fillStyle = 'rgba(255,220,160,' + Math.min(1, gl2).toFixed(3) + ')'; x.beginPath(); x.arc(en[0], en[1], 1.6 * d, 0, 6.3); x.fill();
  B.t = (B.t + .008 * B.v * (denkt ? 3 : 1)) % 1; var pos = B.t * (B.w.length - 1), pi0 = Math.floor(pos), pf = pos - pi0, P1 = Q[B.w[pi0]], P2 = Q[B.w[Math.min(pi0 + 1, B.w.length - 1)]];
  var ix = P1[0] + (P2[0] - P1[0]) * pf, iy = P1[1] + (P2[1] - P1[1]) * pf, ig = x.createRadialGradient(ix, iy, 0, ix, iy, 6 * d); ig.addColorStop(0, 'rgba(255,210,150,.8)'); ig.addColorStop(1, 'rgba(255,120,30,0)');
  x.fillStyle = ig; x.beginPath(); x.arc(ix, iy, 6 * d, 0, 6.3); x.fill(); }
// Gesichtszüge dezent nachgezogen
var zug = function (liste, breite, farbe, staerke) { liste.forEach(function (l) { x.beginPath(); var ok2 = true;
for (var li = 0; li < l.length; li++) { var qq = Q[l[li]]; if (!qq || qq[4] < .9) { ok2 = false; break; } if (li) x.lineTo(qq[0], qq[1]); else x.moveTo(qq[0], qq[1]); }
if (!ok2) return; var zt = Q[l[0]][2] * 1.6 + .75; x.lineWidth = breite * d; x.strokeStyle = 'rgba(' + farbe + ',' + (staerke * Math.max(.15, Math.min(1, zt))).toFixed(3) + ')'; x.stroke(); }); };
zug(K.kontur.oval, 1.4, '110,170,255', .5 + rast * .5);
zug(K.kontur.braue, 1.6, '150,200,255', .45);
zug(K.kontur.nase, 1.2, '150,200,255', .3);
zug(K.kontur.lippe, spricht ? 1.8 : 1.2, spricht ? '255,200,130' : '150,190,255', spricht ? .9 : .4);
// Leuchtende Augen
var blink = (zeit % 5.3) < .14 ? .1 : 1, an = (hoert || spricht ? 1 : .85) * blink * (.88 + .12 * Math.sin(zeit * 2.4));
augPoly.forEach(function (ap) { var ok3 = true, mx = 0, my = 0; for (var ai = 0; ai < ap.length; ai++) { var aq = Q[ap[ai]]; if (aq[4] < .95) { ok3 = false; break; } mx += aq[0]; my += aq[1]; } if (!ok3) return;
  mx /= ap.length; my /= ap.length; var bw0 = Math.abs(Q[ap[0]][0] - Q[ap[8]][0]) || 10 * d;
  var bl0 = x.createRadialGradient(mx, my, 0, mx, my, bw0 * 2.2); bl0.addColorStop(0, 'rgba(220,248,255,' + an.toFixed(3) + ')'); bl0.addColorStop(.2, 'rgba(100,200,255,' + (.75 * an).toFixed(3) + ')'); bl0.addColorStop(.6, 'rgba(40,110,255,' + (.25 * an).toFixed(3) + ')'); bl0.addColorStop(1, 'rgba(40,90,255,0)');
  x.fillStyle = bl0; x.fillRect(mx - bw0 * 2.4, my - bw0 * 2.4, bw0 * 4.8, bw0 * 4.8);
  x.beginPath(); x.moveTo(Q[ap[0]][0], Q[ap[0]][1]); for (var ai2 = 1; ai2 < ap.length; ai2++) x.lineTo(Q[ap[ai2]][0], Q[ap[ai2]][1]); x.closePath();
  x.fillStyle = 'rgba(235,250,255,' + an.toFixed(3) + ')'; x.fill(); x.strokeStyle = 'rgba(150,220,255,' + an.toFixed(3) + ')'; x.lineWidth = 1.5 * d; x.stroke();
  var lf = x.createLinearGradient(mx - bw0 * 4, my, mx + bw0 * 4, my); lf.addColorStop(0, 'rgba(120,200,255,0)'); lf.addColorStop(.5, 'rgba(240,252,255,' + (.8 * an).toFixed(3) + ')'); lf.addColorStop(1, 'rgba(120,200,255,0)');
  x.fillStyle = lf; x.fillRect(mx - bw0 * 4, my - 1.2 * d, bw0 * 8, 2.4 * d); });
// Leuchtender Kern auf der Stirn (das Gehirn denkt)
var sq = Q[151]; if (sq && sq[4] > .9) { var kr = sk * (.09 + herz * .03 + (denkt ? .03 : 0)); var kg = x.createRadialGradient(sq[0], sq[1] - sk * .04, 0, sq[0], sq[1] - sk * .04, kr); kg.addColorStop(0, 'rgba(255,245,230,.95)'); kg.addColorStop(.3, 'rgba(140,190,255,.55)'); kg.addColorStop(1, 'rgba(60,110,255,0)'); x.fillStyle = kg; x.beginPath(); x.arc(sq[0], sq[1] - sk * .04, kr, 0, 6.3); x.fill(); }
x.globalCompositeOperation = 'source-over';
}
// Lichtblitz beim Einrasten
var bl = Math.max(0, 1 - Math.abs(zeit - 1.55) * 3); if (bl > 0) { x.globalCompositeOperation = 'lighter'; var flg = x.createRadialGradient(mX, mY, 0, mX, mY, sk * 1.2); flg.addColorStop(0, 'rgba(210,235,255,' + (bl * .55).toFixed(3) + ')'); flg.addColorStop(1, 'rgba(60,100,255,0)'); x.fillStyle = flg; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over'; }
// Funken im Gehirn + Sternenstaub
x.globalCompositeOperation = 'lighter';
for (var fi = 0; fi < Funken.length; fi++) { var fu = Funken[fi]; fu.t += fu.v * (denkt ? 3 : 1); if (fu.t >= 1) { fu.t = 0; if (brainK.length) fu.e = brainK[Math.floor(Math.random() * brainK.length)]; }
var A1 = Q[fu.e[0]], B1 = Q[fu.e[1]]; if (Math.min(A1[4], B1[4]) < 1) continue;
var fx = A1[0] + (B1[0] - A1[0]) * fu.t, fy = A1[1] + (B1[1] - A1[1]) * fu.t, frr = 6 * d;
var fg = x.createRadialGradient(fx, fy, 0, fx, fy, frr); fg.addColorStop(0, 'rgba(255,225,170,.9)'); fg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = fg; x.beginPath(); x.arc(fx, fy, frr, 0, 6.3); x.fill(); }
if (zeit > 1 && Strom.length < (denkt ? 50 : 22) && Math.random() < .4) { var zi = Math.floor(Math.random() * N), ang = Math.random() * 6.283, rr2 = Math.max(W, H) * .7; if (A[zi] !== 'g') Strom.push({ x: mX + Math.cos(ang) * rr2, y: mY + Math.sin(ang) * rr2, z: zi, t: 0, v: .006 + Math.random() * .01 }); }
for (var sti = Strom.length - 1; sti >= 0; sti--) { var stt = Strom[sti]; stt.t += stt.v * (denkt ? 2.2 : 1); var ziel = Q[stt.z];
var px2 = stt.x + (ziel[0] - stt.x) * ease(stt.t), py2 = stt.y + (ziel[1] - stt.y) * ease(stt.t);
x.fillStyle = 'rgba(170,210,255,' + (Math.sin(Math.min(1, stt.t) * 3.14) * .8).toFixed(3) + ')'; x.fillRect(px2 - d, py2 - d, 2 * d, 2 * d);
if (stt.t >= 1) Strom.splice(sti, 1); }
x.globalCompositeOperation = 'source-over';
})(performance.now());
}

/* ---------- JARVIS als Bild-Entität: eigenes KI-Bild, lebendig gemacht ---------- */
var JBILD = 'https://modernstone777.github.io/jarvis/jarvis.webp';
var JPUNKTE = { augeL: [.374, .462], augeR: [.626, .459], mund: [.5, .712], naht: .5 };
function kopf(cv) {
if (!cv || !cv.getContext) return;
var img = new Image(); img.crossOrigin = 'anonymous';
img.onload = function () { try { bildStart(cv, img); } catch (e) { kopfNetz(cv); } };
img.onerror = function () { kopfNetz(cv); };
img.src = JBILD;
}
function bildStart(cv, img) {
var x = cv.getContext('2d'); if (!x) return;
var d = Math.min(2, window.devicePixelRatio || 1), W, H;
function groesse() { var r = cv.getBoundingClientRect(); W = cv.width = Math.max(10, r.width * d); H = cv.height = Math.max(10, r.height * d); }
groesse(); addEventListener('resize', groesse);
// Punkte aus dem Bild: Farbe + Zielort (für den Aufbau aus dem All) und goldene Leiterbahn-Punkte zum Funkeln
var N0 = 110, oc = document.createElement('canvas'); oc.width = oc.height = N0; var ox = oc.getContext('2d'); ox.drawImage(img, 0, 0, N0, N0);
var px = ox.getImageData(0, 0, N0, N0).data, TEIL = [], GOLD = [];
for (var yy = 0; yy < N0; yy++) for (var xx = 0; xx < N0; xx++) { var o = (yy * N0 + xx) * 4, r = px[o], g = px[o + 1], b = px[o + 2], lum = (r + g + b) / 3;
  var dx = xx / N0 - .5, dy = yy / N0 - .5, rand = Math.sqrt(dx * dx + dy * dy);
  if (lum > 28 && rand < .5) { var w = Math.random() * 6.283, rr = .7 + Math.random() * .9; TEIL.push({ tx: xx / N0, ty: yy / N0, sx: .5 + Math.cos(w) * rr, sy: .5 + Math.sin(w) * rr, c: r + ',' + g + ',' + b, v: Math.random() * .5 }); }
  if (r > 140 && g > 90 && b < 110 && r > b + 50) GOLD.push([xx / N0, yy / N0]); }
var holder = cv.parentElement, t0 = performance.now(), FUNK = [];
function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3); }
(function bild(now) {
if (!cv.isConnected) return;
requestAnimationFrame(bild);
if (document.hidden) return;
var zeit = (now - t0) / 1000, cls = holder.classList, denkt = cls.contains('denkt'), hoert = cls.contains('hoert'), spricht = cls.contains('spricht');
var pg = window.JPEGEL || { aus: 0 }, mund = Math.min(1, (pg.aus || 0) * 1.5);
var herz = Math.pow(Math.max(0, Math.sin(zeit * 5.4)), 6) * .35 + Math.pow(Math.max(0, Math.sin(zeit * 5.4 - .9)), 8) * .2;
var S = Math.min(W, H) * 1.0, atem = 1 + Math.sin(zeit * 1.1) * .006, sz = S * atem, X0 = (W - sz) / 2 + Math.sin(zeit * .4) * d * 2, Y0 = (H - sz) / 2 + Math.sin(zeit * .55) * d * 2;
function P(u, v) { return [X0 + u * sz, Y0 + v * sz]; }
x.clearRect(0, 0, W, H);
var auf = ease((zeit - .2) / 1.3), bildA = ease((zeit - 1.1) / .6);
// 1) Aufbau: Bildpunkte fliegen aus dem All heran
if (bildA < 1) { x.globalCompositeOperation = 'lighter'; var ps = Math.max(1.2, sz / N0 * .55);
  for (var i = 0; i < TEIL.length; i++) { var t = TEIL[i], k = ease((zeit - t.v * .6) / 1.2), u = t.sx + (t.tx - t.sx) * k, v = t.sy + (t.ty - t.sy) * k, q = P(u, v);
    x.fillStyle = 'rgba(' + t.c + ',' + (Math.min(1, k * 1.4) * (1 - bildA)).toFixed(3) + ')'; x.fillRect(q[0] - ps / 2, q[1] - ps / 2, ps, ps); }
  x.globalCompositeOperation = 'source-over'; }
// 2) Das Bild, weich in den Raum auslaufend
if (bildA > 0) { x.save(); x.globalAlpha = bildA; x.drawImage(img, X0, Y0, sz, sz);
  x.globalCompositeOperation = 'destination-in'; var mk = x.createRadialGradient(W / 2, H / 2, sz * .3, W / 2, H / 2, sz * .52); mk.addColorStop(0, 'rgba(0,0,0,1)'); mk.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = mk; x.fillRect(0, 0, W, H); x.restore(); }
// Lichtblitz beim Erscheinen
var bl = Math.max(0, 1 - Math.abs(zeit - 1.35) * 3.5); if (bl > 0) { x.globalCompositeOperation = 'lighter'; var fl = x.createRadialGradient(W / 2, H * .45, 0, W / 2, H * .45, sz * .55); fl.addColorStop(0, 'rgba(200,235,255,' + (bl * .7).toFixed(3) + ')'); fl.addColorStop(1, 'rgba(40,120,255,0)'); x.fillStyle = fl; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over'; }
if (bildA <= 0) return;
// Mund: Unterkiefer öffnet sich im Takt der Stimme (Bild in senkrechten Streifen verschoben)
if (mund > .02 && bildA > .95) { var IW = img.naturalWidth || 1024, IH = img.naturalHeight || 1024, dyMax = mund * .042 * sz, NS = 40, u0 = .34, u1 = .65;
  for (var si = 0; si < NS; si++) { var ua = u0 + (u1 - u0) * si / NS, ub = u0 + (u1 - u0) * (si + 1) / NS, um = (ua + ub) / 2, tt2 = (um - .492) / .125, pr = Math.max(0, 1 - tt2 * tt2); pr = pr * pr;
    if (pr <= 0) continue; var y0 = .712 + (1 - pr) * .004, dy = dyMax * pr, qa = P(ua, y0), qb = P(ub, .9);
    x.fillStyle = 'rgba(4,8,18,' + Math.min(1, pr * 1.4).toFixed(3) + ')'; x.fillRect(qa[0], qa[1] - .5, qb[0] - qa[0] + .6, dy + 1);
    x.drawImage(img, ua * IW, y0 * IH, (ub - ua) * IW + .6, (.9 - y0) * IH, qa[0], qa[1] + dy, qb[0] - qa[0] + .6, qb[1] - qa[1]); }
  var mI = P(.492, .714), mIg = x.createRadialGradient(mI[0], mI[1], 0, mI[0], mI[1], sz * .05); mIg.addColorStop(0, 'rgba(70,160,255,' + (mund * .35).toFixed(3) + ')'); mIg.addColorStop(1, 'rgba(70,160,255,0)');
  x.globalCompositeOperation = 'lighter'; x.fillStyle = mIg; x.fillRect(mI[0] - sz * .06, mI[1] - sz * .02, sz * .12, dyMax + sz * .04); x.globalCompositeOperation = 'source-over'; }
x.globalCompositeOperation = 'lighter';
var hell = bildA * ((hoert || spricht) ? 1 : .8) * (.85 + .15 * Math.sin(zeit * 2.3) + herz * .4);
// 3) Augen glühen (rechts: Ring dreht sich)
[JPUNKTE.augeL, JPUNKTE.augeR].forEach(function (a, n) { var q = P(a[0], a[1]), r0 = sz * (.05 + (spricht ? mund * .015 : 0));
  var g1 = x.createRadialGradient(q[0], q[1], 0, q[0], q[1], r0 * 2.2); g1.addColorStop(0, 'rgba(210,245,255,' + (.85 * hell).toFixed(3) + ')'); g1.addColorStop(.25, 'rgba(70,180,255,' + (.45 * hell).toFixed(3) + ')'); g1.addColorStop(1, 'rgba(30,90,255,0)');
  x.fillStyle = g1; x.beginPath(); x.arc(q[0], q[1], r0 * 2.2, 0, 6.3); x.fill();
  var lf = x.createLinearGradient(q[0] - r0 * 4, q[1], q[0] + r0 * 4, q[1]); lf.addColorStop(0, 'rgba(120,200,255,0)'); lf.addColorStop(.5, 'rgba(235,250,255,' + (.6 * hell).toFixed(3) + ')'); lf.addColorStop(1, 'rgba(120,200,255,0)'); x.fillStyle = lf; x.fillRect(q[0] - r0 * 4, q[1] - d, r0 * 8, 2 * d);
  if (n === 1) { x.strokeStyle = 'rgba(150,230,255,' + (.7 * hell).toFixed(3) + ')'; x.lineWidth = 1.5 * d; for (var s0 = 0; s0 < 3; s0++) { var st = zeit * (denkt ? 2.4 : .9) + s0 * 2.09; x.beginPath(); x.arc(q[0], q[1], r0 * .62, st, st + .9); x.stroke(); } } });
// 4) Lichtnaht auf der Stirn: Impuls läuft nach unten
var nt = (zeit * (denkt ? .9 : .35)) % 1, nq = P(JPUNKTE.naht, nt * .34), ng = x.createRadialGradient(nq[0], nq[1], 0, nq[0], nq[1], sz * .04); ng.addColorStop(0, 'rgba(230,248,255,' + (.9 * bildA).toFixed(3) + ')'); ng.addColorStop(1, 'rgba(80,170,255,0)');
x.fillStyle = ng; x.beginPath(); x.arc(nq[0], nq[1], sz * .04, 0, 6.3); x.fill();
var nl = x.createLinearGradient(0, Y0, 0, Y0 + sz * .34); nl.addColorStop(0, 'rgba(120,210,255,0)'); nl.addColorStop(.5, 'rgba(160,225,255,' + ((.18 + herz * .3 + (denkt ? .2 : 0)) * bildA).toFixed(3) + ')'); nl.addColorStop(1, 'rgba(120,210,255,0)');
x.fillStyle = nl; var nx = P(JPUNKTE.naht, 0)[0]; x.fillRect(nx - 2 * d, Y0, 4 * d, sz * .34);
// 5) Leiterbahnen funkeln (beim Nachdenken mehr)
var neu = denkt ? 6 : 2; for (var f = 0; f < neu; f++) if (GOLD.length && Math.random() < .6) { var gp = GOLD[Math.floor(Math.random() * GOLD.length)]; FUNK.push({ u: gp[0], v: gp[1], t: 0 }); }
for (var fi = FUNK.length - 1; fi >= 0; fi--) { var fk = FUNK[fi]; fk.t += .035; if (fk.t >= 1) { FUNK.splice(fi, 1); continue; } var fq = P(fk.u, fk.v), fa = Math.sin(fk.t * 3.14) * bildA, fr = sz * .012;
  var fg = x.createRadialGradient(fq[0], fq[1], 0, fq[0], fq[1], fr); fg.addColorStop(0, 'rgba(255,225,160,' + fa.toFixed(3) + ')'); fg.addColorStop(1, 'rgba(255,150,40,0)'); x.fillStyle = fg; x.beginPath(); x.arc(fq[0], fq[1], fr, 0, 6.3); x.fill(); }
// 6) Beim Sprechen: Lippen leuchten im Takt der Stimme
if (spricht && mund > .02) { var mq = P(JPUNKTE.mund[0], JPUNKTE.mund[1]), mr = sz * (.05 + mund * .03); var mg = x.createRadialGradient(mq[0], mq[1], 0, mq[0], mq[1], mr); mg.addColorStop(0, 'rgba(150,215,255,' + (mund * .2).toFixed(3) + ')'); mg.addColorStop(1, 'rgba(60,140,255,0)'); x.fillStyle = mg; x.save(); x.translate(mq[0], mq[1]); x.scale(1.6, .55); x.translate(-mq[0], -mq[1]); x.beginPath(); x.arc(mq[0], mq[1], mr, 0, 6.3); x.fill(); x.restore(); }
// 7) Herzschlag-Aura
var ag = x.createRadialGradient(W / 2, H * .42, sz * .25, W / 2, H * .42, sz * .55); ag.addColorStop(0, 'rgba(40,120,255,0)'); ag.addColorStop(.7, 'rgba(40,120,255,' + ((.05 + herz * .12) * bildA).toFixed(3) + ')'); ag.addColorStop(1, 'rgba(40,120,255,0)');
x.fillStyle = ag; x.fillRect(0, 0, W, H);
x.globalCompositeOperation = 'source-over';
})(performance.now());
}
/* ---------- Stimm-Klang der Entität: tiefer, rauer, mit Raum ---------- */
/* ---------- Jarvis-Stimme: tiefe Kino-Stimme eines alten Anführers ----------
   1) Tonhöhe sauber absenken: WSOLA-Zeitraffung + langsamere Wiedergabe (keine Metall-Artefakte)
   2) Klang: Brust, Kies, kräftige Kompression, Höhen gedämpft, fast kein Hall */
var JSTIMME = { tonhoehe: .85, tempo: .92 };
function jarvisStimme(actx, buf) {
  try {
    var R = JSTIMME.tonhoehe, s = R / JSTIMME.tempo, sr = buf.sampleRate, n = buf.length, x = new Float32Array(n);
    for (var c = 0; c < buf.numberOfChannels; c++) { var d = buf.getChannelData(c); for (var i = 0; i < n; i++) x[i] += d[i] / buf.numberOfChannels; }
    var N = Math.round(sr * .046), Hs = N >> 1, Ha = Hs / s, tol = Math.round(sr * .012), m = Math.floor((n - N - tol * 2) / Ha);
    if (m < 4) return { buf: buf, rate: R };
    var outLen = m * Hs + N, y = new Float32Array(outLen), w = new Float32Array(N), wsum = new Float32Array(outLen);
    for (i = 0; i < N; i++) w[i] = .5 - .5 * Math.cos(2 * Math.PI * i / (N - 1));
    var prev = 0;
    for (var k = 0; k < m; k++) {
      var soll = Math.round(k * Ha) + tol, best = soll;
      if (k > 0) { var ziel = prev + Hs, bw = -1e9;
        for (var dlt = -tol; dlt <= tol; dlt += 2) { var p = soll + dlt; if (p < 0 || p + N > n) continue; var cc = 0;
          for (var j = 0; j < N; j += 4) cc += x[p + j] * (ziel + j < n ? x[ziel + j] : 0);
          if (cc > bw) { bw = cc; best = p; } } }
      var o = k * Hs; for (j = 0; j < N; j++) { y[o + j] += x[best + j] * w[j]; wsum[o + j] += w[j]; }
      prev = best;
    }
    for (i = 0; i < outLen; i++) if (wsum[i] > 1e-3) y[i] /= wsum[i];
    var nb = actx.createBuffer(1, outLen, sr); nb.getChannelData(0).set(y);
    return { buf: nb, rate: R };
  } catch (e) { return { buf: buf, rate: JSTIMME.tonhoehe }; }
}
function jarvisKlang(actx, quelle, ziel) {
  try {
    var f = function (typ, fr, g, q) { var b = actx.createBiquadFilter(); b.type = typ; b.frequency.value = fr; if (g != null) b.gain.value = g; if (q != null) b.Q.value = q; return b; };
    var hp = f('highpass', 45, null, .7), boden = f('lowshelf', 120, 4), brust = f('peaking', 300, 1.5, .9),
        biss = f('peaking', 1400, 2.5, 1), blech = f('peaking', 3400, -2.5, 1.2), zisch = f('highshelf', 6500, -6);
    var rau = actx.createWaveShaper(), n = 2048, kurve = new Float32Array(n); for (var i = 0; i < n; i++) { var xx = i * 2 / n - 1; kurve[i] = Math.tanh(4 * xx) / Math.tanh(4); } rau.curve = kurve; rau.oversample = '4x';
    var kies = f('lowpass', 2200, null, .5), rauG = actx.createGain(); rauG.gain.value = .22;
    var klar = actx.createGain(); klar.gain.value = 1;
    var komp = actx.createDynamicsCompressor(); komp.threshold.value = -26; komp.knee.value = 8; komp.ratio.value = 5; komp.attack.value = .004; komp.release.value = .18;
    var auf = actx.createGain(); auf.gain.value = 1.15;
    var raum = actx.createConvolver(), len = Math.floor(actx.sampleRate * .28), ir = actx.createBuffer(2, len, actx.sampleRate);
    for (var c = 0; c < 2; c++) { var dch = ir.getChannelData(c); for (var j = 0; j < len; j++) dch[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / len, 5); } raum.buffer = ir;
    var raumG = actx.createGain(); raumG.gain.value = .035;
    quelle.connect(hp); hp.connect(boden); boden.connect(brust); brust.connect(biss); biss.connect(blech); blech.connect(zisch);
    zisch.connect(klar); zisch.connect(rau); rau.connect(kies); kies.connect(rauG);
    klar.connect(komp); rauG.connect(komp); komp.connect(auf);
    auf.connect(ziel); auf.connect(raum); raum.connect(raumG); raumG.connect(ziel);
    ziel.connect(actx.destination);
  } catch (e) { quelle.connect(ziel); ziel.connect(actx.destination); }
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
