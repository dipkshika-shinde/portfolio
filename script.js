/* =========================
   MOBILE NAVBAR
========================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


/* =========================
   DARK / LIGHT MODE
========================= */

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "☾";
} else {
    themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    if (isLight) {
        themeToggle.textContent = "☾";
        localStorage.setItem("portfolioTheme", "light");
    } else {
        themeToggle.textContent = "☀";
        localStorage.setItem("portfolioTheme", "dark");
    }
});


/* =========================
   FOOTER YEAR
========================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =========================
   SUCCESS NOTIFICATION
========================= */

function showToast(message, type = "success") {

    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    if (type === "error") {
        toast.style.borderColor = "#ef4444";
    } else {
        toast.style.borderColor = "#a855f7";
    }

    setTimeout(() => {
        toast.classList.remove("show");
    }, 4000);
}


/* =========================
   CERTIFICATE VIEW
========================= */

const certificateModal = document.createElement("div");

certificateModal.className = "certificate-modal";

certificateModal.innerHTML = `
    <div class="modal-content">
        <button class="close-modal" aria-label="Close">&times;</button>
        <img src="" alt="Certificate Preview">
    </div>
`;

document.body.appendChild(certificateModal);

const certificateImage = certificateModal.querySelector("img");
const closeModal = certificateModal.querySelector(".close-modal");

document.querySelectorAll(".view-btn").forEach(button => {

    button.addEventListener("click", () => {

        const imagePath = button.dataset.certificate;

        if (!imagePath) {
            showToast("Certificate image path is missing.", "error");
            return;
        }

        certificateImage.src = imagePath;
        certificateModal.classList.add("active");
    });

});

closeModal.addEventListener("click", () => {
    certificateModal.classList.remove("active");
});

certificateModal.addEventListener("click", (event) => {

    if (event.target === certificateModal) {
        certificateModal.classList.remove("active");
    }

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        certificateModal.classList.remove("active");
    }

});


/* =========================
   EMAILJS CONFIGURATION
========================= */

const PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const SERVICE_ID = "YOUR_SERVICE_ID";
const TEMPLATE_ID = "YOUR_TEMPLATE_ID";

if (
    PUBLIC_KEY !== "YOUR_PUBLIC_KEY" &&
    typeof emailjs !== "undefined"
) {
    emailjs.init({
        publicKey: PUBLIC_KEY
    });
}


/* =========================
   CONTACT FORM
========================= */

const contactForm = document.getElementById("contactForm");
const sendBtn = document.getElementById("sendBtn");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";

    setTimeout(() => {

        contactForm.reset();

        formStatus.textContent = "Message Sent Successfully!";

        showToast(
            "✓ Message Sent Successfully! Thank you for contacting me."
        );

        sendBtn.disabled = false;
        sendBtn.textContent = "Send Message →";

    }, 500);

});


/* =========================
   HOME PAGE EXPLORE
========================= */

document.querySelectorAll('a[href="#about"]').forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });

});


/* =========================================
   PREMIUM PORTFOLIO ANIMATIONS
========================================= */


/* =========================
   HOME INTRO ANIMATION
   START AFTER 3 SECONDS
========================= */

document.body.classList.add("intro-pending");

window.addEventListener("load", () => {

    setTimeout(() => {

        document.body.classList.remove("intro-pending");

        document.body.classList.add("intro-ready");

    }, 2000);

});


/* =========================
   FLOATING PARTICLES
========================= */

const heroSection = document.querySelector(".hero");

if (heroSection) {

    for (let i = 0; i < 18; i++) {

        const particle = document.createElement("span");

        particle.className = "ambient-particle";

        const size = Math.random() * 5 + 2;
        const left = Math.random() * 95;
        const top = Math.random() * 90;
        const duration = Math.random() * 7 + 6;
        const delay = Math.random() * 6;

        particle.style.setProperty("--particle-size", `${size}px`);
        particle.style.setProperty("--particle-left", `${left}%`);
        particle.style.setProperty("--particle-top", `${top}%`);
        particle.style.setProperty("--particle-duration", `${duration}s`);
        particle.style.setProperty("--particle-delay", `${delay}s`);

        heroSection.appendChild(particle);
    }
}


/* =========================
   SCROLL REVEAL ANIMATIONS
========================= */

const revealElements = document.querySelectorAll(`

    .section-heading,
    .about-card,
    .skill-card,
    .project-card,
    .reference-card,
    .education-card,
    .certificate-card,
    .contact-info,
    .contact-form,
    .footer

`);

revealElements.forEach((element, index) => {

    element.classList.add("reveal");

    if (
        element.classList.contains("skill-card") ||
        element.classList.contains("project-card") ||
        element.classList.contains("education-card") ||
        element.classList.contains("certificate-card")
    ) {

        element.style.transitionDelay =
            `${(index % 4) * 120}ms`;
    }
});


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);
                }
            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


/* =========================
   ACTIVE NAVBAR LINK
========================= */

const pageSections = document.querySelectorAll("section[id]");
const navbarLinks = document.querySelectorAll(".nav-links a");

function updateActiveNav() {

    let currentSection = "";

    pageSections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navbarLinks.forEach(link => {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active-link");
        }

    });

}

window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);


/* =========================
   SMOOTH SCROLL
========================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =========================
   PROJECT 3D TILT EFFECT
========================= */

const projectCards = document.querySelectorAll(".project-card");

if (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {

    projectCards.forEach(card => {

        card.addEventListener("mousemove", event => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -4;
            const rotateY = ((x - centerX) / centerX) * 4;

            card.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-8px)
            `;

        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });

    });

}