<<<<<<< HEAD
const races = document.querySelector("#achievements-wrapper");
const race = document.querySelector(".achievement");

const getScrollAmount = () => {
  let raceWidth = races.scrollWidth; // total content width
  let racexWidth = race.scrollWidth; // total content width
  let viewportWidth = window.innerWidth;
  return raceWidth - viewportWidth + 200 + 3 * racexWidth; // how much we need to scroll horizontally
};

let tween = gsap.to(races, {
  x: () => -getScrollAmount(), // move wrapper to the left
  ease: "none",
  duration: 1 // duration is irrelevant because ScrollTrigger controls it
});

ScrollTrigger.create({
  trigger: "#achievements",
  start: "top 5%", // pin when section hits top
  end: () => "+=" + getScrollAmount(), // scroll distance equals horizontal scroll distance
  pin: true,
  scrub: true,
  animation: tween,
  invalidateOnRefresh: true,
//   markers: true
});
const achvSection = document.querySelector("#achievements");

let isDown = false;
let startX;
let startScrollY;

achvSection.addEventListener("mousedown", (e) => {
  isDown = true;
  achvSection.classList.add("grabbing");
  startX = e.pageX;
  startScrollY = window.scrollY;
  e.preventDefault(); // stop text selection
});

window.addEventListener("mouseup", () => {
  isDown = false;
  achvSection.classList.remove("grabbing");
});

window.addEventListener("mousemove", (e) => {
  if (!isDown) return;

  const dx = e.pageX - startX;
  // Convert horizontal drag into vertical scroll
  window.scrollTo({
    top: startScrollY - dx, // drag right -> scroll down
    behavior: "instant" // don't smooth here, it's direct control
  });
});

// assuming you already created Lenis instance as "lenis"
const nextBtn = document.getElementById("achv-next-sec");
const prevBtn = document.getElementById("achv-prev-sec");

[nextBtn, prevBtn].forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault(); // stop native anchor jump
    const target = document.querySelector(btn.getAttribute("href"));
    if (target) {
      lenis.scrollTo(target, {
        offset: 0,          // you can adjust if you want some spacing
        duration: 1.2,      // smooth scroll duration
        easing: (t) => t*t  // custom easing (optional)
      });
    }
  });
});

=======
const races = document.querySelector("#achievements-wrapper");
const race = document.querySelector(".achievement");

const getScrollAmount = () => {
  let raceWidth = races.scrollWidth; // total content width
  let racexWidth = race.scrollWidth; // total content width
  let viewportWidth = window.innerWidth;
  return raceWidth - viewportWidth + 200 + 3 * racexWidth; // how much we need to scroll horizontally
};

let tween = gsap.to(races, {
  x: () => -getScrollAmount(), // move wrapper to the left
  ease: "none",
  duration: 1 // duration is irrelevant because ScrollTrigger controls it
});

ScrollTrigger.create({
  trigger: "#achievements",
  start: "top 5%", // pin when section hits top
  end: () => "+=" + getScrollAmount(), // scroll distance equals horizontal scroll distance
  pin: true,
  scrub: true,
  animation: tween,
  invalidateOnRefresh: true,
//   markers: true
});
const achvSection = document.querySelector("#achievements");

let isDown = false;
let startX;
let startScrollY;

achvSection.addEventListener("mousedown", (e) => {
  isDown = true;
  achvSection.classList.add("grabbing");
  startX = e.pageX;
  startScrollY = window.scrollY;
  e.preventDefault(); // stop text selection
});

window.addEventListener("mouseup", () => {
  isDown = false;
  achvSection.classList.remove("grabbing");
});

window.addEventListener("mousemove", (e) => {
  if (!isDown) return;

  const dx = e.pageX - startX;
  // Convert horizontal drag into vertical scroll
  window.scrollTo({
    top: startScrollY - dx, // drag right -> scroll down
    behavior: "instant" // don't smooth here, it's direct control
  });
});

// assuming you already created Lenis instance as "lenis"
const nextBtn = document.getElementById("achv-next-sec");
const prevBtn = document.getElementById("achv-prev-sec");

[nextBtn, prevBtn].forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault(); // stop native anchor jump
    const target = document.querySelector(btn.getAttribute("href"));
    if (target) {
      lenis.scrollTo(target, {
        offset: 0,          // you can adjust if you want some spacing
        duration: 1.2,      // smooth scroll duration
        easing: (t) => t*t  // custom easing (optional)
      });
    }
  });
});

>>>>>>> 2e16d0feea62a34ef9b709579cd6abc3ab1d4bc2
