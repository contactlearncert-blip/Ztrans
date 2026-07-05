/* =============================================================
   ZTRANS — SCRIPT PRINCIPAL
   Sommaire :
   1. Header intelligent : la barre utilitaire se replie au scroll
   2. Menu hamburger (mobile)
   3. Tableau des départs : défilement infini + clic vers la destination
   4. Validation du formulaire de contact
   ============================================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* -----------------------------------------------------------
     1. HEADER INTELLIGENT
        - la barre utilitaire (téléphone / horaires) se replie
          dès qu'on commence à scroller
        - le header se compacte légèrement (logo plus petit, ombre)
  ----------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  const utilityBar = document.getElementById("utilityBar");

  function updateHeaderOnScroll() {
    const scrolled = window.scrollY > 30;
    header.classList.toggle("scrolled", scrolled);
    utilityBar.classList.toggle("collapsed", scrolled);
  }

  updateHeaderOnScroll();
  window.addEventListener("scroll", updateHeaderOnScroll);


  /* -----------------------------------------------------------
     2. MENU HAMBURGER (mobile)
  ----------------------------------------------------------- */
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mainNav = document.getElementById("mainNav");

  function toggleMenu() {
    const isOpen = mainNav.classList.toggle("open");
    hamburgerBtn.classList.toggle("open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  }

  hamburgerBtn.addEventListener("click", toggleMenu);

  mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (mainNav.classList.contains("open")) toggleMenu();
    });
  });


  /* -----------------------------------------------------------
     3. TABLEAU DES DÉPARTS
        - on duplique la liste une fois pour un défilement infini fluide
        - un clic sur une ligne fait défiler la page jusqu'à la
          destination correspondante et la met brièvement en évidence
  ----------------------------------------------------------- */
  const track = document.getElementById("departuresTrack");

  if (track) {
    // Duplique le contenu du bandeau pour permettre une boucle continue
    track.innerHTML += track.innerHTML;

    // Délègue le clic sur toutes les lignes (y compris les lignes dupliquées)
    track.addEventListener("click", function (event) {
      const row = event.target.closest(".departure-row");
      if (!row) return;

      const routeId = row.getAttribute("data-route");
      const targetTile = document.getElementById("route-" + routeId);
      if (!targetTile) return;

      targetTile.scrollIntoView({ behavior: "smooth", block: "center" });

      // Petit flash visuel pour bien montrer quelle destination a été sélectionnée
      targetTile.classList.add("is-highlighted");
      setTimeout(function () {
        targetTile.classList.remove("is-highlighted");
      }, 1600);
    });
  }


  /* -----------------------------------------------------------
     4. VALIDATION DU FORMULAIRE DE CONTACT
  ----------------------------------------------------------- */
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  function setFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById("err-" + fieldId);
    field.closest(".form-group").classList.toggle("has-error", Boolean(message));
    errorEl.textContent = message || "";
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let isValid = true;

    const name = document.getElementById("ctName").value.trim();
    const email = document.getElementById("ctEmail").value.trim();
    const message = document.getElementById("ctMessage").value.trim();

    if (name === "") {
      setFieldError("ctName", "Merci de renseigner votre nom.");
      isValid = false;
    } else {
      setFieldError("ctName", "");
    }

    if (email === "") {
      setFieldError("ctEmail", "Merci de renseigner votre email.");
      isValid = false;
    } else if (!isValidEmail(email)) {
      setFieldError("ctEmail", "Le format de l'email est invalide.");
      isValid = false;
    } else {
      setFieldError("ctEmail", "");
    }

    if (message === "") {
      setFieldError("ctMessage", "Merci de renseigner votre message.");
      isValid = false;
    } else {
      setFieldError("ctMessage", "");
    }

    if (isValid) {
      formSuccess.textContent = "Merci " + name + ", votre message a bien été envoyé. Nous vous répondrons rapidement.";
      formSuccess.classList.add("visible");
      contactForm.reset();
    } else {
      formSuccess.classList.remove("visible");
      formSuccess.textContent = "";
    }
  });

});
