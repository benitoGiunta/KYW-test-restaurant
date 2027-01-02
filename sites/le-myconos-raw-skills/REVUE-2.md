# Revue raw-skills · Le Myconos · passe 2

Verdict : A_CORRIGER (F0 : 0, F1 : 1, F2 : 1, F3 : 5)

Idée du site en une ligne : la table de terrasse, nappe blanche posée de travers sur nappe bleue, cadre les photos, les fiches et les menus ; Cinzel et marine pour la Grèce, ambre pour réserver.

Scores /10 :
- design 7 : les nappes blanches se voient désormais sur crème (fiches, menus de groupe, familles), à 1440 et 390.
- usabilité 7 : filtres et ancres fonctionnent, mais à 390 px la famille ciblée arrive titre masqué.
- créativité 7 : frise de tables, serviette, nappes décalées, propres à ce lieu.
- contenu 7,5 : corrections de fond faites ; les calamars enfant restent classés « De la terre ».
- technique 9 : 6 pages à 320/390/820/1440 : 0 débordement, 0 image cassée après défilement, 0 erreur console, 6 liens internes en 200 ; axe 0 violation (390 et 1440, 404 du site comprise) ; CLS 0, LCP mobile 1,0 s (QA-revue2).

Méthode : QA-revue2.md et planches, puis script Playwright ciblé (filtres, index, ancres, horloge simulée, radios au clavier, balayage 6 pages).

## Corrections de REVISION-1.md

| id | état | preuve |
|---|---|---|
| F0-1 « Sans viande » | tenu | 8 plats visibles, aucun carné ; Dolmas sous « De la terre » |
| F1-1 gigot par personne | tenu | accueil, « Trois tables » et famille Rôtis |
| F1-2 2016 daté | tenu | « En 2016, le journal L'Avenir présentait... » |
| F2-1 nappe visible | tenu | captures maison et groupes, 1440 et 390 |
| F2-2 allergènes | tenu | 14 entrées, phrase finale conforme à la page du site actuel |
| F2-3 fermeture | tenu | 24/12/2026 : liste ; 01/01/2027 : « le 1er janvier 2027 » ; 02/01 : masqué |
| F2-4 volet ciblé | partiel | volet ouvert (clic et chargement), mais titre masqué à 390 px : F1-1 ci-dessous |
| F2-5 « lignes » | tenu | 0 occurrence ; voir F3-1 |
| F2-6, F2-7 | tenu | phrases absentes du dist, surtitres des fiches retirés |

## Findings

### F1 majeur

**F1-1 · Sur mobile, l'index de la carte mène sous la barre collante.** `src/styles/global.css:19` (`scroll-padding-top: 5rem`) et `src/pages/carte.astro:94` (`scrollIntoView`).
Preuve : 390×844, clic sur « Rôtis » : titre entre y = 81 et 145, en-tête et barre de filtres collants jusqu'à y = 193. Titre et « Min. 2 couverts, prix par personne » entièrement cachés, la vue commence au milieu des prix. Même position pour `/carte/#vins-grecs`. À 1440 : correct.
Correction : sous le point de rupture mobile, `.famille { scroll-margin-top }` égal à la hauteur réelle de la pile collante moins les 5rem (environ 8rem en plus), ou barre de filtres non collante. Vérifier que le `summary` est sous le bas de `.carte__cote`.

### F2 mineur

**F2-1 · « De la terre » affiche des calamars.** `src/data.js:36` classe toute la famille « Enfants » en `terre`.
Preuve : filtre « De la terre » : « Calamars enfant, 12,50 € » listé ; filtre « De la mer » : il disparaît. Défaut déjà là en passe 1, non relevé.
Correction : genre plat par plat pour « Enfants » (Calamars enfant : `mer`, les 9 autres : `terre`).

### F3 finition

- **F3-1** · `src/data.js:62` : « 7 boissons » compte « Assiette apéro » (12,50 €), qui n'est pas une boisson. Écrire « 7 choix » pour cette famille.
- **F3-2** · `src/pages/maison.astro:19` et `:33` : « une carte qui a peu changé » sans date (la source est la presse, « en vingt-cinq ans », 2016) et « on revient pour retrouver les mêmes plats », sans source. Dater la phrase, couper la seconde.
- **F3-3** · Carte à 390 px : « Sans viande » reste hors écran (seul « De la » coupé visible). Passer les filtres à la ligne ; réduit aussi la pile de F1-1. (F3-1 de la passe 1.)
- **F3-4** · `src/pages/infos.astro:16` : « devant le store marine » décrit une photo, pas un repère. (F3-2 de la passe 1.)
- **F3-5** · Pied : « le mercredi (fermé) », redondant. (F3-3 de la passe 1.)

## Ce qui est bien (à ne pas casser)

1. Filtre « Sans viande » juste, avec sa note ; radios lisibles et focus ambre 3 px au clavier.
2. Nappes blanches nettes sur crème, menus de groupe jumeaux lisibles à 390 px.
3. Socle propre sur les 6 pages : mention, noindex, un seul h1, titres uniques, fermeture qui expire seule.

Écartés après vérification : contraste de la « 404 » de QA-revue2 (404 racine de `serve.mjs`, la 404 du site a 0 violation) ; « focus invisible » sur un radio (l'anneau est porté par le libellé) ; image vide en bas de `maison/` en capture pleine page (chargement différé, photo présente au défilement).

Hypothèses : date de référence 01/01/2027 ; La Paysanne laissée hors « Sans viande » et « De la terre », à confirmer avec le client.
