# Révision 1 · Phở Bo awwwards (révision ciblée)
| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 accents tronqués | corrige | `styles/engine.css` : `.split-line` padding-block .22em / margin-block -.22em | capture `.shots-pho-bo-awwwards-rev/home/d-01-hero.png` : crochet du « ở » entier ; règle présente dans le CSS de dist. 404 et « Midi… » non recapturées (même règle) |
| F1-2 loc-lac | corrige | `pages/index.astro` : M2 exclu du décompte, « + œuf 1,00 € » ajouté | dist : « 1 plat, 14,90 €, + œuf 1,00 € » |
| F1-3 S2 | corrige | `data/carte.json` : phrase de S1 reprise | grep |
| F1-4 T-invente | corrige | `carte.astro`, `site.ts` (l.42, 76), `reservation.astro`, titre « De la cuisine à la boîte » (`index.astro`) | grep dist « comptoir / sauces au » : 0 |
| F2-1 contraste pied | corrige | `styles/site.css` : opacity .85 retirée | axe accueil : 0 serious |
| F2-2 végé | corrige | T7, T8, E8 `veggie: true` ; légende du chiffre retirée | 8 plats végé |
| F2-3 numérotation | corrige | boissons B1/B2, T10 en E11, D11 en E10 | 40 références toutes codées |
| F2-4 Charal | corrige | `carte.json` S1/S2 « bœuf » seul | grep : 0 |

Hypothèse : le « dites-le » du chapeau hero reste (invitation, pas procédure de lieu). Build OK. Serveur arrêté. Publiable : oui, sous réserve de la passe 2.
