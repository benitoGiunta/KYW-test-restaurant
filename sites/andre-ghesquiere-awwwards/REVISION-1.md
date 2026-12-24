# Révision 1 · André et Ghesquiere · awwwards (revue REVUE-1.md)

9 findings corrigés (F1 : 2, F2 : 2, F3 : 5), 0 refusé, 0 impossible. Build OK, contrôle métier sans ALERTE.
Vérification ciblée : mini-script Playwright sur `serve.mjs dist` (port 5436), 0 erreur de page.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | sous 22rem, marque limitée à 8rem, sur deux lignes (`site.css`) | écart marque / téléphone 64 px à 320, 84 à 340, 96 à 352, 27 à 360 ; `scrollWidth` égal à la fenêtre ; capture à 320 |
| F1-2 | corrigé | texte de l'internement : crime ou délit contre l'intégrité, trouble mental, risque de nouvelles infractions (loi du 5 mai 2014, art. 9) (`data/site.ts`) | « crime ou un délit » présent sur `/matieres/#internement` |
| F2-1 | corrigé | légende de la baie en langage clair ; la consigne « Choisissez un nom » est masquée sans JS (`index.astro`, `site.css`) | captures de la baie à 320 et 1440 |
| F2-2 | corrigé | bordure de 2 px au repos sur `.porte__nom` (`site.css`) | captures à 320 et 1440 ; aucun nom tronqué |
| F3-1 | corrigé | `.baie-vide` à 30svh sous 40rem (`site.css`) | 253 px de haut à 390x844 |
| F3-2 | corrigé | phrase « Les rendez-vous ont lieu au cabinet » retirée (`rendez-vous.astro`) | grep `dist/` : 0 |
| F3-3 | corrigé | TVA BE 0817.612.901 (publiée au pied du site du cabinet) et BE 0817.575.188 (BCE : assujetti, `dossier.md`) (`mentions.astro`) | les deux lignes lues sur `/mentions/` |
| F3-4 | corrigé | `.duo__texte h2` : `display: flow-root` et marge de 1,25rem (la marge négative du masque SplitText annulait la marge seule) | écart h2 / texte 20 px à 320 et 1440 |
| F3-5 | corrigé | transition 0,45 s puis 0,55 s (`motion/seuil.ts`, `DESIGN.md`) ; méta d'accueil « circulation routière » | navigation Mentions vers Matières : rideau refermé ; grep « roulage » : 0 |

Texte du premier écran inchangé : `og.png` conservée. Hypothèse (F3-3) : le numéro de TVA d'un assujetti belge est son numéro BCE.
