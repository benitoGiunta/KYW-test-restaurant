# Anti-slop : zorba-jambes portfolio (23/12/2026)

Impeccable 4.13.20 : avant 89 signalements (58 slop, 31 quality, 30 distincts) ; après 52 (21 slop, 31 quality, 23 distincts).
DA inchangée : palette Zorba, Zodiak et Satoshi, hero poster à objets, table de photos, mot final « Kali orexi ! ».

## Changements
- Texte : accroches, CTA (« Venir à table » → « Réserver une table »), terrasse, emporter, 404, mention des horaires.
- Tells UI : 6 surtitres retirés ; capitales espacées en casse de phrase (boutons, libellés, bandeau) ; rebonds CSS et GSAP retirés.
- Boucles : bandeau d'état fixe (à 390 px : état et jours seuls), flottement des objets joué une fois, pastille « attrapez-moi » immobile.
- Qualité : petit texte 13 px ; « Kali orexi ! » entier à 390 px ; prix longs en rectangle arrondi ; parasol remonté hors du titre.

## Faits (data/restaurants/zorba-jambes/donnees.json et dossier.md)
- « Arrivée jusqu'à 22:00 » → « Ouvert jusqu'à 22:00 » (aucune heure de dernière arrivée dans `horaires`).
- « Chaque plat est servi avec… » → « Les plats sont servis avec… » (note de la catégorie Plats seulement).
- Page carte : « Prix de la carte de 2023 » ajouté ; notes tierces datées du relevé (dossier.md, collecte du 17/12/2026).
- Bancontact : « une addition et un paiement par table » (dossier.md). Aucun allergène ni réservation en ligne annoncé.

## Signalements gardés
- `italic-serif-display` (14) : italique d'accent des titres, signature. `cream-palette` (7) : palette protégée.
- `cramped-padding` (19) : bandeau et pied pleine largeur, sections à fond perdu (marges portées par le contenu).
- `low-contrast` survol 1:1 : remplissage `.btn::before` non lu. 2,9:1 et 1,5:1 : aucun texte visible en défaut au navigateur
  (le 1,5:1 correspond au mot décoratif « Avis », `aria-hidden`).
- `gray-on-color` (source de la carte des notes, au-dessus de 4,5:1) ; `tight-leading` 1,05 : slogan en corps d'affiche.
- Noms de plats en capitales et pastille « attrapez-moi » : style de la carte et de la table, gardés dans le doute.
- Pied KYW à 12 px : composant partagé `packages/`, non modifié.

## À suivre
- Le bandeau calcule « Ouvert » sans tenir compte des jours fériés (25/12, 01/01).
- DESIGN.md et ETAT.md parlent encore d'un bandeau défilant et d'objets flottants en continu.
