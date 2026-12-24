# État · consultants-gestion-d13

## Fait (phase 1, structure et contenu)
- Copie du socle, `DESIGN.md`, polices (DM Mono 500, DM Sans 400-600), tokens et styles d13 (fin de `base.css`).
- Accueil (h1, question, `Inscription.astro`), expertises, 8 fiches, études de cas filtrables (radios + `:has`), cabinet, contact, proposition, 404. Textes propres dans `src/data/d13.ts`.
- Inscription fonctionnelle : succès → `sessionStorage` → `/expertises/acquisition/#confirmation`, confirmation en tête (vérifié à 1440 et 390).
- Build OK ; `controle-gabarit` : 0 FAIL, 10 WARN.

## WARN connus
- `page-pauvre` (6) : fiches peu documentées (le cahier les veut courtes) et pages proches du seuil.
- `phrases-copiees-accueil` (2) : titres du registre et déroulé repris par la destination de la signature, comme le demande le cahier.
- `canonical-404` : socle. `erreur-controle` sur `/` : la validation de l'inscription change de page pendant le test d'envoi (voulu).

## Reste
- Phase 2 (opus) : montée de la bande 24 → 100 svh (500 ms) puis transition de vue vers la fiche (`@view-transition` ou ClientRouter, le cahier le demande) ; états 0 / 50 / 100 % ; reduced motion ; `data-motion` des sections ; hover et focus. L'attache : `components/Inscription.astro` (écouteur `formulaire:succes`, redirection immédiate à remplacer par l'animation).
- Phase 2b : pages intérieures (variantes de signature : bande en pied, choix en bande déjà posés).
- Phase 3 : captures complètes, `apercu.png`, `FICHE.md`, `RAPPORT.md`.

## Pièges
- L'URL de destination doit contenir « confirm » : `controle-gabarit` juge ainsi le succès d'un envoi qui change de page.
- `.section .question` est réduite à `--t-xl` ; la grande question est celle du premier écran et de la bande de pied.
- Le bouton d'envoi de l'inscription est placé par `grid-area` (≥ 900 px) ; l'ordre du DOM (nom, e-mail, bouton) suit l'ordre visuel.
