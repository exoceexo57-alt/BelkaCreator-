(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;

  // Remplacez par l’e-mail réel d’Exo / BelkaCreator
  const CONTACT_EMAIL = "contact@belkacreator.example";
  const status = document.getElementById("form-status");

  function setStatus(message, type) {
    if (!status) return;
    status.textContent = message;
    status.classList.remove("is-error", "is-success");
    if (type) status.classList.add(type);
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      setStatus("Merci de remplir tous les champs.", "is-error");
      return;
    }

    if (!isValidEmail(email)) {
      setStatus("Veuillez indiquer une adresse e-mail valide.", "is-error");
      return;
    }

    const body = [
      "Nom : " + name,
      "E-mail : " + email,
      "",
      message
    ].join("\n");

    const mailto =
      "mailto:" +
      encodeURIComponent(CONTACT_EMAIL) +
      "?subject=" +
      encodeURIComponent("[BelkaCreator] " + subject) +
      "&body=" +
      encodeURIComponent(body);

    setStatus(
      "Ouverture de votre client e-mail… Aucun envoi serveur n’est effectué depuis ce site statique.",
      "is-success"
    );

    window.location.href = mailto;
  });
})();
