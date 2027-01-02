# CONTROLE D5 · sabai-sabai-raw-skills (phase 3, 02/01/2027)

Mesures Playwright ciblées à 390, 768, 1280, 1440 (captures : `.shots-sabai-qa3/`, `.shots-sabai-sabai-raw-skills-build/`).

| R | État | Preuve |
|---|---|---|
| R1 | tenu | Panier vapeur : hublot, couvercle, cerclage, étage, pince visibles sur les 5 pages |
| R2 | tenu | Accueil (scène, étages alternés, bande de chiffres), carte (sélection, étages repliables), maison (tour, citation), infos (plan, numéro), 404 : motifs conformes à PLAN-SECTIONS.md |
| R3 | tenu (à l'oeil) | Premiers écrans 1440×900 pleins sur capture ; pas de mesure DOM des vides |
| R4 | tenu | h1 accueil 117 px à 1440, « Le Thaï Café de Forest » |
| R5 | tenu | DPR 2, 1440 et 390 : aucun fichier image sous 1,45 × largeur affichée ; héros distinct par page |
| R6 | tenu | Panier de dim sum au premier écran de l'accueil |
| R7 | sans objet | 18 photos réelles |
| R8 | tenu | Antonio + Newsreader ; aucun texte sous 15 px (4 largeurs) ; contrastes AA (phase 2) |
| R9 | tenu | Fonds riz, ardoise, encre en alternance ; matière bambou |
| R10 | tenu (phase 2) | Entrée, révélation, filtre, transition à élément partagé ; 124 survols à 2 propriétés ou plus ; aucun élément caché sans JS (revérifié) |
| R11 | tenu | 278 lignes, 25 étages, filtre (« scampi » : 8 plats), index collant ; 5 958 px à 390 (limite 6 000) |
| R12 | tenu | 278 lignes, 278 prix |
| R13 | tenu | Quatre plats nommés avec prix sur l'accueil |
| R14 | tenu | Faits tirés de donnees.json ; aucune mention de méthode visible |
| R15 | tenu avec réserve | Répétitions limitées aux rappels (pied, 278, adresse) ; relecture orthographique à la lecture des captures, sans correcteur automatique |
| R16 | tenu | Réserver en accent, en-tête collant ; numéro en grand une fois (infos) |
| R17 | tenu | 390×844 : titre et image au premier écran ; CTA principal dans l'en-tête, visible partout |
| R18 | tenu | h1 intérieurs en bas à 428 px au plus à 1440×900 |
| R19 | tenu | `verifier-livraison.mjs` OK, polices 44,8 Ko |
| R20 | tenu | Relecture ci-dessous |
| R21 | tenu | 0 glyphe dans dist/ (HTML, CSS) |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 1440 (390→800→390 en phase 2) |

## Relecture R20 (pleine page 1440 et 390, 5 pages)
En-tête, ouvertures, étages de l'accueil, bande de chiffres, sélection et étages de la carte, tour et cartes de la maison, plan, pieds.

Corrigé en un tour, vérifié par capture ciblée :
- accents des capitales qui mordaient la ligne du dessus dans les titres (interligne relevé) ;
- h1 intérieurs élargis (18ch) pour rester dans les 500 px (R18) ;
- nom de rue du plan qui chevauchait le repère « 59 » ;
- attribut `sizes` des petits hublots de la carte (image trop petite en mobile) et de la 404 ;
- surtitre « Prix sur place » au-dessus de prix affichés, remplacé par « Tarifs servis à table » ;
- meta description de la page maison raccourcie.

## Constats d'audit non retenus
- Focus « invisible » (« Ouvrir la carte », champ de recherche) : contour de 3 px présent au clavier.
- 404 de l'audit (contraste, petite cible) : page du serveur de captures sur une adresse inexistante, pas `404.html`.
- Tiret de « pomme–mangue » : libellé du plat dans les données.
