<<<<<<< HEAD
/* =========================================================
   hero.js  (Typed.js + #hero-name intro + soft hover loop)
   Needs GSAP, ScrollTrigger and Typed.js loaded before this file.
   ========================================================= */

/* ---------- Typed.js (unchanged) ---------- */
let heroDescs = ["Data Engineer", "MERN Stack Developer", "Agentic AI Solutions"];

var typed = new Typed('#hero-desc', {
    strings: heroDescs,
    smartBackspace: true,
    typeSpeed: 50,
    startDelay: 500,
    backDelay: 1000,
    backSpeed: 15,
    shuffle: false,
    loop: true,
    onStringTyped: () => {
        ScrollTrigger.refresh();
    }
});

/* ---------- #hero-name : intro drop + hover loop ---------- */
(() => {
    'use strict';

    const CFG = {
        targetId: 'hero-name',
        charClass: 'hero-char',

        // intro drop (your values)
        duration: 1,
        step: 0.25,
        fromOpacity: 0,
        toOpacity: 1,
        ease: 'power1.out',

        // hover: soft looping bob while the pointer stays on the name
        hover: {
            reach: [6, 20],      // random yPercent each letter swings out to (even letters up, odd down)
            rest: [0, 5],        // random yPercent each letter swings back to (same side, near baseline)
            time: [0.25, 0.7],   // random seconds per leg -> every letter has its own speed
            eases: ['sine.inOut', 'power1.inOut', 'power2.inOut'],
            settle: 0.4          // seconds to glide back to rest on mouse-leave
        }
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let host = null, original = '';
    let busy = false;            // true during the intro
    let spans = null;            // exists only while hovering / settling
    let settleTween = null;
    let looping = false, gen = 0;   // hover loop on/off + session counter

    /* ---------- split / restore ---------- */
    function split() {
        const frag = document.createDocumentFragment();
        const list = Array.from(original).map((ch, i) => {
            const s = document.createElement('span');
            s.id = `${CFG.targetId}-char-${i}`;
            s.className = CFG.charClass;
            s.textContent = ch;
            s.setAttribute('aria-hidden', 'true');
            s.style.cssText =
                'display:inline-block;margin:0;padding:0;white-space:pre;will-change:transform,opacity;';
            frag.appendChild(s);
            return s;
        });
        host.setAttribute('aria-label', original);
        host.textContent = '';
        host.appendChild(frag);
        return list;
    }

    function restore() {
        host.textContent = original;
        host.removeAttribute('aria-label');
        spans = null;
        settleTween = null;
        looping = false;
    }

    /* ---------- intro drop (runs once) ---------- */
    function intro() {
        busy = true;
        const list = split();
        const total = list.length;
        // centre letters first, outer letters last (as in your version)
        const delays = list.map((_, i) => Math.max(i, total - 1 - i) * CFG.step);

        gsap.fromTo(
            list,
            { yPercent: -150, opacity: CFG.fromOpacity },
            {
                yPercent: 0,
                opacity: CFG.toOpacity,
                duration: CFG.duration,
                ease: CFG.ease,
                delay: (i) => delays[i],
                onComplete() {
                    restore();
                    busy = false;
                }
            }
        );
    }

    /* ---------- hover: soft loop until the pointer leaves ---------- */
    function hoverStart(e) {
        if (busy || reduceMotion || (e && e.pointerType === 'touch')) return;

        if (settleTween) { settleTween.kill(); settleTween = null; }   // re-entered while settling
        if (!spans) spans = split();
        looping = true;
        const session = ++gen;                              // stale chains from older hovers stop themselves

        const h = CFG.hover;
        const rnd = (r) => r[0] + Math.random() * (r[1] - r[0]);

        // Each letter runs its own endless chain of random legs (random distance,
        // speed and ease). Even letters (m, r, n) always stay on the upward side,
        // odd letters (i, a) on the downward side -> opposite directions, vertical only.
        spans.forEach((el, i) => {
            const dir = i % 2 === 0 ? -1 : 1;
            let out = true;

            const leg = () => {
                if (!looping || session !== gen) return;
                const target = dir * (out ? rnd(h.reach) : rnd(h.rest));
                out = !out;
                gsap.to(el, {
                    yPercent: target,
                    duration: rnd(h.time),
                    ease: h.eases[Math.floor(Math.random() * h.eases.length)],
                    overwrite: 'auto',
                    onComplete: leg
                });
            };
            gsap.delayedCall(Math.random() * 0.25, leg);   // random start offset
        });
    }

    function hoverEnd() {
        if (!spans) return;
        looping = false;
        gen++;                          // invalidates any pending random legs
        gsap.killTweensOf(spans);

        settleTween = gsap.to(spans, {
            yPercent: 0,
            duration: CFG.hover.settle,
            ease: 'power2.out',
            overwrite: 'auto',
            onComplete: restore
        });
    }

    /* ---------- init ---------- */
    function run() {
        host = document.getElementById(CFG.targetId);
        if (!host || !window.gsap) return;
        if (host.dataset.dropped === 'true') return;       // first load only
        host.dataset.dropped = 'true';

        original = host.textContent;
        if (!original) return;

        hoverStart();
        
        host.addEventListener('pointerenter', hoverStart);
        host.addEventListener('pointerleave', hoverEnd);
        intro();
      }
      
      function start() {
        const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
        ready.then(run);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
=======
/* =========================================================
   hero.js  (Typed.js + #hero-name intro + soft hover loop)
   Needs GSAP, ScrollTrigger and Typed.js loaded before this file.
   ========================================================= */

/* ---------- Typed.js (unchanged) ---------- */
let heroDescs = ["Data Engineer", "MERN Stack Developer", "Agentic AI Solutions"];

var typed = new Typed('#hero-desc', {
    strings: heroDescs,
    smartBackspace: true,
    typeSpeed: 50,
    startDelay: 500,
    backDelay: 1000,
    backSpeed: 15,
    shuffle: false,
    loop: true,
    onStringTyped: () => {
        ScrollTrigger.refresh();
    }
});

/* ---------- #hero-name : intro drop + hover loop ---------- */
(() => {
    'use strict';

    const CFG = {
        targetId: 'hero-name',
        charClass: 'hero-char',

        // intro drop (your values)
        duration: 1,
        step: 0.25,
        fromOpacity: 0,
        toOpacity: 1,
        ease: 'power1.out',

        // hover: soft looping bob while the pointer stays on the name
        hover: {
            reach: [6, 20],      // random yPercent each letter swings out to (even letters up, odd down)
            rest: [0, 5],        // random yPercent each letter swings back to (same side, near baseline)
            time: [0.25, 0.7],   // random seconds per leg -> every letter has its own speed
            eases: ['sine.inOut', 'power1.inOut', 'power2.inOut'],
            settle: 0.4          // seconds to glide back to rest on mouse-leave
        }
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let host = null, original = '';
    let busy = false;            // true during the intro
    let spans = null;            // exists only while hovering / settling
    let settleTween = null;
    let looping = false, gen = 0;   // hover loop on/off + session counter

    /* ---------- split / restore ---------- */
    function split() {
        const frag = document.createDocumentFragment();
        const list = Array.from(original).map((ch, i) => {
            const s = document.createElement('span');
            s.id = `${CFG.targetId}-char-${i}`;
            s.className = CFG.charClass;
            s.textContent = ch;
            s.setAttribute('aria-hidden', 'true');
            s.style.cssText =
                'display:inline-block;margin:0;padding:0;white-space:pre;will-change:transform,opacity;';
            frag.appendChild(s);
            return s;
        });
        host.setAttribute('aria-label', original);
        host.textContent = '';
        host.appendChild(frag);
        return list;
    }

    function restore() {
        host.textContent = original;
        host.removeAttribute('aria-label');
        spans = null;
        settleTween = null;
        looping = false;
    }

    /* ---------- intro drop (runs once) ---------- */
    function intro() {
        busy = true;
        const list = split();
        const total = list.length;
        // centre letters first, outer letters last (as in your version)
        const delays = list.map((_, i) => Math.max(i, total - 1 - i) * CFG.step);

        gsap.fromTo(
            list,
            { yPercent: -150, opacity: CFG.fromOpacity },
            {
                yPercent: 0,
                opacity: CFG.toOpacity,
                duration: CFG.duration,
                ease: CFG.ease,
                delay: (i) => delays[i],
                onComplete() {
                    restore();
                    busy = false;
                }
            }
        );
    }

    /* ---------- hover: soft loop until the pointer leaves ---------- */
    function hoverStart(e) {
        if (busy || reduceMotion || (e && e.pointerType === 'touch')) return;

        if (settleTween) { settleTween.kill(); settleTween = null; }   // re-entered while settling
        if (!spans) spans = split();
        looping = true;
        const session = ++gen;                              // stale chains from older hovers stop themselves

        const h = CFG.hover;
        const rnd = (r) => r[0] + Math.random() * (r[1] - r[0]);

        // Each letter runs its own endless chain of random legs (random distance,
        // speed and ease). Even letters (m, r, n) always stay on the upward side,
        // odd letters (i, a) on the downward side -> opposite directions, vertical only.
        spans.forEach((el, i) => {
            const dir = i % 2 === 0 ? -1 : 1;
            let out = true;

            const leg = () => {
                if (!looping || session !== gen) return;
                const target = dir * (out ? rnd(h.reach) : rnd(h.rest));
                out = !out;
                gsap.to(el, {
                    yPercent: target,
                    duration: rnd(h.time),
                    ease: h.eases[Math.floor(Math.random() * h.eases.length)],
                    overwrite: 'auto',
                    onComplete: leg
                });
            };
            gsap.delayedCall(Math.random() * 0.25, leg);   // random start offset
        });
    }

    function hoverEnd() {
        if (!spans) return;
        looping = false;
        gen++;                          // invalidates any pending random legs
        gsap.killTweensOf(spans);

        settleTween = gsap.to(spans, {
            yPercent: 0,
            duration: CFG.hover.settle,
            ease: 'power2.out',
            overwrite: 'auto',
            onComplete: restore
        });
    }

    /* ---------- init ---------- */
    function run() {
        host = document.getElementById(CFG.targetId);
        if (!host || !window.gsap) return;
        if (host.dataset.dropped === 'true') return;       // first load only
        host.dataset.dropped = 'true';

        original = host.textContent;
        if (!original) return;

        hoverStart();
        
        host.addEventListener('pointerenter', hoverStart);
        host.addEventListener('pointerleave', hoverEnd);
        intro();
      }
      
      function start() {
        const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
        ready.then(run);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
>>>>>>> 2e16d0feea62a34ef9b709579cd6abc3ab1d4bc2
})();