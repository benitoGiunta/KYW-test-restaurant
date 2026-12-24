# ETAT · consultants-gestion d08

## Fait (phase 1 : structure et contenu, 24/12/2026)
- Copie du socle, `name`, `motion: M0`, Switzer 400/500/700, favicon, og.jpg, DESIGN.md.
- Toutes les pages (15) : accueil, expertises + 8 fiches, études de cas, cabinet, contact, proposition, 404.
- `Trou.astro`, `Phrase.astro` (V2), `PhraseEntretien.astro` (V1), `data/voix.ts` (voix, phrases des cas, `sansAge`).
- `Formulaire.astro` : seul ajout, un slot qui remplace la liste des champs (script et écran de succès inchangés).
- Build OK ; envoi testé à 1440 et 390 (erreurs, résumé du besoin, succès), aucune erreur console.
- `controle-gabarit` : 0 FAIL, 16 WARN.

## WARN justifiés
- `page-pauvre` (5) : fiches évaluation, montage, reporting, conseil stratégique, transmission familiale ; le cahier les veut
  courtes, sans remplissage.
- `phrases-copiees-accueil` (11) : la phrase-formulaire (signature, reprise par le cahier) et les questions des besoins.

## Reste
- Phase 2 (opus) : signature et art direction : apparition du résumé, états de la phrase (vide, focus, rempli, erreur,
  envoyé), rythme typographique des bandes (les bandes basses sont sages, petit texte en colonne de droite), planche à deux
  avec l'étalon.
- Phase 2b : pages intérieures (index des cas, cabinet, fiches).
- Phase 3 : captures complètes (`capture-gabarit`), `apercu.png`, `FICHE.md`, `RAPPORT.md`.

## Pièges
- Une liste dont un libellé contient un chiffre (options d'un `<select>`) compte comme texte visible pour
  `valeur-absente-des-donnees`.
- Les captures pleine page montrent les portraits vides (chargement différé) : défiler avant de juger.
- Les sélecteurs `:has(option[value="…"])` reprennent le nom d'expertise passé par `fr()` (apostrophe typographique).
- Sous 640 px, `.colle` passe en `display: contents` et `.ponct` disparaît (un champ par ligne).
- Port utilisé par cette phase : 4387 (serveur arrêté).
