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
