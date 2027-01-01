# Revue raw-skills · Le Ponti 2 · passe 3

Verdict : PUBLIABLE (0 F0, 0 F1, 1 F2, 10 F3)

Idée du site : le pont à trois arches du logo structure tout (photos en arches, séparateurs en tablier, carte en trois parties, 404 « Ce pont ne mène nulle part »).

Scores /10
- design 8 : arches et tabliers tenus sur les 5 pages ; haut des arches latérales du héros toujours vide.
- usabilité 8 : 0 titre masqué sur 240 clics d'index (8 largeurs), en-tête sur une ligne ; puce active parfois fausse au téléphone (F2-11).
- créativité 7 : le motif du pont est propre au lieu et tenu d'une page à l'autre.
- contenu 9 : seuls `site.css` et les fichiers du pied KYW ont changé depuis la passe 2 (99 plats et prix sur 99 vérifiés alors).
- technique 8 : 35 cas (5 pages x 7 largeurs, 360 à 1920) sans erreur console, débordement ni image cassée ; 26 liens internes, 0 mort ; axe 0 à 390, 768, 1440 ; CLS 0, LCP mobile 1,16 s (QA).

Périmètre : QA-revue3.md et ses 3 planches (dist postérieur à src), puis scripts ciblés pour les ancres, l'en-tête, /maison/, /infos/ et le vrai 404.html. Mention, logo KYW et noindex présents partout.

## Corrections de REVISION-2

| id | état | preuve |
|---|---|---|
| F1-5 ancres de la carte | vérifié (effet de bord : F2-11) | 15 rubriques, dans les deux sens, à 360, 390, 767, 768, 900, 1023, 1024, 1440 : 0 titre masqué sur 240, marge minimale 30 px ; arrivée directe sur `#pizzas` et `#digestifs` dégagée |
| F2-10 navigation 768-800 px | vérifié | en-tête 80 px, liens d'une ligne (43 px) à 768, 800, 834, 880, 895, 896, 900 ; aucun lien d'en-tête hors écran |

## Findings

### F2
- **F2-11 · Téléphone : après un appui sur une puce, la puce bordeaux désigne souvent la rubrique suivante** (`src/styles/site.css:204`, `src/scripts/mouvement.ts:103-119`). Appuis réels sur les 15 puces : 4 fausses à 390 x 844 et 430 x 932, 9 à 360 x 740 (« Entrées chaudes » allume « Pâtes », « Pizzas » allume « Suppléments pizzas »). La bonne section s'affiche, seul l'indicateur ment. Aggravé par la correction F1-5 : sans le nouveau `scroll-margin-top`, le même script donne 1 ou 2 fausses. Preuve : `ponti-f` / `ponti-g0` (A/B). Attendu : dans le gestionnaire de clic, poser `est-actif` sur la puce appuyée et ignorer l'observateur jusqu'à la fin du défilement (ou calculer la rubrique active d'après le bas de la barre collante) ; garder le `scroll-margin-top`.

### F3 (non traités par REVISION-2, toujours présents sauf mention)
- **F3-1** Pied à 390 px : « 18 / h – 21 h 30 » coupé (`data.ts`, espaces insécables).
- **F3-2** Champ de recherche étroit à 390 px, exemple tronqué (« scampis, gorgonzola, »).
- **F3-3** Apostrophe droite « repas d'entreprise » sur /maison/.
- **F3-4** `og.png` inchangé (rectangle d'un crème différent autour du logo).
- **F3-5** `pates.47Kb0z9s.webp` : 311 538 octets (seuil 300 Ko).
- **F3-6** Héros desktop : vide en haut des arches latérales.
- **F3-7** Barre de rubriques mobile : le `mask-image` fond aussi le fond de la barre, les prix passent en transparence à droite (`site.css:195`).
- **F3-8** Bureau, rubriques fermées : le lien actif désigne une rubrique plus bas (3 cas sur 30 à 1440).
- **F3-9** /infos/ à 1440 : moitié droite vide à côté de l'adresse et des horaires.
- **F3-10** (nouveau en revue, antérieur à la révision) Survol des liens de l'index : `main a:not(.bouton):not(.lien):hover` (`site.css:42`) l'emporte sur `.index a.est-actif` et met le texte en or : 3,0:1 sur crème, 3,2:1 sur la puce bordeaux ; au téléphone le survol reste sur la puce après l'appui. Attendu : `color` explicite pour `.index a:hover` et `.index a.est-actif:hover` avec une spécificité suffisante.

## Ce qui est bien (à ne pas casser)
1. Le pont décliné en arches, tabliers et 404.
2. Carte fidèle et complète, filtre avec message d'état (« gorgonzola » : 4 plats annoncés, 4 visibles), ancres dégagées.
3. Infos pratiques claires (horaires en tableau, téléphone en grand, vraies photos) ; axe à zéro.

## Hypothèses
Faux positifs écartés : violation de contraste et cible de 20 px de la « 404 » de QA (réponse brute de `serve.mjs`, pas le `404.html` du site) ; `skipLinkFirst` ; tirets des plages horaires ; robots.txt et sitemap annoncés absents (présents dans `dist/`) ; un contraste axe à 768 px relevé pendant la transition de couleur de la puce (0 sur 6 mesures une fois posé). Verdict PUBLIABLE : les conditions de publication sont remplies ; F2-11 est un indicateur, à corriger à la prochaine retouche. `DESIGN.md` non lu. Mode figé : `agents/` non modifié.
