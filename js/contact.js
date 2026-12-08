(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;

  // Coordonnée officielle BelkaCreator — WhatsApp uniquement (pas d’e-mail inventé)
  const WHATSAPP_URL = "https://wa.me/243832423088";
  const status = document.getElementById("form-status");

  function setStatus(message, type, linkHref) {
    if (!status) return;
    status.classList.remove("is-error", "is-success");
    if (type) status.classList.add(type);
    status.textContent = "";

    const text = document.createElement("span");
    text.textContent = message;
    status.appendChild(text);

    if (linkHref) {
      status.appendChild(document.createTextNode(" "));
      const link = document.createElement("a");
      link.href = linkHref;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Ouvrir WhatsApp";
      status.appendChild(link);
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function buildWhatsAppUrl(name, email, subject, message) {
    const text = [
      "Bonjour BelkaCreator,",
      "",
      "Nom : " + name,
      "E-mail (pour me recontacter) : " + email,
      "Sujet : " + subject,
      "",
      message
    ].join("\n");

    return WHATSAPP_URL + "?text=" + encodeURIComponent(text);
  }

  function openWhatsApp(url) {
    var popup = null;
    try {
      popup = window.open(url, "_blank");
      if (popup) {
        try {
          popup.opener = null;
        } catch (err) {
          /* ignore */
        }
      }
    } catch (err) {
      popup = null;
    }

    if (popup && !popup.closed) {
      return "tab";
    }

    // Bloqueur de pop-up : navigation garantie dans le même onglet
    window.location.assign(url);
    return "redirect";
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

    const whatsapp = buildWhatsAppUrl(name, email, subject, message);
    const mode = openWhatsApp(whatsapp);

    if (mode === "tab") {
      setStatus(
        "WhatsApp s’ouvre avec votre message. Cliquez sur Envoyer dans WhatsApp pour me contacter.",
        "is-success",
        whatsapp
      );
    } else {
      setStatus("Redirection vers WhatsApp…", "is-success", whatsapp);
    }
  });
})();
