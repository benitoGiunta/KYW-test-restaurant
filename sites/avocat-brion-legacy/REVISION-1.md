# Révision legacy · Yvon Brion · passe 1 (ciblée F0, F1, F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | « Compétences » sans les paragraphes famille et divorce ; accueil : présentation, histoire, territoire retirés au profit d'une phrase sourcée dans la bande encre ; conduite du dossier sur famille et divorce seulement (`index`, `le-cabinet`, `matieres`) | script Playwright : « La conduite de votre dossier » présent sur 2 pages sur 8 contrôlées |
| F2-1 | corrigé | « Envoyer un e-mail » pour le `mailto:`, « Ouvrir le formulaire » partout (`Joindre`, `index`) | liens relevés dans le DOM |
| F2-2 | corrigé | 4 woff2 dans `public/fonts`, `@font-face` et preload, Google Fonts retiré (`Base.astro`) | 0 requête externe, polices chargées, grep `fonts.g` vide |
| F2-3 | corrigé | lien direct vers le PDF du code en vigueur au 30/04/2026 sur avocats.be (`mentions`, `deontologie`) | curl : 200, application/pdf |
| F2-4 | corrigé | « les juges de la famille » (`site.ts`) | grep `Juges aux` vide dans `dist/` |
| F2-5 | corrigé | `.pied` devient un `div` (`Footer.astro`) | un seul `footer` hors section par page (pied KYW) ; axe non relancé |
| F2-6 | corrigé | paragraphe dans la tête de page, deux colonnes, puis conduite du dossier | captures 1440 et 390 de la page famille |
| F2-7 | corrigé | token `--color-field` oklch(98%) | fond calculé rgb(245, 249, 252), capture `/contact/` |
| F2-8 | corrigé | `og:*`, `canonical`, JSON-LD `LegalService` (adresse BCE, téléphone, e-mail), `public/og.jpg` 1200×630 | grep dans `dist/` |

F3 non traités (hors périmètre).

Contrôles : build exit 0 (10 pages) ; 390 et 1440 sans débordement, sans erreur console. sloplint (accueil, famille) : les deux FAIL introduits par la révision (48, couleur hors token ; 26a, anneau de focus sur la bande encre) sont corrigés ; restent des WARN 49 antérieurs et, sur la page famille, un REFLEX 44c (tête courte : page de texte, composition demandée par F2-6).
