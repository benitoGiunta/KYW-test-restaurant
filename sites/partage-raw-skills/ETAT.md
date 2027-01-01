# Partage · raw-skills · ÉTAT (fin de phase 1 sur 3, 01/01/2027)

## Fait
- Direction (`DIRECTION.md`) : audit, 3 directions, choix « les lames du signe mural » (photo `04-salle-signe-mural.jpg`).
- Système (`DESIGN.md`) : palette du lieu avec fichiers, deux voix (Syncopate 700 / Spectral 400, 38 Ko), R1 à R22 en Do's and Don'ts, 4 composants de l'objet (Lame, Demi-lune, Emboîtement, Signe), table photo → emplacement, « Outils raw-skills » (O1, O5, O7, O8, O12 retenus). Lint `@google/design.md` : 0 erreur (avertissement « primary » corrigé ensuite, pas relancé).
- Plan (`PLAN-SECTIONS.md`) : motifs par page, forme exclusive par page.
- Données : `src/data/site.ts` + `src/data/carte.json` (généré depuis donnees.json par un script de scratchpad : œ, apostrophes, prix fr-BE « 8,50 € », vins verre + bouteille). 118 lignes de carte, tous les prix présents (118 `plat__prix`).
- Pages : accueil (scène du signe, 5 plats, lunch emboîté, salle, appel), carte (vedette lunch, sélection illustrée, cuisine ouverte en grille, bar en 14 `details` + index collant), maison (citation, l'objet, frise 3 dates, équipe, presse), infos (grille jours × services sans heures, téléphone géant unique, plan schématique SVG, groupes / bon cadeau / réseaux), 404 de marque.
- Livraison : og 1200×630 par page (PIL, police DejaVu en attendant une composition navigateur), favicon SVG/ICO, apple-touch-icon, JSON-LD Restaurant, canonical, noindex, mention KYW unique. Build OK, `verifier-livraison.mjs` : OK R19.

## Reste (phases 2 et 3)
- Phase 2 : mouvement R10 (entrée des lames, révélation demi-lune, interaction signature, view-transition du titre), survols à 2 propriétés à vérifier sur tous les liens ; filtre de carte (R11 le demande) à ajouter en JS progressif ; og recomposées en Syncopate par capture navigateur.
- Phase 3 : QA navigateur complète (R3 vides du premier écran, R4 taille h1, R5 ratio naturalWidth, R17 héros 390×844, R22 largeurs 390/768/1280, hauteur carte mobile < 6 000 px), `CONTROLE.md` (tableau R1 à R22), relecture R20.
- Points à surveiller en premier : chevauchement des lames sur la photo du héros (`margin-right` négatif de `.scene__lames`), masque concave de la lame 3 et du lunch (radial-gradient), `top` de l'index collant de la carte (61 px / 92 px supposés pour la hauteur d'en-tête), hauteur du plan SVG en mobile.
- `pnpm index` non lancé (à faire à la fin de la variante).

## Décisions et hypothèses
- Heures de service omises (non publiées par le site officiel, sources divergentes) : seule la grille des fermetures officielles (dimanche, lundi, mardi midi) ; mardi soir affiché ouvert, déduit des fermetures officielles.
- Menus 49 € et 67 € omis (non confirmés) ; lunch 38 € sans les plats datés du 21/10/2026.
- Téléphone : +32 81 81 00 98 (site officiel) seulement.
- Aucune photo en pleine largeur (sources ≤ 1200 px) : O2 et O3 écartés.
- Socle D (Refero, web-typography, Modern Web Guidance, Emil Kowalski) non téléchargé : budget de réponses ; skills du harnais copiées dans `~/.claude/skills/` et appliquées.
- Photo 11 (cuisinier) sans nom : identité non prouvée.
- `Tripe Karmeliet` corrigé en « Tripel Karmeliet », « (sic) » retiré de « Marre Méditerranée » (normalisation R11).
