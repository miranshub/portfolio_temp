<<<<<<< HEAD
let projDescBtns = document.querySelectorAll('.proj-desc-btn');
projDescBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        let projDesc = btn.closest('.project').querySelector('.proj-desc');
        projDesc.classList.toggle('proj-desc-full');
        if (projDesc.classList.contains('proj-desc-full')) {
            btn.textContent = 'Show Less';
        } else {
            btn.textContent = 'Show More';
        }
    });
});


let projDemSwiper = new Swiper('.proj-d-swiper', {
    direction: 'horizontal',
    loop: true,
    grabCursor: true,
    // rewind: true,
    slidesPerView: 1,
    slidesPerGroup: 1,
    // spaceBetween: 20,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    autoplay: {
        delay: 1500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
    }
});


// document.addEventListener("DOMContentLoaded", () => {
//     const projects = document.querySelectorAll(".project");
//     const projectsArray = Array.from(projects);
//     const hiddenProjects = document.querySelectorAll(".project");
//     const wrapper = document.getElementById("projects-wrapper");
//     const btn = document.getElementById("load-more-projects-btn");
//     const hideBtn = document.getElementById("hide-projects-btn");

//     const columns = getColumnsCount();

//     let rowCount = 0; // Initially showing 1 row
//     let visibleCount = columns;

//     function getColumnsCount() {
//         const project = wrapper.querySelector(".project:not(.d-none)");
//         if (!project) return 1;

//         const wrapperWidth = wrapper.clientWidth;
//         const projectStyle = window.getComputedStyle(project);
//         const projectWidth = project.offsetWidth + parseFloat(projectStyle.marginLeft) + parseFloat(projectStyle.marginRight);

//         return Math.floor(wrapperWidth / projectWidth);
//     }

//     function showNextRow() {
//         if (rowCount * columns >= projects.length) return;

//         const toShow = (projectsArray).slice(rowCount * columns, rowCount * columns + columns);

//         rowCount++;
//         const itemsToShow = columns * rowCount;


//         toShow.forEach((proj) => {
//             // if (index < itemsToShow) {
//                 proj.classList.add("js-hidden");
//             proj.classList.remove("d-none");
//             // }
//         });

//         visibleCount = rowCount * columns;
//         btn.classList.remove("disabled");
//         if (rowCount * columns >= projects.length) {
//             btn.classList.add("disabled");
//         }
//         hideBtn.classList.remove("disabled");


//         gsap.to(toShow, {
//             scale: 1,
//             y: 0,
//             opacity: 1,
//             duration: .5,
//             stagger: .2,

//             onComplete: () => {
//                 toShow.forEach(elem => elem.classList.remove("js-hidden"));
//             },
//             scrollTrigger: {
//                 trigger: toShow[0],
//                 start: ` 90%`,
//                 // end: ` 50%`,
//                 // markers: true
//             }
//         })

//         // const tl = gsap.timeline();



//         // toShow.forEach((proj) => {
//         //     tl.from(proj, {
//         //         y: 100,
//         //         opacity: 0,
//         //         duration: .5
//         //     })
//         // })

//     }

//     function hideRow() {
//         if (rowCount == 1) return;
//         rowCount--;
//         itemsToShow = columns * rowCount;

//         projects.forEach((proj, index) => {
//             if (index >= itemsToShow) {
//                 if (!proj.classList.contains("d-none")) {
//                     proj.classList.add("d-none");
//                 }
//             }
//         })

//         btn.classList.remove("disabled");
//         if (rowCount == 1) {
//             hideBtn.classList.add("disabled");
//             return;
//         }
//     }

//     showNextRow();
//     hideBtn.classList.add("disabled");

//     // Initially show first row
//     // showNextRow();

//     btn.addEventListener("click", showNextRow);

//     hideBtn.addEventListener("click", hideRow);





//     const collapseAll = () => {
//         projects.forEach((p) => {
//             if (p.classList.contains("span-2")) {
//                 p.classList.remove("span-2");
//             }
//             if (p.classList.contains("col-end")) {
//                 p.classList.remove("col-end");
//             }
//             p.removeAttribute("style");
//         })
//     }

//     projects.forEach((project, idx) => {
//         project.addEventListener("click", () => {
//             collapseAll();
//             if (!project.classList.contains("span-2")) {
//                 if ((idx + 1) % columns == 0) {
//                     // project.classList.add("col-end");
//                     let thisRow = Math.floor((idx + 1) / columns);
//                     project.style.gridRowStart = thisRow;
//                     project.style.gridRowEnd = thisRow + 2;
//                     project.classList.add("col-end");
//                 }
//                 project.classList.add("span-2");
//             }
//         })
//     })

//     wrapper.addEventListener("click", (e) => {
//         if (e.target.closest(".project")) return;
//         collapseAll();
//     })


//     const projImgs = document.querySelectorAll(".project-imgs");
//     projImgs.forEach((projImg) => {
//         if (projImg.children.length > 1) {
//             projImg.classList.add("h-scroll");
//             projImg.setAttribute("data-lenis-prevent", "");
//         }
//     })

// });
=======
let projDescBtns = document.querySelectorAll('.proj-desc-btn');
projDescBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        let projDesc = btn.closest('.project').querySelector('.proj-desc');
        projDesc.classList.toggle('proj-desc-full');
        if (projDesc.classList.contains('proj-desc-full')) {
            btn.textContent = 'Show Less';
        } else {
            btn.textContent = 'Show More';
        }
    });
});


let projDemSwiper = new Swiper('.proj-d-swiper', {
    direction: 'horizontal',
    loop: true,
    grabCursor: true,
    // rewind: true,
    slidesPerView: 1,
    slidesPerGroup: 1,
    // spaceBetween: 20,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    autoplay: {
        delay: 1500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
    }
});


// document.addEventListener("DOMContentLoaded", () => {
//     const projects = document.querySelectorAll(".project");
//     const projectsArray = Array.from(projects);
//     const hiddenProjects = document.querySelectorAll(".project");
//     const wrapper = document.getElementById("projects-wrapper");
//     const btn = document.getElementById("load-more-projects-btn");
//     const hideBtn = document.getElementById("hide-projects-btn");

//     const columns = getColumnsCount();

//     let rowCount = 0; // Initially showing 1 row
//     let visibleCount = columns;

//     function getColumnsCount() {
//         const project = wrapper.querySelector(".project:not(.d-none)");
//         if (!project) return 1;

//         const wrapperWidth = wrapper.clientWidth;
//         const projectStyle = window.getComputedStyle(project);
//         const projectWidth = project.offsetWidth + parseFloat(projectStyle.marginLeft) + parseFloat(projectStyle.marginRight);

//         return Math.floor(wrapperWidth / projectWidth);
//     }

//     function showNextRow() {
//         if (rowCount * columns >= projects.length) return;

//         const toShow = (projectsArray).slice(rowCount * columns, rowCount * columns + columns);

//         rowCount++;
//         const itemsToShow = columns * rowCount;


//         toShow.forEach((proj) => {
//             // if (index < itemsToShow) {
//                 proj.classList.add("js-hidden");
//             proj.classList.remove("d-none");
//             // }
//         });

//         visibleCount = rowCount * columns;
//         btn.classList.remove("disabled");
//         if (rowCount * columns >= projects.length) {
//             btn.classList.add("disabled");
//         }
//         hideBtn.classList.remove("disabled");


//         gsap.to(toShow, {
//             scale: 1,
//             y: 0,
//             opacity: 1,
//             duration: .5,
//             stagger: .2,

//             onComplete: () => {
//                 toShow.forEach(elem => elem.classList.remove("js-hidden"));
//             },
//             scrollTrigger: {
//                 trigger: toShow[0],
//                 start: ` 90%`,
//                 // end: ` 50%`,
//                 // markers: true
//             }
//         })

//         // const tl = gsap.timeline();



//         // toShow.forEach((proj) => {
//         //     tl.from(proj, {
//         //         y: 100,
//         //         opacity: 0,
//         //         duration: .5
//         //     })
//         // })

//     }

//     function hideRow() {
//         if (rowCount == 1) return;
//         rowCount--;
//         itemsToShow = columns * rowCount;

//         projects.forEach((proj, index) => {
//             if (index >= itemsToShow) {
//                 if (!proj.classList.contains("d-none")) {
//                     proj.classList.add("d-none");
//                 }
//             }
//         })

//         btn.classList.remove("disabled");
//         if (rowCount == 1) {
//             hideBtn.classList.add("disabled");
//             return;
//         }
//     }

//     showNextRow();
//     hideBtn.classList.add("disabled");

//     // Initially show first row
//     // showNextRow();

//     btn.addEventListener("click", showNextRow);

//     hideBtn.addEventListener("click", hideRow);





//     const collapseAll = () => {
//         projects.forEach((p) => {
//             if (p.classList.contains("span-2")) {
//                 p.classList.remove("span-2");
//             }
//             if (p.classList.contains("col-end")) {
//                 p.classList.remove("col-end");
//             }
//             p.removeAttribute("style");
//         })
//     }

//     projects.forEach((project, idx) => {
//         project.addEventListener("click", () => {
//             collapseAll();
//             if (!project.classList.contains("span-2")) {
//                 if ((idx + 1) % columns == 0) {
//                     // project.classList.add("col-end");
//                     let thisRow = Math.floor((idx + 1) / columns);
//                     project.style.gridRowStart = thisRow;
//                     project.style.gridRowEnd = thisRow + 2;
//                     project.classList.add("col-end");
//                 }
//                 project.classList.add("span-2");
//             }
//         })
//     })

//     wrapper.addEventListener("click", (e) => {
//         if (e.target.closest(".project")) return;
//         collapseAll();
//     })


//     const projImgs = document.querySelectorAll(".project-imgs");
//     projImgs.forEach((projImg) => {
//         if (projImg.children.length > 1) {
//             projImg.classList.add("h-scroll");
//             projImg.setAttribute("data-lenis-prevent", "");
//         }
//     })

// });
>>>>>>> 2e16d0feea62a34ef9b709579cd6abc3ab1d4bc2
