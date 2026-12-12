
/* =========================================
   CHAGEE MALAYSIA
   SHARED JAVASCRIPT

   Navigation
   Dropdown
   Footer
   Back To Top
   Accessibility Font Size
========================================= */

(function () {

    "use strict";

    function initializeShared() {

        /* =================================
           HEADER & NAVIGATION
        ================================= */

        const header = document.getElementById("header");

        const navItems = header
            ? header.querySelectorAll(".nav-item")
            : [];

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );


        /* =================================
           HEADER SCROLL EFFECT
        ================================= */

        function updateHeader() {

            if (!header) return;

            header.classList.toggle(
                "scrolled",
                window.scrollY > 50
            );

        }


        /* =================================
           DROPDOWN ALIGNMENT
        ================================= */

        function alignDropdowns() {

            if (!header) return;

            navItems.forEach(function (item) {

                const mainLink = item.querySelector("a");

                if (!mainLink) return;

                const linkText = mainLink.textContent
                    .trim()
                    .toUpperCase();

                const rect = item.getBoundingClientRect();

                const center = rect.left + rect.width / 2;

                if (linkText === "ABOUT US") {

                    document.documentElement.style.setProperty(
                        "--about-dropdown",
                        center + "px"
                    );

                }

                if (linkText === "MENU") {

                    document.documentElement.style.setProperty(
                        "--menu-dropdown",
                        center + "px"
                    );

                }

            });

        }


        /* =================================
           DROPDOWN HOVER & KEYBOARD
        ================================= */

        navItems.forEach(function (item) {

            const dropdown = item.querySelector(".dropdown");

            const mainLink = item.querySelector("a");

            if (!dropdown || !mainLink) return;

            mainLink.setAttribute("aria-expanded", "false");

            function openDropdown() {

                mainLink.setAttribute(
                    "aria-expanded",
                    "true"
                );

            }

            function closeDropdown() {

                mainLink.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

            item.addEventListener(
                "mouseenter",
                openDropdown
            );

            item.addEventListener(
                "mouseleave",
                function () {

                    if (!item.contains(document.activeElement)) {
                        closeDropdown();
                    }

                }
            );

            item.addEventListener(
                "focusin",
                openDropdown
            );

            item.addEventListener(
                "focusout",
                function (event) {

                    if (
                        !item.contains(event.relatedTarget) &&
                        !item.matches(":hover")
                    ) {
                        closeDropdown();
                    }

                }
            );

            item.addEventListener(
                "keydown",
                function (event) {

                    if (event.key === "Escape") {

                        document.activeElement.blur();

                        closeDropdown();

                    }

                }
            );

        });


        /* =================================
           GLOBAL STORES LINKS
        ================================= */

        document.querySelectorAll(
            "#header a, #footer a"
        ).forEach(function (link) {

            const href = link.getAttribute("href");

            if (!href) return;

            const normalizedHref = href
                .trim()
                .replace(/%20/gi, " ")
                .toLowerCase();

            if (
                normalizedHref === "globalstores.html" ||
                normalizedHref === "global stores.html" ||
                normalizedHref === "index.html#global" ||
                normalizedHref === "#global"
            ) {

                link.setAttribute(
                    "href",
                    "global-stores.html"
                );

            }

        });


        /* =================================
           HALAL LINKS
        ================================= */

        document.querySelectorAll(
            "#header a, #footer a"
        ).forEach(function (link) {

            const href = link.getAttribute("href");

            if (!href) return;

            if (
                href === "#halal" ||
                href === "index.html#halal"
            ) {

                link.setAttribute(
                    "href",
                    "halal.html"
                );

            }

        });


        /* =================================
           GET IN TOUCH LINKS
        ================================= */

        document.querySelectorAll(
            "#header a, #footer a"
        ).forEach(function (link) {

            const href = link.getAttribute("href");

            if (!href) return;

            if (
                href.toLowerCase() === "get in touch.html"
            ) {

                link.setAttribute(
                    "href",
                    "get-in-touch.html"
                );

            }

        });


        /* =================================
           EMPTY PLACEHOLDER LINKS
        ================================= */

        document.querySelectorAll(
            '#header a[href="#"], #footer a[href="#"]'
        ).forEach(function (link) {

            link.addEventListener("click", function (event) {

                event.preventDefault();

            });

        });


        /* =================================
           BACK TO TOP
        ================================= */

        const backToTopButtons = document.querySelectorAll(
            "#backToTop, " +
            "#back-to-top, " +
            "#storesBackTop, " +
            "#halalBackTop, " +
            ".back-to-top, " +
            ".stores-back-top, " +
            ".halal-back-top, " +
            ".back"
        );


        function updateBackToTop() {

            const shouldShow = window.scrollY > 300;

            backToTopButtons.forEach(function (button) {

                button.classList.toggle(
                    "visible",
                    shouldShow
                );

                button.classList.toggle(
                    "show",
                    shouldShow
                );

                button.classList.toggle(
                    "active",
                    shouldShow
                );

            });

        }


        backToTopButtons.forEach(function (button) {

            button.addEventListener("click", function (event) {

                event.preventDefault();

                window.scrollTo({

                    top: 0,

                    left: 0,

                    behavior: reducedMotion.matches
                        ? "auto"
                        : "smooth"

                });

            });

        });


        /* =================================
           GLOBAL STORES REVEAL
        ================================= */

        const storesRevealElements =
            document.querySelectorAll(".stores-reveal");

        if (
            storesRevealElements.length > 0 &&
            "IntersectionObserver" in window &&
            !reducedMotion.matches
        ) {

            const revealObserver = new IntersectionObserver(

                function (entries, observer) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("revealed");

                            observer.unobserve(entry.target);

                        }

                    });

                },

                {
                    threshold: 0.15
                }

            );

            storesRevealElements.forEach(function (element) {

                revealObserver.observe(element);

            });

        } else {

            storesRevealElements.forEach(function (element) {

                element.classList.add("revealed");

            });

        }


        /* =========================================
           ACCESSIBILITY - FONT SIZE
           Applies to ALL website pages
        ========================================= */

        const fontSizeButton = document.getElementById(
            "fontSizeToggle"
        );

        const FONT_STORAGE_KEY = "chageeLargeFont";

        const FONT_SCALE = 1.15;

        const textSelectors = [
            "h1",
            "h2",
            "h3",
            "h4",
            "h5",
            "h6",
            "p",
            "a",
            "li",
            "button",
            "label",
            "input",
            "textarea",
            "select",
            "option",
            "span",
            "small",
            "strong",
            "em",
            "blockquote",
            "figcaption",
            "td",
            "th"
        ].join(",");


        let largeFontEnabled =
            localStorage.getItem(FONT_STORAGE_KEY) === "true";


        /* SAVE ORIGINAL FONT SIZE */

        function saveOriginalFont(element) {

            if (
                element.dataset.fontOriginalSaved === "true"
            ) {
                return;
            }

            const computedSize = window.getComputedStyle(
                element
            ).fontSize;

            element.dataset.fontOriginalSize = computedSize;

            element.dataset.fontOriginalInline =
                element.style.fontSize;

            element.dataset.fontOriginalSaved = "true";

        }


        /* INCREASE FONT SIZE */

        function increaseFontSize() {

            document.querySelectorAll(textSelectors).forEach(
                function (element) {

                    if (
                        element.closest("svg, script, style, noscript")
                    ) {
                        return;
                    }

                    saveOriginalFont(element);

                    const originalSize = parseFloat(
                        element.dataset.fontOriginalSize
                    );

                    if (!Number.isNaN(originalSize)) {

                        element.style.fontSize =
                            (originalSize * FONT_SCALE) + "px";

                    }

                }
            );

        }


        /* RESTORE ORIGINAL FONT SIZE */

        function restoreFontSize() {

            document.querySelectorAll(
                '[data-font-original-saved="true"]'
            ).forEach(function (element) {

                element.style.fontSize =
                    element.dataset.fontOriginalInline;

                delete element.dataset.fontOriginalSize;

                delete element.dataset.fontOriginalInline;

                delete element.dataset.fontOriginalSaved;

            });

        }


        /* UPDATE ACCESSIBILITY STATE */

        function updateAccessibility() {

            if (largeFontEnabled) {

                increaseFontSize();

                document.documentElement.classList.add(
                    "large-font-enabled"
                );

            } else {

                restoreFontSize();

                document.documentElement.classList.remove(
                    "large-font-enabled"
                );

            }

            if (fontSizeButton) {

                fontSizeButton.setAttribute(
                    "aria-pressed",
                    String(largeFontEnabled)
                );

                fontSizeButton.setAttribute(
                    "aria-label",
                    largeFontEnabled
                        ? "Restore original font size"
                        : "Increase font size"
                );

                const icon = fontSizeButton.querySelector(
                    ".accessibility-icon"
                );

                const text = fontSizeButton.querySelector(
                    ".accessibility-text"
                );

                if (icon) {

                    icon.textContent = largeFontEnabled
                        ? "A"
                        : "A+";

                }

                if (text) {

                    text.textContent = largeFontEnabled
                        ? "Normal Font"
                        : "Accessibility";

                }

            }

        }


        /* BUTTON CLICK */

        if (fontSizeButton) {

            fontSizeButton.addEventListener(
                "click",
                function () {

                    largeFontEnabled = !largeFontEnabled;

                    localStorage.setItem(
                        FONT_STORAGE_KEY,
                        String(largeFontEnabled)
                    );

                    updateAccessibility();

                }
            );

        }


        /* APPLY SAVED SETTING ON EVERY PAGE */

        updateAccessibility();


        /* SUPPORT DYNAMICALLY GENERATED CONTENT */

        const fontObserver = new MutationObserver(
            function (mutations) {

                if (!largeFontEnabled) return;

                mutations.forEach(function (mutation) {

                    mutation.addedNodes.forEach(function (node) {

                        if (node.nodeType !== 1) return;

                        if (node.matches(textSelectors)) {

                            increaseFontSize();

                        } else if (
                            node.querySelector &&
                            node.querySelector(textSelectors)
                        ) {

                            increaseFontSize();

                        }

                    });

                });

            }
        );

        fontObserver.observe(document.body, {

            childList: true,

            subtree: true

        });


        /* =================================
           SCROLL & RESIZE EVENTS
        ================================= */

        let scrollScheduled = false;

        function handleScroll() {

            if (scrollScheduled) return;

            scrollScheduled = true;

            window.requestAnimationFrame(function () {

                updateHeader();

                updateBackToTop();

                scrollScheduled = false;

            });

        }


        window.addEventListener(
            "scroll",
            handleScroll,
            { passive: true }
        );


        window.addEventListener(
            "resize",
            alignDropdowns
        );


        window.addEventListener("load", function () {

            alignDropdowns();

            updateHeader();

            updateBackToTop();

            if (largeFontEnabled) {
                increaseFontSize();
            }

        });


        window.addEventListener("pageshow", function () {

            alignDropdowns();

            updateHeader();

            updateBackToTop();

            updateAccessibility();

        });


        if (document.fonts && document.fonts.ready) {

            document.fonts.ready.then(function () {

                alignDropdowns();

                if (largeFontEnabled) {
                    increaseFontSize();
                }

            });

        }


        /* =================================
           INITIALIZE
        ================================= */

        alignDropdowns();

        updateHeader();

        updateBackToTop();

        console.log("CHAGEE Shared JavaScript Loaded");

        console.log(
            "Accessibility Font Size:",
            largeFontEnabled ? "ON" : "OFF"
        );

    }


    /* =====================================
       START SHARED JAVASCRIPT
    ===================================== */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeShared,
            { once: true }
        );

    } else {

        initializeShared();

    }

})();
