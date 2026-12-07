<<<<<<< HEAD
const menuBtn = document.getElementById("menu-btn");
const themeBtns = document.querySelectorAll(".theme-btn");
const header = document.querySelector("header");

let hide = true;

menuBtn.addEventListener("mouseup", () => {
    if (hide) {
        header.classList.remove("hide-menu");
    } else {
        header.classList.add("hide-menu");
    }
    hide = !hide;
});

document.addEventListener("mousedown", (e) => {
    if (!e.target.closest("header") && !e.target.closest(".btns") && !hide) {
        header.classList.add("hide-menu");
        hide = true;
    }
})

themeBtns.forEach((themeBtn) => {
    themeBtn.addEventListener("click", () => {
        console.log("c");
        if (document.documentElement.classList.contains("dark")) {
            document.documentElement.classList.remove("dark");
            document.documentElement.removeAttribute("class");
        } else {
            document.documentElement.classList.add("dark");
        }
    })
})
// Ensure CSS native smooth scrolling is OFF (Lenis handles it)
// document.documentElement.style.scrollBehavior = 'auto';

// Event delegation on the header:
const headerEl = document.querySelector('header');

headerEl.addEventListener('click', (e) => {
    const link = e.target.closest('a.nav-link[href^="#"]'); // only .nav-link with hash href
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href || href === '#') return; // ignore empty/top links

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();

    // optional: account for fixed header height
    const fixedHeader = document.querySelector('header');
    const offset = fixedHeader ? -fixedHeader.offsetHeight : 0;

    lenis.scrollTo(target, {
        // offset,          // shift up by header height if needed
        duration: 1.1,
        easing: (t) => 1 - Math.pow(1 - t, 3) // easeOutCubic
    });
});


const homeBtns = document.querySelectorAll('.to-home-btn');
homeBtns.forEach(homeBtn => {
    homeBtn.addEventListener('click', (e) => {
        e.preventDefault(); // stop native anchor jump
        lenis.scrollTo(0, {
            duration: 1.1,
            easing: (t) => 1 - Math.pow(1 - t, 3) // easeOutCubic
        });
    });
});






const toHomeBtn = document.querySelector("#to-home-fixed-btn");

if (toHomeBtn) {
    gsap.set(toHomeBtn, { autoAlpha: 0, y: 20 });

    ScrollTrigger.create({
        trigger: "#hero",
        start: "bottom 30%",   // hero's bottom edge reaches 30% from the top of the screen
        end: "max",            // stays active to the very end of the page
        onToggle: (self) => {
            toHomeBtn.classList.toggle("is-visible", self.isActive);
            gsap.to(toHomeBtn, {
                autoAlpha: self.isActive ? 1 : 0,
                y: self.isActive ? 0 : 20,
                duration: 0.35,
                ease: "power2.out",
                overwrite: true
            });
        }
    });

    // Scroll back to top (uses Lenis if you've exposed it as `lenis`)
    toHomeBtn.addEventListener("click", () => {
        console.log("tohombtn")
        if (window.lenis) window.lenis.scrollTo(0, { duration: 1.2 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.body.addEventListener('mousedown', () => {
    })
=======
const menuBtn = document.getElementById("menu-btn");
const themeBtns = document.querySelectorAll(".theme-btn");
const header = document.querySelector("header");

let hide = true;

menuBtn.addEventListener("mouseup", () => {
    if (hide) {
        header.classList.remove("hide-menu");
    } else {
        header.classList.add("hide-menu");
    }
    hide = !hide;
});

document.addEventListener("mousedown", (e) => {
    if (!e.target.closest("header") && !e.target.closest(".btns") && !hide) {
        header.classList.add("hide-menu");
        hide = true;
    }
})

themeBtns.forEach((themeBtn) => {
    themeBtn.addEventListener("click", () => {
        console.log("c");
        if (document.documentElement.classList.contains("dark")) {
            document.documentElement.classList.remove("dark");
            document.documentElement.removeAttribute("class");
        } else {
            document.documentElement.classList.add("dark");
        }
    })
})
// Ensure CSS native smooth scrolling is OFF (Lenis handles it)
// document.documentElement.style.scrollBehavior = 'auto';

// Event delegation on the header:
const headerEl = document.querySelector('header');

headerEl.addEventListener('click', (e) => {
    const link = e.target.closest('a.nav-link[href^="#"]'); // only .nav-link with hash href
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href || href === '#') return; // ignore empty/top links

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();

    // optional: account for fixed header height
    const fixedHeader = document.querySelector('header');
    const offset = fixedHeader ? -fixedHeader.offsetHeight : 0;

    lenis.scrollTo(target, {
        // offset,          // shift up by header height if needed
        duration: 1.1,
        easing: (t) => 1 - Math.pow(1 - t, 3) // easeOutCubic
    });
});


const homeBtns = document.querySelectorAll('.to-home-btn');
homeBtns.forEach(homeBtn => {
    homeBtn.addEventListener('click', (e) => {
        e.preventDefault(); // stop native anchor jump
        lenis.scrollTo(0, {
            duration: 1.1,
            easing: (t) => 1 - Math.pow(1 - t, 3) // easeOutCubic
        });
    });
});






const toHomeBtn = document.querySelector("#to-home-fixed-btn");

if (toHomeBtn) {
    gsap.set(toHomeBtn, { autoAlpha: 0, y: 20 });

    ScrollTrigger.create({
        trigger: "#hero",
        start: "bottom 30%",   // hero's bottom edge reaches 30% from the top of the screen
        end: "max",            // stays active to the very end of the page
        onToggle: (self) => {
            toHomeBtn.classList.toggle("is-visible", self.isActive);
            gsap.to(toHomeBtn, {
                autoAlpha: self.isActive ? 1 : 0,
                y: self.isActive ? 0 : 20,
                duration: 0.35,
                ease: "power2.out",
                overwrite: true
            });
        }
    });

    // Scroll back to top (uses Lenis if you've exposed it as `lenis`)
    toHomeBtn.addEventListener("click", () => {
        console.log("tohombtn")
        if (window.lenis) window.lenis.scrollTo(0, { duration: 1.2 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.body.addEventListener('mousedown', () => {
    })
>>>>>>> 2e16d0feea62a34ef9b709579cd6abc3ab1d4bc2
}