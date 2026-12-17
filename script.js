const formulaire = document.querySelector("#formulaire");
const champEmail = document.querySelector("#email");
const erreurEmail = document.querySelector("#erreur-email");
const blocInscription = document.querySelector("#inscription");
const blocSucces = document.querySelector("#succes");
const emailSaisi = document.querySelector("#email-saisi");
const boutonFermer = document.querySelector("#fermer");

formulaire.addEventListener("submit", function (event) {
    event.preventDefault();
    if (champEmail.validity.valueMissing || champEmail.value.trim() === ""
        || champEmail.validity.typeMismatch) {
        erreurEmail.classList.remove("hidden");
        champEmail.setAttribute("aria-invalid", "true");
        champEmail.focus();
    } else {
        erreurEmail.classList.add("hidden");
        champEmail.removeAttribute("aria-invalid");
        emailSaisi.textContent = champEmail.value.trim();
        blocInscription.classList.add("hidden");
        blocSucces.classList.remove("hidden");
    }
});

boutonFermer.addEventListener("click", function () {
  formulaire.reset();
  erreurEmail.classList.add("hidden");
  champEmail.removeAttribute("aria-invalid");
  emailSaisi.textContent = "";
  blocSucces.classList.add("hidden");
  blocInscription.classList.remove("hidden");
  champEmail.focus();
});