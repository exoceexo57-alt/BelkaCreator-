# BelkaCreator — Portfolio freelance

Site portfolio statique pour **BelkaCreator** (développeur web freelance).  
Stack stricte : **HTML5 · CSS3 · Vanilla JavaScript · Lucide Icons (CDN)**.

## Ouvrir localement

Aucune installation ni build n’est requis.

### Option 1 — fichier direct

Ouvrez `index.html` dans votre navigateur (double-clic ou « Ouvrir avec »).

### Option 2 — serveur local (recommandé)

Depuis la racine de ce dépôt :

```bash
# Python 3
python3 -m http.server 8080

# ou Node (si disponible)
npx --yes serve -l 8080
```

Puis visitez [http://localhost:8080](http://localhost:8080).

## Structure

```
├── index.html
├── pages/          # À propos, Compétences, Projets, Services, Contact
├── css/            # style.css, responsive.css, animations.css
├── js/             # main.js, navigation.js, animations.js, contact.js
├── images/         # logo, profile, projects, icons
└── README.md
```

## Pages

| Page | Fichier |
|------|---------|
| Accueil | `index.html` |
| À propos | `pages/about.html` |
| Compétences | `pages/skills.html` |
| Projets | `pages/projects.html` |
| Services | `pages/services.html` |
| Contact | `pages/contact.html` |

## Placeholders à remplacer (Exo)

- Photo de profil : `images/profile/placeholder.svg`
- E-mail de contact : `js/contact.js` (`CONTACT_EMAIL`) et liens mailto sur Contact
- WhatsApp : lien `wa.me` sur `pages/contact.html`
- Réseaux sociaux (GitHub, LinkedIn) : liens placeholder sur Contact
- Captures réelles des projets (hors démos SVG) dans `images/projects/`
- Identité / textes personnels si vous souhaitez enrichir la page À propos (sans inventer de parcours)

## Formulaire de contact

Le formulaire utilise un flux **mailto** honnête : aucune donnée n’est envoyée à un serveur.  
Remplacez `contact@belkacreator.example` par votre adresse réelle avant mise en production.

## Licence

Contenu et code du portfolio BelkaCreator — usage privé / personnel selon les choix du propriétaire.
