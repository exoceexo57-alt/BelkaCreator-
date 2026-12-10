(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;

  // Coordonnées officielles BelkaCreator
  // CONTACT_EMAIL : laisser vide tant qu’Exo n’a pas fourni d’adresse officielle
  // (ne jamais inventer d’e-mail — prefs /store).
  const CONTACT_EMAIL = "";
  const WHATSAPP_URL = "https://wa.me/243832423088";
  const status = document.getElementById("form-status");
  const emailChannel = document.getElementById("email-channel");
  const emailSubmit = document.getElementById("email-submit");
  const whatsappSubmit = document.getElementById("whatsapp-submit");

  function setStatus(message, type, linkHref, linkLabel) {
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
      if (linkHref.indexOf("mailto:") !== 0) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      link.textContent = linkLabel || "Ouvrir le lien";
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

  function buildMailtoUrl(name, email, subject, message) {
    const body = [
      "Bonjour BelkaCreator,",
      "",
      "Nom : " + name,
      "E-mail (pour me recontacter) : " + email,
      "",
      message
    ].join("\n");

    return (
      "mailto:" +
      CONTACT_EMAIL.trim() +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body)
    );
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

    window.location.assign(url);
    return "redirect";
  }

  function openMailto(url) {
    window.location.href = url;
  }

  function hasOfficialEmail() {
    return typeof CONTACT_EMAIL === "string" && CONTACT_EMAIL.trim().length > 0;
  }

  function syncEmailChannel() {
    if (!emailChannel) return;

    if (hasOfficialEmail()) {
      emailChannel.href = "mailto:" + CONTACT_EMAIL;
      emailChannel.removeAttribute("aria-disabled");
      emailChannel.classList.remove("channel-pending");
      const detail = emailChannel.querySelector("[data-email-detail]");
      if (detail) detail.textContent = CONTACT_EMAIL;
      emailChannel.removeAttribute("tabindex");
    } else {
      emailChannel.removeAttribute("href");
      emailChannel.setAttribute("aria-disabled", "true");
      emailChannel.classList.add("channel-pending");
      emailChannel.setAttribute("tabindex", "0");
      const detail = emailChannel.querySelector("[data-email-detail]");
      if (detail) {
        detail.textContent = "Adresse officielle à confirmer — WhatsApp disponible";
      }
    }
  }

  function syncEmailSubmit() {
    if (!emailSubmit) return;
    if (hasOfficialEmail()) {
      emailSubmit.disabled = false;
      emailSubmit.removeAttribute("title");
    } else {
      emailSubmit.disabled = true;
      emailSubmit.title =
        "Adresse e-mail BelkaCreator non publiée — utilisez WhatsApp pour l’instant";
    }
  }

  function readFields() {
    return {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      subject: form.subject.value.trim(),
      message: form.message.value.trim()
    };
  }

  function validateFields(fields) {
    if (!fields.name || !fields.email || !fields.subject || !fields.message) {
      setStatus("Merci de remplir tous les champs.", "is-error");
      return false;
    }

    if (!isValidEmail(fields.email)) {
      setStatus("Veuillez indiquer une adresse e-mail valide pour le rappel.", "is-error");
      return false;
    }

    return true;
  }

  syncEmailChannel();
  syncEmailSubmit();

  if (emailChannel && !hasOfficialEmail()) {
    emailChannel.addEventListener("click", function (event) {
      event.preventDefault();
      setStatus(
        "Aucune adresse e-mail officielle n’est encore publiée. Utilisez WhatsApp (+243 832 423 088) ou GitHub.",
        "is-error",
        WHATSAPP_URL,
        "Ouvrir WhatsApp"
      );
    });
  }

  if (emailSubmit) {
    emailSubmit.addEventListener("click", function () {
      form.dataset.submitMode = "email";
    });
  }

  if (whatsappSubmit) {
    whatsappSubmit.addEventListener("click", function () {
      form.dataset.submitMode = "whatsapp";
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const fields = readFields();
    if (!validateFields(fields)) return;

    const mode = form.dataset.submitMode || (hasOfficialEmail() ? "email" : "whatsapp");

    if (mode === "email") {
      if (!hasOfficialEmail()) {
        setStatus(
          "Le formulaire e-mail est prêt, mais BelkaCreator n’a pas encore publié d’adresse. Envoyez via WhatsApp.",
          "is-error",
          WHATSAPP_URL,
          "Ouvrir WhatsApp"
        );
        return;
      }

      const mailto = buildMailtoUrl(fields.name, fields.email, fields.subject, fields.message);
      openMailto(mailto);
      setStatus(
        "Votre client e-mail s’ouvre avec le message prérempli. Envoyez-le depuis votre boîte mail.",
        "is-success",
        mailto,
        "Rouvrir le brouillon e-mail"
      );
      return;
    }

    const whatsapp = buildWhatsAppUrl(fields.name, fields.email, fields.subject, fields.message);
    const openMode = openWhatsApp(whatsapp);

    if (openMode === "tab") {
      setStatus(
        "WhatsApp s’ouvre avec votre message. Cliquez sur Envoyer dans WhatsApp pour me contacter.",
        "is-success",
        whatsapp,
        "Ouvrir WhatsApp"
      );
    } else {
      setStatus("Redirection vers WhatsApp…", "is-success", whatsapp, "Ouvrir WhatsApp");
    }
  });
})();
