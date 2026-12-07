<<<<<<< HEAD
const skills = document.querySelectorAll("#skills-wrapper li");

skills.forEach((skill) => {
    skill.addEventListener("click", () => {
        if (skill.classList.contains("show-skill")) {
            skill.removeAttribute("class");
        } else {
            skill.classList.add("show-skill");
        }
    })

    // const skillMeter = skill.querySelector(".skill-meter");
    // if(!skillMeter) return;
    
    // const skillMeterVal = skillMeter.getAttribute("val");
    // if(!skillMeterVal) {
    //     skillMeterVal = 0;
    // }
    
    // const skillMeterBefore = skillMeter.querySelector(".before");
    // if(!skillMeterBefore) return;

    // skillMeterBefore.style.width = `${skillMeterVal}%`;

})

const hideAllSkills = () => {
    skills.forEach((skill) => {
        if (skill.classList.contains("show-skill")) {
            skill.removeAttribute("class");
        }
    })

}

document.getElementById("skills-wrapper").addEventListener("click", (e) => {
    e.stopPropagation();
    if(e.target.closest("li")) return;
    hideAllSkills();
});
=======
const skills = document.querySelectorAll("#skills-wrapper li");

skills.forEach((skill) => {
    skill.addEventListener("click", () => {
        if (skill.classList.contains("show-skill")) {
            skill.removeAttribute("class");
        } else {
            skill.classList.add("show-skill");
        }
    })

    // const skillMeter = skill.querySelector(".skill-meter");
    // if(!skillMeter) return;
    
    // const skillMeterVal = skillMeter.getAttribute("val");
    // if(!skillMeterVal) {
    //     skillMeterVal = 0;
    // }
    
    // const skillMeterBefore = skillMeter.querySelector(".before");
    // if(!skillMeterBefore) return;

    // skillMeterBefore.style.width = `${skillMeterVal}%`;

})

const hideAllSkills = () => {
    skills.forEach((skill) => {
        if (skill.classList.contains("show-skill")) {
            skill.removeAttribute("class");
        }
    })

}

document.getElementById("skills-wrapper").addEventListener("click", (e) => {
    e.stopPropagation();
    if(e.target.closest("li")) return;
    hideAllSkills();
});
>>>>>>> 2e16d0feea62a34ef9b709579cd6abc3ab1d4bc2
