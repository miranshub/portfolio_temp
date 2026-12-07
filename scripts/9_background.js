<<<<<<< HEAD
/* =========================================================
   bg-blobs.js
   - Random bezier-shaped blobs spread down the whole <body>,
     roughly one every ~100vh (randomised 0.8–1.4 vh).
   - Total coverage ≈ CFG.coverage (10%) → 90% stays --b-clr.
   - Shapes constantly morph (points, radii AND bezier tension
     all change over time) so they never look static.
   - Blobs also move with scroll (parallax + sideways drift).
   - Works with GSAP ticker if present, else requestAnimationFrame.
     Lenis needs no wiring: it scrolls the window, we read scrollY.
   - Colours come from CSS vars --bg-g1…--bg-g4, so the
     dark/light switch is automatic.
   ========================================================= */
(() => {
    'use strict';

    // ---- Tweak here, or set window.BG_BLOBS_CONFIG before this file loads ----
    const CFG = Object.assign({
        coverage: 0.10,            // fraction of page area covered by blobs
        spacing: [0.8, 1.4],       // vertical gap between blobs, in viewport heights
        sizeJitter: [0.7, 1.3],    // random size multiplier
        points: [6, 8],            // bezier anchor points per blob
        morphSpeed: [0.15, 0.35],  // how fast shapes change
        morphAmp: [0.22, 0.38],    // how irregular shapes get
        tension: [0.15, 0.24],     // bezier handle length (min,max) – also animated
        parallax: [0.08, 0.28],    // scroll-parallax strength (sign random)
        driftVW: 6,                // sideways scroll drift in vw
        scrollSmooth: 0.12,        // 0..1, lower = floatier
        maxBlobs: 40
    }, window.BG_BLOBS_CONFIG || {});

    const NS = 'http://www.w3.org/2000/svg';
    const COLOR_VARS = ['--bg-g1', '--bg-g2', '--bg-g3', '--bg-g4'];
    const TAU = Math.PI * 2;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const rand = (a, b) => a + Math.random() * (b - a);
    const randR = (r) => rand(r[0], r[1]);
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const f = (n) => n.toFixed(3);

    let root = null, blobs = [], W = 0, H = 0, VH = 0;
    let scrollCur = 0, ro = null, resizeTimer = 0, uid = 0, tickerOn = false;

    /* ---------------- build ---------------- */
    function build() {
        if (!root) return;
        root.textContent = '';
        blobs = [];

        W = root.clientWidth;
        H = root.clientHeight;
        VH = window.innerHeight;
        if (!W || !H) return;

        // vertical positions at random ~100vh intervals
        const ys = [];
        let y = VH * rand(0.25, 0.7);
        while (y < H + VH * 0.2 && ys.length < CFG.maxBlobs) {
            ys.push(y);
            y += VH * randR(CFG.spacing);
        }
        if (!ys.length) return;

        // size so that all blobs together cover ~coverage of the page
        const areaEach = (CFG.coverage * W * H) / ys.length;
        const baseR = Math.sqrt(areaEach / Math.PI);

        let side = Math.random() < 0.5 ? 0 : 1;
        ys.forEach((by) => {
            side = Math.random() < 0.8 ? 1 - side : side;      // mostly alternate
            const r = clamp(baseR * randR(CFG.sizeJitter), 140, W * 0.6);
            const bx = (side ? rand(0.62, 0.95) : rand(0.05, 0.38)) * W;
            blobs.push(createBlob(bx, by, r));
        });

        tick(performance.now() / 1000, true);
    }

    function createBlob(x, y, r) {
        const n = Math.round(randR(CFG.points));
        const size = r * 2.6;
        const id = 'bgb-' + (uid++);

        const el = document.createElement('div');
        el.className = 'bg-blob';
        el.style.width = el.style.height = size + 'px';
        el.style.left = (x - size / 2) + 'px';
        el.style.top = (y - size / 2) + 'px';

        const svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('viewBox', '-1.3 -1.3 2.6 2.6');

        // gradient made from 3 of the 4 palette colours (random order)
        const cols = COLOR_VARS.slice().sort(() => Math.random() - 0.5).slice(0, 3);
        const defs = document.createElementNS(NS, 'defs');
        const grad = document.createElementNS(NS, 'radialGradient');
        grad.setAttribute('id', id);
        grad.setAttribute('cx', '0.5'); grad.setAttribute('cy', '0.5'); grad.setAttribute('r', '0.62');
        [[0, 1], [0.5, 0.75], [1, 0.3]].forEach(([off, op], i) => {
            const s = document.createElementNS(NS, 'stop');
            s.setAttribute('offset', off);
            s.style.stopColor = `var(${cols[i]})`;
            s.style.stopOpacity = op;
            grad.appendChild(s);
        });
        defs.appendChild(grad);

        const path = document.createElementNS(NS, 'path');
        path.setAttribute('fill', `url(#${id})`);
        svg.append(defs, path);
        el.appendChild(svg);
        root.appendChild(el);

        // per-point random wave parameters (what makes the bezier "alive")
        const arr = (fn) => Array.from({ length: n }, fn);
        return {
            el, path, grad, x, y, r, n,
            ax: rand(0.8, 1.25), ay: rand(0.8, 1.25),          // squash/stretch
            rot0: rand(0, 360), rotSpd: rand(-4, 4),           // deg / sec
            amp: randR(CFG.morphAmp),
            spd: randR(CFG.morphSpeed),
            f1: arr(() => rand(0.6, 1.6)), p1: arr(() => rand(0, TAU)),
            f2: arr(() => rand(1.2, 2.6)), p2: arr(() => rand(0, TAU)),
            af: arr(() => rand(0.3, 0.9)), ap: arr(() => rand(0, TAU)),   // angle wobble
            tk: rand(0.2, 0.5), tp: rand(0, TAU),                          // tension wave
            par: randR(CFG.parallax) * (Math.random() < 0.5 ? -1 : 1),
            ph: rand(0, TAU), ds: rand(0.08, 0.2),
            visible: true
        };
    }

    /* ---------------- shape ---------------- */
    function shapePath(b, t) {
        const n = b.n, P = new Array(n);
        for (let i = 0; i < n; i++) {
            const a = (i / n) * TAU + Math.sin(t * b.af[i] + b.ap[i]) * 0.28;
            const rr = 1 + b.amp * (
                0.6 * Math.sin(t * b.spd * 4 * b.f1[i] + b.p1[i]) +
                0.4 * Math.sin(t * b.spd * 4 * b.f2[i] + b.p2[i])
            );
            P[i] = [Math.cos(a) * rr * b.ax, Math.sin(a) * rr * b.ay];
        }
        // tension itself breathes → handle lengths keep changing
        const tMid = (CFG.tension[0] + CFG.tension[1]) / 2;
        const tAmp = (CFG.tension[1] - CFG.tension[0]) / 2;
        const k = tMid + tAmp * Math.sin(t * b.tk + b.tp);

        let d = `M${f(P[0][0])},${f(P[0][1])}`;
        for (let i = 0; i < n; i++) {
            const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
            // Catmull-Rom → cubic bezier
            const c1x = p1[0] + (p2[0] - p0[0]) * k, c1y = p1[1] + (p2[1] - p0[1]) * k;
            const c2x = p2[0] - (p3[0] - p1[0]) * k, c2y = p2[1] - (p3[1] - p1[1]) * k;
            d += `C${f(c1x)},${f(c1y)} ${f(c2x)},${f(c2y)} ${f(p2[0])},${f(p2[1])}`;
        }
        return d + 'Z';
    }

    /* ---------------- frame ---------------- */
    function tick(time, force) {
        if (!blobs.length) return;
        const t = reduceMotion ? 0 : (typeof time === 'number' && time < 1e6 ? time : performance.now() / 1000);

        const target = window.scrollY || window.pageYOffset || 0;
        const diff = target - scrollCur;
        scrollCur = Math.abs(diff) < 0.1 ? target : scrollCur + diff * CFG.scrollSmooth;

        const driftPx = (CFG.driftVW / 100) * W;
        const margin = VH * 0.6;

        for (let i = 0; i < blobs.length; i++) {
            const b = blobs[i];

            // scroll parallax: blob drifts relative to the page, strongest far from viewport centre
            const dy = (scrollCur + VH / 2 - b.y) * b.par;
            const dx = Math.sin(scrollCur / (VH * 1.3) + b.ph) * driftPx +
                       (reduceMotion ? 0 : Math.sin(t * b.ds + b.ph) * driftPx * 0.5);

            const screenY = b.y + dy - scrollCur;
            const near = screenY > -b.r * 1.6 - margin && screenY < VH + b.r * 1.6 + margin;
            if (!near && !force) { b.visible = false; continue; }
            b.visible = true;

            const rot = b.rot0 + t * b.rotSpd + scrollCur * 0.02;
            b.el.style.transform = `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg)`;

            if (!reduceMotion || force) {
                b.path.setAttribute('d', shapePath(b, t));
                // gradient focus wanders too
                b.grad.setAttribute('fx', f(0.5 + 0.16 * Math.sin(t * 0.21 + b.ph)));
                b.grad.setAttribute('fy', f(0.5 + 0.16 * Math.cos(t * 0.17 + b.p1[0])));
            }
        }
    }

    function startTicker() {
        if (tickerOn) return;
        tickerOn = true;
        if (window.gsap && gsap.ticker) {
            gsap.ticker.add(tick);                 // shares the loop with ScrollTrigger / Lenis
        } else {
            const loop = (ms) => { tick(ms / 1000); requestAnimationFrame(loop); };
            requestAnimationFrame(loop);
        }
    }

    /* ---------------- init / resize ---------------- */
    function init() {
        if (root) return;
        root = document.createElement('div');
        root.className = 'bg-blobs';
        root.setAttribute('aria-hidden', 'true');
        document.body.insertBefore(root, document.body.firstChild);

        build();
        startTicker();

        // rebuild when the page size changes (images, fonts, pin-spacers, resize)
        let lastW = root.clientWidth, lastH = root.clientHeight;
        ro = new ResizeObserver(() => {
            const w = root.clientWidth, h = root.clientHeight;
            if (Math.abs(w - lastW) < 2 && Math.abs(h - lastH) < VH * 0.05) return;
            lastW = w; lastH = h;
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(build, 300);
        });
        ro.observe(root);
        window.addEventListener('load', () => setTimeout(build, 200));
    }

    window.BgBlobs = {
        rebuild: build,
        destroy() {
            if (window.gsap && gsap.ticker) gsap.ticker.remove(tick);
            ro && ro.disconnect();
            root && root.remove();
            root = null; blobs = []; tickerOn = false;
        }
    };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
=======
/* =========================================================
   bg-blobs.js
   - Random bezier-shaped blobs spread down the whole <body>,
     roughly one every ~100vh (randomised 0.8–1.4 vh).
   - Total coverage ≈ CFG.coverage (10%) → 90% stays --b-clr.
   - Shapes constantly morph (points, radii AND bezier tension
     all change over time) so they never look static.
   - Blobs also move with scroll (parallax + sideways drift).
   - Works with GSAP ticker if present, else requestAnimationFrame.
     Lenis needs no wiring: it scrolls the window, we read scrollY.
   - Colours come from CSS vars --bg-g1…--bg-g4, so the
     dark/light switch is automatic.
   ========================================================= */
(() => {
    'use strict';

    // ---- Tweak here, or set window.BG_BLOBS_CONFIG before this file loads ----
    const CFG = Object.assign({
        coverage: 0.10,            // fraction of page area covered by blobs
        spacing: [0.8, 1.4],       // vertical gap between blobs, in viewport heights
        sizeJitter: [0.7, 1.3],    // random size multiplier
        points: [6, 8],            // bezier anchor points per blob
        morphSpeed: [0.15, 0.35],  // how fast shapes change
        morphAmp: [0.22, 0.38],    // how irregular shapes get
        tension: [0.15, 0.24],     // bezier handle length (min,max) – also animated
        parallax: [0.08, 0.28],    // scroll-parallax strength (sign random)
        driftVW: 6,                // sideways scroll drift in vw
        scrollSmooth: 0.12,        // 0..1, lower = floatier
        maxBlobs: 40
    }, window.BG_BLOBS_CONFIG || {});

    const NS = 'http://www.w3.org/2000/svg';
    const COLOR_VARS = ['--bg-g1', '--bg-g2', '--bg-g3', '--bg-g4'];
    const TAU = Math.PI * 2;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const rand = (a, b) => a + Math.random() * (b - a);
    const randR = (r) => rand(r[0], r[1]);
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const f = (n) => n.toFixed(3);

    let root = null, blobs = [], W = 0, H = 0, VH = 0;
    let scrollCur = 0, ro = null, resizeTimer = 0, uid = 0, tickerOn = false;

    /* ---------------- build ---------------- */
    function build() {
        if (!root) return;
        root.textContent = '';
        blobs = [];

        W = root.clientWidth;
        H = root.clientHeight;
        VH = window.innerHeight;
        if (!W || !H) return;

        // vertical positions at random ~100vh intervals
        const ys = [];
        let y = VH * rand(0.25, 0.7);
        while (y < H + VH * 0.2 && ys.length < CFG.maxBlobs) {
            ys.push(y);
            y += VH * randR(CFG.spacing);
        }
        if (!ys.length) return;

        // size so that all blobs together cover ~coverage of the page
        const areaEach = (CFG.coverage * W * H) / ys.length;
        const baseR = Math.sqrt(areaEach / Math.PI);

        let side = Math.random() < 0.5 ? 0 : 1;
        ys.forEach((by) => {
            side = Math.random() < 0.8 ? 1 - side : side;      // mostly alternate
            const r = clamp(baseR * randR(CFG.sizeJitter), 140, W * 0.6);
            const bx = (side ? rand(0.62, 0.95) : rand(0.05, 0.38)) * W;
            blobs.push(createBlob(bx, by, r));
        });

        tick(performance.now() / 1000, true);
    }

    function createBlob(x, y, r) {
        const n = Math.round(randR(CFG.points));
        const size = r * 2.6;
        const id = 'bgb-' + (uid++);

        const el = document.createElement('div');
        el.className = 'bg-blob';
        el.style.width = el.style.height = size + 'px';
        el.style.left = (x - size / 2) + 'px';
        el.style.top = (y - size / 2) + 'px';

        const svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('viewBox', '-1.3 -1.3 2.6 2.6');

        // gradient made from 3 of the 4 palette colours (random order)
        const cols = COLOR_VARS.slice().sort(() => Math.random() - 0.5).slice(0, 3);
        const defs = document.createElementNS(NS, 'defs');
        const grad = document.createElementNS(NS, 'radialGradient');
        grad.setAttribute('id', id);
        grad.setAttribute('cx', '0.5'); grad.setAttribute('cy', '0.5'); grad.setAttribute('r', '0.62');
        [[0, 1], [0.5, 0.75], [1, 0.3]].forEach(([off, op], i) => {
            const s = document.createElementNS(NS, 'stop');
            s.setAttribute('offset', off);
            s.style.stopColor = `var(${cols[i]})`;
            s.style.stopOpacity = op;
            grad.appendChild(s);
        });
        defs.appendChild(grad);

        const path = document.createElementNS(NS, 'path');
        path.setAttribute('fill', `url(#${id})`);
        svg.append(defs, path);
        el.appendChild(svg);
        root.appendChild(el);

        // per-point random wave parameters (what makes the bezier "alive")
        const arr = (fn) => Array.from({ length: n }, fn);
        return {
            el, path, grad, x, y, r, n,
            ax: rand(0.8, 1.25), ay: rand(0.8, 1.25),          // squash/stretch
            rot0: rand(0, 360), rotSpd: rand(-4, 4),           // deg / sec
            amp: randR(CFG.morphAmp),
            spd: randR(CFG.morphSpeed),
            f1: arr(() => rand(0.6, 1.6)), p1: arr(() => rand(0, TAU)),
            f2: arr(() => rand(1.2, 2.6)), p2: arr(() => rand(0, TAU)),
            af: arr(() => rand(0.3, 0.9)), ap: arr(() => rand(0, TAU)),   // angle wobble
            tk: rand(0.2, 0.5), tp: rand(0, TAU),                          // tension wave
            par: randR(CFG.parallax) * (Math.random() < 0.5 ? -1 : 1),
            ph: rand(0, TAU), ds: rand(0.08, 0.2),
            visible: true
        };
    }

    /* ---------------- shape ---------------- */
    function shapePath(b, t) {
        const n = b.n, P = new Array(n);
        for (let i = 0; i < n; i++) {
            const a = (i / n) * TAU + Math.sin(t * b.af[i] + b.ap[i]) * 0.28;
            const rr = 1 + b.amp * (
                0.6 * Math.sin(t * b.spd * 4 * b.f1[i] + b.p1[i]) +
                0.4 * Math.sin(t * b.spd * 4 * b.f2[i] + b.p2[i])
            );
            P[i] = [Math.cos(a) * rr * b.ax, Math.sin(a) * rr * b.ay];
        }
        // tension itself breathes → handle lengths keep changing
        const tMid = (CFG.tension[0] + CFG.tension[1]) / 2;
        const tAmp = (CFG.tension[1] - CFG.tension[0]) / 2;
        const k = tMid + tAmp * Math.sin(t * b.tk + b.tp);

        let d = `M${f(P[0][0])},${f(P[0][1])}`;
        for (let i = 0; i < n; i++) {
            const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
            // Catmull-Rom → cubic bezier
            const c1x = p1[0] + (p2[0] - p0[0]) * k, c1y = p1[1] + (p2[1] - p0[1]) * k;
            const c2x = p2[0] - (p3[0] - p1[0]) * k, c2y = p2[1] - (p3[1] - p1[1]) * k;
            d += `C${f(c1x)},${f(c1y)} ${f(c2x)},${f(c2y)} ${f(p2[0])},${f(p2[1])}`;
        }
        return d + 'Z';
    }

    /* ---------------- frame ---------------- */
    function tick(time, force) {
        if (!blobs.length) return;
        const t = reduceMotion ? 0 : (typeof time === 'number' && time < 1e6 ? time : performance.now() / 1000);

        const target = window.scrollY || window.pageYOffset || 0;
        const diff = target - scrollCur;
        scrollCur = Math.abs(diff) < 0.1 ? target : scrollCur + diff * CFG.scrollSmooth;

        const driftPx = (CFG.driftVW / 100) * W;
        const margin = VH * 0.6;

        for (let i = 0; i < blobs.length; i++) {
            const b = blobs[i];

            // scroll parallax: blob drifts relative to the page, strongest far from viewport centre
            const dy = (scrollCur + VH / 2 - b.y) * b.par;
            const dx = Math.sin(scrollCur / (VH * 1.3) + b.ph) * driftPx +
                       (reduceMotion ? 0 : Math.sin(t * b.ds + b.ph) * driftPx * 0.5);

            const screenY = b.y + dy - scrollCur;
            const near = screenY > -b.r * 1.6 - margin && screenY < VH + b.r * 1.6 + margin;
            if (!near && !force) { b.visible = false; continue; }
            b.visible = true;

            const rot = b.rot0 + t * b.rotSpd + scrollCur * 0.02;
            b.el.style.transform = `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg)`;

            if (!reduceMotion || force) {
                b.path.setAttribute('d', shapePath(b, t));
                // gradient focus wanders too
                b.grad.setAttribute('fx', f(0.5 + 0.16 * Math.sin(t * 0.21 + b.ph)));
                b.grad.setAttribute('fy', f(0.5 + 0.16 * Math.cos(t * 0.17 + b.p1[0])));
            }
        }
    }

    function startTicker() {
        if (tickerOn) return;
        tickerOn = true;
        if (window.gsap && gsap.ticker) {
            gsap.ticker.add(tick);                 // shares the loop with ScrollTrigger / Lenis
        } else {
            const loop = (ms) => { tick(ms / 1000); requestAnimationFrame(loop); };
            requestAnimationFrame(loop);
        }
    }

    /* ---------------- init / resize ---------------- */
    function init() {
        if (root) return;
        root = document.createElement('div');
        root.className = 'bg-blobs';
        root.setAttribute('aria-hidden', 'true');
        document.body.insertBefore(root, document.body.firstChild);

        build();
        startTicker();

        // rebuild when the page size changes (images, fonts, pin-spacers, resize)
        let lastW = root.clientWidth, lastH = root.clientHeight;
        ro = new ResizeObserver(() => {
            const w = root.clientWidth, h = root.clientHeight;
            if (Math.abs(w - lastW) < 2 && Math.abs(h - lastH) < VH * 0.05) return;
            lastW = w; lastH = h;
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(build, 300);
        });
        ro.observe(root);
        window.addEventListener('load', () => setTimeout(build, 200));
    }

    window.BgBlobs = {
        rebuild: build,
        destroy() {
            if (window.gsap && gsap.ticker) gsap.ticker.remove(tick);
            ro && ro.disconnect();
            root && root.remove();
            root = null; blobs = []; tickerOn = false;
        }
    };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
>>>>>>> 2e16d0feea62a34ef9b709579cd6abc3ab1d4bc2
})();