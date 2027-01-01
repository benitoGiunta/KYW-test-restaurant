# Revue raw-skills · Makimono · passe 3

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site : le maki coupé en deux sert de système graphique (anneaux, nori, compteurs de pièces, couches du roll) pour un comptoir namurois rapide et joueur.

Preuves : `QA-revue3.md` et ses planches (accueil, carte), puis trois scripts ciblés sur le `dist/` de 20:39 (postérieur à `global.css`) : 5 pages (dont le vrai `404.html`) à 16 largeurs de 320 à 1920 px, familles fermées et ouvertes ; ancres et filtre à 390, 768, 1440 ; La maison et Infos recapturées à 390 et 1440 (absentes du QA). Captures ajoutées dans `/home/user/KYW-test-restaurant/.shots-makimono-raw-skills-revue3/` : `preuve-320.png`, `preuve-carte-tablette.png`.

## Vérification des corrections de REVISION-2

| id | état | preuve |
|---|---|---|
| F1-1 carte sur tablette (`flex-wrap` sur les résumés) | tient | `carte/` : débordement 0 px et aucun élément hors de sa carte de 360 à 1920 px (dont 767, 768, 800, 834, 900, 1023, 1024), familles à l'ouverture puis toutes ouvertes ; prix entiers sur `preuve-carte-tablette.png` |
| F1-1 bis `.plats` sur une colonne sous 64rem | tient | une colonne à 768, 800, 834, deux à 1024 ; plus de Sushi Rolls qui sortent |
| Non-régression | tient | 11/11 ancres de l'index ouvrent et montrent la bonne famille à 390, 768, 1440 ; filtre (« avocat » 19, « fast box » 1, mot absent : message) sans débordement ; 0 erreur console, 0 réponse 4xx, 5 liens internes en 200 ; 51 prix distincts servis, tous dans `donnees.json` ; un `h1`, `noindex`, mention, logo KYW et JSON-LD sur les 5 pages |

## Scores /10

- **Design : 8.** Identité tenue sur les 4 pages et la 404 ; la carte reste nette sur tablette.
- **Usabilité : 8.** Carte, index et filtre fonctionnent ; restent trois pages qui défilent de côté à 320 px.
- **Créativité : 8.** Compteur de pièces et anneaux de couches viennent du produit.
- **Contenu : 8.** Aucun fait faux relevé ; prix conformes.
- **Technique : 8.** CLS 0, LCP mobile 1,36 s, 0 violation axe sérieuse (QA et mes passages à 390, 768, 1440) ; 13 px de débordement à 320 px.

## Findings

### F2 mineur

- **F2-1 · Débordement horizontal à 320 px sur Accueil, La maison et Infos** · `src/styles/global.css`. `scrollWidth` 333 / 330 / 333 pour 320 de large (aussi en contexte mobile tactile). Fautifs : `.avis__citation p` (« Exceptionnel. » à 40 px, guillemet fermant au bord), `.ouv-cote .h1` avec `.insecable` « rue Saint-Loup » (48 px), `.numero__n` (« 0483 03 88 47 », « 47 » au bord). Disparaît à 330 px (La maison) et 333 px (les deux autres). Capture : `preuve-320.png`. La passe 2 annonçait 0 débordement à 320 px ; ces règles ne font pas partie de REVISION-2 et la cause de l'écart entre les deux mesures n'est pas établie. Correction essayée par injection (les trois pages reviennent à 320) :
  `@media (max-width: 22.49rem) { .avis__citation p { font-size: 2.15rem; } .ouv-cote .h1 { font-size: 2.6rem; } .numero__n { font-size: min(11vw, 2.4rem); } }`
  À placer en fin de feuille (l'essai ajoutait `!important` sur `.numero__n` ; en fin de feuille, la même spécificité qu'à la ligne 246 suffit).

### F3 finitions (non traitées par la révision, hors périmètre)

- **F3-1** · `global.css:189` : le `mask` de l'index mobile porte sur le fond aussi, le contenu transparaît à droite (planche carte, `m-03`).
- **F3-2** · `.selection` reste un arrêt clavier en bureau où elle ne défile pas.
- **F3-3** · axe `landmark-no-duplicate-contentinfo` (moderate) : `.pied` et `kyw-footer`.
- **F3-4** · Accueil bureau : la virgule de « Makimono, » touche l'anneau corail (planche accueil, `d-01-hero`).
- **F3-5** · En-tête mobile sur deux rangées.
- **F3-6** · « Exceptionnel. » sans auteur.
- **F3-7** · Carte mobile à l'ouverture : Nigiri seule famille ouverte.
- **F3-8** · Nouveau, effet de la correction : à 768 px, « 8 accompagnements » (aussi 800 et 834) et « Alcools & Cocktails » renvoient le compteur et son rond à la ligne, alignés à droite. Lisible, rien à corriger d'obligatoire.

## Ce qui est bien

1. Le système du maki coupé, cohérent et propre au restaurant.
2. La carte en HTML : filtre, message vide, ancres, et maintenant la tablette.
3. Contenu tenu sur le dossier ; mention, logo KYW et `noindex` partout.

## Non vérifié, hypothèses

- `https://pickup.deliverect.com/makimono/` (action principale « Commander ») : pas de réponse depuis le bac à sable (code 000). À ouvrir dans un navigateur avant publication.
- `makimono.be/online_order` (200) = livraison : hypothèse de la révision, non prouvée.
- Téléphone, note Google et prix « à confirmer » au dossier : inchangés.
- Texte non relu ligne à ligne : seul `global.css` est annoncé modifié ; contrôle limité aux prix et aux mentions.
- La « 404 » du QA (contraste 4,36:1) est la 404 racine partagée du dépôt, pas celle du site ; les WARN de tirets sont des plages horaires.
