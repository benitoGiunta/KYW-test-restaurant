# ETAT · consultants-gestion-d07

## Fait (phase 1, structure et contenu)
- DESIGN.md (concept, système, wireframes, 22 consignes) ; polices Clash Display 600 + General Sans 400/500 locales.
- Accueil : bande d'encre + 4 bandes (`Bandes.astro`, ouverture/filets 8 px, flèches haut/bas, Échap, formulaire unique
  `#entretien-accueil` déplacé dans la bande ouverte et besoin prérempli), conseil financier, 9 cas en 3 groupes,
  chiffre FUSACQ, associés, entretien V1.
- /expertises, /expertises/[id] (8), /etudes-de-cas, /cabinet, /contact (V1, choix en bandes), /proposition (V2), 404.
- Données d07 : `src/data/situations.ts` ; styles : section « d07 » de `base.css`, aplats dans `tokens.css`.
- Build OK ; controle-gabarit : 0 FAIL.

## Reste
- Phase 2 (opus) : transition de déploiement 500 ms (grid / flex-basis), états 0/50/100 % lisibles, entrées M1
  (`data-motion` déjà posé sur quelques listes), hover/actif des bandes et des filets, planche contre to-top,
  reduced motion.
- Phase 2b : pages intérieures (rythme de /cabinet, /contact, /etudes-de-cas ; « Les bureaux » trop grand).
- Phase 3 : QA 768/1024, apercu.png, FICHE.md, RAPPORT.md.

## Pièges et WARN connus
- Sans JS tous les panneaux des bandes sont dépliés et le formulaire reste en bas (`html.js` les replie).
- Les filets de 8 px sont des boutons (cliquables) hors état initial : cible basse, voulue par le cahier.
- `bandes[i].scrollIntoView` à l'ouverture : à coordonner avec l'animation (mesurer après la transition).
- page-pauvre : fiches conseil financier, évaluation, montage, reporting, transmission familiale (matière absente,
  le cahier les accepte courtes).
- phrases-copiees-accueil : questions des expertises (mot pour mot, voulu), notes du formulaire du socle, secteurs.
