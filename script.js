
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("portfolioContactForm");

    const submitButton = document.getElementById("contactSubmitBtn");

    const formStatus = document.getElementById("contactFormStatus");

    const messageInput = document.getElementById("contactMessage");

    const charCount = document.getElementById("contactCharCount");


    if (!contactForm) {
        return;
    }


    // ================= CHARACTER COUNTER =================

    messageInput.addEventListener("input", function () {

        charCount.textContent = messageInput.value.length;

    });


    // ================= STATUS MESSAGE =================

    function showStatus(message, type) {

        formStatus.textContent = message;

        formStatus.className = "contact-form-status " + type;

    }


    // ================= FORM SUBMISSION =================

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();


        // Check whether Formspree is configured

        if (contactForm.action.includes("YOUR_FORM_ID")) {

            showStatus(
                "The contact form is not configured yet. Please contact me directly by email.",
                "error"
            );

            return;

        }


        const name = document.getElementById("contactName").value.trim();

        const message = messageInput.value.trim();


        // Validate empty fields

        if (!name || !message) {

            showStatus(
                "Please enter your name and message.",
                "error"
            );

            return;

        }


        // Loading state

        submitButton.disabled = true;

        submitButton.innerHTML = `
            <i class="fa-solid fa-spinner fa-spin"></i>
            Sending Message...
        `;

        formStatus.textContent = "";

        formStatus.className = "contact-form-status";


        try {

            const formData = new FormData(contactForm);

            formData.set("name", name);

            formData.set("message", message);


            const response = await fetch(contactForm.action, {

                method: "POST",

                body: formData,

                headers: {
                    "Accept": "application/json"
                }

            });


            if (response.ok) {

                showStatus(
                    "Thank you! Your message has been submitted successfully. I will get back to you soon.",
                    "success"
                );

                contactForm.reset();

                charCount.textContent = "0";

            } else {

                showStatus(
                    "Unable to send your message. Please try again or contact me directly by email.",
                    "error"
                );

            }

        } catch (error) {

            showStatus(
                "Network error. Please check your internet connection and try again.",
                "error"
            );

        } finally {

            submitButton.disabled = false;

            submitButton.innerHTML = `
                <i class="fa-solid fa-paper-plane"></i>
                Send Message
            `;

        }

    });

});
// ================= MOBILE HAMBURGER MENU =================

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.querySelector(".mobile-menu-toggle");
    const navigation = document.getElementById("main-navigation");

    if (!menuToggle || !navigation) {
        return;
    }

    const menuIcon = menuToggle.querySelector("i");

    function setMenu(open) {
        navigation.classList.toggle("menu-open", open);
        menuToggle.setAttribute("aria-expanded", String(open));

        menuIcon.classList.toggle("fa-bars", !open);
        menuIcon.classList.toggle("fa-xmark", open);
    }

    menuToggle.addEventListener("click", function () {
        setMenu(!navigation.classList.contains("menu-open"));
    });

    navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            setMenu(false);
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            setMenu(false);
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) {
            setMenu(false);
        }
    });

});
// ================= BACK ARROW BUTTON =================

document.addEventListener("DOMContentLoaded", function () {

    const nameHeading = document.querySelector(".modern-header .brand h1");

    if (!nameHeading) return;

    const currentPage = window.location.pathname.split("/").pop();

    if (currentPage === "index.html" || currentPage === "") return;

    const backButton = document.createElement("button");

    backButton.className = "portfolio-back-btn";
    backButton.type = "button";
    backButton.setAttribute("aria-label", "Go back");

    backButton.innerHTML = '<i class="fa-solid fa-arrow-left"></i>';

    backButton.addEventListener("click", function () {

        if (document.referrer.startsWith(window.location.origin + "/")
            && window.history.length > 1) {
            window.history.back();
        } else {
            window.location.href = "index.html";
        }

    });

    nameHeading.prepend(backButton);

});