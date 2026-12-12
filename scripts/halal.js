/* =============================================
   CHAGEE MALAYSIA
   HALAL PAGE - JQUERY SCRIPTING

   Author : Universiti Teknologi MARA (UiTM) Johor
   Created : 10 December 2026
   Updated : December 2026

   Scripting Techniques:

   - jQuery Selectors
   - jQuery Events
   - jQuery Effects
   - DOM Manipulation
   - CSS Manipulation
   - Scroll Animation
   - Image Hover Effects
============================================= */


/* =============================================
   1. CHECK JQUERY LIBRARY
============================================= */

if (typeof jQuery !== "undefined") {


    /* =========================================
       2. DOCUMENT READY
    ========================================== */

    jQuery(document).ready(function ($) {


        /* =====================================
           3. JQUERY SELECTORS
        ====================================== */

        const $page = $("body.halal-page");

        const $window = $(window);

        const $banner = $(".halal-banner");

        const $title = $(".halal-hero-title");

        const $items = $(".halal-reveal");

        const $images = $(".halal-image img");

        const $allImages = $(".halal-main img");

        const $articleLink = $(".halal-article-link");


        /* STOP IF NOT HALAL PAGE */

        if (!$page.length) {

            return;

        }


        /* =====================================
           4. ACCESSIBILITY SETTINGS
        ====================================== */

        const reducedMotion = window.matchMedia(

            "(prefers-reduced-motion: reduce)"

        ).matches;


        const canHover = window.matchMedia(

            "(hover: hover)"

        ).matches;


        /* =====================================
           5. ENABLE SCROLL ANIMATION
        ====================================== */

        if (!reducedMotion) {

            $page.addClass("halal-js-ready");

        } else {

            $items.addClass("active");

        }


        /* =====================================
           6. HERO BANNER FADE IN
        ====================================== */

        if (!reducedMotion) {

            $banner

                .stop(true, true)

                .hide()

                .fadeIn(1000);


            $title

                .css({

                    opacity: 0

                })

                .animate({

                    opacity: 1

                }, 1000);

        }


        /* =====================================
           7. SCROLL REVEAL FUNCTION
        ====================================== */

        function revealHalalContent() {


            const windowTop = $window.scrollTop();

            const windowHeight = $window.height();

            const revealPoint = windowTop
                + windowHeight
                - 60;


            $items.not(".active").each(function () {


                const $item = $(this);

                const itemTop = $item.offset().top;


                if (itemTop < revealPoint) {

                    $item.addClass("active");

                }


            });


        }


        /* =====================================
           8. SCROLL EVENT
        ====================================== */

        $window.on("scroll.halal", function () {

            revealHalalContent();

        });


        /* =====================================
           9. RESIZE EVENT
        ====================================== */

        $window.on("resize.halal", function () {

            revealHalalContent();

        });


        /* =====================================
           10. INITIAL CONTENT REVEAL
        ====================================== */

        revealHalalContent();


        /* =====================================
           11. IMAGE HOVER EFFECT
        ====================================== */

        if (!reducedMotion && canHover) {


            $images.on("mouseenter.halal", function () {

                $(this).addClass("image-hover");

            });


            $images.on("mouseleave.halal", function () {

                $(this).removeClass("image-hover");

            });


        }


        /* =====================================
           12. ARTICLE LINK HOVER
        ====================================== */

        $articleLink.on("mouseenter.halal", function () {

            $(this).addClass("link-hover");

        });


        $articleLink.on("mouseleave.halal", function () {

            $(this).removeClass("link-hover");

        });


        /* =====================================
           13. KEYBOARD ACCESSIBILITY
        ====================================== */

        $articleLink.on("focus.halal", function () {

            $(this).addClass("link-hover");

        });


        $articleLink.on("blur.halal", function () {

            $(this).removeClass("link-hover");

        });


        /* REVEAL CONTENT WHEN KEYBOARD FOCUS ENTERS */

        $items.on("focusin.halal", function () {

            $(this).addClass("active");

        });


        /* =====================================
           14. IMAGE LOADING ERROR HANDLING
        ====================================== */

        $allImages.each(function () {


            const $image = $(this);


            function handleImageError() {


                $image.addClass("image-error");


                console.warn(

                    "Halal image could not be loaded:",

                    $image.attr("src")

                );


            }


            /* DETECT IMAGE LOADING ERROR */

            $image.on("error.halal", handleImageError);


            /* CHECK IF IMAGE ALREADY FAILED */

            if (this.complete && this.naturalWidth === 0) {

                handleImageError();

            }


        });


        /* =====================================
           15. REVEAL AFTER IMAGE LOADING
        ====================================== */

        $allImages.on("load.halal", function () {

            $(this).removeClass("image-error");

            revealHalalContent();

        });


        /* =====================================
           16. PAGE LOADING EVENT
        ====================================== */

        $window.on("load.halal", function () {

            revealHalalContent();

        });


        /* =====================================
           17. CONSOLE INFORMATION
        ====================================== */

        console.log("CHAGEE Halal Page Loaded");

        console.log("jQuery Scripting Activated");

        console.log("jQuery Version: " + $.fn.jquery);

        console.log("Total Halal Sections: " + $items.length);


    });


} else {


    /* =========================================
       18. FALLBACK IF JQUERY IS UNAVAILABLE
    ========================================== */

    function halalFallback() {


        const page = document.querySelector("body.halal-page");


        if (!page) {

            return;

        }


        page.classList.remove("halal-js-ready");


        document.querySelectorAll(".halal-reveal")

            .forEach(function (item) {

                item.classList.add("active");

            });


        console.warn(

            "jQuery unavailable. Halal content remains visible."

        );


    }


    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            halalFallback

        );

    } else {

        halalFallback();

    }


}


/* =============================================
   END OF HALAL.JS
============================================= */