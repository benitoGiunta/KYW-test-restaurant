# Appareil de briques (d13) : RAPPORT

**Concept** : les réalisations se montent rang par rang comme un appareil en demi-brique ; chaque brique est une photo ou un mot.

## QA (phase 3)
- Audit : 0 FAIL (WARN : horaires répétés sur devis, robots.txt et sitemap, faux positifs sous `base`).
- 0 erreur console ; aucun débordement à 1440, 1280, 1024, 820, 390 sur 7 pages (dont une fiche sur 7) ; axe : aucune violation à 390.
- CLS 0 ; LCP mobile 1,6 s (accueil) et 1,1 s (réalisations) ; clavier sans blocage ; mouvement réduit sans mouvement persistant.
- Corrigé : bandes blanches incrustées dans `transformation-01/02/03` (recadrage, filigrane du client retiré de ces trois images) ; double repère `contentinfo` ; apostrophe d'un titre.
- Le contraste signalé sur la « 404 » des captures venait de la page racine du serveur, pas de celle du gabarit.

## Placeholders (marqués à l'écran)
Titres et textes des réalisations, étapes 1, 3 et 5 de la méthode, information TVA 6 %.

## Ce qui manque
Accord du client sur les photos ; titres et paires avant/après confirmés ; avis, assurance et délais (absents, non inventés).
« 25 ans d'expérience » (fondateur, selon son site) vieillit : à confirmer.

## Leçon structurelle
Des photos de site client peuvent avoir des bandes blanches incrustées, invisibles sur fond blanc et dans le recadrage 2:1, visibles sur les fiches : les détecter à l'import.
