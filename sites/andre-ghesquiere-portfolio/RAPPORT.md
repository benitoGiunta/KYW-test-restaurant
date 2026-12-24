# RAPPORT · andre-ghesquiere · portfolio (avocat v2, phase 3, 24/12/2026)

Gabarit avocats-d04 adapté (matrice dans `DESIGN.md`). Pages : accueil, matières, avocats, contact, mentions, 404.

## QA
- Build : passe (`scripts/build-site.mjs`), sortie `dist/andre-ghesquiere/portfolio/`.
- Crawl (agent captures) : 0 erreur console, 0 requête en échec, 0 violation axe, CLS 0, LCP mobile ≤ 1,0 s.
- Audit : 0 FAIL ; 2 WARN robots/sitemap (faux positifs sous `base`).
- Toutes les pages revues à 1440 et 390 ; à 320, 390 et 1440 : pas de débordement, aucun texte sous 17 px hors pied KYW,
  mention maquette présente. Logo et mention KYW vus en bas de fenêtre à 1440.
- Clics réels sur l'en-tête des 6 pages (1440) : aucun lien bloqué. Menu mobile ouvert et lisible.
- Sans JavaScript : aucun titre ni paragraphe caché. Mouvement réduit : contenu lisible. Aucun cookie ni stockage.
- Correction : sur l'accueil, le titre « Le cabinet » collait au texte, et le texte à la photo au bureau (espacements ajoutés).

## Contrôle métier et déontologie
- `controle-metier.sh` : aucune ALERTE ; trois liens avocats.be en 200, code de déontologie lié ; polices tierces 0.
- Grep § 9 : seulement les encodages d'URL (`%20`, `%C3`) du lien d'itinéraire.
- Aucun formulaire, aucun montant, aucun avis, aucun « spécialiste ».

## Placeholders
- Aucun contenu illustratif ; seule la mention du pied KYW l'est.

## Sections retirées faute de matière
Page honoraires (paragraphe général sur la page contact), premier rendez-vous et documents, accès/parking/PMR,
publications, questions fréquentes.

## Points ouverts (à vérifier avec le cabinet)
- Adresse : 343 boîte 4 (BCE, annuaire) retenue ; le site actuel dit 317.
- Médiation : agrément publié en matière familiale seulement (annuaire) ; le site dit aussi civile et commerciale.
- GSM de Me Ghesquiere : 0475 (site) retenu contre 0495 (BCE).
- Mandats non datés de Me Ghesquiere non publiés.
- En mouvement réduit à 1440x900, les boutons du premier bloc sont sous le premier écran (téléphone visible au-dessus).
