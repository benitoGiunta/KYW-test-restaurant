# Revue portfolio · Cabinet d'avocat Yves Printz · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 0 F2, 10 F3)

Lecture en une ligne de l'idée du site : le visiteur tourne une roue de 24 situations dites à la première personne et arrive à la matière, à l'avocat et au rendez-vous.

## Scores /10

- **Design 7** : aplats, typographie, portrait et bureaux réels (`home/planche.png`) ; le haut de la roue reste vide à l'ouverture.
- **Usabilité 7,5** : focus clavier tenu, 24 situations liées depuis `/matieres/`, barres fixes au téléphone ramenées à 127 px après défilement.
- **Créativité 7,5** : roue de situations propre au métier, avec repli en liste en mouvement réduit.
- **Contenu 7** : tarif complet (urgence, provision), texte sous chaque situation recentré ; deux phrases commencent sans leur antécédent.
- **Technique 8,5** : 38 pages en 1440/390/320 : 0 erreur console, 0 réponse >= 400, 0 lien interne mort, 0 débordement, 0 violation axe sérieuse ou critique.

## Périmètre contrôlé

`QA-revue2.md` et la planche d'accueil, puis deux scripts ciblés (38 pages x 3 largeurs, axe à 1440 et 390 en mouvement réduit ; roue au clavier avec et sans mouvement réduit ; formulaire ; situations ; liens ; barres à 390/360/320). La violation `color-contrast` du QA sur la 404 concerne la réponse brute de `serve.mjs`, pas `404.html` (aucune violation sérieuse). Le « pas de robots.txt ni sitemap » de l'audit est faux (présents dans `dist/`).

## Vérification des corrections de REVISION-1

| id | résultat | preuve |
|---|---|---|
| F0-1 | **confirmé** | majoration de 25 %, définition (48 h) et début de mission à la provision visibles sur l'accueil et `/honoraires/` ; texte conforme à `conditions-generales.txt:15-16,104-109` |
| F1-1 | **confirmé** | phrases du paragraphe mot pour mot ; assurances, pension, urbanisme, marchés publics, nomination : « Dans la même matière : … » ; reste F3-b |
| F2-1 | **confirmé** | flèches, End, Home, End : focus visible sur le cran attendu, avec et sans mouvement réduit |
| F2-2 | **confirmé** | `/rendez-vous/` : « Je ne sais pas » par défaut ; `?situation=` et `?matiere=` préremplissent toujours, aussi après un clic interne |
| F2-3 | **confirmé** | 24 liens uniques de `/matieres/` vers les situations (44 px), clic vérifié ; « Voir toutes les situations » présent ; reste F3-a |
| F2-4 | **confirmé** | PDF des conditions générales : 200, `application/pdf` |
| F2-5 | **confirmé** | `https://avocats.be/deontologie` : 200 |
| F2-6 | **confirmé** | à 390/360/320, seule la navigation reste collée (bas à 60 px) plus la barre de 67 px |

Déontologie : grep § 9 sans écart (« 21 % » TVA publiée, « 25 % » majoration publiée, « expertise » au sens des débours, « 3% » issu d'URL encodées). Mise en garde du formulaire, mention, logo KYW et `noindex` présents. Aucun fait inventé repéré.

## Findings (tous F3, rien ne bloque la publication)

- **F3-a · Nouveau (correction F2-3) · Lien « Voir toutes les situations » coupé au premier écran.** À 1440 x 900, sa boîte va de 881 à 925 px (`src/styles/base.css:187`, `src/components/Roue.astro:31`). Il mène à `/matieres/`, qui liste des intitulés et non les phrases de la roue. Correction : remonter le lien sur la ligne des boutons.
- **F3-b · Nouveau (correction F1-1) · Phrases sans antécédent.** `/situations/prejudice-corporel/` commence par « Vous pouvez également être victime » ; `/situations/conflit-administration/` par « … dans ce droit » (`src/data/situations.ts`, table `phrases`). Correction : ajouter la phrase précédente du cabinet, mot pour mot.
- **Reports de la passe 1 (hors liste de révision)** :
  - F3-1 LinkedIn publié non repris (0 page de `dist/`).
  - F3-2 e-mail préparé avec les clés « matiere » et « telephone » sans accents (`rendez-vous.astro`, `corps`).
  - F3-3 `/avocats/` : intertitres collés aux listes, date 1987 répétée.
  - F3-4 carte « la passion qui nous habite » (texte du cabinet, remplissage).
  - F3-5 liste de repli et lien « parcours » sous 44 px (non remesuré).
  - F3-6 axe `region` (modéré) sur les 38 pages (`.footer`, `.barre`).
  - F3-7 meta description de la 404 (non traitée par la révision).
  - F3-8 « formulaire de la page rendez-vous » affiché sur la page rendez-vous.

## Ce qui est bien (à ne pas casser)

1. Honoraires complets et fidèles : taux, majoration, provision, frais, débours, conciliation.
2. Roue au clavier, repli en liste en mouvement réduit, préremplissage du rendez-vous.
3. 38 pages sans erreur, sans lien mort et sans débordement jusqu'à 320 px.
