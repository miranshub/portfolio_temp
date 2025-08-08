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
        if(document.documentElement.classList.contains("dark")) {
            document.documentElement.classList.remove("dark");
            document.documentElement.removeAttribute("class");
        } else {
            document.documentElement.classList.add("dark");
        }
    })
})