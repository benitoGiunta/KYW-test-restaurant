Anti-slop : avant 0/0 → après 0/0 (Impeccable 4.13.20)

# Correction 1 : proesmans-avocat awwwards (24/12/2026)

Revue `data/review/proesmans-avocat/awwwards.json` : complète (6/6 pages, desktop et mobile), 0 problème. Aucune
modification de `src/` ; le build reproduit à l'identique le `dist/` commité. Aucune correction visuelle, pas de capture
après correction.

| id | catégorie | décision corrige/refuse/impossible | changement | preuve |
|---|---|---|---|---|
| bords-1 à 6 | disposition | refuse (faux positif) | aucun : `.talon__apres` à 1440 est la marge « après », aplat à fond perdu voulu (DESIGN.md), texte en retrait dans la colonne | planches des 6 pages ; `bords-awwwards.json` |

## Contrôles
- Scan brouillon : 0 libellé. Contrôle métier : aucune ligne ALERTE (liens avocats.be en 200). Grep § 9 : seuls des `%20` d'URL.
- 320, 360, 390, 900, 1024 et 1100 px, 6 pages : téléphone et adresse au premier écran, aucun débordement, aucun texte sous 17 px (hors pied KYW).
- Ni Ronvaux ni « depuis 1976 » ; droit de la famille présenté au niveau du cabinet, pas dans la fiche ni dans la liste de Me Proesmans.
- Citadelle : entière (`height: auto`, ni recadrage, ni filtre), crédit Melli Fikation et lien CC BY-ND 3.0 ; Namur de nuit créditée Luc Viatour.
- Formulaire : `method="post" action="mailto:"`, bouton désactivé sans script, mise en garde présente.

## A vérifier (rien à changer sur le site)
- BCE : la SRL « PROESMANS Jean - Avocat » (0835.333.316, BCE seulement) n'est pas citée par le site du cabinet ; les Mentions ne donnent que le 0831.822.312. Au cabinet de dire sous quelle entité il exerce.
