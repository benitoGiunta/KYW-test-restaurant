# Revue legacy · Le D'Arville · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans changement depuis la passe 1) : une table de ferme en vert forêt profond, titres Prata, une pilule jaune-vert « Réserver », façade et plats en photo, sobre, sans animation.

Scores /10 :
- Design 7 : inchangé ; pages intérieures encore aérées (chèque cadeau : `main` de 768 px pour 3 lignes, planche `dar-r2-planche-pages.png`) mais texte à 16 px sous les h1.
- Usabilité 8 : 0 violation axe (18 cas : 9 pages x 1440/390, axe complet), 0 cible < 24 px en mobile ; 8 liens de pied à 22 px en desktop (F3 non traité).
- Créativité 6 : inchangé, aucune retouche demandée.
- Contenu 7 : F1 de la passe 1 levé, mais la révision a ajouté une procédure non prouvée sur le chèque cadeau (F1-1 ci-dessous).
- Technique 9 : build OK (9 pages), 0 erreur console, 0 requête en échec, scrollWidth = fenêtre sur 18 cas, un seul `<footer>`, JSON-LD présent sur accueil et réservation.

Preuves : `dist/` (08:57) postérieur à `src/` (`find -newer` vide) et aux captures de QA-revue2 (08:58 à 09:03) : planche `.shots-le-darville-legacy-revue2/home/planche.png` ouverte (accueil, menus, mobile) ; script maison (axe-core de `node_modules`, console, requêtes, débordement, balises, tailles calculées, cibles, 9 pages dont `404.html` réelle x 1440 et 390 px, défilement par 300 px) via `scripts/q.sh`, journal `.logs/relecteur-mesure.log` ; planche PIL des pages modifiées (chèque cadeau, séminaires, traiteur à 1440 ; chèque cadeau et séminaires à 390) ouverte ; mesure d'écart sous-titre/contenu `.logs/relecteur-gap.log`. Serveur sur le port 4871, PID 4051, arrêté par `kill`.

## Vérification des corrections annoncées (REVISION-1.md)
| Item | Résultat | Preuve |
|---|---|---|
| T-invente-1 (F1) séminaires | CONFIRMÉ | « Piscine chauffée. Terrasse et parking privé : à confirmer. » (dist) ; « piscine chauffée » de la Villa prouvée par `dossier.md:46` et `donnees.json` ; le reste marqué à confirmer |
| F2-1 JSON-LD | CONFIRMÉ | `ld+json` = 1 sur accueil et réservation, 0 ailleurs ; `Restaurant` avec nom, tél., e-mail, adresse Rue d'Arville 94 / 5100 / Wierde, jeudi soir, vendredi-samedi midi et soir, dimanche midi, sans heures inventées, conforme aux horaires du dossier |
| F2-2 note interne | CONFIRMÉ | « Prix des desserts : à confirmer. » ; « ne figurent pas » : 0 occurrence dans le dist |
| F2-3 lisibilité | CONFIRMÉ, partiel comme annoncé | `getComputedStyle` : `main p` 21 px (lead) / `.prose p` et `.fill` 16 px à 1440, 18 / 16 px à 390 ; reste à 14 px : légendes de photos, `.label`, `.conges`, pied du site, listes de la home (voulu, secondaire) ; `kyw-footer__note` 12 px (paquet commun) |
| F2-4 pages creuses | PARTIEL | écart lead → premier contenu mesuré **84 px** (1440 et 390) sur 7 pages, contre 100 à 150 avant ; la révision annonce 24 px en mesurant seulement `.pagehead` → bloc suivant (le padding haut du bloc suivant n'est pas compté). Phrase ajoutée sur le chèque cadeau : voir F1-1 |
| F2-5 landmark | CONFIRMÉ | `footer` = 1 par page sur 9 pages x 2 largeurs ; axe `landmark-no-duplicate-contentinfo` absent (0 violation sur 18 cas) |

## Findings (par gravité)

### F0 bloquant
Aucun.

### F1 majeur
- **F1-1 T-invente (procédure déduite, introduite par la révision)** · `src/pages/cheque-cadeau.astro:10` · « Pour l'obtenir, appelez ou écrivez-nous. » La page source `site-actuel/pages/cheque-cadeau.html` ne contient que le titre, l'adresse et les horaires (aucun texte sur le chèque) ; `dossier.md` et `donnees.json` ne donnent que le nom de la page. Que le chèque s'obtienne par téléphone ou par e-mail est une procédure non prouvée (leçon commune : « par téléphone », « sur demande » = invention). Correction : « Offrez une table au D'Arville : le restaurant propose un chèque cadeau. » puis le slot « Montants et modalités : à confirmer » (déjà présent) ; garder les boutons Appeler / Écrire comme contacts du restaurant, sans phrase qui dit de procéder ainsi.

### F2 mineur
- **F2-4 résiduel (écart de 84 px)** · `src/styles/page.css:138` (`.pagehead`, padding-bas 24 px) + padding haut du bloc suivant (~60 px) : l'écart sous-titre / contenu reste de 84 px sur toutes les pages et la page chèque cadeau est toujours quasi vide (768 px de `main`, une photo, un slot « à confirmer »). Correction : réduire aussi le padding haut du premier bloc après `.pagehead` (cible ~40 px au total) ; ne pas inventer de contenu. Rectifier la preuve de REVISION-1 (24 px est faux, 84 px mesurés).

### F3 finition (non traités en passe 1, toujours présents, hors périmètre de la révision)
- **F3-1** guillemets « Tendance de saison » : espaces ordinaires (« Menu « Tendance de saison » » se coupe sur la ligne en mobile).
- **F3-2** accueil, bloc « 23 h / room service, jusqu'à » : libellé après le chiffre toujours illisible tel quel (planche m-04-scroll).
- **F3-3** 8 liens de pied de page à 22 px de haut à 1440 px (tél., e-mail, 6 liens) ; 0 en mobile.
- **F3-4** pas d'`og:image` ni d'`og:title` (0 sur 18 cas), polices via Google Fonts.
- **F3-5** 5 fichiers `-1600.webp` > 300 Ko.
- **F3-6** `/404.html` à 1440 px : page de 900 px, pied KYW arrêté avant le bas de la fenêtre.
- **F3-7** (nouveau) `.conges` (jours de fermeture 2027) en 14 px à gris atténué : information utile, passer à 16 px.

## Faux positifs écartés
- QA : violation axe `color-contrast` sur la « 404 » : réponse brute de `serve.mjs` ; `/404.html` réelle : 0 violation axe, h1 et lang présents.
- QA : `skipLinkFirst: false`, « Hover sans changement » : déjà écartés en passe 1.
- QA : 3 pages capturées sur 9 : couvert par le script maison sur les 9 pages x 2 largeurs.
- Les 8 cibles de 22 px signalées par le QA sont les liens du pied (F3-3), pas une régression.

## Ce qui est bien (à ne pas casser à la révision)
1. Pied de site passé en `<section aria-label>` : un seul `contentinfo`, 0 violation axe sur 18 cas, mise en page du pied identique.
2. JSON-LD `Restaurant` sobre, sans heures inventées, uniquement sur accueil et réservation.
3. Honnêteté du contenu : slots « à confirmer » visibles (séminaires, traiteur, chèque cadeau, desserts), mention KYW + logo unique + noindex sur 9/9 pages, 0 tiret cadratin.
