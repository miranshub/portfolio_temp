document.addEventListener("DOMContentLoaded", () => {
    const achievements = document.querySelectorAll(".achievement");
    const achievementsArray = Array.from(achievements);
    const wrapper = document.getElementById("achievements-wrapper");
    const btn = document.getElementById("load-more-achievements-btn");
    const hideBtn = document.getElementById("hide-achievements-btn");

    const columns = getColumnsCount();

    let rowCount = 0; // Initially showing 1 row
    let visibleCount = columns;

    function getColumnsCount() {
        const achievement = wrapper.querySelector(".achievement:not(.d-none)");
        if (!achievement) return 1;

        const wrapperWidth = wrapper.clientWidth;
        const achievementStyle = window.getComputedStyle(achievement);
        const achievementWidth = achievement.offsetWidth + parseFloat(achievementStyle.marginLeft) + parseFloat(achievementStyle.marginRight);

        return Math.floor(wrapperWidth / achievementWidth);
    }

    function showNextRow() {
        if (rowCount * columns >= achievements.length) return;
        
        const toShow = (achievementsArray).slice(rowCount * columns, rowCount * columns + columns);
        // console.log("achv nxt");

        // console.log(toShow);

        rowCount++;
        const itemsToShow = columns * rowCount;

        toShow.forEach((achv) => {
            // if (index < itemsToShow) {
            achv.classList.add("js-hidden");
            achv.classList.remove("d-none");
            // }
        });

        visibleCount = Math.min(rowCount * columns, achievements.length);
        if (rowCount * columns >= achievements.length) {
            btn.classList.add("disabled");
        }
        hideBtn.classList.remove("disabled");


        gsap.to(toShow, {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: .5,
            stagger: .2,

            onComplete: () => {
                toShow.forEach(elem => elem.classList.remove("js-hidden"));
            },
            scrollTrigger: {
                trigger: toShow[0],
                start: ` 90%`,
                // end: ` 50%`,
                // markers: true
            }
        })
    }

    function hideRow() {
        if (rowCount == 1) return;
        rowCount--;
        itemsToShow = columns * rowCount;

        achievements.forEach((achv, index) => {
            if (index >= itemsToShow) {
                if (!achv.classList.contains("d-none")) {
                    achv.classList.add("d-none");
                }
            }
        })

        if (rowCount == 1) {
            hideBtn.classList.add("disabled");
            return;
        }
        btn.classList.remove("disabled");
    }

    showNextRow();
    hideBtn.classList.add("disabled");

    btn.addEventListener("click", showNextRow);
    hideBtn.addEventListener("click", hideRow);




    const collapseAll = () => {
        achievements.forEach((a) => {
            if (a.classList.contains("span-2")) {
                a.classList.remove("span-2");
            }
            if (a.classList.contains("col-end")) {
                a.classList.remove("col-end");
            }
            a.removeAttribute("style");
        })
    }

    achievements.forEach((achievement, idx) => {
        achievement.addEventListener("click", () => {
            collapseAll();
            if (!achievement.classList.contains("span-2")) {
                if ((idx + 1) % columns == 0) {
                    // achievement.classList.add("col-end");
                    let thisRow = Math.floor((idx + 1) / columns);
                    achievement.style.gridRowStart = thisRow;
                    achievement.style.gridRowEnd = thisRow + 2;
                    achievement.classList.add("col-end");
                }
                achievement.classList.add("span-2");
            }
        })
    })

    wrapper.addEventListener("click", (e) => {
        if (e.target.closest(".achievement")) return;
        collapseAll();
    })


    const achvImgs = document.querySelectorAll(".achievement-imgs");
    achvImgs.forEach((achvImg) => {
        if (achvImg.children.length > 1) {
            achvImg.classList.add("h-scroll");
            achvImg.setAttribute("data-lenis-prevent", "");
        }
    })


});
