# ETAT · le-mechoui-raw-skills · fin de phase 1 (02/01/2027)

## Fait
- Direction (DIRECTION.md) : 3 directions, retenue « la broche de l'enseigne » (filet du logo `02-logo.png`).
- DESIGN.md (jetons en front matter, palette du lieu, deux voix, composants Enseigne / Broche / Pique / Braise / Tige de ligne, table photo, R1-R22, Outils raw-skills : O5, O7, O8, O12).
- PLAN-SECTIONS.md.
- Pages statiques : accueil, carte (59 plats, 59 prix vérifiés), avis, infos & accès, 404. Pied du restaurant + barre collante mobile + pied KYW.
- Polices auto-hébergées : Libre Caslon Text + Switzer 400/600 (59,9 Ko, préchargées). Images AVIF/WebP via astro:assets.
- og:image 1200 × 630 composées (`og.mjs`, Playwright), favicon / apple-touch-icon (PIL), JSON-LD Restaurant, 404 de marque.
- Build OK (`scripts/q.sh le-mechoui-raw-skills-build node scripts/build-site.mjs sites/le-mechoui-raw-skills`) ; `verifier-livraison.mjs` : OK R19 (dont R21 glyphes = 0, aucune mention de méthode).

## Reste (phases 2 et 3)
- Aucune capture faite (phase 1 sans QA navigateur) : vérifier R3 (scène 1440 × 900), R17 (390 × 844 : en-tête sur 2 rangées, broche en rangées), R22 (débordements), position de la légende « Mixed grill » sous la photo.
- R10 : séquence d'entrée (pièces qui glissent sur la broche), révélation de la broche au défilement, interaction signature, transition de page `view-transition-name` sur l'Enseigne.
- Refero et le socle D (DESIGN.md lint/export, web-typography, Modern Web Guidance, Emil Kowalski) non téléchargés : à faire en phase 2 ; les variables CSS de global.css sont écrites à la main d'après le front matter.
- CONTROLE.md (R1-R22) et relecture R20 : phase 3.
- Commit de phase 1 fait (site, dist/le-mechoui/raw-skills, leçon proposée).

## Décisions et hypothèses
- Téléphone : 0494 48 83 89, celui de l'entrée `data/restaurants.json` (donnees.json cite trois numéros contradictoires).
- Horaires : ceux de donnees.json, sans la mention de méthode ; phrase client « Un doute sur l'ouverture du jour ? Un appel suffit. » ; aucun statut ouvert/fermé (R14).
- Action principale : « Commander en ligne » vers le-mechoui.be (commande Takeaway.com) ; pas de réservation de table (aucune trouvée).
- Page « esprit du lieu » remplacée par « Les avis » : histoire et équipe absentes de donnees.json ; les avis et notes réels portent l'esprit.
- Boissons : noms de plateforme normalisés (« Fanta Orange, 33 cl »), prix inchangés. « boeuf » → « bœuf », « bonne brochettes » → « bonnes brochettes » dans l'avis cité.
- Photo 01 (banque de plateforme) gardée en bandeau 1066 px max sous la broche de l'accueil, jamais ailleurs ; couverte par la mention KYW « données illustratives ».
- Archivo (90 Ko) remplacée par Switzer pour tenir ≤ 60 Ko.
