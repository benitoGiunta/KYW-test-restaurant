# ETAT · Brasserie François legacy · phase 1 (construction-1)

## Fait
AUDIT.md, DESIGN.md (Picks, approche, thème, tokens, composants, sur-utilisation), comp.md (c1 retenu), stamp et scaffold Darkroom (accent or du logo), site.ts et carte.json (données réelles), 7 pages (accueil, la-carte, brunchs, salle-de-receptions, contact, reserver, 404), composants Nav, Hero (dans index), Carte (Switcher), Horaires, Reservation (barre fixe), Footer (mast + KywFooter). Build OK, noindex et KywFooter vérifiés sur les 7 pages. Entrée dans .hallmark/log.json.

## Reste (phases 2 et 3)
Retrait de la nav au défilement, un reveal, états du formulaire (data-endpoint vide), jour courant dans Horaires, menu mobile, sloplint --render et QA navigateur 375/1440, texture grain à valider, légendes, crédits photo, rapport.

## Décisions et hypothèses
- Draw Conversational FAQ refusé : on garde Photographic et les routes d'origine. Switcher par famille de plats (pas midi/soir).
- Photos du client en couleur (Darkroom prévoit du mono) ; accent déplacé vers l'or du logo.
- E-mail info@brasseriefrancois.be marqué « à confirmer » (data-placeholder). Carte des vins non transcrite : lien vers le site d'origine. Lien Zenchef rid 369303 tiré du HTML d'origine.
- Pas de lien de partage ni widget d'avis (aucun avis inventé). Brunch : prix 2027 repris du site.
- sloplint statique : FAIL 34 et 50 faux positifs (règles ajoutées aussi dans page.css). F15 : écarts de gouttière à revoir.
