let heroDescs = ["Electronics and Instrumentation Engineer", "Software Developer", "MERN Stack Developer", "Machine Learning Enthusiast"];

let heroDescBox = document.getElementById("hero-desc");

var typed = new Typed('#hero-desc', {
      strings: heroDescs,
      smartBackspace: true,
      typeSpeed: 50,
      startDelay: 500,
      backDelay: 1000,
      backSpeed: 15,
      shuffle: false,
      loop: true,
      onStringTyped: () => {
        ScrollTrigger.refresh();
      }
    });
