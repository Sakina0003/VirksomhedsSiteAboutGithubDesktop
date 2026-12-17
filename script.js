const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Hent felterne
  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const countryCode = document.getElementById("countryCode");
  const message = document.getElementById("message");

  // Funktion til at vise beskeder
  function showMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = "form-message " + type;
  }

  // Ryd tidligere besked
  formMessage.textContent = "";
  formMessage.className = "form-message";

  // Tjek om ting er korrekt
  if (firstName.value.trim() === "") {
    showMessage("Du mangler at skrive dit fornavn", "error");
    firstName.focus();
    return;
  }

  if (lastName.value.trim() === "") {
    showMessage("Du mangler at skrive dit efternavn.", "error");
    lastName.focus();
    return;
  }

  if (email.value.trim() === "") {
    showMessage("Du mangler at skrive din emailadresse.", "error");
    email.focus();
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email.value.trim())) {
    showMessage("Skriv en gyldig email", "error");
    email.focus();
    return;
  }

  if (phone.value.trim() === "") {
    showMessage("Du mangler at skrive dit telefonnummer", "error");
    phone.focus();
    return;
  }

  const phonePattern = /^[0-9\s-]{8,15}$/;

  if (!phonePattern.test(phone.value.trim())) {
    showMessage("Dit telefonnummer ser ikke helt rigtigt ud. Prøv igen", "error");
    phone.focus();
    return;
  }

  if (message.value.trim() === "") {
    showMessage("Du har glemt at skrive en besked til os", "error");
    message.focus();
    return;
  }

  // Besked hvis alt er rigtigt og man trykker send
  showMessage("Tusind tak " + firstName.value + "! Vi har modtaget din besked, og vender tilbage hurtigst muligt.", "success");

  // Oplysninger i konsollen
  console.log({
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    phone: countryCode.value + phone.value,
    message: message.value,
  });

  // Nulstil formularen
  form.reset();
});

// FAQ accordion
const knapper = document.querySelectorAll(".accordion__knap");

knapper.forEach((knap) => {
  knap.addEventListener("click", () => {
    const erAaben = knap.getAttribute("aria-expanded") === "true";

    // Luk alle andre, så kun ét svar er åbent ad gangen
    knapper.forEach((andenKnap) => {
      andenKnap.setAttribute("aria-expanded", "false");
      document.getElementById(andenKnap.getAttribute("aria-controls")).classList.remove("aaben");
    });

    if (!erAaben) {
      knap.setAttribute("aria-expanded", "true");
      document.getElementById(knap.getAttribute("aria-controls")).classList.add("aaben");
    }
  });
});

// Kundeanmeldelser slides
const anmeldelser = document.querySelectorAll(".anmeldelse");
const forrige = document.getElementById("forrige");
const naeste = document.getElementById("naeste");
let nuvaerende = 0;

function visAnmeldelse(index) {
  anmeldelser[nuvaerende].classList.remove("aktiv");
  nuvaerende = (index + anmeldelser.length) % anmeldelser.length; // starter forfra i enderne
  anmeldelser[nuvaerende].classList.add("aktiv");
}

forrige.addEventListener("click", () => visAnmeldelse(nuvaerende - 1));
naeste.addEventListener("click", () => visAnmeldelse(nuvaerende + 1));
