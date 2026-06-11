/* ==============================
   LENIS SMOOTH SCROLL
============================== */

const lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

/* ==============================
   GSAP REGISTER
============================== */

gsap.registerPlugin(ScrollTrigger);

/* ==============================
   HERO ANIMATION
============================== */

gsap.from(".badge", {
    y: -40,
    opacity: 0,
    duration: 1
});

gsap.from(".hero h1", {
    y: 100,
    opacity: 0,
    duration: 1.2,
    delay: .2
});

gsap.from(".hero p", {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: .5
});

gsap.from(".hero-buttons", {
    y: 40,
    opacity: 0,
    duration: 1,
    delay: .8
});

/* ==============================
   SECTION REVEAL
============================== */

gsap.utils.toArray(
    gsap.utils.toArray(`
.timeline-item,
.project-card,
.skills-grid div,
.arch-card,
.stat-card
`).forEach(item => {

        gsap.from(item, {

            y: 80,
            opacity: 0,

            duration: 1,

            scrollTrigger: {
                trigger: item,
                start: "top 85%"
            }

        });

    }));

/* ==============================
   STAGGER PROJECTS
============================== */

gsap.from(".project-card", {

    scrollTrigger: {
        trigger: "#projects"
    },

    opacity: 0,
    y: 100,

    stagger: .2,
    duration: 1

});

/* ==============================
   NAVBAR SCROLL EFFECT
============================== */

window.addEventListener("scroll", () => {

    const navbar =
        document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.background =
            "rgba(8,11,16,.95)";

        navbar.style.backdropFilter =
            "blur(25px)";

    } else {

        navbar.style.background =
            "rgba(8,11,16,.85)";
    }

});

/* ==============================
   COMMAND PALETTE
============================== */

const palette =
    document.getElementById("palette");

document.addEventListener(
    "keydown",
    (e) => {

        if (
            e.ctrlKey &&
            e.key === "k"
        ) {

            e.preventDefault();

            palette.classList.toggle(
                "hidden"
            );

        }

        if (
            e.key === "Escape"
        ) {

            palette.classList.add(
                "hidden"
            );

        }

    }
);

/* ==============================
   ACTIVE NAVIGATION
============================== */

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(
        ".navbar a"
    );

window.addEventListener(
    "scroll",
    () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop;

            if (
                pageYOffset >=
                sectionTop - 200
            ) {

                current =
                    section.getAttribute(
                        "id"
                    );

            }

        });

        navLinks.forEach(link => {

            link.classList.remove(
                "active"
            );

            if (
                link.href.includes(
                    current
                )
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

    }
);

/* ==============================
   MOUSE GLOW EFFECT
============================== */

const glow =
    document.createElement("div");

glow.classList.add(
    "mouse-glow"
);

document.body.appendChild(
    glow
);

document.addEventListener(
    "mousemove",
    e => {

        glow.style.left =
            e.clientX + "px";

        glow.style.top =
            e.clientY + "px";

    }
);

/* ==============================
   TYPEWRITER EFFECT
============================== */

const roles = [

    "Senior Android Engineer",
    "Jetpack Compose Expert",
    "Performance Optimizer",
    "Clean Architecture Advocate",
    "OTT Streaming Specialist"

];

let roleIndex = 0;

let charIndex = 0;

const roleElement =
    document.getElementById(
        "typewriter"
    );

function typeRole() {

    if (!roleElement) return;

    roleElement.textContent =
        roles[roleIndex]
            .substring(
                0,
                charIndex++
            );

    if (
        charIndex >
        roles[roleIndex].length
    ) {

        setTimeout(() => {

            charIndex = 0;

            roleIndex++;

            if (
                roleIndex >=
                roles.length
            ) {

                roleIndex = 0;

            }

        }, 1500);

    }

}

setInterval(
    typeRole,
    120
);

/* ==============================
   PARALLAX HERO GLOW
============================== */

document.addEventListener(
    "mousemove",
    (e) => {

        const x =
            e.clientX / window.innerWidth;

        const y =
            e.clientY / window.innerHeight;

        gsap.to(
            "body::before",
            {
                x: x * 30,
                y: y * 30
            }
        );

    }
);

tsParticles.load("particles-js", {
    particles: {
        number: {
            value: 50
        },
        color: {
            value: "#00ffc8"
        },
        links: {
            enable: true,
            distance: 150,
            color: "#00ffc8",
            opacity: .2
        },
        move: {
            enable: true,
            speed: 1
        }
    }
});

const cursor =
    document.querySelector(
        ".cursor"
    );

document.addEventListener(
    "mousemove",
    e => {

        cursor.style.left =
            e.clientX + "px";

        cursor.style.top =
            e.clientY + "px";

    });

const hamburger =
    document.querySelector(".hamburger");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

const modal =
    document.getElementById("projectModal");

document
    .querySelectorAll(".project-card")
    .forEach(card => {

        card.addEventListener("click", () => {

            modal.style.display = "block";

            document
                .getElementById("modalTitle")
                .innerText =
                card.dataset.title;

            document
                .getElementById("modalDescription")
                .innerText =
                card.dataset.description;

        });

    });

document
    .querySelector(".close-modal")
    .onclick = () => {

        modal.style.display = "none";

    };

emailjs.init("1m_hADnhvfU-s7CYq");

document
    .getElementById("contact-form")
    .addEventListener("submit", function (e) {

        e.preventDefault();

        const submitBtn =
            document.querySelector(".submit-btn");

        submitBtn.disabled = true;
        submitBtn.innerText = "Sending...";

        const templateParams = {
            user_name: this.user_name.value,
            user_email: this.user_email.value,
            message: this.message.value
        };

        emailjs.send(
            "YOUR_SERVICE_ID",
            "YOUR_TEMPLATE_ID",
            templateParams
        )
            .then(() => {

                alert("Message Sent Successfully!");

                this.reset();

                submitBtn.disabled = false;
                submitBtn.innerText = "Send Message";

            })
            .catch((error) => {

                console.error(error);

                alert("Failed to send message.");

                submitBtn.disabled = false;
                submitBtn.innerText = "Send Message";
            });

    });