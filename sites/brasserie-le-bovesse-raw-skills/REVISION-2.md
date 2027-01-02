# Révision 2 · réponse à REVUE-2.md (F0 : 0 · F1 : 1 · F2 : 1)

F1 et F2 corrigés. Les F3 ne sont pas traités (hors périmètre).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `src/assets/photos/09-terrasse-vue-large.jpg` : ellipses ajoutées sur l'enfant au polo bleu et sur l'homme au tee-shirt « San Fran » ; `04-veranda-arbre.jpg` : femme blonde de profil. | découpes 4x à 8x de la source après floutage ; build ; capture de `maison/` à 1440 (images servies) |
| F2-1 | corrigé | `09-terrasse-vue-large.jpg` : passants du fond (près des tonnelles) floutés. | découpe 8x |

Vus à la relecture par tuiles et floutés dans la même passe (non cités par la revue) :
- 09 : femme à la queue de cheval, visage derrière la vitre, passant près du tronc ;
- 04 : femme âgée de profil à droite, visage voisin à lunettes, deux passants dehors ;
- `05-terrasse-facade.jpg` : femme aux cheveux blancs en pull bleu (nez et bouche visibles).

Rebuild : `scripts/q.sh revision-build pnpm build:site` (5 pages, OK). Capture ciblée : 0 réponse en erreur.
`public/og.png` relu : aucun visage. Originaux intacts dans `data/restaurants/`.

Hypothèses : 01, 02 et 05 relus par demi-images à 150 % (bande des visages), 04 et 09 par tuiles à 200 % et découpes.
Les silhouettes de dos ou indistinctes derrière les vitres sont jugées non identifiantes. Photo 07 inchangée.
