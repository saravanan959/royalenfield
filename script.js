
/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});


/* CLOSE MOBILE MENU AFTER CLICKING LINK */

const navItems = navLinks.querySelectorAll("a");

navItems.forEach((item) => {

    item.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* FORM VALIDATION DEMO */

const enquiryForm = document.getElementById("enquiryForm");

enquiryForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const phone = document.getElementById("phone").value.trim();

    const phonePattern = /^[6-9][0-9]{9}$/;

    if (!phonePattern.test(phone)) {

        document.getElementById("formMessage").textContent =
            "Please enter a valid 10-digit mobile number.";

        return;

    }

    document.getElementById("formMessage").textContent =
        "Your enquiry details have been validated.";

    enquiryForm.reset();

});
