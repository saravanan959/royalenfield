
/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    const navItems = navLinks.querySelectorAll("a");

    navItems.forEach((item) => {

        item.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* ENQUIRY FORM VALIDATION */

const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {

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

}


/* SHOWROOM SEARCH */

const showroomSearch = document.getElementById("showroomSearch");
const searchBtn = document.getElementById("searchBtn");
const searchMessage = document.getElementById("searchMessage");

if (showroomSearch && searchBtn && searchMessage) {

    const showroomCards = document.querySelectorAll(".showroom-card");

    function filterShowrooms() {

        const searchValue = showroomSearch.value.toLowerCase().trim();

        let count = 0;

        showroomCards.forEach((card) => {

            const cardText = card.textContent.toLowerCase();

            if (cardText.includes(searchValue)) {

                card.style.display = "";

                count++;

            } else {

                card.style.display = "none";

            }

        });

        if (count === 0) {

            searchMessage.textContent =
                "No showrooms found. Try another area.";

        } else {

            searchMessage.textContent =
                `Found ${count} showroom(s).`;

        }

    }

    showroomSearch.addEventListener("input", filterShowrooms);

    searchBtn.addEventListener("click", filterShowrooms);

}


// BIKE SEARCH FILTER

const bikeSearch = document.getElementById("bikeSearch");
const bikeSearchBtn = document.getElementById("bikeSearchBtn");
const bikeSearchMessage = document.getElementById("bikeSearchMessage");

if (bikeSearch && bikeSearchBtn && bikeSearchMessage) {

    const bikeCards = document.querySelectorAll(".bike-card");

    function filterBikes() {

        const searchValue = bikeSearch.value
            .toLowerCase()
            .trim();

        let count = 0;

        bikeCards.forEach(card => {

            const bikeName = card.textContent.toLowerCase();

            if (bikeName.includes(searchValue)) {
                card.style.display = "";
                count++;
            } else {
                card.style.display = "none";
            }

        });

        bikeSearchMessage.textContent =
            count === 0
                ? "No bikes found. Try another search."
                : `Found ${count} bike(s).`;
    }

    // Search while typing
    bikeSearch.addEventListener("input", filterBikes);

    // Search when clicking button
    bikeSearchBtn.addEventListener("click", filterBikes);

}



// PRICE SEARCH

const priceSearch = document.getElementById("priceSearch");
const priceSearchBtn = document.getElementById("priceSearchBtn");
const priceSearchMessage = document.getElementById("priceSearchMessage");

if (priceSearch && priceSearchBtn && priceSearchMessage) {

    const priceRows = document.querySelectorAll(".price-row");

    function filterPrices() {

        const searchValue = priceSearch.value.toLowerCase().trim();

        let count = 0;

        priceRows.forEach(row => {

            const bikeDetails = row.textContent.toLowerCase();

            if (bikeDetails.includes(searchValue)) {
                row.style.display = "";
                count++;
            } else {
                row.style.display = "none";
            }

        });

        priceSearchMessage.textContent =
            count === 0
                ? "No matching bike prices found."
                : `Found ${count} bike(s).`;

    }

    priceSearch.addEventListener("input", filterPrices);

    priceSearchBtn.addEventListener("click", filterPrices);

}


// SERVICE ENQUIRY FORM

const serviceForm = document.getElementById("serviceForm");

if (serviceForm) {

    serviceForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("serviceName").value.trim();
        const phone = document.getElementById("servicePhone").value.trim();
        const bike = document.getElementById("serviceBike").value;
        const service = document.getElementById("serviceType").value;

        const message = document.getElementById("serviceFormMessage");

        const phonePattern = /^[6-9][0-9]{9}$/;

        if (!phonePattern.test(phone)) {

            message.textContent =
                "Please enter a valid 10-digit mobile number.";

            message.style.color = "#d92720";

            return;
        }

        message.textContent =
            `Thank you ${name}! Your ${service} enquiry for ${bike} has been validated.`;

        message.style.color = "green";

        serviceForm.reset();

    });

}


// EMI CALCULATOR

const calculateEmiBtn = document.getElementById("calculateEmi");

if (calculateEmiBtn) {

    calculateEmiBtn.addEventListener("click", function () {

        const bikePrice = Number(document.getElementById("bikePrice").value);
        const downPayment = Number(document.getElementById("downPayment").value);
        const interestRate = Number(document.getElementById("interestRate").value);
        const loanTenure = Number(document.getElementById("loanTenure").value);

        const message = document.getElementById("emiMessage");

        if (
            bikePrice <= 0 ||
            downPayment < 0 ||
            downPayment >= bikePrice ||
            interestRate < 0
        ) {
            message.textContent =
                "Please enter valid price, down payment and interest rate details.";

            message.style.color = "#d92720";
            return;
        }

        const loanAmount = bikePrice - downPayment;

        const monthlyRate = interestRate / 12 / 100;

        let monthlyEmi;

        if (monthlyRate === 0) {
            monthlyEmi = loanAmount / loanTenure;
        } else {
            monthlyEmi =
                loanAmount *
                monthlyRate *
                Math.pow(1 + monthlyRate, loanTenure) /
                (Math.pow(1 + monthlyRate, loanTenure) - 1);
        }

        const totalPayment = monthlyEmi * loanTenure;
        const totalInterest = totalPayment - loanAmount;

        const formatCurrency = (amount) => {
            return "₹" + Math.round(amount).toLocaleString("en-IN");
        };

        document.getElementById("monthlyEmi").textContent =
            formatCurrency(monthlyEmi);

        document.getElementById("loanAmount").textContent =
            formatCurrency(loanAmount);

        document.getElementById("totalInterest").textContent =
            formatCurrency(totalInterest);

        document.getElementById("totalPayment").textContent =
            formatCurrency(totalPayment);

        message.textContent = "Your estimated EMI has been calculated.";
        message.style.color = "green";

    });

}


// FAQ ACCORDION

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {

    const question = item.querySelector(".faq-question");
    const icon = item.querySelector(".faq-icon");

    question.addEventListener("click", function () {

        // Close other FAQ answers
        faqItems.forEach(function (otherItem) {

            if (otherItem !== item) {
                otherItem.classList.remove("active");

                const otherIcon =
                    otherItem.querySelector(".faq-icon");

                otherIcon.textContent = "+";
            }

        });

        // Open or close the selected FAQ
        item.classList.toggle("active");

        if (item.classList.contains("active")) {
            icon.textContent = "−";
        } else {
            icon.textContent = "+";
        }

    });

});



// CONTACT ENQUIRY FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const phone = document.getElementById("contactPhone").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value;
        const message = document.getElementById("contactMessage").value.trim();

        const formMessage = document.getElementById("contactFormMessage");

        const phonePattern = /^[6-9][0-9]{9}$/;

        if (!phonePattern.test(phone)) {

            formMessage.textContent =
                "Please enter a valid 10-digit mobile number.";

            formMessage.style.color = "#d92720";
            return;
        }

        if (!name || !email || !subject || !message) {

            formMessage.textContent =
                "Please complete all the required fields.";

            formMessage.style.color = "#d92720";
            return;
        }

        formMessage.textContent =
            `Thank you ${name}! Your ${subject} enquiry has been validated.`;

        formMessage.style.color = "green";

        contactForm.reset();

    });

}


// TEST RIDE ENQUIRY FORM

const testRideForm = document.getElementById("testRideForm");

if (testRideForm) {

    testRideForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("rideName").value.trim();
        const phone = document.getElementById("ridePhone").value.trim();
        const email = document.getElementById("rideEmail").value.trim();
        const bike = document.getElementById("rideBike").value;
        const location = document.getElementById("rideLocation").value.trim();
        const date = document.getElementById("rideDate").value;
        const time = document.getElementById("rideTime").value;

        const message = document.getElementById("testRideMessage");

        const phonePattern = /^[6-9][0-9]{9}$/;

        if (!phonePattern.test(phone)) {

            message.textContent =
                "Please enter a valid 10-digit mobile number.";

            message.style.color = "#d92720";
            return;
        }

        // Check that the selected date is not in the past
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        const todayDate = `${year}-${month}-${day}`;

        if (date < todayDate) {

            message.textContent =
                "Please select today or a future date.";

            message.style.color = "#d92720";
            return;
        }

        if (!name || !email || !bike || !location || !date || !time) {

            message.textContent =
                "Please complete all the required fields.";

            message.style.color = "#d92720";
            return;
        }

        message.textContent =
            `Thank you ${name}! Your test ride enquiry for ${bike} on ${date} during ${time} has been validated. Please contact your preferred showroom to confirm availability.`;

        message.style.color = "green";

        testRideForm.reset();

    });

}

