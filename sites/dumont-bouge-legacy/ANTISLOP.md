# Anti-slop · Dumont Bouge legacy (23/12/2026)

Impeccable 4.13.20 : avant 9 signalements (7 slop, 3 défauts distincts) ; après 8 (7 slop, 2 distincts).
DA protégée : palette avoine, encre et rose, Cormorant Garamond / EB Garamond / Hanken Grotesk, coup de pinceau, mise en page.

## Changements
- Texte : « Quatre maisons sous le même toit » → « Nos quatre cartes ».
- Texte : citation de la maison réduite à son extrait exact « un lieu de rencontre et de partage » (tic « bien plus que » retiré).
- Faux contenu : la note du formulaire dit qu'il n'envoie rien et renvoie au téléphone.
- Texte : 404 sans affirmation inventée (« L'adresse a changé »).
- Coquilles de la carte : froment, malt, tomates séchées, Thés Teatower.
- Qualité : interligne de la citation 1,1 → 1,3.

## Signalements gardés
- `cream-palette` (7) : fond du client (#FCF8F0), palette protégée.
- `cramped-padding` `.carte__scroll` : filet de 1 px, les cellules ont leur marge (faux positif).

## Faits
- Aucun fait corrigé sur le site. `donnees.json` se contredit : `menus` donne 13,50 € et « croissants » ; `carte` donne 13,80 € et
  « sandwichs ». La capture du site du client (`site-actuel/pages/menu`) confirme `carte`, que le site affiche.
