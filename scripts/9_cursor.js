<<<<<<< HEAD

(() => {
  "use strict";

  const initCustomCursor = () => {
    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    const label = document.getElementById("cursor-label");

    // Fail safely if the HTML or GSAP is unavailable.
    if (!dot || !ring || !label || !window.gsap) {
      return;
    }

    // Do not replace the native cursor on touch devices.
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    // Prevent duplicate initialization.
    if (document.body.classList.contains("custom-cursor-enabled")) {
      return;
    }

    document.body.classList.add("custom-cursor-enabled");

    const gsap = window.gsap;

    const state = {
      visible: false,
      hovering: false,
      pressed: false,
      target: null,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };

    const defaults = {
      dotSize: 7,
      ringSize: 36,
      hoverSize: 64,
      ringSpeed: 1,
    };

    // Set transform origins and initial positions.
    gsap.set([dot, ring], {
      x: state.x,
      y: state.y,
      xPercent: -50,
      yPercent: -50,
      scale: 1,
      force3D: true,
    });

    // The dot tracks the pointer quickly.
    const moveDotX = gsap.quickTo(dot, "x", {
      duration: 0.04,
      ease: "power2.out",
    });

    const moveDotY = gsap.quickTo(dot, "y", {
      duration: 0.04,
      ease: "power2.out",
    });

    // The ring follows with more noticeable inertia.
    const moveRingX = gsap.quickTo(ring, "x", {
      duration: defaults.ringSpeed,
      ease: "power3.out",
    });

    const moveRingY = gsap.quickTo(ring, "y", {
      duration: defaults.ringSpeed,
      ease: "power3.out",
    });

    // Fade in when the mouse enters the viewport.
    const showCursor = () => {
      if (state.visible) return;

      state.visible = true;

      gsap.to([dot, ring], {
        opacity: 1,
        duration: 0.2,
        overwrite: "auto",
      });
    };

    const hideCursor = () => {
      state.visible = false;

      gsap.to([dot, ring], {
        opacity: 0,
        duration: 0.2,
        overwrite: "auto",
      });
    };

    // Smoothly resize the outer circle.
    const resizeRing = (size, duration = 0.3) => {
      gsap.to(ring, {
        width: size,
        height: size,
        duration,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    // Optional hover labels:
    // data-cursor-text="VIEW", "OPEN", "DRAG", etc.
    const setLabel = (text) => {
      if (!text) {
        gsap.to(label, {
          opacity: 0,
          scale: 0.8,
          duration: 0.12,
          overwrite: "auto",
        });

        return;
      }

      label.textContent = text;

      gsap.to(label, {
        opacity: 1,
        scale: 1,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    // Interactive targets are configurable through HTML.
    const interactiveSelector = [
      "a[href]",
      "button",
      "*[link]",
      "h1",
      ".cursor-grow",
      ".timeline-event",
      "input[type='button']",
      "input[type='submit']",
      "[role='button']",
      "[data-cursor]",
      "label[for]",
    ].join(",");

    // Enter hover mode.
    const enterHover = (element) => {
      if (state.target === element && state.hovering) return;

      state.target = element;
      state.hovering = true;

      ring.classList.add("is-hovering");
      dot.classList.add("is-hovering");

      const customSize = Number(element.dataset.cursorSize);
      const size =
        Number.isFinite(customSize) && customSize > 0
          ? customSize
          : defaults.hoverSize;

      resizeRing(size);

      gsap.to(dot, {
        scale: 1.25,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.to(ring, {
        scale: 1.05,
        duration: 0.25,
        ease: "power2.out",
        overwrite: "auto",
      });

      setLabel(element.dataset.cursorText || "");
    };

    // Return to the default state.
    const leaveHover = () => {
      if (!state.hovering) return;

      state.target = null;
      state.hovering = false;

      ring.classList.remove("is-hovering");
      dot.classList.remove("is-hovering");

      resizeRing(defaults.ringSize);

      gsap.to([dot, ring], {
        scale: 1,
        duration: 0.25,
        ease: "power2.out",
        overwrite: "auto",
      });

      setLabel("");
    };

    // Pointer movement: no layout reads or DOM creation here.
    document.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;

      state.x = event.clientX;
      state.y = event.clientY;

      moveDotX(state.x);
      moveDotY(state.y);

      moveRingX(state.x);
      moveRingY(state.y);

      showCursor();
    });

    // Hide the cursor when leaving the browser viewport.
    document.addEventListener("pointerout", (event) => {
      if (!event.relatedTarget) {
        hideCursor();
      }
    });

    // Event delegation works for dynamically rendered content.
    document.addEventListener("pointerover", (event) => {
      if (event.pointerType !== "mouse") return;

      const target = event.target;

      if (!(target instanceof Element)) return;

      const element = target.closest(interactiveSelector);

      if (element) {
        enterHover(element);
      } else {
        leaveHover();
      }
    });

    // Click ripple animation.
    const createRipple = (x, y) => {
      const ripple = document.createElement("span");

      ripple.className = "cursor-ripple";
      ripple.setAttribute("aria-hidden", "true");

      document.body.appendChild(ripple);

      gsap.set(ripple, {
        x,
        y,
        xPercent: -50,
        yPercent: -50,
        scale: 0.4,
        opacity: 0.9,
      });

      gsap.to(ripple, {
        scale: 5,
        opacity: 0,
        duration: 0.55,
        ease: "power2.out",
        onComplete: () => ripple.remove(),
      });
    };

    document.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse") return;

      state.pressed = true;

      // Compress the cursor briefly.
      gsap.to(dot, {
        scale: 0.65,
        duration: 0.08,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.to(ring, {
        scale: 0.82,
        duration: 0.1,
        ease: "power2.out",
        overwrite: "auto",
      });

      createRipple(event.clientX, event.clientY);
    });

    const releaseCursor = () => {
      if (!state.pressed) return;

      state.pressed = false;

      gsap.to(dot, {
        scale: state.hovering ? 1.25 : 1,
        duration: 0.2,
        ease: "back.out(2)",
        overwrite: "auto",
      });

      gsap.to(ring, {
        scale: state.hovering ? 1.05 : 1,
        duration: 0.25,
        ease: "back.out(1.7)",
        overwrite: "auto",
      });
    };

    document.addEventListener("pointerup", releaseCursor);
    window.addEventListener("blur", releaseCursor);

    // Hide the custom cursor when the tab is inactive.
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        hideCursor();
        releaseCursor();
      }
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCustomCursor, {
      once: true,
    });
  } else {
    initCustomCursor();
  }
})();
=======

(() => {
  "use strict";

  const initCustomCursor = () => {
    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    const label = document.getElementById("cursor-label");

    // Fail safely if the HTML or GSAP is unavailable.
    if (!dot || !ring || !label || !window.gsap) {
      return;
    }

    // Do not replace the native cursor on touch devices.
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    // Prevent duplicate initialization.
    if (document.body.classList.contains("custom-cursor-enabled")) {
      return;
    }

    document.body.classList.add("custom-cursor-enabled");

    const gsap = window.gsap;

    const state = {
      visible: false,
      hovering: false,
      pressed: false,
      target: null,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };

    const defaults = {
      dotSize: 7,
      ringSize: 36,
      hoverSize: 64,
      ringSpeed: 1,
    };

    // Set transform origins and initial positions.
    gsap.set([dot, ring], {
      x: state.x,
      y: state.y,
      xPercent: -50,
      yPercent: -50,
      scale: 1,
      force3D: true,
    });

    // The dot tracks the pointer quickly.
    const moveDotX = gsap.quickTo(dot, "x", {
      duration: 0.04,
      ease: "power2.out",
    });

    const moveDotY = gsap.quickTo(dot, "y", {
      duration: 0.04,
      ease: "power2.out",
    });

    // The ring follows with more noticeable inertia.
    const moveRingX = gsap.quickTo(ring, "x", {
      duration: defaults.ringSpeed,
      ease: "power3.out",
    });

    const moveRingY = gsap.quickTo(ring, "y", {
      duration: defaults.ringSpeed,
      ease: "power3.out",
    });

    // Fade in when the mouse enters the viewport.
    const showCursor = () => {
      if (state.visible) return;

      state.visible = true;

      gsap.to([dot, ring], {
        opacity: 1,
        duration: 0.2,
        overwrite: "auto",
      });
    };

    const hideCursor = () => {
      state.visible = false;

      gsap.to([dot, ring], {
        opacity: 0,
        duration: 0.2,
        overwrite: "auto",
      });
    };

    // Smoothly resize the outer circle.
    const resizeRing = (size, duration = 0.3) => {
      gsap.to(ring, {
        width: size,
        height: size,
        duration,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    // Optional hover labels:
    // data-cursor-text="VIEW", "OPEN", "DRAG", etc.
    const setLabel = (text) => {
      if (!text) {
        gsap.to(label, {
          opacity: 0,
          scale: 0.8,
          duration: 0.12,
          overwrite: "auto",
        });

        return;
      }

      label.textContent = text;

      gsap.to(label, {
        opacity: 1,
        scale: 1,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    // Interactive targets are configurable through HTML.
    const interactiveSelector = [
      "a[href]",
      "button",
      "*[link]",
      "h1",
      ".cursor-grow",
      ".timeline-event",
      "input[type='button']",
      "input[type='submit']",
      "[role='button']",
      "[data-cursor]",
      "label[for]",
    ].join(",");

    // Enter hover mode.
    const enterHover = (element) => {
      if (state.target === element && state.hovering) return;

      state.target = element;
      state.hovering = true;

      ring.classList.add("is-hovering");
      dot.classList.add("is-hovering");

      const customSize = Number(element.dataset.cursorSize);
      const size =
        Number.isFinite(customSize) && customSize > 0
          ? customSize
          : defaults.hoverSize;

      resizeRing(size);

      gsap.to(dot, {
        scale: 1.25,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.to(ring, {
        scale: 1.05,
        duration: 0.25,
        ease: "power2.out",
        overwrite: "auto",
      });

      setLabel(element.dataset.cursorText || "");
    };

    // Return to the default state.
    const leaveHover = () => {
      if (!state.hovering) return;

      state.target = null;
      state.hovering = false;

      ring.classList.remove("is-hovering");
      dot.classList.remove("is-hovering");

      resizeRing(defaults.ringSize);

      gsap.to([dot, ring], {
        scale: 1,
        duration: 0.25,
        ease: "power2.out",
        overwrite: "auto",
      });

      setLabel("");
    };

    // Pointer movement: no layout reads or DOM creation here.
    document.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;

      state.x = event.clientX;
      state.y = event.clientY;

      moveDotX(state.x);
      moveDotY(state.y);

      moveRingX(state.x);
      moveRingY(state.y);

      showCursor();
    });

    // Hide the cursor when leaving the browser viewport.
    document.addEventListener("pointerout", (event) => {
      if (!event.relatedTarget) {
        hideCursor();
      }
    });

    // Event delegation works for dynamically rendered content.
    document.addEventListener("pointerover", (event) => {
      if (event.pointerType !== "mouse") return;

      const target = event.target;

      if (!(target instanceof Element)) return;

      const element = target.closest(interactiveSelector);

      if (element) {
        enterHover(element);
      } else {
        leaveHover();
      }
    });

    // Click ripple animation.
    const createRipple = (x, y) => {
      const ripple = document.createElement("span");

      ripple.className = "cursor-ripple";
      ripple.setAttribute("aria-hidden", "true");

      document.body.appendChild(ripple);

      gsap.set(ripple, {
        x,
        y,
        xPercent: -50,
        yPercent: -50,
        scale: 0.4,
        opacity: 0.9,
      });

      gsap.to(ripple, {
        scale: 5,
        opacity: 0,
        duration: 0.55,
        ease: "power2.out",
        onComplete: () => ripple.remove(),
      });
    };

    document.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse") return;

      state.pressed = true;

      // Compress the cursor briefly.
      gsap.to(dot, {
        scale: 0.65,
        duration: 0.08,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.to(ring, {
        scale: 0.82,
        duration: 0.1,
        ease: "power2.out",
        overwrite: "auto",
      });

      createRipple(event.clientX, event.clientY);
    });

    const releaseCursor = () => {
      if (!state.pressed) return;

      state.pressed = false;

      gsap.to(dot, {
        scale: state.hovering ? 1.25 : 1,
        duration: 0.2,
        ease: "back.out(2)",
        overwrite: "auto",
      });

      gsap.to(ring, {
        scale: state.hovering ? 1.05 : 1,
        duration: 0.25,
        ease: "back.out(1.7)",
        overwrite: "auto",
      });
    };

    document.addEventListener("pointerup", releaseCursor);
    window.addEventListener("blur", releaseCursor);

    // Hide the custom cursor when the tab is inactive.
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        hideCursor();
        releaseCursor();
      }
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCustomCursor, {
      once: true,
    });
  } else {
    initCustomCursor();
  }
})();
>>>>>>> 2e16d0feea62a34ef9b709579cd6abc3ab1d4bc2
