<<<<<<< HEAD
document.addEventListener("DOMContentLoaded", () => {

    const links = document.querySelectorAll(".link");
    links.forEach((link) => {
        link.addEventListener("mouseup", (e) => {
            if (link.getAttribute("new") == "false" && e.button === 0) {
                window.open(link.getAttribute("link"), "_self");
            } else if (e.button == 2) {
                return;
            } else {
                window.open(link.getAttribute("link"), "_blank");
            }
        })
    })





    const t1 = gsap.timeline();
    const t2 = gsap.timeline();
    const t3 = gsap.timeline({
        scrollTrigger: {
            trigger: "#connect-to-me-wrapper",
            start: "top 50%",
            end: "top -60%",
            // markers: true
        }
    });

    t1.from("#me", {
        opacity: 0,
        y: 50,
        duration: .5,
    })

    t1.from(".gsap-1", {
        opacity: 0,
        y: 50,
        duration: .5,
        stagger: .2
    })

    t2.from("#hero", {
        opacity: 0,
        duration: 1
    })
    t2.from("#cv-btn", {
        opacity: 0,
        y: 50,
        duration: .5
    })
    t2.from("#hero .social-media-icon", {
        opacity: 0,
        y: 50,
        duration: .5,
        stagger: .2
    })

    gsap.from("#skills-wrapper li", {
        opacity: 0,
        y: 100,
        duration: .5,
        stagger: .2,

        scrollTrigger: {
            trigger: "#skills-wrapper",
            start: "top 90%",
            // end: "top 50%",
            // scrub: 2,
            // markers: true
        }
    })

    let langs = document.querySelectorAll("#languages-wrapper .language");
    langs.forEach((lang, idx) => {
        if (idx % 2) {
            lang.classList.add("lang-gsap-1");
        } else {
            lang.classList.add("lang-gsap-2");
        }
    })

    gsap.from("#languages-wrapper .lang-gsap-1", {
        scale: 0.8,
        opacity: 0,
        y: -50,
        duration: .5,
        stagger: .1,

        scrollTrigger: {
            trigger: "#languages-wrapper",
            start: "top 80%",
            end: "top 70%",
            scrub: 2,
            // markers: true
        }
    })
    gsap.from("#languages-wrapper .lang-gsap-2", {
        scale: 0.8,
        opacity: 0,
        y: 50,
        duration: .5,
        stagger: .1,

        scrollTrigger: {
            trigger: "#languages-wrapper",
            start: "top 80%",
            end: "top 70%",
            scrub: 2,
            // markers: true
        }
    })


    let spSkills = document.querySelectorAll("#special-skills-wrapper .special-skill");
    spSkills.forEach((spSkill, idx) => {
        if (idx % 2) {
            spSkill.classList.add("spSkill-gsap-1");
        } else {
            spSkill.classList.add("spSkill-gsap-2");
        }
    })

    gsap.from("#special-skills-wrapper .spSkill-gsap-1", {
        scale: 0.8,
        opacity: 0,
        y: -50,
        duration: .5,
        stagger: .1,

        scrollTrigger: {
            trigger: "#special-skills-wrapper",
            start: "top 80%",
            end: "top 70%",
            scrub: 2,
            // markers: true
        }
    })
    gsap.from("#special-skills-wrapper .spSkill-gsap-2", {
        scale: 0.8,
        opacity: 0,
        y: 50,
        duration: .5,
        stagger: .2,

        scrollTrigger: {
            trigger: "#special-skills-wrapper",
            start: "top 80%",
            end: "top 70%",
            scrub: 2,
            // markers: true
        }
    })

    let streaks = document.querySelectorAll("#streaks-wrapper .streak");
    streaks.forEach((streak, idx) => {
        if (idx % 2) {
            streak.classList.add("streak-gsap-1");
        } else {
            streak.classList.add("streak-gsap-2");
        }
    })

    gsap.from("#streaks-wrapper .streak-gsap-1", {
        scale: 0.8,
        opacity: 0,
        y: -50,
        duration: .5,
        stagger: .1,

        scrollTrigger: {
            trigger: "#streaks-wrapper",
            start: "top 80%",
            end: "top 70%",
            scrub: 2,
            // markers: true
        }
    })
    gsap.from("#streaks-wrapper .streak-gsap-2", {
        scale: 0.8,
        opacity: 0,
        y: 50,
        duration: .5,
        stagger: .2,

        scrollTrigger: {
            trigger: "#streaks-wrapper",
            start: "top 80%",
            end: "top 70%",
            scrub: 2,
            // markers: true
        }
    })



    document.querySelectorAll(".timeline-event").forEach((el) => {
        ScrollTrigger.create({
            trigger: el,
            start: "top 70%", // fires when the element enters 80% of viewport
            once: true, // run only once
            onEnter: () => {
                typer(el); // call your function
                gsap.fromTo(
                    el.querySelector("p"),
                    { opacity: 0 },
                    { opacity: 1, delay: 1, duration: 1, ease: "power2.out" }
                );
            },
        });
    });


    gsap.from("#timeline-wrapper .timeline-event", {
        opacity: 0,
        duration: .5,
        stagger: .3,
        scrollTrigger: {
            trigger: "#timeline",
            start: "top 50%",
            end: "top -80%",
            scrub: 2,
            // markers: true
        }
    })

    t3.from("#connect-to-me-method", {
        opacity: 0,
        y: 50,
        duration: .25,
        stagger: .2,
    })
    t3.from("#connect-to-me-method-languages .language", {
        opacity: 0,
        y: 20,
        duration: .15,
        stagger: .1,
    })
    t3.from("#connect-to-me-wrapper .social-media-icon", {
        opacity: 0,
        y: 20,
        duration: .15,
        stagger: .1,
    })

    // const totalScroll = document.body.scrollHeight - window.innerHeight;
    // gsap.set(".v-line-meter", {
    //     yPercent: -100
    // })
    gsap.set(".v-line-meter", {
        yPercent: -100 // start hidden (off the top)
    });

    gsap.to(".v-line-meter", {
        yPercent: 0, // move to full view
        ease: "none",
        scrollTrigger: {
            trigger: "#timeline",     // Replace with specific section selector if needed
            start: "top 10%",
            end: "bottom 70%",
            scrub: true
            // markers: true           // Remove in production
        }
    });

    document.querySelectorAll(".section").forEach((section, idx) => {
        // console.log(section);
        gsap.from(section, {
            trigger: section,
            // opacity: 0,
            // y: 50,
            scrollTrigger: {
                trigger: section,
                start: "top 50%",
                end: "bottom 50%",
                onEnter: () => setActiveLink(idx),
                // onComplete: () => console.log("leave"),
                onEnterBack: () => setActiveLink(idx),
                onLeaveBack: () => setActiveLink(-1),
                scrub: true
                // markers: true
            }
        })
    })

    // gsap.from(".project", {
    //     y: 50,
    //     opacity: 0,
    //     duration: .5,
    //     stagger: .2,
    //     scrollTrigger: {
    //         trigger: "#projects",
    //         start: "top 60%",
    //         // end: "top 50%",
    //         // scrub: 2,
    //         // markers: true
    //     }
    // })



})



const navLinks = document.querySelectorAll(".nav-link");

function setActiveLink(index) {
    // console.log(index);
    navLinks.forEach(link => link.classList.remove("active"));
    navLinks[index].classList.add("active");
}







// Initialize Lenis
const lenis = new Lenis({
    gestureTarget: document.querySelector('[data-lenis-container]') || window,
    autoRaf: true,
    duration: 1.5
});



function typer(el) {
    if (el.getAttribute('typed')) return; // prevent re-typing

    let elx = el.querySelector("h4");

    let html = elx.innerHTML;
    elx.innerHTML = ""; // clear it first
    elx.setAttribute('typed', 'true'); // mark as typed
    new Typed(elx, {
        strings: [html],
        typeSpeed: 5,
        showCursor: false,
        contentType: 'html', // important if spans are inside
        onStringTyped: () => {
            ScrollTrigger.refresh();
        }
    });
}
=======
document.addEventListener("DOMContentLoaded", () => {

    const links = document.querySelectorAll(".link");
    links.forEach((link) => {
        link.addEventListener("mouseup", (e) => {
            if (link.getAttribute("new") == "false" && e.button === 0) {
                window.open(link.getAttribute("link"), "_self");
            } else if (e.button == 2) {
                return;
            } else {
                window.open(link.getAttribute("link"), "_blank");
            }
        })
    })





    const t1 = gsap.timeline();
    const t2 = gsap.timeline();
    const t3 = gsap.timeline({
        scrollTrigger: {
            trigger: "#connect-to-me-wrapper",
            start: "top 50%",
            end: "top -60%",
            // markers: true
        }
    });

    t1.from("#me", {
        opacity: 0,
        y: 50,
        duration: .5,
    })

    t1.from(".gsap-1", {
        opacity: 0,
        y: 50,
        duration: .5,
        stagger: .2
    })

    t2.from("#hero", {
        opacity: 0,
        duration: 1
    })
    t2.from("#cv-btn", {
        opacity: 0,
        y: 50,
        duration: .5
    })
    t2.from("#hero .social-media-icon", {
        opacity: 0,
        y: 50,
        duration: .5,
        stagger: .2
    })

    gsap.from("#skills-wrapper li", {
        opacity: 0,
        y: 100,
        duration: .5,
        stagger: .2,

        scrollTrigger: {
            trigger: "#skills-wrapper",
            start: "top 90%",
            // end: "top 50%",
            // scrub: 2,
            // markers: true
        }
    })

    let langs = document.querySelectorAll("#languages-wrapper .language");
    langs.forEach((lang, idx) => {
        if (idx % 2) {
            lang.classList.add("lang-gsap-1");
        } else {
            lang.classList.add("lang-gsap-2");
        }
    })

    gsap.from("#languages-wrapper .lang-gsap-1", {
        scale: 0.8,
        opacity: 0,
        y: -50,
        duration: .5,
        stagger: .1,

        scrollTrigger: {
            trigger: "#languages-wrapper",
            start: "top 80%",
            end: "top 70%",
            scrub: 2,
            // markers: true
        }
    })
    gsap.from("#languages-wrapper .lang-gsap-2", {
        scale: 0.8,
        opacity: 0,
        y: 50,
        duration: .5,
        stagger: .1,

        scrollTrigger: {
            trigger: "#languages-wrapper",
            start: "top 80%",
            end: "top 70%",
            scrub: 2,
            // markers: true
        }
    })


    let spSkills = document.querySelectorAll("#special-skills-wrapper .special-skill");
    spSkills.forEach((spSkill, idx) => {
        if (idx % 2) {
            spSkill.classList.add("spSkill-gsap-1");
        } else {
            spSkill.classList.add("spSkill-gsap-2");
        }
    })

    gsap.from("#special-skills-wrapper .spSkill-gsap-1", {
        scale: 0.8,
        opacity: 0,
        y: -50,
        duration: .5,
        stagger: .1,

        scrollTrigger: {
            trigger: "#special-skills-wrapper",
            start: "top 80%",
            end: "top 70%",
            scrub: 2,
            // markers: true
        }
    })
    gsap.from("#special-skills-wrapper .spSkill-gsap-2", {
        scale: 0.8,
        opacity: 0,
        y: 50,
        duration: .5,
        stagger: .2,

        scrollTrigger: {
            trigger: "#special-skills-wrapper",
            start: "top 80%",
            end: "top 70%",
            scrub: 2,
            // markers: true
        }
    })

    let streaks = document.querySelectorAll("#streaks-wrapper .streak");
    streaks.forEach((streak, idx) => {
        if (idx % 2) {
            streak.classList.add("streak-gsap-1");
        } else {
            streak.classList.add("streak-gsap-2");
        }
    })

    gsap.from("#streaks-wrapper .streak-gsap-1", {
        scale: 0.8,
        opacity: 0,
        y: -50,
        duration: .5,
        stagger: .1,

        scrollTrigger: {
            trigger: "#streaks-wrapper",
            start: "top 80%",
            end: "top 70%",
            scrub: 2,
            // markers: true
        }
    })
    gsap.from("#streaks-wrapper .streak-gsap-2", {
        scale: 0.8,
        opacity: 0,
        y: 50,
        duration: .5,
        stagger: .2,

        scrollTrigger: {
            trigger: "#streaks-wrapper",
            start: "top 80%",
            end: "top 70%",
            scrub: 2,
            // markers: true
        }
    })



    document.querySelectorAll(".timeline-event").forEach((el) => {
        ScrollTrigger.create({
            trigger: el,
            start: "top 70%", // fires when the element enters 80% of viewport
            once: true, // run only once
            onEnter: () => {
                typer(el); // call your function
                gsap.fromTo(
                    el.querySelector("p"),
                    { opacity: 0 },
                    { opacity: 1, delay: 1, duration: 1, ease: "power2.out" }
                );
            },
        });
    });


    gsap.from("#timeline-wrapper .timeline-event", {
        opacity: 0,
        duration: .5,
        stagger: .3,
        scrollTrigger: {
            trigger: "#timeline",
            start: "top 50%",
            end: "top -80%",
            scrub: 2,
            // markers: true
        }
    })

    t3.from("#connect-to-me-method", {
        opacity: 0,
        y: 50,
        duration: .25,
        stagger: .2,
    })
    t3.from("#connect-to-me-method-languages .language", {
        opacity: 0,
        y: 20,
        duration: .15,
        stagger: .1,
    })
    t3.from("#connect-to-me-wrapper .social-media-icon", {
        opacity: 0,
        y: 20,
        duration: .15,
        stagger: .1,
    })

    // const totalScroll = document.body.scrollHeight - window.innerHeight;
    // gsap.set(".v-line-meter", {
    //     yPercent: -100
    // })
    gsap.set(".v-line-meter", {
        yPercent: -100 // start hidden (off the top)
    });

    gsap.to(".v-line-meter", {
        yPercent: 0, // move to full view
        ease: "none",
        scrollTrigger: {
            trigger: "#timeline",     // Replace with specific section selector if needed
            start: "top 10%",
            end: "bottom 70%",
            scrub: true
            // markers: true           // Remove in production
        }
    });

    document.querySelectorAll(".section").forEach((section, idx) => {
        // console.log(section);
        gsap.from(section, {
            trigger: section,
            // opacity: 0,
            // y: 50,
            scrollTrigger: {
                trigger: section,
                start: "top 50%",
                end: "bottom 50%",
                onEnter: () => setActiveLink(idx),
                // onComplete: () => console.log("leave"),
                onEnterBack: () => setActiveLink(idx),
                onLeaveBack: () => setActiveLink(-1),
                scrub: true
                // markers: true
            }
        })
    })

    // gsap.from(".project", {
    //     y: 50,
    //     opacity: 0,
    //     duration: .5,
    //     stagger: .2,
    //     scrollTrigger: {
    //         trigger: "#projects",
    //         start: "top 60%",
    //         // end: "top 50%",
    //         // scrub: 2,
    //         // markers: true
    //     }
    // })



})



const navLinks = document.querySelectorAll(".nav-link");

function setActiveLink(index) {
    // console.log(index);
    navLinks.forEach(link => link.classList.remove("active"));
    navLinks[index].classList.add("active");
}







// Initialize Lenis
const lenis = new Lenis({
    gestureTarget: document.querySelector('[data-lenis-container]') || window,
    autoRaf: true,
    duration: 1.5
});



function typer(el) {
    if (el.getAttribute('typed')) return; // prevent re-typing

    let elx = el.querySelector("h4");

    let html = elx.innerHTML;
    elx.innerHTML = ""; // clear it first
    elx.setAttribute('typed', 'true'); // mark as typed
    new Typed(elx, {
        strings: [html],
        typeSpeed: 5,
        showCursor: false,
        contentType: 'html', // important if spans are inside
        onStringTyped: () => {
            ScrollTrigger.refresh();
        }
    });
}
>>>>>>> 2e16d0feea62a34ef9b709579cd6abc3ab1d4bc2
