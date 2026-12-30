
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

// Modal automatically create

const certificateModal = document.createElement("div");

certificateModal.className = "certificate-modal";

certificateModal.innerHTML = `
    <div class="modal-content">
        <button class="close-modal" aria-label="Close">&times;</button>
        <img src="" alt="Certificate Preview">
    </div>
`;

document.body.appendChild(certificateModal);

const certificateImage =
    certificateModal.querySelector("img");

const closeModal =
    certificateModal.querySelector(".close-modal");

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

// Add your actual EmailJS credentials here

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
