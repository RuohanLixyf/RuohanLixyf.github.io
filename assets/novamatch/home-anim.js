/* NovaMatch homepage animations: city link-volume hero, PM-Tree layers, translation toggle, counters. */
(function () {
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var C = { navy: '#073b7a', sky: '#2ea9e8', light: '#75c8f0', red: '#e0663a' };

  function onVisible(el, cb) {
    if (!el) return;
    if (!('IntersectionObserver' in window)) { cb(true); return; }
    new IntersectionObserver(function (es) { es.forEach(function (e) { cb(e.isIntersecting); }); }, { threshold: 0.05 }).observe(el);
  }
  function sizeCanvas(cv) {
    var r = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.max(1, r.width * d); cv.height = Math.max(1, r.height * d);
    var x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); return { ctx: x, w: r.width, h: r.height };
  }
  function projector(b, box, mode) {
    var lat0 = (b[1] + b[3]) / 2, k = Math.cos(lat0 * Math.PI / 180), w = (b[2] - b[0]) * k, h = b[3] - b[1];
    var s = mode === 'cover' ? Math.max(box.w / w, box.h / h) : Math.min(box.w / w, box.h / h);
    var ox = box.x + (box.w - w * s) / 2, oy = box.y + (box.h - h * s) / 2;
    return function (p) { return [ox + (p[0] - b[0]) * k * s, oy + (b[3] - p[1]) * s]; };
  }
  function ease(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function pathLen(p) { var L = [0]; for (var j = 1; j < p.length; j++) L.push(L[j - 1] + Math.hypot(p[j][0] - p[j - 1][0], p[j][1] - p[j - 1][1])); return L; }
  function at(p, L, d) { var i = 1; while (i < L.length - 1 && L[i] < d) i++; var a = p[i - 1], b = p[i], u = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; }

  /* ---------- counters ---------- */
  document.querySelectorAll('[data-count]').forEach(function (n) {
    var to = +n.dataset.count, dec = +(n.dataset.dec || 0), suf = n.dataset.suf || '', done = false;
    var fmt = function (v) { return v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf; };
    if (reduce) return;
    onVisible(n, function (vis) {
      if (!vis || done) return; done = true; var t0 = performance.now();
      (function step(now) { var u = Math.min(1, (now - t0) / 1600), e = 1 - Math.pow(1 - u, 3); n.textContent = fmt(to * e); if (u < 1) requestAnimationFrame(step); })(t0);
    });
  });

  /* ---------- translation toggle ---------- */
  var tr = document.getElementById('hv-tr'), trTag = document.getElementById('hv-tr-tag');
  if (tr) {
    var sel = false, set = function (v) { sel = v; tr.classList.toggle('is-sel', sel); trTag.textContent = sel ? 'Selective translation' : 'Forced matching'; };
    tr.addEventListener('click', function () { set(!sel); });
    if (!reduce) setInterval(function () { set(!sel); }, 3200);
  }

  /* ---------- data-driven scenes ---------- */
  function start() {
    var D = window.NM_HOME; if (!D) return;
    cityHero(D.phl, {id:'hx-city', mode:'flow'}); cityHero(D.phl, {id:'mx-city', mode:'match'}); cityHero(D.phl, {id:'px-city', mode:'pm'}); matchCard(D.trip); layerCard(D.trip); transCard(D.vdot);
  }

  function cityHero(c, cfg) {
    var cv = document.getElementById(cfg.id); if (!cv || !c) return;
    var MODE = cfg.mode, FLOW = MODE === 'flow', FULL = MODE === 'full' || FLOW;
    var cap = cv.parentNode.querySelector('.hx-cap span') || document.querySelector('.hx-cap span');
    var X0 = c.o[0], Y0 = c.o[1], Q = 1e5;
    var dec = function (a) { var o = [], x = 0, y = 0; for (var i = 0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; o.push([X0 + x / Q, Y0 + y / Q]); } return o; };
    var links = c.links.map(function (l) { return { g: dec(l[0]), v: l[1] }; }), net = c.net.map(dec);
    var vmax = links.reduce(function (m, l) { return Math.max(m, l.v); }, 1);
    var W, H, ctx, d, netP, netC, volC, planC, rawC, snapC, trail, tctx, flows, cum, tot, node, parts, live, kept, running = false, last = 0, T = 0, fc = 0, stage = -1;
    var X_START = 0, X_END = 0, BAND = 70, KEEP = 0.7;
    var glowOK = 'filter' in CanvasRenderingContext2D.prototype;
    // timeline (ms)
    var T_RAW = 2400, T_W = 3800, T_KEEP = 6000, T_MATCH = 11800, T_VOL = 13400, T_PLAN = 26000, T_PLANIN = 28200, T_END = 37000, T_OUT = 38500;
    var CAPS = ['Raw location points', 'PM-Tree · each point weighted by reliability', 'PM-Tree · keep only the high-priority points', 'Map matching · kept points snapped to roads', 'Link volumes from matched trips · Philadelphia County', 'Planning network · link volumes, TAZ pass-through and connectors'];
    if (MODE === 'match') { KEEP = -1; T_RAW = T_W = T_KEEP = 2600; T_MATCH = 9000; T_OUT = 12500; T_VOL = T_PLAN = T_PLANIN = T_END = 1e9;
      CAPS = ['Raw location points · noisy, sparse, off the road', '', '', 'Sup-HMM map matching · each point snapped to its road', 'Matched routes · ready for volumes, speeds and OD']; }
    if (FLOW) { T_RAW = T_W = T_KEEP = 0; T_MATCH = -400; T_VOL = 1800; T_PLAN = T_PLANIN = T_END = T_OUT = Infinity; }
    var TH = [0.89, 0.7, 0.43, -1];
    if (MODE === 'pm') { T_RAW = 2400; T_W = 4200; T_OUT = T_W + TH.length * 2000 + 1200; T_KEEP = T_MATCH = T_VOL = T_PLAN = T_PLANIN = T_END = 1e9;
      CAPS = ['Raw location points', 'PM-Tree · each point weighted by priority']; }
    function setStage(k) { if (k === stage) return; stage = k; if (cap) cap.textContent = CAPS[k]; }
    function mk() { var k = document.createElement('canvas'); k.width = W * d; k.height = H * d; var x = k.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.lineCap = 'round'; x.lineJoin = 'round'; return [k, x]; }
    function pick() { var r = Math.random() * tot, lo = 0, hi = cum.length - 1; while (lo < hi) { var m = (lo + hi) >> 1; if (cum[m] < r) lo = m + 1; else hi = m; } return lo; }
    function gauss() { return (Math.random() + Math.random() + Math.random() - 1.5) * 1.6; }
    function line(x, p) { p.forEach(function (q, i) { i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); }); }

    // ---------- planning layer: TAZ polygons, connectors, planning-link and TAZ volumes ----------
    function buildPlan() {
      // Philadelphia extent: thick-stroked road network, used to clip the TAZ layer to the county
      var mr = mk(), mC = mr[0], mx = mr[1]; mx.strokeStyle = '#000'; mx.lineWidth = 34; mx.beginPath(); netP.forEach(function (p) { line(mx, p); }); mx.stroke();
      var md = mx.getImageData(0, 0, mC.width, mC.height).data, inCity = function (q) { var px = Math.round(q[0] * d), py = Math.round(q[1] * d); if (px < 0 || py < 0 || px >= mC.width || py >= mC.height) return false; return md[(py * mC.width + px) * 4 + 3] > 0; };
      var x0 = W > 900 ? W * 0.28 : 0, seeds = [], n = Math.round(Math.min(240, Math.max(80, (W - x0) * H / 4600)));
      for (var i = 0; i < n * 4 && seeds.length < n; i++) { var q = flows[pick()].p[0], jx = q[0] + (Math.random() - 0.5) * 60, jy = q[1] + (Math.random() - 0.5) * 60;
        if (jx < x0 || jx > W || jy < 0 || jy > H) continue; if (seeds.every(function (o) { return Math.hypot(o[0] - jx, o[1] - jy) > 28; })) seeds.push([jx, jy]); }
      for (var gx = x0 + 40; gx < W; gx += 110) for (var gy = 40; gy < H; gy += 110) if (inCity([gx, gy]) && seeds.every(function (o) { return Math.hypot(o[0] - gx, o[1] - gy) > 70; })) seeds.push([gx + (Math.random() - 0.5) * 40, gy + (Math.random() - 0.5) * 40]);
      var zoneOf = function (q) { var b = 0, bd = 1e12; for (var i = 0; i < seeds.length; i++) { var dx = q[0] - seeds[i][0], dy = q[1] - seeds[i][1], d2 = dx * dx + dy * dy; if (d2 < bd) { bd = d2; b = i; } } return b; };
      var cells = seeds.map(function (sd, i) {
        var pg = [[x0 - 2, -2], [W + 2, -2], [W + 2, H + 2], [x0 - 2, H + 2]];
        seeds.forEach(function (o, j) { if (j === i || Math.hypot(o[0] - sd[0], o[1] - sd[1]) > 420) return;
          var mx = (sd[0] + o[0]) / 2, my = (sd[1] + o[1]) / 2, nx = o[0] - sd[0], ny = o[1] - sd[1], out = [];
          for (var k = 0; k < pg.length; k++) { var A = pg[k], B = pg[(k + 1) % pg.length], fa = (A[0] - mx) * nx + (A[1] - my) * ny, fb = (B[0] - mx) * nx + (B[1] - my) * ny;
            if (fa <= 0) out.push(A); if ((fa < 0) !== (fb < 0)) { var u = fa / (fa - fb); out.push([A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]); } }
          pg = out; });
        return pg; });
      // TAZ pass-through volume = traffic on local (non-planning) links inside the zone
      var zv = seeds.map(function () { return 0; });
      flows.forEach(function (f) { if (!f.plan) zv[zoneOf(f.p[Math.floor(f.p.length / 2)])] += f.v * f.L[f.L.length - 1]; });
      var zmax = Math.max.apply(null, zv) || 1;
      var r = mk(); planC = r[0]; var x = r[1], tz = mk(), tzC = tz[0], tx = tz[1];
      cells.forEach(function (cl, z) { var b = Math.sqrt(zv[z] / zmax); tx.beginPath(); line(tx, cl); tx.closePath();
        tx.fillStyle = 'rgba(255,190,90,' + (0.03 + 0.42 * b).toFixed(3) + ')'; tx.fill(); tx.strokeStyle = 'rgba(240,200,130,.4)'; tx.lineWidth = 0.8; tx.stroke(); });
      tx.save(); tx.setTransform(1, 0, 0, 1, 0, 0); tx.globalCompositeOperation = 'destination-in'; tx.drawImage(mC, 0, 0); tx.restore();
      x.drawImage(tzC, 0, 0, W, H);
      // planning links, width and brightness by volume
      var plan = flows.filter(function (f) { return f.plan; }).sort(function (a, b) { return a.w - b.w; });
      plan.forEach(function (f) { x.beginPath(); line(x, f.p); x.strokeStyle = 'rgba(46,169,232,' + (0.18 + 0.3 * f.w).toFixed(3) + ')'; x.lineWidth = 3 + 7 * f.w; x.stroke(); });
      plan.forEach(function (f) { x.beginPath(); line(x, f.p); x.strokeStyle = 'rgba(220,242,255,' + (0.45 + 0.5 * f.w).toFixed(3) + ')'; x.lineWidth = 0.8 + 2.6 * f.w; x.stroke(); });
      // centroid connectors: each TAZ centroid to its two nearest planning nodes
      var ends = []; plan.forEach(function (f) { ends.push(f.p[0], f.p[f.p.length - 1]); });
      x.setLineDash([3, 3]);
      cells.forEach(function (cl, z) { if (cl.length < 3) return; var cx = 0, cy = 0; cl.forEach(function (q) { cx += q[0]; cy += q[1]; }); cx /= cl.length; cy /= cl.length; if (!inCity([cx, cy])) return;
        var best = ends.map(function (e) { return [Math.hypot(e[0] - cx, e[1] - cy), e]; }).sort(function (a, b) { return a[0] - b[0]; }).slice(0, 2);
        best.forEach(function (bq) { if (bq[0] > 140) return; x.strokeStyle = 'rgba(255,176,102,.75)'; x.lineWidth = 1; x.beginPath(); x.moveTo(cx, cy); x.lineTo(bq[1][0], bq[1][1]); x.stroke(); });
        x.setLineDash([]); x.fillStyle = '#04234a'; x.strokeStyle = '#ffb066'; x.lineWidth = 1.4; x.beginPath(); x.arc(cx, cy, 2.6, 0, 6.283); x.fill(); x.stroke(); x.setLineDash([3, 3]); });
      x.setLineDash([]);
    }

    // ---------- trips: raw points with PM-Tree weights ----------
    function makeRaw() {
      X_START = W > 900 ? W * 0.3 : 0; X_END = W;
      var K = Math.round(Math.min(1300, Math.max(320, (W - X_START) * H / 650))), trips = [];
      for (var t = 0, tries = 0; t < K && tries < K * 4; tries++) {
        var k = Math.random() < 0.55 ? Math.floor(Math.random() * flows.length) : pick(), f = flows[k], mid = f.p[Math.floor(f.p.length / 2)];
        if (mid[0] < X_START || mid[0] > W || mid[1] < 0 || mid[1] > H) continue;
        var fwd = Math.random() < 0.5, route = (fwd ? f.p : f.p.slice().reverse()).slice(), end = fwd ? f.b : f.a, target = 160 + Math.random() * 320, Lr = pathLen(route);
        for (var g = 0; g < 50 && Lr[Lr.length - 1] < target; g++) {
          var nb = (node[end] || []).filter(function (j) { return j !== k; }); if (!nb.length) break;
          var tw = 0; nb.forEach(function (j) { tw += flows[j].w + 0.03; }); var rr = Math.random() * tw, j = nb[0];
          for (var n = 0; n < nb.length; n++) { rr -= flows[nb[n]].w + 0.03; if (rr <= 0) { j = nb[n]; break; } }
          var fj = flows[j], seg = fj.a === end ? fj.p : fj.p.slice().reverse(); end = fj.a === end ? fj.b : fj.a; k = j;
          route = route.concat(seg.slice(1)); Lr = pathLen(route);
        }
        var len = Lr[Lr.length - 1]; if (len < 40) continue;
        var pts = [], step = 14 + Math.random() * 12;
        for (var dd = Math.random() * step; dd < len; dd += step * (0.7 + Math.random() * 0.6)) {
          var q = at(route, Lr, dd), w = Math.random(), e = 3 + (1 - w) * 11;   // reliable points (high w) have small error
          pts.push({ x: q[0], y: q[1], nx: q[0] + gauss() * e, ny: q[1] + gauss() * e, w: w, keep: w > KEEP });
        }
        trips.push({ route: route, pts: pts, hot: f.w > 0.45 }); t++;
      }
      var r1 = mk(), r2 = mk(); rawC = r1[0]; snapC = r2[0]; var rc = r1[1], sc = r2[1]; live = []; kept = [];
      trips.forEach(function (tr) {
        sc.beginPath(); line(sc, tr.route);
        sc.strokeStyle = tr.hot ? 'rgba(232,178,74,.16)' : 'rgba(46,169,232,.18)'; sc.lineWidth = 4; sc.stroke();
        sc.strokeStyle = tr.hot ? 'rgba(246,210,140,.7)' : 'rgba(205,236,255,.6)'; sc.lineWidth = 1.1; sc.stroke();
        tr.pts.forEach(function (p) { live.push(p); if (p.keep) kept.push(p); });
      });
      kept.forEach(function (p) { rc.fillStyle = MODE === 'match' ? 'rgba(150,210,245,.9)' : 'rgba(255,214,140,.95)'; rc.beginPath(); rc.arc(p.nx, p.ny, MODE === 'match' ? 1.7 : 1 + 2.6 * p.w, 0, 6.283); rc.fill(); sc.fillStyle = '#ffffff'; sc.beginPath(); sc.arc(p.x, p.y, 1.6, 0, 6.283); sc.fill(); });
      kept.sort(function (a, b) { return a.nx - b.nx; });
    }

    function layout() {
      var s = sizeCanvas(cv); ctx = s.ctx; W = s.w; H = s.h; d = Math.min(2, window.devicePixelRatio || 1);
      var box = W > 900 ? { x: W * 0.34, y: -H * 0.08, w: W * 0.72, h: H * 1.16 } : { x: -W * 0.1, y: -H * 0.05, w: W * 1.2, h: H * 1.1 };
      var P = projector(c.b, box, 'cover'), b;
      var r1 = mk(); netC = r1[0]; b = r1[1];
      netP = net.map(function (p) { return p.map(P); }); b.strokeStyle = 'rgba(160,200,235,.13)'; b.lineWidth = 0.5; b.beginPath(); netP.forEach(function (p) { line(b, p); }); b.stroke();
      var r2 = mk(); volC = r2[0]; b = r2[1];
      links.slice().reverse().forEach(function (l) {
        var r = Math.sqrt(l.v / vmax);
        if (r > 0.6) { b.strokeStyle = 'rgba(232,178,74,' + (0.35 + 0.3 * r).toFixed(3) + ')'; b.lineWidth = 1.2 + 2.4 * r; }
        else if (r > 0.25) { b.strokeStyle = 'rgba(94,180,230,' + (0.22 + 0.4 * r).toFixed(3) + ')'; b.lineWidth = 0.7 + 2.2 * r; }
        else { b.strokeStyle = 'rgba(117,160,210,' + (0.08 + 0.5 * r).toFixed(3) + ')'; b.lineWidth = 0.4 + 2 * r; }
        b.beginPath(); line(b, l.g.map(P)); b.stroke();
      });
      flows = []; links.slice(0, 8000).forEach(function (l) { var p = l.g.map(P), L = pathLen(p); if (L[L.length - 1] > 3) flows.push({ p: p, L: L, v: l.v, w: Math.sqrt(l.v / vmax) }); });
      flows.forEach(function (f) { f.plan = f.w > 0.3; });
      node = {}; var key = function (pt) { return Math.round(pt[0] / 2) + ',' + Math.round(pt[1] / 2); };
      flows.forEach(function (f, i) { f.a = key(f.p[0]); f.b = key(f.p[f.p.length - 1]); (node[f.a] = node[f.a] || []).push(i); (node[f.b] = node[f.b] || []).push(i); });
      cum = []; tot = 0; flows.forEach(function (f) { tot += f.w; cum.push(tot); });
      parts = []; var N = Math.round(Math.min(2000, Math.max(800, W * H / 360)));
      for (var i = 0; i < N && flows.length; i++) { var k = pick(), f = flows[k]; parts.push({ k: k, s: Math.random(), v: (12 + Math.random() * 16) * (0.7 + f.w), dir: Math.random() < 0.5 ? 1 : -1, hot: f.w > 0.6 }); }
      var r3 = mk(); trail = r3[0]; tctx = r3[1];
      buildPlan(); makeRaw();
      paint(reduce ? (FULL ? T_VOL + 4000 : MODE === 'match' ? T_MATCH + 500 : T_W + 500) : T, 16);
    }

    function stepParts(dt) {
      fc = (fc + 1) % 12; tctx.save(); tctx.globalCompositeOperation = 'destination-out'; tctx.fillStyle = fc ? 'rgba(0,0,0,.035)' : 'rgba(0,0,0,.12)'; tctx.fillRect(0, 0, W, H); tctx.restore();
      for (var i = 0; i < parts.length; i++) {
        var q = parts[i], o = flows[q.k], len = o.L[o.L.length - 1];
        q.s += q.dir * q.v * dt / 1000 / len;
        if (q.s > 1 || q.s < 0) {
          var end = q.s > 1 ? o.b : o.a, nb = (node[end] || []).filter(function (j) { return j !== q.k; });
          if (nb.length && Math.random() < 0.97) {
            var tw = 0; nb.forEach(function (j) { tw += flows[j].w + 0.02; }); var rr = Math.random() * tw, j = nb[0];
            for (var n = 0; n < nb.length; n++) { rr -= flows[nb[n]].w + 0.02; if (rr <= 0) { j = nb[n]; break; } }
            q.k = j; if (flows[j].a === end) { q.dir = 1; q.s = 0; } else { q.dir = -1; q.s = 1; }
          } else { q.k = pick(); q.s = Math.random(); q.px = null; }
          continue;
        }
        var a = at(o.p, o.L, q.s * len);
        if (q.px != null && Math.abs(a[0] - q.px) + Math.abs(a[1] - q.py) < 12) {
          tctx.strokeStyle = q.hot ? 'rgba(245,205,130,.6)' : 'rgba(140,200,240,.4)'; tctx.lineWidth = q.hot ? 1.4 : 1;
          tctx.beginPath(); tctx.moveTo(q.px, q.py); tctx.lineTo(a[0], a[1]); tctx.stroke();
        }
        q.px = a[0]; q.py = a[1];
      }
    }

    function paint(t, dt) {
      ctx.clearRect(0, 0, W, H); ctx.drawImage(netC, 0, 0, W, H);
      var i, p;
      if (MODE === 'pm') {
        // raw points -> sized by PM-Tree weight -> progressive layers (top 11%, 30%, 57%, all)
        var ap2 = ease(t / 1200) * (t < T_OUT - 1000 ? 1 : 1 - ease((t - T_OUT + 1000) / 1000)), gw2 = ease((t - T_RAW) / 1200);
        var li = t < T_W ? -1 : Math.min(TH.length - 1, Math.floor((t - T_W) / 2000)), thr = li < 0 ? -2 : TH[li];
        if (li < 0) setStage(t < T_RAW ? 0 : 1);
        else { stage = 10 + li; if (cap) cap.textContent = li === TH.length - 1 ? 'Full resolution · all points' : 'PM-Tree layer ' + (li + 1) + ' · top ' + Math.round((1 - thr) * 100) + '% of points keep the trip shape'; }
        if (li >= 0) { ctx.globalAlpha = 0.35 * ap2; ctx.drawImage(snapC, 0, 0, W, H); ctx.globalAlpha = 1; }
        for (i = 0; i < live.length; i++) {
          p = live[i]; var on = p.w > thr, a2 = ap2 * (li < 0 || on ? 1 : 0.12); if (a2 <= 0.02) continue;
          ctx.fillStyle = li >= 0 && on ? 'rgba(255,214,140,' + a2.toFixed(3) + ')' : 'rgba(150,210,245,' + (0.85 * a2).toFixed(3) + ')';
          ctx.beginPath(); ctx.arc(p.nx, p.ny, Math.max(0.8, 1.4 + gw2 * (2.6 * p.w - 0.6)), 0, 6.283); ctx.fill();
        }
        return;
      }
      if (FLOW) { /* flow-only hero: no raw / PM-Tree / matching stages */ } else if (t < T_KEEP) {
        // 1) raw points appear; 2) each grows to its PM-Tree weight; 3) low-priority points fade, high-priority stay
        setStage(t < T_RAW ? 0 : t < T_W ? 1 : 2);
        var ap = ease(t / 1200), gw = ease((t - T_RAW) / 1100), drop = ease((t - T_W) / 1400);
        for (i = 0; i < live.length; i++) {
          p = live[i]; var a = ap * (p.keep ? 1 : 1 - drop); if (a <= 0.02) continue;
          var r = 1.4 + gw * (2.6 * p.w - 0.6);
          ctx.fillStyle = p.keep && gw > 0.5 ? 'rgba(255,214,140,' + a.toFixed(3) + ')' : 'rgba(150,210,245,' + (0.85 * a).toFixed(3) + ')';
          ctx.beginPath(); ctx.arc(p.nx, p.ny, Math.max(0.8, r), 0, 6.283); ctx.fill();
        }
      } else if (t < (FULL ? T_MATCH + 1600 : T_OUT)) {
        // map matching on the kept points: a scan line snaps them and lights the routes
        setStage(t < T_MATCH ? 3 : 4);
        var out = FULL ? (t < T_MATCH ? 1 : 1 - ease((t - T_MATCH) / 1600)) : (t < T_OUT - 1200 ? 1 : 1 - ease((t - T_OUT + 1200) / 1200));
        var wx = X_START - BAND + (X_END - X_START + 2 * BAND) * ease((t - T_KEEP) / (T_MATCH - T_KEEP - 500));
        ctx.save(); ctx.beginPath(); ctx.rect(wx, 0, W - wx, H); ctx.clip(); ctx.globalAlpha = out; ctx.drawImage(rawC, 0, 0, W, H); ctx.restore();
        if (wx - BAND > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, Math.max(0, wx - BAND), H); ctx.clip(); ctx.globalAlpha = out; ctx.drawImage(snapC, 0, 0, W, H); ctx.restore(); }
        var lo = 0, hi = kept.length; while (lo < hi) { var m = (lo + hi) >> 1; if (kept[m].nx < wx - BAND) lo = m + 1; else hi = m; }
        ctx.globalAlpha = out;
        for (i = lo; i < kept.length && kept[i].nx < wx; i++) {
          p = kept[i]; var u = ease((wx - p.nx) / BAND), x = p.nx + (p.x - p.nx) * u, y = p.ny + (p.y - p.ny) * u;
          ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(p.nx, p.ny); ctx.lineTo(p.x, p.y); ctx.stroke();
          ctx.fillStyle = '#fff0cf'; ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 6.283); ctx.fill();
        }
        ctx.globalAlpha = 1;
        if (t < T_MATCH - 400) { var gr = ctx.createLinearGradient(wx - BAND * 1.6, 0, wx + 6, 0); gr.addColorStop(0, 'rgba(46,169,232,0)'); gr.addColorStop(0.85, 'rgba(46,169,232,.16)'); gr.addColorStop(1, 'rgba(200,236,255,.55)'); ctx.fillStyle = gr; ctx.fillRect(wx - BAND * 1.6, 0, BAND * 1.6 + 6, H); }
      }
      // city link volumes (fade in after matching, dim when planning view comes in)
      var vol = t < T_MATCH ? 0 : t < T_VOL ? ease((t - T_MATCH) / (T_VOL - T_MATCH)) : t < T_PLAN ? 1 : t < T_PLANIN ? 1 - 0.85 * ease((t - T_PLAN) / (T_PLANIN - T_PLAN)) : t < T_END ? 0.15 : 0.15 * (1 - ease((t - T_END) / (T_OUT - T_END)));
      if (!FULL) return;
      if (vol > 0) { ctx.globalAlpha = vol; ctx.drawImage(volC, 0, 0, W, H); ctx.globalAlpha = 1; }
      if (t >= T_MATCH && t < T_PLAN) setStage(4);
      // flowing trails during the city-volume stage
      if (t >= T_MATCH + 400 && t < T_PLANIN + 600) {
        stepParts(dt);
        var fa = t < T_PLAN ? Math.min(1, (t - T_MATCH - 400) / 1500) : 1 - ease((t - T_PLAN) / (T_PLANIN - T_PLAN + 600));
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = fa;
        if (glowOK) { ctx.filter = 'blur(4px)'; ctx.globalAlpha = 0.45 * fa; ctx.drawImage(trail, 0, 0, W, H); ctx.filter = 'none'; ctx.globalAlpha = fa; }
        ctx.drawImage(trail, 0, 0, W, H); ctx.restore();
      }
      // planning network: TAZ brightness = pass-through volume, planning links by volume, connectors
      if (t >= T_PLAN) {
        setStage(5);
        var pa = t < T_PLANIN ? ease((t - T_PLAN) / (T_PLANIN - T_PLAN)) : t < T_END ? 1 : 1 - ease((t - T_END) / (T_OUT - T_END));
        ctx.globalAlpha = pa; ctx.drawImage(planC, 0, 0, W, H); ctx.globalAlpha = 1;
      }
    }
    function loop(now) {
      if (!running) return; var dt = last ? Math.min(50, now - last) : 16; last = now; T += dt;
      if (T > T_OUT) { T = 0; tctx.clearRect(0, 0, W, H); parts.forEach(function (q) { q.px = null; }); makeRaw(); }
      paint(T, dt); requestAnimationFrame(loop);
    }
    layout();
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(layout, 200); });
    if (!reduce) onVisible(cv, function (v) { if (v && !running) { running = true; last = 0; requestAnimationFrame(loop); } else if (!v) running = false; });
  }

  /* ---------- shared dark map tile for the capability cards ---------- */
  function tile(cv, t, drawFrame, period, opt) {
    opt = opt || {};
    var b = t.bounds, x0 = b[0], y0 = b[1], ctx, W, H, P, netC, running = false, t0 = 0;
    var net = t.net.map(function (e) { var o = [], x = 0, y = 0, a = e[1]; for (var i = 0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; o.push([x0 + x / 1e4, y0 + y / 1e4]); } return [e[0], o]; });
    var S = {};
    function layout() {
      var s = sizeCanvas(cv); ctx = s.ctx; W = s.w; H = s.h;
      if (W < 2 || H < 2) { setTimeout(layout, 600); return; }   // hidden (e.g. inside a closed panel): try again later
      var lon = b[2] - b[0], lat = b[3] - b[1], pad = 0.06;
      P = projector([b[0] - lon * pad, b[1] - lat * pad, b[2] + lon * pad, b[3] + lat * pad], { x: 0, y: 0, w: W, h: H }, 'cover');
      var d = Math.min(2, window.devicePixelRatio || 1); netC = document.createElement('canvas'); netC.width = W * d; netC.height = H * d;
      var n = netC.getContext('2d'); n.setTransform(d, 0, 0, d, 0, 0); n.lineCap = 'round'; n.lineJoin = 'round';
      n.fillStyle = '#f8f5ee'; n.fillRect(0, 0, W, H);
      n.fillStyle = '#e6dfcd'; for (var gy = 12; gy < H; gy += 24) for (var gx = 12; gx < W; gx += 24) { n.beginPath(); n.arc(gx, gy, 1, 0, 6.283); n.fill(); }
      S.P = P; if (opt.taz) opt.taz(n, W, H, S);
      var plan = !!opt.planning;
      [2, 1, 0].forEach(function (c) {
        net.forEach(function (e) {
          if (e[0] !== c) return; var pl = plan && c === 0 && !(opt.omit && opt.omit(e[1].map(P)));
          if (plan) { n.strokeStyle = pl ? '#a7b0bf' : '#d6cfbd'; n.lineWidth = pl ? 3.4 : (c === 0 ? 1.6 : 0.7); n.setLineDash(pl ? [] : [3, 3]); }
          else { n.strokeStyle = ['#a7b0bf', '#c4cbd6', '#ddd8cc'][c]; n.lineWidth = [2.2, 1.2, 0.6][c]; n.setLineDash([]); }
          n.beginPath(); e[1].forEach(function (q, i) { var a = P(q); i ? n.lineTo(a[0], a[1]) : n.moveTo(a[0], a[1]); }); n.stroke();
        }); });
      n.setLineDash([]);
      S.P = P; S.W = W; S.H = H; S.ctx = ctx; S.net = net;
      S.truth = t.truth.map(P); S.TL = pathLen(S.truth);
      S.pts = t.pts.map(function (p) { var a = P(p); return { x: a[0], y: a[1], acc: p[2] }; });
      // nearest point on the true route for each observation (pixel space)
      S.pts.forEach(function (p) { var best = 1e9, bx = p.x, by = p.y, bd = 0; for (var i = 1; i < S.truth.length; i++) { var a = S.truth[i - 1], c = S.truth[i], dx = c[0] - a[0], dy = c[1] - a[1], l2 = dx * dx + dy * dy || 1, u = Math.max(0, Math.min(1, ((p.x - a[0]) * dx + (p.y - a[1]) * dy) / l2)), x = a[0] + u * dx, y = a[1] + u * dy, dd = (x - p.x) * (x - p.x) + (y - p.y) * (y - p.y); if (dd < best) { best = dd; bx = x; by = y; bd = S.TL[i - 1] + u * Math.sqrt(l2); } } p.sx = bx; p.sy = by; p.d = bd; });
      frame(reduce ? period * 0.7 : 0);
    }
    function frame(ms) { if (!netC || !netC.width) return; ctx.clearRect(0, 0, W, H); ctx.drawImage(netC, 0, 0, W, H); drawFrame(S, ms % period); }
    function loop(now) { if (!running) return; if (!t0) t0 = now; frame(now - t0); requestAnimationFrame(loop); }
    layout(); var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(layout, 200); });
    if (!reduce) onVisible(cv, function (v) { if (v && !running) { running = true; t0 = 0; requestAnimationFrame(loop); } else if (!v) running = false; });
  }
  var LAYERC = ['#b02222', '#e07b39', '#005ba2', '#8b94a3'];
  function accCol(a) { return a <= 10 ? '#093466' : a <= 25 ? '#005ba2' : a <= 50 ? '#27a5e8' : a <= 100 ? '#baa056' : '#e07b39'; }
  function poly(ctx, pts, upto, L) {
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) { if (L && L[i] > upto) { var u = (upto - L[i - 1]) / ((L[i] - L[i - 1]) || 1); ctx.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u); break; } ctx.lineTo(pts[i][0], pts[i][1]); }
  }
  function glowLine(ctx, gold, col) { ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col ? col[0] : 'rgba(39,165,232,.22)'; ctx.lineWidth = 8; ctx.stroke(); ctx.strokeStyle = col ? col[1] : '#093466'; ctx.lineWidth = 2.8; ctx.stroke(); ctx.restore(); }
  function dot(ctx, x, y, r, fill, a) { ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill(); ctx.globalAlpha = 1; }

  function matchCard(t) {
    var cv = document.getElementById('hv-match'), tag = document.getElementById('hv-match-tag'); if (!cv) return;
    tile(cv, t, function (S, ms) {
      var c = S.ctx, n = S.pts.length, rec = Math.min(1, ms / 2200), mu = ease((ms - 2600) / 3400), md = mu * S.TL[S.TL.length - 1], out = ms > 8200 ? 1 - ease((ms - 8200) / 800) : 1;
      tag.textContent = ms < 2600 ? 'Raw GPS points' : ms < 6000 ? 'Matching to roads…' : 'Matched route';
      if (md > 0) { c.globalAlpha = out; poly(c, S.truth, md, S.TL); glowLine(c, false); c.globalAlpha = 1; }
      var k = Math.ceil(n * rec), rawA = (1 - mu) * 0.45 * out;
      if (k > 1 && rawA > 0.01) { c.strokeStyle = 'rgba(9,52,102,' + (rawA * 0.7).toFixed(3) + ')'; c.lineWidth = 1; c.beginPath(); for (var i = 0; i < k; i++) i ? c.lineTo(S.pts[i].x, S.pts[i].y) : c.moveTo(S.pts[i].x, S.pts[i].y); c.stroke(); }
      for (var j = 0; j < k; j++) {
        var p = S.pts[j], sn = ease((md - p.d) / 60), x = p.x + (p.sx - p.x) * sn, y = p.y + (p.sy - p.y) * sn;
        if (md > p.d - 5 && sn < 1) { c.strokeStyle = 'rgba(9,52,102,' + (0.55 * out).toFixed(3) + ')'; c.lineWidth = 1; c.setLineDash([2, 2]); c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.sx, p.sy); c.stroke(); c.setLineDash([]); }
        if (sn < 1) dot(c, x, y, 4.6, '#ffffff', out * 0.9); dot(c, x, y, sn >= 1 ? 2.4 : 3.4, sn >= 1 ? '#093466' : accCol(p.acc), out);
      }
    }, 9200);
  }

  function layerCard(t) {
    var cv = document.getElementById('hv-layers'), tag = document.getElementById('hv-layer-tag'); if (!cv) return;
    var states = t.layers.slice(0, 3).map(function (l, i) { return { idx: l, name: 'Layer ' + (i + 1) }; });
    states.push({ idx: t.pts.map(function (_, i) { return i; }), name: 'All points' });
    var per = 2600, lay = t.pts.map(function () { return 3; }); for (var li = 2; li >= 0; li--) t.layers[li].forEach(function (i) { lay[i] = li; });
    tile(cv, t, function (S, ms) {
      var c = S.ctx, si = Math.floor(ms / per) % states.length, u = ease((ms % per) / 900), st = states[si];
      c.save(); poly(c, S.truth); c.strokeStyle = 'rgba(39,165,232,.16)'; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); c.restore();
      S.pts.forEach(function (p) { dot(c, p.x, p.y, 2, '#8b94a3', 0.45); });
      var pts = st.idx.map(function (i) { return [S.pts[i].x, S.pts[i].y]; }), L = pathLen(pts);
      poly(c, pts, u * L[L.length - 1], L); glowLine(c, si < 3);
      st.idx.forEach(function (i) { var p = S.pts[i]; dot(c, p.x, p.y, 4.6, '#ffffff', 1); dot(c, p.x, p.y, 3.3, LAYERC[lay[i]], 1); });
      tag.textContent = st.name + ' · ' + st.idx.length + ' of ' + t.pts.length + ' points';
    }, per * states.length);
  }


  function transCard(v) {
    var cv = document.getElementById('hv-trans'), tag = document.getElementById('hv-trans-tag'); if (!cv || !v) return;
    var B = v.b, dec = function (a) { var o = [], x = 0, y = 0; for (var i = 0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; o.push([B[0] + x / 1e5, B[1] + y / 1e5]); } return o; };
    var osm = v.osm.map(dec), plan = v.plan.map(function (e) { return [e[0], dec(e[1])]; }), taz = v.taz.map(dec);
    var ctx, W, H, P, baseC, S = null, running = false, t0 = 0, period = 9000;
    function pl(c, p) { c.beginPath(); p.forEach(function (q, i) { var a = P(q); i ? c.lineTo(a[0], a[1]) : c.moveTo(a[0], a[1]); }); }
    function layout() {
      var s = sizeCanvas(cv); ctx = s.ctx; W = s.w; H = s.h; if (W < 2 || H < 2) { setTimeout(layout, 600); return; } P = projector(B, { x: 0, y: 0, w: W, h: H }, 'cover');
      var d = Math.min(2, window.devicePixelRatio || 1); baseC = document.createElement('canvas'); baseC.width = W * d; baseC.height = H * d;
      var n = baseC.getContext('2d'); n.setTransform(d, 0, 0, d, 0, 0); n.lineCap = 'round'; n.lineJoin = 'round';
      n.fillStyle = '#f8f5ee'; n.fillRect(0, 0, W, H);
      n.fillStyle = '#e6dfcd'; for (var gy = 12; gy < H; gy += 24) for (var gx = 12; gx < W; gx += 24) { n.beginPath(); n.arc(gx, gy, 1, 0, 6.283); n.fill(); }
      taz.forEach(function (t) { pl(n, t); n.closePath(); n.fillStyle = 'rgba(186,160,86,.06)'; n.fill(); n.strokeStyle = 'rgba(138,116,52,.55)'; n.lineWidth = 1; n.stroke(); });
      n.strokeStyle = '#ddd8cc'; n.lineWidth = 0.7; osm.forEach(function (p) { pl(n, p); n.stroke(); });
      plan.forEach(function (e) { if (e[0] === 3) return; pl(n, e[1]); n.strokeStyle = '#a7b0bf'; n.lineWidth = e[0] === 0 ? 3.4 : e[0] === 1 ? 2.6 : 1.9; n.stroke(); });
      n.setLineDash([3, 3]); plan.forEach(function (e) { if (e[0] !== 3) return; pl(n, e[1]); n.strokeStyle = 'rgba(186,160,86,.9)'; n.lineWidth = 1.3; n.stroke(); }); n.setLineDash([]);
      var trip = v.trip.map(P), forced = v.forced.map(P), segs = [], cur = null;
      trip.forEach(function (q, i) { if (!v.zonal[i]) { if (!cur) { cur = []; segs.push(cur); } cur.push(q); } else cur = null; });
      // trip distance of each GPS point, to hide those inside zonal parts
      var TL = pathLen(trip), zr = [], st = -1;
      v.zonal.forEach(function (z, i) { if (z && st < 0) st = i; if ((!z || i === v.zonal.length - 1) && st >= 0) { zr.push([TL[st], TL[z ? i : i - 1]]); st = -1; } });
      var scale = TL[TL.length - 1] / (v.pts.length ? v.pts[v.pts.length - 1][3] + 40 : 1);
      var pts = v.pts.map(function (p) { var a = P(p), dd = p[3] * scale; return { x: a[0], y: a[1], acc: p[2], inZone: zr.some(function (r) { return dd >= r[0] - 6 && dd <= r[1] + 6; }) }; });
      var labels = v.zones.map(function (z, k) { var t = taz[z].map(P), cx = 0, cy = 0; t.forEach(function (q) { cx += q[0]; cy += q[1]; }); return { z: z, t: ['O', 'TAZ', 'D'][k], x: cx / t.length, y: cy / t.length }; });
      S = { forced: forced, FL: pathLen(forced), segs: segs, pts: pts, labels: labels,
            marks: v.marks.map(function (m) { var a = P(m.q); return { x: a[0], y: a[1], kind: m.kind, conn: m.d < 60 ? plan[m.conn][1] : null }; }) };
      frame(reduce ? 7000 : 0);
    }
    function frame(ms) {
      if (!baseC || !baseC.width) return;
      var c = ctx; c.clearRect(0, 0, W, H); c.drawImage(baseC, 0, 0, W, H);
      var sel = ms >= 4500, u = ease(((sel ? ms - 4500 : ms) - 300) / 2400);
      // O / TAZ / D zones
      v.zones.forEach(function (z) { pl(c, taz[z]); c.closePath(); c.fillStyle = 'rgba(186,160,86,' + (sel ? 0.16 + 0.2 * u : 0.14).toFixed(3) + ')'; c.fill(); c.strokeStyle = '#8a7434'; c.lineWidth = 2.2; c.stroke(); });
      if (sel) {
        S.segs.forEach(function (sg) { var L = pathLen(sg); poly(c, sg, u * L[L.length - 1], L); glowLine(c); });
        tag.textContent = 'Selective translation · zone → link → zone → link → zone';
      } else {
        poly(c, S.forced, u * S.FL[S.FL.length - 1], S.FL); glowLine(c, false, ['rgba(176,34,34,.16)', '#b02222']);
        tag.textContent = 'Forced matching · every point pushed onto planning links';
      }
      var hide = sel ? ease((ms - 4500) / 900) : 0;
      S.pts.forEach(function (p) { var a = p.inZone ? 1 - hide : 1; if (a <= 0.01) return; dot(c, p.x, p.y, 3.4, '#ffffff', 0.9 * a); dot(c, p.x, p.y, 2.4, accCol(p.acc), 0.95 * a); });
      S.labels.forEach(function (l) {
        c.font = '700 12px Inter,system-ui,sans-serif'; var w = c.measureText(l.t).width + 12;
        c.fillStyle = '#fffaf0'; c.strokeStyle = '#8a7434'; c.lineWidth = 1.2; c.beginPath(); if (c.roundRect) c.roundRect(l.x - w / 2, l.y - 10, w, 20, 10); else c.rect(l.x - w / 2, l.y - 10, w, 20); c.fill(); c.stroke();
        c.fillStyle = '#6b5a22'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(l.t, l.x, l.y + 0.5);
      });
      if (sel) S.marks.forEach(function (m) {
        c.globalAlpha = u;
        if (m.conn) { pl(c, m.conn); c.strokeStyle = '#e07b39'; c.lineWidth = 2.6; c.stroke(); }
        c.fillStyle = '#fff'; c.strokeStyle = '#e07b39'; c.lineWidth = 2.6; c.beginPath(); c.arc(m.x, m.y, 6.5, 0, 6.283); c.fill(); c.stroke();
        c.fillStyle = '#e07b39'; c.beginPath(); c.arc(m.x, m.y, 2.6, 0, 6.283); c.fill();
        c.font = '700 10.5px Inter,system-ui,sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineWidth = 3; c.strokeStyle = '#fffaf0'; c.strokeText(m.kind, m.x + 9, m.y - 8); c.fillStyle = '#b85a1f'; c.fillText(m.kind, m.x + 9, m.y - 8); c.globalAlpha = 1;
      });
      c.textAlign = 'start'; c.textBaseline = 'alphabetic';
    }
    function loop(now) { if (!running) return; if (!t0) t0 = now; frame((now - t0) % period); requestAnimationFrame(loop); }
    layout(); var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(layout, 200); });
    if (!reduce) onVisible(cv, function (vis) { if (vis && !running) { running = true; t0 = 0; requestAnimationFrame(loop); } else if (!vis) running = false; });
  }

  /* ---------- VDOT planning-model hero (translation page) ---------- */
  function vdotHero(V) {
    var cv = document.getElementById('vx-city'); if (!cv || !V) return;
    var B = V.b, dec = function (a) { var o = [], x = 0, y = 0; for (var i = 0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; o.push([B[0] + x / 1e5, B[1] + y / 1e5]); } return o; };
    var taz = V.taz.map(function (t) { return { p: dec(t[0]), v: t[1] }; }), plan = V.plan.map(function (e) { return [e[0], dec(e[1])]; }), conn = V.conn.map(dec);
    var fl = V.flows.map(function (f) { return { v: f[0], g: dec(f[1]) }; }), vmax = fl.reduce(function (m, f) { return Math.max(m, f.v); }, 1);
    var tmax = taz.reduce(function (m, t) { return Math.max(m, t.v); }, 1);
    var ctx, W, H, d, baseC, volC, trail, tctx, flows, node, cum, tot, parts, cu, running = false, last = 0, T = 0, fc = 0;
    var glowOK = 'filter' in CanvasRenderingContext2D.prototype;
    function mk() { var k = document.createElement('canvas'); k.width = W * d; k.height = H * d; var x = k.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.lineCap = 'round'; x.lineJoin = 'round'; return [k, x]; }
    function line(x, p) { p.forEach(function (q, i) { i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); }); }
    function pick() { var r = Math.random() * tot, lo = 0, hi = cum.length - 1; while (lo < hi) { var m = (lo + hi) >> 1; if (cum[m] < r) lo = m + 1; else hi = m; } return lo; }
    function layout() {
      var s = sizeCanvas(cv); ctx = s.ctx; W = s.w; H = s.h; d = Math.min(2, window.devicePixelRatio || 1);
      var box = W > 900 ? { x: W * 0.36, y: H * 0.02, w: W * 0.62, h: H * 0.96 } : { x: 0, y: 0, w: W, h: H };
      var P = projector(B, box, W > 900 ? 'contain' : 'cover'), r = mk(); baseC = r[0]; var b = r[1];
      // TAZ brightness = pass-through volume
      taz.forEach(function (t) { var br = Math.sqrt(t.v / tmax); b.beginPath(); line(b, t.p.map(P)); b.closePath(); b.fillStyle = 'rgba(255,190,90,' + (0.025 + 0.5 * br).toFixed(3) + ')'; b.fill(); b.strokeStyle = 'rgba(240,200,130,.22)'; b.lineWidth = 0.6; b.stroke(); });
      b.strokeStyle = 'rgba(160,200,235,.22)'; b.lineWidth = 0.8; b.beginPath(); plan.forEach(function (e) { line(b, e[1].map(P)); }); b.stroke();
      b.setLineDash([2, 3]); b.strokeStyle = 'rgba(255,176,102,.22)'; b.lineWidth = 0.6; b.beginPath(); conn.forEach(function (p) { line(b, p.map(P)); }); b.stroke(); b.setLineDash([]);
      var r2 = mk(); volC = r2[0]; var vb = r2[1];
      fl.slice().sort(function (a, c) { return a.v - c.v; }).forEach(function (f) { var w = Math.sqrt(f.v / vmax); vb.beginPath(); line(vb, f.g.map(P)); vb.strokeStyle = w > 0.6 ? 'rgba(232,178,74,' + (0.35 + 0.3 * w).toFixed(3) + ')' : 'rgba(94,180,230,' + (0.25 + 0.5 * w).toFixed(3) + ')'; vb.lineWidth = 0.6 + 3 * w; vb.stroke(); });
      flows = fl.map(function (f) { var p = f.g.map(P), L = pathLen(p); return { p: p, L: L, w: Math.sqrt(f.v / vmax) }; }).filter(function (f) { return f.L[f.L.length - 1] > 2; });
      node = {}; var key = function (pt) { return Math.round(pt[0] / 2) + ',' + Math.round(pt[1] / 2); };
      flows.forEach(function (f, i) { f.a = key(f.p[0]); f.b = key(f.p[f.p.length - 1]); (node[f.a] = node[f.a] || []).push(i); (node[f.b] = node[f.b] || []).push(i); });
      cum = []; tot = 0; flows.forEach(function (f) { tot += f.w; cum.push(tot); });
      parts = []; var N = Math.round(Math.min(1800, Math.max(700, W * H / 420)));
      for (var i = 0; i < N && flows.length; i++) { var k = pick(); parts.push({ k: k, s: Math.random(), v: (10 + Math.random() * 14) * (0.7 + flows[k].w), dir: Math.random() < 0.5 ? 1 : -1, hot: flows[k].w > 0.6 }); }
      var r3 = mk(); trail = r3[0]; tctx = r3[1];
      cu = V.cu.map(function (c) { var a = P([c[0], c[1]]); return { x: a[0], y: a[1], use: Math.max(0, 1 - c[2]), ph: Math.random() * 6.28 }; }).sort(function (a, b) { return b.use - a.use; });
      paint(reduce ? 9000 : T, 16);
    }
    function stepParts(dt) {
      fc = (fc + 1) % 12; tctx.save(); tctx.globalCompositeOperation = 'destination-out'; tctx.fillStyle = fc ? 'rgba(0,0,0,.035)' : 'rgba(0,0,0,.12)'; tctx.fillRect(0, 0, W, H); tctx.restore();
      for (var i = 0; i < parts.length; i++) {
        var q = parts[i], o = flows[q.k], len = o.L[o.L.length - 1];
        q.s += q.dir * q.v * dt / 1000 / len;
        if (q.s > 1 || q.s < 0) {
          var end = q.s > 1 ? o.b : o.a, nb = (node[end] || []).filter(function (j) { return j !== q.k; });
          if (nb.length && Math.random() < 0.97) { var j = nb[Math.floor(Math.random() * nb.length)]; q.k = j; if (flows[j].a === end) { q.dir = 1; q.s = 0; } else { q.dir = -1; q.s = 1; } }
          else { q.k = pick(); q.s = Math.random(); q.px = null; }
          continue;
        }
        var a = at(o.p, o.L, q.s * len);
        if (q.px != null && Math.abs(a[0] - q.px) + Math.abs(a[1] - q.py) < 12) { tctx.strokeStyle = q.hot ? 'rgba(245,205,130,.6)' : 'rgba(140,200,240,.45)'; tctx.lineWidth = q.hot ? 1.4 : 1; tctx.beginPath(); tctx.moveTo(q.px, q.py); tctx.lineTo(a[0], a[1]); tctx.stroke(); }
        q.px = a[0]; q.py = a[1];
      }
    }
    function paint(t, dt) {
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = ease(t / 1500); ctx.drawImage(baseC, 0, 0, W, H);
      ctx.globalAlpha = ease((t - 1200) / 1500); ctx.drawImage(volC, 0, 0, W, H); ctx.globalAlpha = 1;
      if (t > 2200) {
        stepParts(dt); var fa = Math.min(1, (t - 2200) / 1500);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = fa;
        if (glowOK) { ctx.filter = 'blur(4px)'; ctx.globalAlpha = 0.45 * fa; ctx.drawImage(trail, 0, 0, W, H); ctx.filter = 'none'; ctx.globalAlpha = fa; }
        ctx.drawImage(trail, 0, 0, W, H); ctx.restore();
      }
      // connector usage: circle size = share of observed trips that actually use the model connector
      var g = ease((t - 3200) / 1800);
      if (g > 0) cu.forEach(function (c) {
        // usage share = 1 - mismatch rate (trips crossing within 100 m of the connector)
        var r = (1.2 + 13 * Math.sqrt(c.use)) * g * (1 + 0.06 * Math.sin(t / 600 + c.ph));
        ctx.fillStyle = 'rgba(255,176,102,' + (0.1 + 0.3 * c.use).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, 6.283); ctx.fill();
        ctx.strokeStyle = 'rgba(255,186,120,' + (0.45 + 0.5 * c.use).toFixed(3) + ')'; ctx.lineWidth = c.use > 0.5 ? 1.6 : 0.9; ctx.stroke();
      });
    }
    function loop(now) { if (!running) return; var dt = last ? Math.min(50, now - last) : 16; last = now; T += dt; paint(T, dt); requestAnimationFrame(loop); }
    layout(); var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(layout, 200); });
    if (!reduce) onVisible(cv, function (v) { if (v && !running) { running = true; last = 0; requestAnimationFrame(loop); } else if (!v) running = false; });
  }

  // load the data after the page is interactive
  function load() {
    if (document.getElementById('vx-city')) { var v = document.createElement('script'); v.src = '/assets/novamatch/vdot-hero.js'; v.onload = function () { vdotHero(window.NM_VDOT); }; document.head.appendChild(v); }
    if (window.NM_HOME) return start(); var s = document.createElement('script'); s.src = '/assets/novamatch/home-data.js'; s.onload = start; document.head.appendChild(s); }
  if (document.readyState === 'complete') load(); else window.addEventListener('load', load);
})();
