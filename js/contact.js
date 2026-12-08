(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;

  // Coordonnée officielle BelkaCreator — WhatsApp uniquement (pas d’e-mail inventé)
  const WHATSAPP_URL = "https://wa.me/243832423088";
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
      setStatus("Veuillez indiquer une adresse e-mail valide pour le rappel.", "is-error");
      return;
    }

    const text = [
      "Bonjour BelkaCreator,",
      "",
      "Nom : " + name,
      "E-mail (pour me recontacter) : " + email,
      "Sujet : " + subject,
      "",
      message
    ].join("\n");

    const whatsapp =
      WHATSAPP_URL + "?text=" + encodeURIComponent(text);

    setStatus(
      "Ouverture de WhatsApp dans un nouvel onglet… Aucun envoi serveur n’est effectué depuis ce site.",
      "is-success"
    );

    window.open(whatsapp, "_blank", "noopener,noreferrer");
  });
})();
