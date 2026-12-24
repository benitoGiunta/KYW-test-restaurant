# ETAT · entreprise-generale-v2-d15

## Fait (phase 1, structure, contenu et voix, 24/12/2026)
- Copie du socle v2, DESIGN.md, palette et polices, `motion` M2 (fiche.json), « Appeler » en en-tête.
- Accueil et pages intérieures (21 pages), statiques : `src/data/coupe.ts`, `src/styles/coupe.css`,
  composants `Ouvrage`, `Jauge`, `Sol`, `Tete`, `Appel`.
- Jauge : liens d'ancre + repère courant par un petit script (version du mouvement réduit).
- Build OK ; controle-gabarit : 0 FAIL, 22 WARN, sur le build final.
  WARN : 17 pages courtes (cibles du cahier, rien n'est gonflé) ; 3 « phrases copiées » = légendes de photos et inclus
  (données) ; « devis gratuit » (/devis/) et « 25 ans d'expérience » (/entreprise/) = faits du client.
- Jauge numérotée 01 à 09 (index et fiche) : numéros d'ordre, à justifier dans FICHE.md en phase 3.

## Fait (phase 2, signature, art direction et mouvement, 24/12/2026)
- Jauge au scrub GSAP (sonde + plomb en bureau, remplissage du repère en barre mobile), calée : à 50 % de la coupe
  (0 → bas de la strate des fouilles) le trait de sol est à l'écran (366 px à 1440, 355 px à 390), la photo de la dalle
  dessous, jauge sur « sous la dalle » ; à 100 % photo des fouilles, « Terrassement… » et bouton, jauge sur « en fond
  de fouille » (1440×900 et 390×844, normal et réduit identiques).
- Fond de coupe recomposé (photo puis ligne strate + demande), bande `.fond` supprimée ; teintes continues sous le sol.
- Entrées `descend`, `lampe`, `trait` (motion/gsap.ts) ; états de survol et focus ; DESIGN.md à jour.
- Premier écran 1440×900 arbitré : conforme au cahier (titre, bouton, haut de l'arche), inchangé.
- Build OK ; capture-gabarit accueil (1440, 1024, 390) : 0 épinglage, rien de masqué en pleine page ;
  controle-gabarit : 0 FAIL, 22 WARN (les mêmes qu'en phase 1). Aucune erreur console (accueil, devis, réalisations).
- Les jauges de /devis/, /realisations/ et des fiches passent aussi au scrub (même composant, `data-motion="jauge"`).

## Reste
- Phase 2b : pages intérieures ; entrées `descend`/`lampe` à poser (prop `motion` d'`Ouvrage.astro`) ; vérifier la
  sonde des jauges à 9 repères (/realisations/, fiches) et celle de /devis/ (devis : une vraie bande par groupe de champs, aujourd'hui de simples filets ; zone et
  entreprise encore sobres ; teintes des bandes peu distinctes).
- Phase 3 : captures, contrôle, apercu.png, FICHE.md, RAPPORT.md.

## Pièges
- `charger.ts` ne transmettait pas `nettete` : ajouté `Actif.floue` (utilisé par `largeurAffichee` et `photoBande`).
- `Methode.astro` répète le texte de l'accueil : sur l'accueil la méthode est réécrite (`methodeAccueil`), /devis/
  garde le texte des données ; retirée des pages service et entreprise.
- Le gabarit n'est ni commité ni publié ; `dist/gabarits/entreprise-generale-v2-d15/` est construit.
