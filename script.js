const lenis = new Lenis({
    duration: 0.9,
    smoothWheel: true,
    smoothTouch: true
});

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

gsap.registerPlugin(ScrollTrigger);

lenis.on("scroll", ScrollTrigger.update);

/* ==============================
   HERO ANIMATION
============================== */

gsap.from(".badge", {
    y: -25,
    opacity: 0,
    duration: 0.8
});

gsap.from(".hero h1", {
    y: 50,
    opacity: 0,
    duration: 0.9,
    delay: 0.15
});

gsap.from(".hero-description", {
    y: 24,
    opacity: 0,
    duration: 0.8,
    delay: 0.3
});

gsap.from(".hero-tags", {
    y: 18,
    opacity: 0,
    duration: 0.8,
    delay: 0.4
});

gsap.from(".hero-buttons", {
    y: 18,
    opacity: 0,
    duration: 0.8,
    delay: 0.5
});

/* ==============================
   SECTION REVEAL
============================== */

gsap.utils.toArray(
    ".timeline-item, .project-card, .skills-category, .highlight-card, .value-card"
).forEach((item) => {
    gsap.from(item, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
            trigger: item,
            start: "top 88%"
        }
    });
});

/* ==============================
   NAVBAR SCROLL EFFECT
============================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (!navbar) return;

    if (window.scrollY > 40) {
        navbar.style.background = "rgba(8, 11, 16, 0.92)";
        navbar.style.backdropFilter = "blur(18px)";
    } else {
        navbar.style.background = "rgba(8, 11, 16, 0.78)";
        navbar.style.backdropFilter = "blur(14px)";
    }
});

/* ==============================
   ACTIVE NAVIGATION
============================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 180) {
            current = section.getAttribute("id") || "";
        }
    });

    navLinks.forEach((link) => {
        const href = link.getAttribute("href") || "";
        link.classList.toggle("active", href === `#${current}`);
    });
});

/* ==============================
   MOBILE NAVIGATION
============================== */

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-links");

if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        hamburger.classList.toggle("active");
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            hamburger.classList.remove("active");
        });
    });
}