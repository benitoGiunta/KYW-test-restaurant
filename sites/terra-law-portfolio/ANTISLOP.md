# Anti-slop : Terra Law, portfolio (24/12/2026)

## Mesures (Impeccable 4.13.20, dist/terra-law/portfolio/)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 72 | 29 | 43 | 7 |
| après | 61 | 29 | 32 | 6 |

## Changements
- Texte : « une large gamme de services juridiques » devient « des services juridiques » (accueil) ; méta de la page
  Honoraires sans « l'essentiel avant » ; surtitre « Erreur 404 » retiré au-dessus du titre de la 404.
- UI : interligne des sujets de la roue porté de 1,2 à 1,3 (11 signalements `tight-leading`).
- Faux contenu, faits : rien à corriger.

## Vérifications
- Boucles : aucune animation de repos (`gsap.ticker` pilote seulement Lenis ; pas de `repeat: -1`, `setInterval`,
  `infinite`). Entrées jouées une seule fois.
- Ni question adressée à une personne en difficulté, ni note de travail, ni montant ; pas de flèche ni de capitales
  espacées. Contrôle métier : seule ligne « §9 » = sujet publié « Construction : expertise ».
- Captures 1440 et 390 (accueil, honoraires, 404) : site reconnaissable, aucun débordement, aucune erreur de page.

## Signalements gardés
- `repeating-stripes-gradient` (28) : crans de la roue et arc cranté des en-têtes, signature du concept.
- `cramped-padding` (32) : faux positif, sections pleine largeur dont le texte est dans `.wrap` (96 px à 1440, 16 px à 390).
- `border-accent-on-rounded` (1) : soulignement de la rubrique courante du menu ; l'arrondi de 3 px ne sert qu'à
  l'aplat du survol.
- Ombre pleine au survol des fiches avocat : retour de survol du gabarit, absente au repos.
