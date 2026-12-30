(function () {
    emailjs.init({
        publicKey: "8fSIbm6qh3Nht9678",
    });
})();

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const button = contactForm.querySelector(".send-btn");
        const originalText = button.textContent;

        button.textContent = "SENDING...";
        button.disabled = true;

        emailjs.sendForm(
            "service_2yp8jzf",
            "template_odrbpys",
            contactForm
        )
        .then(() => {
            alert("Message sent successfully! Thank you ♡");
            contactForm.reset();
        })
        .catch((error) => {
            console.error("Email error:", error);
            alert("Oops! Message failed to send. Please try again.");
        })
        .finally(() => {
            button.textContent = originalText;
            button.disabled = false;
        });
    });
}

// ARTWORK LIGHTBOX

const lightbox = document.getElementById("artworkLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

const artworkImages = document.querySelectorAll(
    ".graphic-grid .work-card img, .typography-grid .work-card img"
);

// Open artwork
artworkImages.forEach(function (image) {
    image.addEventListener("click", function () {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

// Close artwork
function closeLightbox() {
    lightbox.classList.remove("active");
    lightboxImage.src = "";
    document.body.style.overflow = "";
}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Close with Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeLightbox();
    }
});