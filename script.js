
/* ==========================================
   MANDELA PHONE SOLUTIONS
   TECHNOLOGY SOLVED
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const navToggle = document.getElementById("navToggle");
    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelectorAll("#navLinks a");

    if (navToggle && navbar) {

        navToggle.addEventListener("click", function () {

            const isOpen = navbar.classList.toggle("menu-open");

            navToggle.setAttribute("aria-expanded", String(isOpen));
            navToggle.textContent = isOpen ? "✕" : "☰";

        });

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navbar.classList.remove("menu-open");
                navToggle.setAttribute("aria-expanded", "false");
                navToggle.textContent = "☰";

            });

        });

    }

    // AUTOMATIC COPYRIGHT YEAR
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // TECHNICAL PORTAL SEARCH
    const portalSearch = document.getElementById("portalSearch");
    const portalCards = document.querySelectorAll(".portal-card");
    const noResults = document.getElementById("noResults");

    if (portalSearch) {

        portalSearch.addEventListener("input", function () {

            const searchText = this.value.toLowerCase().trim();
            let visibleCards = 0;

            portalCards.forEach(function (card) {

                const cardText = (
                    card.textContent + " " +
                    (card.dataset.search || "")
                ).toLowerCase();

                const matches = cardText.includes(searchText);

                card.style.display = matches ? "" : "none";

                if (matches) {
                    visibleCards++;
                }

            });

            if (noResults) {
                noResults.hidden = visibleCards !== 0;
            }

        });

    }

    // PHONE DRIVER SEARCH
    const driverSearch = document.getElementById("driverSearch");
    const driverCards = document.querySelectorAll("#driverGrid .download-card");
    const driverNoResults = document.getElementById("driverNoResults");

    if (driverSearch) {

        driverSearch.addEventListener("input", function () {

            const searchText = this.value.toLowerCase().trim();
            let visibleDrivers = 0;

            driverCards.forEach(function (card) {

                const cardText = (
                    card.textContent + " " +
                    (card.dataset.search || "")
                ).toLowerCase();

                const matches = cardText.includes(searchText);

                card.style.display = matches ? "" : "none";

                if (matches) {
                    visibleDrivers++;
                }

            });

            if (driverNoResults) {
                driverNoResults.hidden = visibleDrivers !== 0;
            }

        });

    }

    // PHONE TOOLS SEARCH
    const toolSearch = document.getElementById("toolSearch");
    const toolCards = document.querySelectorAll("#phoneToolsGrid .download-card");
    const toolNoResults = document.getElementById("toolNoResults");

    if (toolSearch) {

        toolSearch.addEventListener("input", function () {

            const searchText = this.value.toLowerCase().trim();
            let visibleTools = 0;

            toolCards.forEach(function (card) {

                const cardText = (
                    card.textContent + " " +
                    (card.dataset.search || "")
                ).toLowerCase();

                const matches = cardText.includes(searchText);

                card.style.display = matches ? "" : "none";

                if (matches) {
                    visibleTools++;
                }

            });

            if (toolNoResults) {
                toolNoResults.hidden = visibleTools !== 0;
            }

        });

    }

    console.log("Mandela Phone Solutions website is ready!");

});
