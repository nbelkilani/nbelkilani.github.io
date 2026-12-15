/* ==========================================================================
   GESTION DE LA NAVIGATION, DE L'ACCUEIL, DE LA GALERIE ET DU CONTACT
   ========================================================================== */
document.addEventListener("DOMContentLoaded", function () {
    var menuToggle = document.getElementById("menu-toggle");
    var mainNav = document.getElementById("main-nav");
    var navLinks = document.querySelectorAll(".nav-link");
    var sections = document.querySelectorAll(".page-section");
    var heroSection = document.getElementById("accueil");
    var heroBgImage = document.querySelector(".hero-bg-image");

    /* ----------------------------------------------------------------------
       1. Ouverture / fermeture du menu mobile
       ---------------------------------------------------------------------- */
    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            var isOpen = mainNav.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
            menuToggle.textContent = isOpen ? "Fermer" : "Menu";
        });
    }

    /* Fermeture automatique du menu mobile après avoir cliqué sur un lien */
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            if (mainNav.classList.contains("open")) {
                mainNav.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "Menu";
            }
        });
    });

    /* ----------------------------------------------------------------------
       2. Mise en évidence du lien actif selon la section affichée à l'écran
       ---------------------------------------------------------------------- */
    function setActiveLinkById(id) {
        navLinks.forEach(function (link) {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + id) {
                link.classList.add("active");
            }
        });
    }

    function updateActiveNavLink() {
        /* Si l'utilisateur atteint le bas de la page, activer directement Contact */
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
            setActiveLinkById("contact");
            return;
        }

        var scrollPosition = window.scrollY + window.innerHeight * 0.35;

        sections.forEach(function (section) {
            var sectionTop = section.offsetTop;
            var sectionHeight = section.offsetHeight;
            var sectionId = section.getAttribute("id");

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                setActiveLinkById(sectionId);
            }
        });
    }

    window.addEventListener("scroll", updateActiveNavLink, { passive: true });
    updateActiveNavLink();

    /* ----------------------------------------------------------------------
       3. Léger mouvement de profondeur sur le visuel de la section Accueil
       ---------------------------------------------------------------------- */
    if (heroSection && heroBgImage) {
        heroSection.addEventListener("mousemove", function (event) {
            if (window.innerWidth <= 768) {
                return;
            }
            var rect = heroSection.getBoundingClientRect();
            var offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * -14;
            var offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * -14;
            heroBgImage.style.transform = "scale(1.05) translate(" + offsetX + "px, " + offsetY + "px)";
        });

        heroSection.addEventListener("mouseleave", function () {
            heroBgImage.style.transform = "scale(1.03) translate(0px, 0px)";
        });
    }

    /* ----------------------------------------------------------------------
       4. Lightbox plein écran de la Galerie
       ---------------------------------------------------------------------- */
    var galleryCards = document.querySelectorAll(".gallery-card");
    var lightbox = document.getElementById("project-lightbox");
    var lightboxBackdrop = document.getElementById("lightbox-backdrop");
    var lightboxClose = document.getElementById("lightbox-close");
    var lightboxImg = document.getElementById("lightbox-img");
    var lightboxCategory = document.getElementById("lightbox-category");
    var lightboxTitle = document.getElementById("lightbox-title");
    var lightboxTools = document.getElementById("lightbox-tools");
    var lightboxDesc = document.getElementById("lightbox-desc");

    function openLightbox(card) {
        if (!lightbox) {
            return;
        }
        lightboxImg.src = card.getAttribute("data-image") || "";
        lightboxImg.alt = card.getAttribute("data-title") || "";
        lightboxCategory.textContent = card.getAttribute("data-category") || "";
        lightboxTitle.textContent = card.getAttribute("data-title") || "";
        lightboxTools.textContent = card.getAttribute("data-tools") || "";
        lightboxDesc.textContent = card.getAttribute("data-description") || "";

        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        if (lightboxClose) {
            lightboxClose.focus();
        }
    }

    function closeLightbox() {
        if (!lightbox) {
            return;
        }
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
    }

    galleryCards.forEach(function (card) {
        card.addEventListener("click", function () {
            openLightbox(card);
        });

        card.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLightbox(card);
            }
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener("click", closeLightbox);
    }

    if (lightboxBackdrop) {
        lightboxBackdrop.addEventListener("click", closeLightbox);
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && lightbox && lightbox.classList.contains("is-open")) {
            closeLightbox();
        }
    });

    /* ----------------------------------------------------------------------
       5. Protection anti-bot de l'adresse e-mail & copie rapide (compatible local)
       ---------------------------------------------------------------------- */
    var protectedEmailLink = document.getElementById("protected-email-link");
    var protectedEmailText = document.getElementById("protected-email-text");
    var copyEmailBtn = document.getElementById("copy-email-btn");

    function getDecodedEmail() {
        if (!protectedEmailLink) {
            return "";
        }
        var u = protectedEmailLink.getAttribute("data-u") || "";
        var d = protectedEmailLink.getAttribute("data-d") || "";
        try {
            return atob(u) + String.fromCharCode(64) + atob(d);
        } catch (e) {
            return "";
        }
    }

    var resolvedEmail = getDecodedEmail();

    if (protectedEmailLink && protectedEmailText && resolvedEmail) {
        protectedEmailText.textContent = resolvedEmail;
        protectedEmailLink.setAttribute("href", "mai" + "lto:" + resolvedEmail);
        protectedEmailLink.setAttribute("aria-label", "Envoyer un e-mail à " + resolvedEmail);
    }

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener("click", function () {
            var email = getDecodedEmail();
            if (!email) {
                return;
            }

            function showCopiedFeedback() {
                copyEmailBtn.classList.add("copied");
                copyEmailBtn.textContent = "ADRESSE COPIÉE ✓";
                setTimeout(function () {
                    copyEmailBtn.classList.remove("copied");
                    copyEmailBtn.textContent = "COPIER L’ADRESSE";
                }, 2200);
            }

            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(email).then(showCopiedFeedback).catch(fallbackCopy);
            } else {
                fallbackCopy();
            }

            function fallbackCopy() {
                var tempInput = document.createElement("input");
                tempInput.value = email;
                document.body.appendChild(tempInput);
                tempInput.select();
                document.execCommand("copy");
                document.body.removeChild(tempInput);
                showCopiedFeedback();
            }
        });
    }
});
