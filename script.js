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