# ETAT · six-boulettes · legacy · construction-3 (phase 3 sur 3, QA)

## Fait (phase 2)
- Nav « masthead » ; menu Popover sous 60rem ; barre d'appel fixe sous 40rem ; skip link ; `scroll-padding-top` 96 px ; breakpoints ramenés à 60rem / 40rem.
- Boutons : un seul plein (« Voir la carte »), appel en contour ; huit états utiles (hover sous `(hover: hover)`, active, focus-visible, disabled).
- Tuiles des classiques liées à `/carte/#classiques` (un signal au survol) ; libellé « Voir toute la carte ».
- Horaires : jour courant (Europe/Brussels) par script ; heures non coupées.
- Motion : still (Halftone), aucun reveal ; mouvement réduit couvert ; contenu visible sans script (mesuré).
- Comp : trois questions répondues (`comp.md`) ; hero review en auto-notation ; sloplint hero : 0 FAIL, 0 REFLEX.
- Mesures (Playwright ciblé, 375 / 320 / 900 / 1280) : débordement horizontal 0 partout, ancre `#classiques` à 96 px sous la nav, menu ouvre et se ferme au clic, aucune erreur console. Build OK, `dist/` régénéré.

## Reste (phase 3)
- sloplint `--render` complet (pages carte et 404 incluses), gates jugées § 5, revue, `RAPPORT.md`, Sweep du Picks, entrée du journal `.hallmark/log.json` (aucune ligne six-boulettes à ce jour).
- NOTE 58 : 114 mots sur l'écran du bloc « trio » à 1440 ; envisager de réduire le paragraphe groupes.
- Captures complètes par l'agent « captures » (non faites ici) ; la barre d'appel mobile et le menu ouvert sont à regarder dessus.

## Décisions et pièges
- Aucun formulaire : l'original n'en a pas, la commande passe par `tel:`, SMS, WhatsApp ; rien d'inventé.
- Pas de reveal : Halftone dit « l'écran ne bouge jamais » ; écart assumé vis-à-vis de « un reveal par page » (la phase demande un reveal « là où le thème le permet »).
- Barre d'appel : sans remplissage pour ne pas doubler le primaire du hero.
- Le script de jour courant et la fermeture du menu sont inline dans `Base.astro` ; sans script le menu marche (Popover natif) et aucun jour n'est marqué.
- Polices `.ttf` toujours à convertir en woff2 si le poids pose problème.

## Phase 3 (QA)
- Titre carte raccourci ; build final OK ; RAPPORT.md écrit. Restent : sweep sloplint --render, finish review, log .hallmark (non faits, phase test), contraste du pied KYW sur 404 (composant partagé).
