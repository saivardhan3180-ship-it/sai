/* =====================================
   PORTFOLIO JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {


    // =================================
    // THEME MANAGEMENT
    // =================================

    const themeToggle =
        document.getElementById("theme-toggle");

    const themeIcon =
        document.getElementById("theme-icon");

    const root =
        document.documentElement;


    // Get saved theme

    const savedTheme =
        localStorage.getItem("portfolio-theme");


    // Apply saved theme

    if (savedTheme === "dark") {

        root.setAttribute("data-theme", "dark");

        themeIcon.textContent = "☀";

    } else {

        root.removeAttribute("data-theme");

        themeIcon.textContent = "☾";

    }


    // Change theme

    themeToggle.addEventListener("click", () => {

        const currentTheme =
            root.getAttribute("data-theme");


        if (currentTheme === "dark") {

            root.removeAttribute("data-theme");

            themeIcon.textContent = "☾";

            localStorage.setItem(
                "portfolio-theme",
                "light"
            );

        } else {

            root.setAttribute("data-theme", "dark");

            themeIcon.textContent = "☀";

            localStorage.setItem(
                "portfolio-theme",
                "dark"
            );

        }

    });



    // =================================
    // MOBILE NAVIGATION
    // =================================

    const menuToggle =
        document.querySelector(".menu-toggle");

    const navLinks =
        document.querySelector(".nav-links");

    const navigationItems =
        document.querySelectorAll(".nav-links a");


    // Open and close menu

    menuToggle.addEventListener("click", () => {

        const isOpen =
            navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

    });


    // Close menu after clicking a link

    navigationItems.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });


    // Close menu with Escape key

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");

            menuToggle.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });



    // =================================
    // SCROLL REVEAL
    // =================================

    const revealElements =
        document.querySelectorAll(".reveal");


    // Check reduced motion preference

    const prefersReducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


    if (prefersReducedMotion) {

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    } else {

        const observer = new IntersectionObserver(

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

                rootMargin: "0px 0px -30px 0px"

            }

        );


        revealElements.forEach(element => {

            observer.observe(element);

        });

    }



    // =================================
    // AUTOMATIC FOOTER YEAR
    // =================================

    const yearElement =
        document.getElementById("year");


    yearElement.textContent =
        new Date().getFullYear();



    // =================================
    // PLACEHOLDER LINK PREVENTION
    // =================================

    const placeholderLinks =
        document.querySelectorAll(".placeholder-link");


    placeholderLinks.forEach(link => {

        link.addEventListener("click", event => {

            if (link.getAttribute("href") === "#") {

                event.preventDefault();

            }

        });

    });


});