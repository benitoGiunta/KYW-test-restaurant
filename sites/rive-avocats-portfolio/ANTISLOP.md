# Passe anti-slop (avocat v1), 24/12/2026

## Mesures Impeccable 4.13.20 (`dist/rive-avocats/portfolio/`)

| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 7 | 0 | 7 | 1 |
| après | 7 | 0 | 7 | 1 |

## Changements
- Texte : « Un réseau psycho-social à vos côtés » devient « Un réseau psycho-social » ; « La suite, ensemble » devient « La suite » ;
  « Les honoraires, en clair » devient « Les honoraires » ; « Les autres visages du cabinet » devient « Le reste de l’équipe ».
- Faute d’accord : « classés par situations vécues » devient « classées » (description de la page Matières).
- UI : flèches décoratives de la liste des phrases retirées (et leur CSS).
- Mouvement : la respiration de l’arche tournait sans fin ; elle fait désormais un aller-retour de 4,8 s, une fois.
- Faux contenu : aucun trouvé. Aucun fait modifié.

## Gardés
- `cramped-padding` (section de la phrase, page Droit pénal, compté 7 fois) : héros de la signature ; aux captures, rien
  n’est coupé ni collé au texte.
- Titres en capitales (Sofia Sans Extra Condensed), pilule, arche, demi-lignes écartées : DA et signature.
- Surtitre au-dessus de la phrase (matière, ou « Me … répond à : ») : il dit de quoi parle la phrase et qui répond.
- Étapes numérotées 1, 2, 3 : un vrai déroulé, pas un décor.
- Voix du cabinet (texte repris de son site, R-37) : « chaque client est unique », « mettre l’humain au centre »,
  « cadre serein et accessible », « Écouter, comprendre, agir ».

## Contrôle
Build réussi ; accueil et Droit pénal capturés en 1440 et 390 : palette, polices et mise en page inchangées, aucun
débordement horizontal, aucune erreur de page. Pied KYW et `noindex` non touchés. Rien n’est commité.
