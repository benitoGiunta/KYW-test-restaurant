# Révision raw-skills · Le 54 · passe 2 (ciblée : F0, F1, F2)

3 corrigés, 0 refusé, 0 impossible. Aucun F0.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R2-1 | corrigé | en mobile, l'en-tête collant ne contient plus que le logo et « Réserver » ; la navigation est un `nav` frère, qui défile (`Entete.astro`, `global.css`). La `nav` de l'en-tête reste pour le bureau ; une seule des deux est affichée | 5 pages à 320, 360 et 390 px, `scrollY` 600 : en-tête 0-64, « Réserver » 13-52, logo entier, nav sortie de l'écran ; une seule nav visible ; `scrollWidth` égal à la fenêtre ; 1440 inchangé ; capture 390 |
| R2-2 | corrigé | numéros retirés, `ul`, losanges vides (`maison/index.astro`, DESIGN.md). Ordre des blocs inchangé : date de la formation à demander au client | texte rendu et capture 1440 |
| R2-3 | corrigé | `width={260} height={167}` (`Entete.astro`) | `naturalWidth` 260 pour 86 px (DPR 2), 72 et 56 px (DPR 3) : aucun agrandissement |

R2-4 (F3) est réglé du même coup : l'ordre du DOM suit l'ordre visuel en mobile (logo, Réserver, nav). Autres F3 non traités.
Build : `scripts/q.sh revision-build pnpm build:site sites/le-54-raw-skills`, exit 0, 5 pages. Pas de QA complète ni d'audit axe relancé.
