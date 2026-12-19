
gsap.registerPlugin(ScrollTrigger);

// SECTION LABELS
gsap.from(".section-label", {
    opacity: 0,
    x: -50,
    duration: 1,
    stagger: 0.2,
    scrollTrigger: {
        trigger: ".about-section",
        start: "top 80%"
    }
});

// ABOUT TITLE
gsap.from(".about-title", {
    opacity: 0,
    y: 100,
    duration: 1.2,
    ease: "power4.out",
    scrollTrigger: {
        trigger: ".about-title",
        start: "top 85%"
    }
});

// ABOUT TEXT
gsap.from(".about-text", {
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 0.3,
    scrollTrigger: {
        trigger: ".about-text",
        start: "top 85%"
    }
});

// SECTION HEADINGS
gsap.from(".section-title", {
    opacity: 0,
    y: 80,
    duration: 1,
    ease: "power3.out",
    stagger: 0.2,
    scrollTrigger: {
        trigger: ".skills-section",
        start: "top 80%"
    }
});

// SKILL CARDS
gsap.from(".skill-card", {
    opacity: 0,
    y: 80,
    scale: 0.9,
    duration: 0.8,
    stagger: 0.15,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".skills-grid",
        start: "top 85%"
    }
});

// PROJECT CARD
gsap.from(".project-card", {
    opacity: 0,
    y: 100,
    duration: 1.2,
    ease: "power4.out",
    scrollTrigger: {
        trigger: ".project-card",
        start: "top 85%"
    }
});

// CONTACT TITLE
gsap.from(".contact-title", {
    opacity: 0,
    y: 100,
    duration: 1.2,
    ease: "power4.out",
    scrollTrigger: {
        trigger: ".contact-title",
        start: "top 85%"
    }
});

/* HERO TEXT ENTRANCE ANIMATION */

gsap.from(".hero-content > *", {
    opacity: 0,
    y: 80,
    duration: 1.2,
    stagger: 0.25,
    ease: "power4.out",
    delay: 0.3
});

/* HERO HEADING ANIMATION */

gsap.from("#home h1 span", {
    opacity: 0,
    y: 120,
    duration: 1.4,
    stagger: 0.3,
    ease: "power4.out",
    delay: 0.5
});

/* ORBIT FLOAT ANIMATION */

gsap.to(".visual", {
    y: -20,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

/* ORBIT ROTATION */

gsap.to(".orbit3", {
    rotation: 360,
    duration: 35,
    repeat: -1,
    ease: "none"
});

/* CENTER LOGO GLOW */

gsap.to(".core", {
    boxShadow: "0 0 35px rgba(255, 106, 0, 0.5)",
    duration: 1.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});







/* CYBER ENERGY CURSOR */

const energyCursor = document.querySelector(".energy-cursor");
const energyTrail = document.querySelector(".energy-trail");
const energyRadar = document.querySelector(".energy-radar");
const energyPointer = document.querySelector(".energy-pointer");

if (energyCursor && energyTrail && window.gsap) {

    // SMOOTH CURSOR MOVEMENT
    window.addEventListener("mousemove", (e) => {

        gsap.to(energyCursor, {
            x: e.clientX,
            y: e.clientY,
            opacity: 1,
            duration: 0.12,
            ease: "power2.out"
        });

        gsap.to(energyTrail, {
            x: e.clientX + 12,
            y: e.clientY + 12,
            opacity: 1,
            duration: 0.35,
            ease: "power3.out"
        });

        document.body.classList.add("custom-cursor-ready");
    });

    // RADAR ROTATION
    gsap.to(energyRadar, {
        rotation: 360,
        duration: 3,
        repeat: -1,
        ease: "none"
    });

    // HOVER EFFECT
    const hoverTargets = document.querySelectorAll(
        "a, button, .skill-card, .project-card"
    );

    hoverTargets.forEach((target) => {

        target.addEventListener("mouseenter", () => {

            gsap.to(energyRadar, {
                scale: 1.8,
                duration: 0.3,
                ease: "power2.out"
            });

            gsap.to(energyPointer, {
                scale: 1.25,
                duration: 0.3,
                ease: "back.out(2)"
            });

            gsap.to(energyTrail, {
                scale: 1.8,
                boxShadow: "0 0 35px 12px rgba(255, 106, 0, 0.6)",
                duration: 0.3
            });
        });

        target.addEventListener("mouseleave", () => {

            gsap.to(energyRadar, {
                scale: 1,
                duration: 0.3
            });

            gsap.to(energyPointer, {
                scale: 1,
                duration: 0.3
            });

            gsap.to(energyTrail, {
                scale: 1,
                boxShadow: "0 0 25px 8px rgba(255, 106, 0, 0.35)",
                duration: 0.3
            });
        });
    });
}
/* MAGNETIC BUTTON EFFECT */

const magneticButtons = document.querySelectorAll("a, button");

magneticButtons.forEach((button) => {

    button.addEventListener("mousemove", (e) => {

        const rect = button.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(button, {
            x: x * 0.2,
            y: y * 0.2,
            duration: 0.3,
            ease: "power2.out"
        });

    });

    button.addEventListener("mouseleave", () => {

        gsap.to(button, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: "elastic.out(1, 0.3)"
        });

    });

});
/* SCROLL PROGRESS ANIMATION */

gsap.to(".scroll-progress", {
    width: "100%",
    ease: "none",
    scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3
    }
});

/* CINEMATIC AZ PRELOADER ANIMATION */

const preloader = document.querySelector(".preloader");
const loaderLogo = document.querySelector(".loader-logo");
const loaderRings = document.querySelectorAll(".loader-ring");
const loaderScan = document.querySelector(".loader-scan");
const loaderTitle = document.querySelector(".loader-title");
const loaderTrack = document.querySelector(".loader-progress-track");
const loaderFill = document.querySelector(".loader-progress-fill");
const loaderInfo = document.querySelector(".loader-progress-info");
const loaderBottom = document.querySelector(".loader-bottom");
const loaderNumber = document.querySelector(".loader-number");
const loaderStatus = document.querySelector(".loader-status");

if (preloader && window.gsap) {

    gsap.set([
        loaderLogo,
        loaderTitle,
        loaderTrack,
        loaderInfo,
        loaderBottom
    ], {
        opacity: 0
    });

    gsap.set(loaderLogo, {
        scale: 0.2,
        rotationX: 90,
        filter: "blur(20px)"
    });

    gsap.set(loaderRings, {
        scale: 0.2,
        opacity: 0,
        rotation: -180
    });

    const loader = { progress: 0 };

    const intro = gsap.timeline();

    intro
    .to(loaderRings, {
        scale: 1,
        opacity: 1,
        rotation: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "expo.out"
    })

    .to(loaderLogo, {
        scale: 1,
        rotationX: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 1.1,
        ease: "back.out(1.8)"
    }, "-=0.7")

    .to(loaderScan, {
        opacity: 1,
        y: 110,
        duration: 0.8,
        repeat: 1,
        yoyo: true,
        ease: "power2.inOut"
    }, "-=0.4")

    .to(loaderTitle, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out"
    }, "-=0.3")

    .to([
        loaderTrack,
        loaderInfo,
        loaderBottom
    ], {
        opacity: 1,
        duration: 0.6,
        stagger: 0.2
    }, "-=0.3")

    .to(loader, {
        progress: 100,
        duration: 2.2,
        ease: "power2.inOut",

        onUpdate: () => {
            const value = Math.floor(loader.progress);

            loaderFill.style.width = value + "%";

            loaderNumber.textContent =
                String(value).padStart(2, "0") + "%";

            if (value < 35) {
                loaderStatus.textContent = "INITIALIZING EXPERIENCE";
            } else if (value < 70) {
                loaderStatus.textContent = "LOADING INTERFACE";
            } else {
                loaderStatus.textContent = "SYSTEM READY";
            }
        }
    })

    .to(loaderLogo, {
        scale: 1.3,
        duration: 0.5,
        ease: "power3.in"
    })

    .to(loaderRings, {
        scale: 1.8,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: "power3.in"
    }, "<")

    .to(preloader, {
        opacity: 0,
        filter: "blur(15px)",
        duration: 1,
        ease: "power2.inOut",

        onComplete: () => {
            preloader.style.display = "none";
        }
    }, "-=0.2");
}

/* ========================================
   DEVELOPER ARSENAL ANIMATIONS
======================================== */

if (window.gsap && window.ScrollTrigger) {

    gsap.from(".arsenal-card", {
        opacity: 0,
        y: 80,
        scale: 0.96,
        duration: 1,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".arsenal-grid",
            start: "top 85%"
        }
    });

    gsap.from(".arsenal-learning", {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".arsenal-learning",
            start: "top 90%"
        }
    });

    gsap.to(".java-orbit-one", {
        rotation: 360,
        duration: 30,
        repeat: -1,
        ease: "none"
    });

    gsap.to(".java-orbit-two", {
        rotation: -360,
        duration: 40,
        repeat: -1,
        ease: "none"
    });
}
