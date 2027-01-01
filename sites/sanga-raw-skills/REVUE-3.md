# Revue raw-skills · Sanga · passe 3

Verdict : PUBLIABLE (F0 : 0, F1 : 0, F2 : 0, F3 : 9)

Lecture en une ligne de l'idée du site : le bol à damier cobalt, vu de dessus, sert de motif à un comptoir de ramen dont le choix propre est le bouillon.

Périmètre : QA-revue3.md et ses trois planches (dist et captures postérieurs aux sources), plus un contrôle maison : accueil, carte, esprit, infos, 404.html à 320, 360, 390, 768, 801, 999, 1000, 1024, 1280, 1440 et 1920 px ; axe à 390 et 1440 ; clics sur les trois bouillons ; sans JS ; reduced motion ; 33 noms et prix confrontés à donnees.json. Résultat : 0 erreur console, 0 réponse >= 400, 15 liens internes sans défaut, 0 débordement, 0 violation axe grave ou critique, 0 prix faux ni nom manquant, noindex, mention et logo KYW sur les 5 pages, `lang="fr-BE"`, aucun texte caché.

## Vérification des corrections de REVISION-2

| id | état | preuve |
|---|---|---|
| F1-1 bouillon « toujours » | corrigé | /esprit/ : « Pour les ramen, le bouillon se choisit : miso, shio ou shoyu. » ; « toujours » absent des 5 pages construites |
| F2-1 phrase en double | corrigé | `[data-bouillon-choix]` vide au chargement aux 11 largeurs ; après clic (390, 1000, 1440) « Bouillon miso / shio / shoyu : au choix pour les cinq ramen. », `aria-pressed` juste, décalage 0 px |
| F2-2 moitié droite vide | corrigé | à 1440 cases x 60-720, liste x 778-1380 ; deux colonnes dès 1000 px, une seule à 999 et moins ; pas de débordement |
| F2-3 libellé sur le bol | corrigé | bord droit du bol / bord gauche du libellé : 721/761 (801), 920/956 (1000), 944/979 (1024), 1200/1230 (1280), 1360/1388 (1440), 1814/1868 (1920) ; libellé masqué à 768 et moins |

Aucune régression bloquante ou majeure liée à ces changements.

## Scores /10
- design : 7,5 (héros net, bol entier sans chevauchement ; section bouillons équilibrée à 1440).
- usabilité : 8 (horaires, carte et commande lisibles ; ancres qui arrivent 290 px trop bas).
- créativité : 6,5 (damier tiré de la vaisselle du lieu ; un clic sur un bouillon ne change que la case et une phrase).
- contenu : 7,5 (33 plats et prix exacts, affirmation sur le bouillon corrigée).
- technique : 8,5 (CLS 0 à 0,001 et LCP mobile 1,2 s selon la QA, aucun débordement ni erreur).

## Findings (F3 finition uniquement, aucun ne bloque)
- **F3-1** Ancres de la carte : `carte/#ramen` arrive à 290 px du haut (mesuré à 390 et 1440) ; `scroll-padding-top: 150px` (`global.css:25`) et `scroll-margin-top: 140px` (`:199`) s'additionnent. En garder un seul.
- **F3-2** JSON-LD `aggregateRating` (`Base.astro:32`) : à retirer (note auto-déclarée).
- **F3-3** 404 : `canonical` et `og:url` vers `/404/` (`Base.astro:13`). axe : deux `contentinfo` sur les 5 pages (modéré), un en-tête de tableau vide sur /infos/ à 1440 (mineur).
- **F3-4** /carte/ : le titre de fin coupe « Commandez- / le en ligne » à 390 et 1440 (planche carte, m-05 et d-07 ; `carte.astro:78`). Rendre « Commandez-le » insécable.
- **F3-5** /esprit/ : « surprise! » sans espace, avis de blog de 2018 non daté ; H1 « Des nouilles, un bouillon, un bol » illustré par des gyoza.
- **F3-6** Accueil : la note 4,6 sur 892 avis figure deux fois.
- **F3-7** /infos/ : « rayon de 6 km autour de Namur », le dossier ne donne pas le centre ; plan dessiné sans mention « plan stylisé ».
- **F3-8** 390×844 : « Voir la carte » est sous le bord de l'écran (y 843-895).
- **F3-9** Accueil, section bouillons : la liste à droite montre trois ramen sans dire que c'est un choix, le lien en annonce cinq ; entre 1000 et 1023 px sa colonne ne fait que 220 à 240 px (description sur cinq lignes). Correction : « Trois des cinq ramen » et bascule à 1080 px.

## Ce qui est bien
1. Héros cobalt avec le bol entier cerclé du damier, de 320 à 1920 px.
2. Carte complète et exacte, à rubriques collantes en mobile.
3. Infos pratiques utiles : horaires à toutes les largeurs, livraison, paiement, deux canaux de commande.

## Hypothèses
- Build et audit non relancés (QA : exit 0, 0 FAIL ; WARN robots.txt et sitemap, faux positif sous `base`).
- La requête `ERR_ABORTED` de la QA (image ramen) vient de la navigation de capture : non reproduite.
- La « 404 » de la planche QA est celle de la racine de `dist/` ; la 404 du site a été contrôlée à `404.html`.
