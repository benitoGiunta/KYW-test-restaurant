# ETAT, bord-o-wepion portfolio, construction phase 1/3 (17/12/2026)

## Fait
- Gabarit `maree` copié et adapté (choix argumenté dans DESIGN.md, UTILISATION.md mis à jour).
- `src/data/site.ts` entièrement remplacé par les données du dossier : 60 plats + boissons (extrait), 2 menus, horaires,
  adresse n°29, téléphone du site (081 81 22 29), Comptoir de l'Écailler réel (plateaux, huîtres, crustacés), bon à savoir.
- 7 pages : accueil, carte, écailler, terrasse, histoire (= « La maison »), réservation, 404. Build OK (scripts/q.sh).
- 23 photos du client en WebP (public/photos/), photos libres supprimées, OG et favicon refaits.
- noindex, mention « Maquette KYW » et KywFooter présents (hérités du gabarit, vérifiés par grep sur dist).

## Reste (phases 2 et 3)
- Animations et micro-interactions : vérifier loader, houle, curseur, `data-split` sur les nouveaux titres, hero « Bord'O Wépion » (data-fit, 2 mots).
- QA navigateur : captures desktop/mobile/reduced motion, clics réels sur l'en-tête, bas de page en 1440, axe, srcset.
- Photos en `<img>` simples (pas de `<Picture>` ni srcset mobile) : à optimiser si le LCP le demande.
- Page « La maison » : section avis vide (rendu à vérifier), un seul membre d'équipe sans photo.
- Plan schématique non retracé sur OpenStreetMap.

## Décisions et hypothèses
- Téléphone : celui du site (081/812 229), pas celui de restaurants.json (+32 483 16 36 71).
- GPS inconnu : valeur approximative de Wépion dans site.ts (commentée illustrative), seulement pour les métadonnées.
- Réservation : lien aurorarestaurant.pro du dossier (à confirmer côté client) ; outil désigné « module de réservation en ligne ».
- Photo 24 (paysage) utilisée en hero de l'écailler et en fond de terrasse (origine à confirmer, mentionnée au pied de page) ; photo 25 et 22 écartées (basse résolution / illustrative).
- Aucun avis, réseau social, presse ni date d'ouverture : rien d'inventé. Placeholders : ligne « vins, eaux, softs » (boissons), position des pastilles 2 à 4 du plan, géo.
- Menu Saint-Valentin conservé (édition à confirmer) ; privatisation du gabarit retirée (non prouvée).
