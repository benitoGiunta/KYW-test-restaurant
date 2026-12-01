# REVISION-1 · la-toque-noire · legacy

| id | décision | changement | preuve |
|---|---|---|---|
| F0 | rien à faire | - | - |
| F1-1 | corrige | `page.css` : nom masqué sous 27rem | mesure 320/360/381/390/412/430 : nom masqué, scrollWidth = fenêtre ; 768+ : pas de recouvrement |
| F1-2 | corrige | `page.css` : `.hero-adresse { white-space: normal }` | texte de l'adresse dans la carte à 320 à 1280 px (écart négatif) |
| F1-3 | corrige | `site.ts` : alt de la salle neutre « Photographie de remplacement : … bougies … bar » | grep source |
| F2-1 | corrige | `Pied.astro` : `<footer>` devenu `<section aria-label="Pied du site">` | axe à 390 px sur /, avis, contact : 0 violation |
| F2-2 | corrige | `Base.astro` : openingHoursSpecification, sameAs, hasMenu retiré | grep dist : présent |
| F2-3 | corrige | `public/photos/og-1200.png` (logo sur crème, sans texte) + og:image, twitter large | grep dist contact : og:image présent, fichier dans dist |
| F2-4 | corrige | `page.css` : liens Facebook et « Tous les avis » en inline-flex, min-height 24 px | mesure : 24 px |
| F2-5 | corrige | `site.ts` : alt du vin aligné sur desc | grep source |
| F2-6 | corrige | `page.css` : `.salle` sans aspect-ratio en desktop, width 100 %, overflow hidden | largeur 1024 = 1024 (et 1280 = 1280) |

F3 non traités (hors liste). Hypothèse : horaires du JSON-LD conformes à la page (midi à confirmer). Site publiable.
