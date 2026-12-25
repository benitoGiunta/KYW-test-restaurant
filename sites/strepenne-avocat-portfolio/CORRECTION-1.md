Anti-slop : avant 15/10 → après 15/10 (Impeccable 4.13.20)

# CORRECTION-1 · strepenne-avocat · portfolio (25/12/2026)

Aucun problème retenu (`data/review/strepenne-avocat/portfolio.json`). Aucune modification de `src/` ni de `dist/` : pas de nouveau build, mesure après identique à la mesure avant, aucune capture après correction.

| id | catégorie | décision | changement | preuve |
| --- | --- | --- | --- | --- |
| bords 1 et 2 (accueil 390, « Impôts directs » / « indirects ») | disposition | refuse (faux positif) | aucun : les bandes de la fourche filent volontairement jusqu'au bord droit ; le libellé est loin du bord | planche accueil m-01 |
| bords 3 (matières 390, `span.sr`) | disposition | refuse (faux positif) | aucun : texte pour lecteur d'écran, 1x1 px, `clip-path: inset(50%)` ; débordement 0 | mesure du style calculé |
| métier « préférentiel » (6) | deontologie | refuse (justifié) | aucun : la fiche annuaire de Laurent Strepenne emploie « matière préférentielle » pour ces cinq matières | `donnees.json` (`matieres_preferentielles`, source annuaire), `dossier.md` |

## Contrôles
- Textes réécrits par l'anti-slop comparés à la source : aucun fait, effet ni procédure ajouté.
- « Avocat fiscaliste » : mots du cabinet. Barreau : « Barreau de Bruxelles (Francophone) » partout, jamais Namur.
- Scan brouillon : 0. Code de déontologie : lien en 200. Montants : aucun.
- 320 à 1280 px : téléphone et adresse au premier écran, débordement 0, aucun texte sous 17 px ; Maj+Tab sans focus masqué (390, 900, 1440) ; ancres sous l'en-tête ; sans JavaScript, bouton désactivé et téléphone et e-mail donnés.

## À vérifier (avec le cabinet)
- Annuaire : Barreau de Bruxelles (Francophone) et adresse à Bruxelles ; site et siège BCE à Namur.
- Unité d'établissement d'Ixelles : « Adresse radiée d'office » à la BCE.
- Responsable du traitement désigné aux Mentions : LAURENT STREPENNE SRL (le cabinet ne publie aucune politique de vie privée).
