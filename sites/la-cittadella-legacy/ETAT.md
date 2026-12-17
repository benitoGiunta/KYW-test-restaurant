# ETAT · la-cittadella-legacy · phase 1 sur 3

## Fait
- Audit, deal Solstice 1/3, draw 2188c5, scaffold, stamp, comp c1/c2 (c2), DESIGN.md, comp.md.
- 7 pages + 404 statiques (accueil, la-carte avec 87 lignes, livraison, offres-speciales, reserver, commander-a-l-avance, contact). Build OK ; noindex et KywFooter vérifiés par grep sur les 8 pages ; aucun tiret cadratin.
- Photos : hero client 1600/800 ; 02 et 07 client (mises en scène illustratives avec « Commander » et « -10 % » dans l'image) ; pâte en bibliothèque (placeholder, CC BY 2.0, Shixart1985).

## Reste
- Phase 2 : nav mobile (liens qui passent à la ligne), un reveal, jour courant des horaires, validation du formulaire contact (`data-endpoint=""`, pas de faux envoi), états des boutons, QA navigateur 375/768/1440/1920, sloplint `--render` (jamais lancé sur le site construit), débordement de `.rows` et `.table` à 375.
- Phase 3 : sweep, gates jugées, revues, RAPPORT.md.

## Décisions
- Horaires : page /contact du site d'origine ; deux autres sources divergent (11 h 30 / 17 h 30, 14 h 30 / 23 h 00) : à confirmer.
- Boutons « Commander en ligne » et « Réserver en ligne » : vers le module du site d'origine ; hero et nav vers /la-carte/ et /reserver/.
- Hero Poster remplacé par Marquee (multiply a laissé un cadre bleuté).
- Dropped : 10 pages SEO (liste sur /livraison/), captcha, EN, cookies Oracle. « Sandwichs » non repris (aucun à la carte).
- Illustratif : photo de la pâte, quartiers livrés et GPS à confirmer. Pas d'e-mail, pas d'avis, aucun slot `.fill`.
