# Révision portfolio · Englebert · passe 1

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1 F0 | corrigé | « pendant plus de 20 ans » retiré (`site.ts`) | grep « 20 ans » dans dist : 0 page |
| R2 F1 | corrigé | citation finale retirée de l'ouverture (`index.astro`) ; corps réduit si hauteur < 720 px (`base.css`) | haut du premier mot / bas en-tête 72 px : 1024x700 = 107, 1280x720 = 95, 1366x768 = 95, 1440x900 = 106 ; boutons dans l'écran |
| R3 F2 | corrigé | `h2` redit remplacé par l'accroche ; « Ce que cela recouvre » retirée des deux matières à 2 thèmes (`[id].astro`) | grep : rubrique sur liberté d'expression seule ; capture procédure |
| R4 F2 | corrigé | hors accueil, le chapô suit le titre (`Empile.astro`) ; honoraires sans chapô | captures cabinet, honoraires |
| R5 F2 | corrigé | citation et phrase « procédure » retirées de l'ouverture ; second vide : spécialisations reconnues (2007, 2012, `donnees.json`) | grep « il y a une cause » : 0 |
| R6 F2 | corrigé | phrases en « je » citées et signées Jacques Englebert ; nouveaux sous-titres (`cabinet.astro`, `site.ts`) | capture cabinet ; phrases présentes dans `site-actuel/textes/` |
| R7 F2 | corrigé | « Les correspondances se font par e-mail, sans courrier papier. » (`contact.astro`) | grep dist |
| R8 F2 | corrigé | phrase neutre sur l'honoraire de résultat en fin de page (`honoraires.astro`) | grep : page Honoraires seule |
| R9 F2 | corrigé | mobile : titre, identité, deux boutons ; mots écartés (`base.css`) | capture 390x844, scrollWidth 390 |

9 corrigés, 0 refusé, 0 impossible. F3 (R10 à R14) hors liste. Build : `pnpm build:site` réussi. Pas de QA complète.
