# Revue raw-skills · Sanga · passe 2

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site : le bol vu de dessus, cerclé d'un damier cobalt, sur fond cobalt, sert de motif à un comptoir de ramen dont le choix propre est le bouillon.

Périmètre : QA-revue2.md et planches (accueil, carte ; dist postérieur à src, captures postérieures au dist), plus un contrôle maison : accueil, carte, esprit, infos, 404.html à 360, 390, 768, 1024, 1280, 1440 px, axe complet à 390 et 1440, sans JS, reduced motion, ancres. 15 liens internes sans défaut, 0 erreur console, 0 débordement, 0 image cassée, 0 violation axe grave ou critique, mention, pied KYW et noindex présents.

## Vérification des corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| F0-1 horaires | corrigé | 7 jours visibles à 360, 390, 701, 768, 800 ; tableau à 860, 900, 1024, 1440 |
| F1-1 mention inventée | corrigé | libellé « Ramen » sur /carte/ |
| F1-2 héros mobile | corrigé | bol entier à 360 et 390 ; bouton à 831 px sur 844 (794 sur 740 à 360, relayé par « Commander » dans l'en-tête) |
| F1-3 héros bureau | corrigé | bas du bol à 695 px pour 720, 822 px pour 900 |
| F1-4 livraison, paiement | corrigé | blocs présents sur /infos/ (réserve en F3-7) |
| F2-1 nom en-tête | corrigé | « Sanga » en texte |
| F2-2 OG | corrigé | 4 images relues, nom lisible |
| F2-3 bouillons | corrigé, deux effets de bord | clic shio et lien `carte/#ramen` fonctionnent ; voir F2-1 et F2-2 |
| F2-4 numéros | corrigé | aucun numéro ; colonne de la carte masquée à 390 |
| F2-5 esprit | corrigé | un compte par marche, « Reste à choisir votre bol. » |
| F2-6 vignettes | corrigé | 112×112 affichées 84 à 112 px |
| F2-7 rédaction carte | corrigé | Chashu décrit, « d'unagi », points finaux |
| F2-8 udon/donburi | corrigé | bloc cobalt jusqu'au bord droit de la grille à 1440 |
| F2-9 en-tête mobile carte | corrigé | seules les rubriques restent collées (bas à 50 px) |

## Scores /10
- design : 7 (héros net et plat entier ; demi-section vide sous le héros à 1440).
- usabilité : 7,5 (horaires et carte lisibles ; ancres qui arrivent 290 px trop bas).
- créativité : 6,5 (damier tiré de la vaisselle propre au lieu ; le clic sur un bouillon ne change toujours qu'une phrase).
- contenu : 7 (33 plats et prix tenus ; une phrase étend le choix du bouillon à tout).
- technique : 8 (CLS 0 à 0,001, LCP mobile 1,2 s selon la QA, aucun débordement ni erreur).

## Findings

### F1 majeur
- **F1-1 · « Le bouillon, lui, se choisit toujours »** · `src/pages/esprit.astro:50`. Faux d'après donnees.json : seuls les cinq ramen ont le choix miso, shio, shoyu ; les udon et soba ne l'ont pas (« Sauce bouillon de poisson » pour l'udon tempura) et les donburi sont des bols de riz. Correction : « Pour les ramen, le bouillon se choisit : miso, shio ou shoyu. »

### F2 mineur
- **F2-1 · La même phrase deux fois** · `src/pages/index.astro:40-51`. « Miso, shio ou shoyu : le bouillon est au choix pour tous les ramen de la carte. » puis, sous les cases, « Miso, shio ou shoyu : au choix pour les cinq ramen. » (planche accueil, m-02). Correction : région `aria-live` vide au chargement, ou chapeau sans la liste.
- **F2-2 · Moitié droite vide sous le héros** · accueil à 1440, section bouillons : titre, cases (660 px de large) et phrase tiennent à gauche, environ 720×600 px de crème à droite (capture pleine page). Effet de la réduction des cases. Correction : placer les trois ramen ou une photo à droite des cases, ou étaler les cases sur la grille.
- **F2-3 · « rue saint-loup 8 » posé sur le bol** · `.colonne` du héros, `global.css:75`. À 1024, 1280 et 1440 px, le libellé vertical (x 1230-1245 à 1280) chevauche de 15 px le disque à damier (bord droit 1254), avec un aplat sombre qui mord l'anneau. Correction : réserver une gouttière à droite de `.bol` ou masquer le libellé dans le héros.

### F3 finition
- **F3-1** Ancres de la carte : `scroll-padding-top: 150px` (`global.css:25`) et `scroll-margin-top: 140px` (`:193`) s'additionnent ; « Les cinq ramen » arrive à 290 px du haut, avec la fin des Entrées sur un tiers de l'écran à 390.
- **F3-2** JSON-LD `aggregateRating` toujours présent (`Base.astro:32`) : à retirer.
- **F3-3** 404 : `canonical` et `og:url` vers `/404/` (`Base.astro:13`) ; axe : deux `contentinfo` sur les 5 pages (modéré).
- **F3-4** /carte/ : le titre de fin coupe « Commandez- / le en ligne » à 390 et 1440 (`carte.astro:78`) ; trait d'union insécable U+2011.
- **F3-5** /esprit/ : « surprise! » sans espace, avis de blog de 2018 non daté ; le H1 « Des nouilles, un bouillon, un bol » est illustré par des gyoza.
- **F3-6** Accueil : la note 4,6 sur 892 avis figure deux fois.
- **F3-7** /infos/ : « rayon de 6 km autour de Namur », le dossier ne donne pas le centre (écrire « dans un rayon de 6 km ») ; plan dessiné sans mention « plan stylisé ».
- **F3-8** Mobile : « Voir la carte » coupé par le bas de l'écran à 390×844 ; en-tête de 104 px collé sur les pages autres que la carte.

## Ce qui est bien
1. Héros cobalt avec le bol entier cerclé du damier, aux deux formats.
2. Carte complète, à rubriques collantes seules en mobile, vignettes nettes.
3. Infos pratiques désormais utiles : horaires à toutes les largeurs, livraison, paiement, deux canaux de commande.

## Hypothèses
- Build et audit non relancés (QA : exit 0, 0 FAIL). LCP et CLS repris de la QA, sans ralentissement CDP.
- Le WARN robots.txt/sitemap est un faux positif connu sous `base`.
