# ANTISLOP · La Dolce Vita (raw-skills) · 01/01/2027

Impeccable 4.13.20 sur `dist/dolce-vita-wepion/raw-skills/` (avant, après) : total 52 → 38 · slop 38 → 32 · quality 14 → 6 · distincts 33 → 25.

## Texte (17 réécritures)
- Question rhétorique, formules et chutes à deux-points retirées des intertitres et légendes : accueil (salle et terrasse, appel), carte (chapô, appel),
  maison (chapô, duo, desserts, appel), infos (horaires, accès, réserver), 404 (texte).
- Chapô carte : le nombre de plats (86, calculé) y remplace le surtitre.

## UI
- Surtitres génériques retirés : « À la carte », « La carte · 86 plats », « La maison · depuis 2017 », « Infos · réservation », « Erreur 404 »
  (reprise dans le texte), « En cuisine » / « En salle » (redits par le titre de section et les textes).
- Capitales espacées passées en casse de phrase hors « ligne d'enseigne » : familles, auteur de citation, notes, horaires, pied, numéro d'en-tête.
- Halo `text-shadow` du h1 retiré : aucun mot ne touche l'assiette à 390, 800, 1024, 1280, 1440 et 1920 px (au moins 41 px d'écart).
- Interligne porté à 1,3 (boutons, citation, légendes de sélection, noms des plats).

## Contrôles
- Build et `verifier-livraison.mjs` OK ; pas de débordement à 1440 ni à 390 (5 pages), ni au passage 390 → 800 → 390 de l'accueil ; captures relues.
- Faux contenu : aucun trouvé. Aucun fait corrigé.

## Gardés
- Palette (`cream-palette`), Fraunces italique et Instrument Sans (`overused-font`, `italic-serif-display`) : DA déclarée.
- Surtitre du héros « Ristorante · pizzeria · Wépion » (`kicker-above-heading`), ligne d'enseigne du pied et du numéro : signature DESIGN.md.
- `cramped-padding` : sections pleine largeur dont l'enveloppe intérieure porte la gouttière (vu en capture).
- « À Wépion, l'Italie prend son temps. », « belles tables italiennes » et la devise : texte du client (donnees.json / site actuel).
- Seconde ligne du h1 en couleur paille et anneaux autour de l'assiette : composition du héros, doute entre tell et identité.
- DESIGN.md décrit la ligne d'enseigne « en-tête de section » : elle n'ouvre plus les sections courantes (DESIGN.md non réécrit).
