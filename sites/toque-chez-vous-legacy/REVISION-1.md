# REVISION-1 · toque-chez-vous · legacy

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `src/styles/page.css` : reset mobile `.g12 > *` au lieu de `[class^="c"]` | largeur h2 = conteneur : 358/358 à 390 px, 635/720 à 768 px (avant 109 et 219 px) ; scrollWidth = largeur à 390/768/1440 |
| F2-1 | corrigé | espace insécable avant « : » dans `Formules.astro`, `Devis.astro`, `Pied.astro`, `src/data/site.ts` | grep `dist/.../index.html` : 0 occurrence de « lettre + espace + : » |
| F2-2 | corrigé | `page.css` : `min-block-size: 24px` + inline-flex sur `.link`, bandeau, contact, pied (44 px tactile inchangé) | mesure Playwright : 0 lien de moins de 24 px de haut à 390/768/1440 |
| F2-3 | corrigé | `src/layouts/Base.astro` : canonical, og:*, twitter:*, JSON-LD `CateringService` (nom, adresse, tél., e-mail, devis, sans horaires) ; `public/photos/og-1200x630.jpg` (photo 01 recadrée) | grep dist : 1 ld+json, canonical, og:image, twitter:card présents |
| F2-4 | refusé | aucun | les mesures de la QA concernent la 404 du serveur de test, pas celle du site |

F0 : aucun. F3 non traités (hors liste). sloplint : 0 FAIL, 0 WARN. Hypothèse : l'URL canonique suit `Astro.site` injecté par build-site.mjs. Non vérifié : favicon (F3-6), polices (F3-4), CLS (F3-5).
