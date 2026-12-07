<<<<<<< HEAD
const timelineEvents = document.querySelectorAll(".timeline-event");
const circles = document.querySelectorAll(".timeline-event>.circle");


circles.forEach((circle, idx) => {
    circle.addEventListener("click", () => {
        if(timelineEvents[idx].classList.contains("hide-event")) {
            timelineEvents[idx].classList.remove("hide-event");
        } else {
            timelineEvents[idx].classList.add("hide-event");
        }
    })
})


timelineEvents.forEach((timelineEvent, idx) => {
    timelineEvent.addEventListener("click", (evt) => {
        if(evt.target.closest(".circle") || evt.target.closest(".arrow")) return;
        if(timelineEvents[idx].classList.contains("hide-event")) {
            timelineEvents[idx].classList.remove("hide-event");
        } else {
            timelineEvents[idx].classList.add("hide-event");
        }
    })
})

const hideAllEvent = () => {
    timelineEvents.forEach((timelineEvent) => {
        if (!timelineEvent.classList.contains("hide-event")) {
            timelineEvent.classList.add("hide-event");
        }
    })

}

document.getElementById("timeline-wrapper").addEventListener("click", (e) => {
    e.stopPropagation();
    if(e.target.closest(".timeline-event")) {
        // console.log("lop");
        return;
    }
    hideAllEvent();
=======
const timelineEvents = document.querySelectorAll(".timeline-event");
const circles = document.querySelectorAll(".timeline-event>.circle");


circles.forEach((circle, idx) => {
    circle.addEventListener("click", () => {
        if(timelineEvents[idx].classList.contains("hide-event")) {
            timelineEvents[idx].classList.remove("hide-event");
        } else {
            timelineEvents[idx].classList.add("hide-event");
        }
    })
})


timelineEvents.forEach((timelineEvent, idx) => {
    timelineEvent.addEventListener("click", (evt) => {
        if(evt.target.closest(".circle") || evt.target.closest(".arrow")) return;
        if(timelineEvents[idx].classList.contains("hide-event")) {
            timelineEvents[idx].classList.remove("hide-event");
        } else {
            timelineEvents[idx].classList.add("hide-event");
        }
    })
})

const hideAllEvent = () => {
    timelineEvents.forEach((timelineEvent) => {
        if (!timelineEvent.classList.contains("hide-event")) {
            timelineEvent.classList.add("hide-event");
        }
    })

}

document.getElementById("timeline-wrapper").addEventListener("click", (e) => {
    e.stopPropagation();
    if(e.target.closest(".timeline-event")) {
        // console.log("lop");
        return;
    }
    hideAllEvent();
>>>>>>> 2e16d0feea62a34ef9b709579cd6abc3ab1d4bc2
});