/* =========================================
   GLEA.AGENCY
   JavaScript
========================================= */


/* =========================================
   ANIMACIONES AL HACER SCROLL
========================================= */

const animatedElements = document.querySelectorAll(
    ".plan-card, .process-grid article, .why-grid article, .faq-item, .hero-content, .hero-visual"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


animatedElements.forEach((element) => {

    element.classList.add("animate");

    observer.observe(element);

});


/* =========================================
   EFECTO SUAVE EN EL HEADER
========================================= */

const header = document.querySelector(".header");


window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.classList.add("header-scrolled");

    } else {

        header.classList.remove("header-scrolled");

    }

});


/* =========================================
   MENÚ MÓVIL
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");


function closeMobileMenu() {

    if (!menuToggle || !navigation) return;

    navigation.classList.remove("is-open");
    menuToggle.classList.remove("is-active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");

}


if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("is-open");

        menuToggle.classList.toggle("is-active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");

    });

    navigation.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", closeMobileMenu);

    });

    document.addEventListener("click", (event) => {

        if (!navigation.classList.contains("is-open")) return;

        if (navigation.contains(event.target) || menuToggle.contains(event.target)) return;

        closeMobileMenu();

    });

}


/* =========================================
   SCROLL SUAVE
========================================= */

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =========================================
   EFECTO PARALLAX DEL HERO
========================================= */

const heroVisual = document.querySelector(".hero-visual");

const depthElements = document.querySelectorAll("[data-depth]");


window.addEventListener("mousemove", (event) => {

    if (!heroVisual) return;

    const x = (window.innerWidth / 2 - event.clientX) / 80;

    const y = (window.innerHeight / 2 - event.clientY) / 80;

    heroVisual.style.transform =
        `translate(${x}px, ${y}px)`;

    depthElements.forEach((element) => {

        const depth = parseFloat(element.dataset.depth) || 0;

        element.style.setProperty("--dx", `${x * depth}px`);
        element.style.setProperty("--dy", `${y * depth}px`);

    });

});


/* =========================================
   CURSOR QUE SIGUE EL MOUSE EN EL HERO
========================================= */

const heroStage = document.querySelector(".hero-stage");
const followDot = document.querySelector(".hero-follow-dot");


if (heroStage && followDot) {

    heroStage.addEventListener("mousemove", (event) => {

        const rect = heroStage.getBoundingClientRect();

        followDot.style.left = `${event.clientX - rect.left}px`;
        followDot.style.top = `${event.clientY - rect.top}px`;

    });

}


/* =========================================
   AÑO AUTOMÁTICO DEL FOOTER
========================================= */

const footerYear = document.querySelector(".footer-bottom span");

if (footerYear) {

    footerYear.textContent =
        `© ${new Date().getFullYear()} Glea.Agency`;

}


/* =========================================
   MODAL DE VISTA PREVIA EN VIVO
========================================= */

const previewModal = document.getElementById("previewModal");
const previewIframe = previewModal ? previewModal.querySelector(".preview-iframe") : null;
const previewTriggers = document.querySelectorAll(".js-preview-trigger");


function openPreviewModal(url) {

    if (!previewModal || !previewIframe) return;

    previewIframe.src = url;

    previewModal.classList.add("is-open");
    previewModal.setAttribute("aria-hidden", "false");

    document.body.classList.add("preview-modal-open");

}


function closePreviewModal() {

    if (!previewModal || !previewIframe) return;

    previewModal.classList.remove("is-open");
    previewModal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("preview-modal-open");

    previewIframe.src = "";

}


previewTriggers.forEach((trigger) => {

    trigger.addEventListener("click", (event) => {

        event.preventDefault();

        openPreviewModal(trigger.dataset.previewUrl);

    });

});


if (previewModal) {

    previewModal.querySelectorAll("[data-preview-close]").forEach((closeEl) => {

        closeEl.addEventListener("click", closePreviewModal);

    });

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" && previewModal.classList.contains("is-open")) {

            closePreviewModal();

        }

    });

}


/* =========================================
   BOTONES DE PORTFOLIO
========================================= */

const projectLinks = document.querySelectorAll(".portfolio-card a:not(.js-preview-trigger)");


projectLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        const href = link.getAttribute("href");

        if (href === "#") {

            event.preventDefault();

            alert(
                "Este proyecto estará disponible próximamente."
            );

        }

    });

});


/* =========================================
   EFECTO HOVER EN TARJETAS
========================================= */

const cards = document.querySelectorAll(
    ".service-card, .plan"
);


cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transition =
            "transform .35s ease, box-shadow .35s ease";

    });

});


/* =========================================
   CARRUSEL "CREAR CON PROPÓSITO"
========================================= */

const purposeCarousel = document.querySelector(".purpose-carousel");
const purposeQuotes = document.querySelectorAll(".purpose-quote");
const purposeDots = document.querySelectorAll(".purpose-dot");

let purposeIndex = 0;
let purposeTimer = null;


function showPurposeQuote(index) {

    purposeQuotes.forEach((quote, i) => {
        quote.classList.toggle("is-active", i === index);
    });

    purposeDots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === index);
    });

    purposeIndex = index;

}


function nextPurposeQuote() {

    showPurposeQuote((purposeIndex + 1) % purposeQuotes.length);

}


function prevPurposeQuote() {

    showPurposeQuote((purposeIndex - 1 + purposeQuotes.length) % purposeQuotes.length);

}


function startPurposeTimer() {

    purposeTimer = setInterval(nextPurposeQuote, 10000);

}


function resetPurposeTimer() {

    clearInterval(purposeTimer);

    startPurposeTimer();

}


if (purposeCarousel && purposeQuotes.length) {

    startPurposeTimer();

    document.querySelector(".purpose-next")?.addEventListener("click", () => {

        nextPurposeQuote();
        resetPurposeTimer();

    });

    document.querySelector(".purpose-prev")?.addEventListener("click", () => {

        prevPurposeQuote();
        resetPurposeTimer();

    });

    purposeDots.forEach((dot, i) => {

        dot.addEventListener("click", () => {

            showPurposeQuote(i);
            resetPurposeTimer();

        });

    });

    purposeCarousel.addEventListener("mouseenter", () => clearInterval(purposeTimer));
    purposeCarousel.addEventListener("mouseleave", startPurposeTimer);

}


/* =========================================
   MENSAJE DE CONSOLA
========================================= */

console.log(
    "Glea.Agency — Página cargada correctamente ✦"
);