# Revue raw-skills · Brasserie Le Bovesse · passe 3

Verdict : **PUBLIABLE** (F0 : 0 · F1 : 0 · F2 : 0 · F3 : 11)

Lecture en une ligne de l'idée du site : le garçon au plateau du logo, traduit en assiettes rondes et en cartouches aux bords bombés sur une nappe crème.

## Scores /10
- design 7 : identité tenue sur les 5 pages (planches QA, `maison` et `infos` à 1440) ; plan d'`infos/` toujours schématique.
- usabilité 8 : navigation entière à 390 et 360, cartouches et boutons lisibles, 5 liens internes sans lien mort.
- créativité 7 : le plateau donne une composition propre à ce restaurant.
- contenu 8 : plus de visage identifiable sur les photos de clients ; restent les F3 de texte.
- technique 9 : 20 chargements (5 pages × 1440, 390, 360, 320) avec 0 erreur console, 0 requête en échec, axe 0, aucun débordement.

## Corrections annoncées par REVISION-2.md

| id | état | preuve |
|---|---|---|
| F1-1 visages | vérifié | découpes agrandies de `09-terrasse-vue-large.jpg` (enfant au polo bleu, homme au tee-shirt « San Fran ») et de `04-veranda-arbre.jpg` (femme blonde de profil) : yeux, nez et bouche illisibles |
| F2-1 passants du fond | vérifié | découpe de 09, zone x 500-760, y 290-485 : visages floutés |
| non cités, floutés dans la même passe | vérifié | 09 (queue de cheval, près du tronc, derrière la vitre), 04 (profil à droite, passants dehors), 05 (femme au pull bleu) |
| images servies | vérifié | 40 fichiers AVIF/WebP de 01, 02, 04, 05, 09 dans `dist/` conformes aux sources floutées (écart maximal par bloc 7/255), aucun JPG d'origine servi ; `og.png` sans visage |

Depuis REVUE-2, seules les photos 04, 05 et 09 ont changé (`find -newer`) : texte, code et données sont ceux de la passe 2.
Photos 01, 02 et 05 relues aussi : rien d'identifiable de plus. Silhouettes sombres derrière les vitres (09, 05) jugées non identifiantes.

Build et audit : `QA-revue3.md` (build OK, 0 FAIL, 3 WARN ; CLS ≤ 0,01, LCP mobile ≤ 1,25 s). La violation axe et la cible trop
petite de sa « 404 » viennent de la réponse brute de `serve.mjs` : `404.html` réel contrôlé, axe 0. `maison/` et `infos/`,
absentes des planches, contrôlées par script et captures. `noindex`, mention, logo et un seul `h1` sur les 5 pages.

## Findings

Aucun F0, F1 ni F2. Les F3 hors périmètre de la révision restent ouverts :
- **F3-1** `src/pages/index.astro` : « Sur l'enseigne, un garçon lève son plateau… » explique le concept.
- **F3-2** « Suggestion du mois » (gibier de décembre) affichée sans date en janvier (`brasserie-le-bovesse-item/planche.png`).
- **F3-3** `src/styles/global.css` : `--entete: 7rem` pour un en-tête mesuré à 124 px (mesure de la passe 1).
- **F3-4** accueil à 320 px : le cerclage de l'assiette mord sur le bas de « dès 9 h » (constat de la passe 2).
- **F3-5** `infos/` à 1440 : le grand numéro atteint le bord droit de la grille et la déborde.
- **F3-6** `infos/` : plan dessiné avec un « 4F » placé arbitrairement.
- **F3-7** `carte/` : pastilles de compte qui ressemblent à des notifications.
- **F3-8** `maison/` : sur-titre au-dessus de presque chaque titre.
- **F3-9** en-tête : logo en rectangle noir sur fond brun foncé.
- **F3-10** JSON-LD : `geo` du milieu de rue publié comme position exacte.
- **F3-11** `src/pages/maison.astro` : méta description de 192 caractères (cible 50 à 160).

## Ce qui est bien (à ne pas casser)
1. Floutage posé à la source : les images restent vivantes et personne n'est reconnaissable.
2. Navigation mobile entière et carte filtrable à rubriques repliables.
3. Socle propre : axe 0, aucun débordement, mention, logo et `noindex` partout, liens de réservation et de réseaux conformes.

## Hypothèses et limites
- Survols, clavier, filtre de la carte, prix et LCP/CLS non remesurés : repris des passes 1 et 2 et de `QA-revue3.md`.
- Photo 07 (serveur qui pose) laissée nette, comme aux passes 1 et 2.
