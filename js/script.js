
/* =========================================================
   MAKE EVERY CHILD HAPPY ORG
   MECH WEBSITE 2027
   MAIN JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1. MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    function closeMenu() {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "MENU";
    }

    function openMenu() {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.add("open");

        menuToggle.setAttribute("aria-expanded", "true");

        menuToggle.textContent = "CLOSE";
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen =
                navLinks.classList.contains("open");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });


        // Close menu after selecting a navigation link

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                closeMenu();

            });

        });


        // Close menu when clicking outside navigation

        document.addEventListener("click", function (event) {

            const clickedInsideMenu =
                navLinks.contains(event.target);

            const clickedToggle =
                menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {

                closeMenu();

            }

        });


        // Close menu using Escape key

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                closeMenu();

                menuToggle.focus();

            }

        });


        // Reset navigation when returning to desktop

        window.addEventListener("resize", function () {

            if (window.innerWidth > 900) {

                closeMenu();

            }

        });

    }


    /* =====================================
       2. AUTOMATIC COPYRIGHT YEAR
    ===================================== */

    const yearElements =
        document.querySelectorAll(".current-year");

    const currentYear = new Date().getFullYear();

    yearElements.forEach(function (element) {

        element.textContent = currentYear;

    });


    /* =====================================
       3. SMOOTH INTERNAL NAVIGATION
    ===================================== */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target =
                document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* =====================================
       4. FORM SUBMISSION FEEDBACK
    ===================================== */

    document.querySelectorAll("form").forEach(function (form) {

        form.addEventListener("submit", function () {

            const submitButton =
                form.querySelector('button[type="submit"], input[type="submit"]');

            if (submitButton) {

                submitButton.disabled = true;

                if (submitButton.tagName === "BUTTON") {
                    submitButton.textContent = "SUBMITTING...";
                } else {
                    submitButton.value = "SUBMITTING...";
                }

            }

        });

    });


    /* =====================================
       5. IMAGE ERROR HANDLING
    ===================================== */

    document.querySelectorAll("img").forEach(function (image) {

        image.addEventListener("error", function () {

            image.classList.add("image-error");

        });

    });

});
