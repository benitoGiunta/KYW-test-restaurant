# État (phase 2 sur 3 faite, 24/12/2026)
## Fait
- Phase 1 : gabarit avocats-d09 adapté, contenu dans src/data/site.ts, 16 pages, DESIGN.md, og.jpg, favicon.
- Phase 2 : motion et couture à 3 fils vérifiées (360 à 1440, sans recouvrement ni débordement) ; cibles 44 px ;
  menu mobile (Fermer, Échap, clic dehors) ; sommaire des 8 fiches sur la page Avocats ; fiche visée soulignée en
  chargement direct ; survols des portraits et des flèches ; formulaire (erreurs, focus, retour factuel après
  préparation) ; premier écran mobile resserré ; ancres réparées (transition et même page) ; motion réduite vérifiée
  (rien de caché) ; clics réels sur l'en-tête 7/7 ; pied KYW vu en 1440 ; 0 erreur console ; build OK.
## Reste
- Phase 3 : shoot complet, audit, contraste, lecture des captures, RAPPORT.md, grep déontologie § 9,
  puis `pnpm index`, commit, push.
## Pièges
- Astro ClientRouter : un lien `#ancre` de la même page ne défile pas sans `data-astro-reload` ; vers une autre page,
  resetScroll (engine/scroll.ts) recale sur l'ancre avant et après le rideau.
- `.equipe li` porte data-reveal : faire défiler à la molette avant de cliquer en Playwright.
- Non traité : le retour arrière du navigateur remonte en haut de page (comportement du moteur du gabarit).
## Décisions / hypothèses
- Site du cabinet prioritaire sur la base KYN (BCE 0446 030 249, Chaussée de Dinant).
- « Consultation gratuite », « expertise » non repris. J.-L. David et V. Thirion : sans barreau (non publié).
- Honoraires repris du texte du cabinet ; aucun montant hors de la page Honoraires.
