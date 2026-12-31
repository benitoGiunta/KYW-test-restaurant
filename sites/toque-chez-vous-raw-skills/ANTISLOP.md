# Anti-slop : toque-chez-vous, raw-skills (31/12/2026)

## Mesures Impeccable 4.13.20 (`--no-config`, dist/)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 39 | 31 | 8 | 29 |
| après | 37 | 30 | 7 | 27 |

## Changements
- Texte : « premium » retiré de la méta-description de l'accueil. Titres reformulés (chutes à deux-points, question rhétorique, slogans) :
  accueil « Dites au chef la date et le nombre d'invités », menus « Demandez le devis du menu choisi », chef « Des produits locaux
  et de saison » et « Faire venir le chef chez vous », cadeaux « Commander une Toque Box ou un panier », devis « Adresse et contact ».
- UI : surtitres redondants retirés (« À offrir », « Atelier »).
- Qualité : citation du chef en interlignage 1,3 (1,08) ; liens du pied et index des menus portés à 44 px.
- Faux contenu : aucun trouvé. Faits corrigés : aucun.
- Contrôle 390 et 1440, six pages : pas de débordement ni de texte sous 13 px ; captures accueil et cadeaux reconnaissables.

## Signalements gardés
- `italic-serif-display` (la plupart des signalements) : Cormorant Garamond italique, police d'affiche déclarée dans DESIGN.md.
- `cream-palette` (6) : palette protégée (jeton nappe).
- `kicker-above-heading` « Toque & Chez Vous · Spontin » : signature « broderie » (nom brodé sur la veste). Même raison pour
  « Le plus long · 10 temps », « Carte cadeau », « Erreur 404 » et les capitales espacées.
- `cramped-padding` `.f-bois` (6) et `.scene` (1) : faux positifs, aucun texte à moins de 8 px d'un bord au navigateur
  (le fond est pleine largeur, le retrait vient de `.enveloppe`).

## À suivre
- Atelier Future Maman : « Prochaine session : fin janvier, date à annoncer » (date passée le 8/12, calculée au build) à confirmer.
