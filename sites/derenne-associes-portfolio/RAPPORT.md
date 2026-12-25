# Rapport · Derenne & Associés, variante portfolio (avocat-v3, 24/12/2026)

Gabarit `avocats-d11` (choix et adéquation : `DESIGN.md`). 9 pages, build OK.

## QA (phase 3)
- Captures : accueil et Matières (agent « captures », `QA-build.md`) ; Avocats, Honoraires, Publications, Rendez-vous,
  Contact, Mentions et 404 en 390 et 1440 (`.shots/derenne-associes-portfolio-qa/`). Sur ces dernières : aucun
  débordement, aucun texte sous 17 px mesuré, aucune erreur console ni réponse 4xx.
- axe (accueil, Matières) : 0 violation (contrastes « à revoir » non tranchés par axe). `audit.mjs` : 0 FAIL, 21 WARN
  (phrases répétées).
- Corrigé : interligne des titres (0,92 → 1,04), les accents des capitales touchaient la ligne du dessus
  (« Modalités de provision et évaluation du coût »). Vérifié sur Honoraires 1440 et 390 et sur l'accueil 390.
- Contrôle métier : aucune ALERTE. Lien du code de déontologie sur les 9 pages, aucune police tierce.
- Occurrences du grep § 9 : toutes issues du texte du cabinet (diplômes, titre de spécialiste confirmé par
  l'annuaire, « gagner du temps », « en cas de succès » à propos des frais récupérables, titre d'une publication).

## Placeholders
Aucun. Seule mention illustrative : celle du pied KYW.

## Faits non trouvés, sections retirées
Horaires, parking, accès PMR, fax, assureur RC, documents à apporter au premier rendez-vous. FAQ du cabinet non
reprises (promesses, « spécialisé », délais à vérifier). Voir `DESIGN.md` § Sections.

## Points ouverts (à vérifier avec le cabinet)
- Me Michel Derenne : statut actuel non confirmé par l'annuaire ; présenté « Avocat associé » comme sur le site,
  sans barreau actuel.
- Barreau actuel « Namur-Dinant » (libellé de l'annuaire).
- Honoraire au pourcentage : présenté par la source sans dire qu'il complète un honoraire de base ; publié ici comme
  complément du taux horaire, dans le même bloc.
- Forme : SRL (BCE) ; le pied du site du cabinet écrit « SNC ».
