# Revue raw-skills · L'Essentiel · passe 2

Verdict : **A_CORRIGER** (F0 : 0, F1 : 1, F2 : 1, F3 : 5)
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la maison comme un appareillage de panneaux (ardoise, brique, laiton, chaux), avec la signature de la façade reprise en trait de plume.

Scores /10 :
- design 7 : panneaux tenus d'une page à l'autre et chambres désormais composées (`cible/planche-d1.png`), mais l'ouverture de `/infos/` est cassée sur tablette.
- usabilité 7 : réservation, prix, état de fermeture et sous-navigation fonctionnent ; le message de fermeture de `/infos/` est masqué à 834 px.
- créativité 6 : système de panneaux et paraphe cohérents (paraphes désormais tracés) ; pages intérieures sages.
- contenu 8 : 7 fermetures, citations sourcées entre « », remplissage retiré ; un alt faux.
- technique 7 : build OK, 0 erreur console, 5 liens internes vérifiés sans erreur, 0 débordement horizontal, axe sans violation sérieuse ; une grille mal bornée entre 833 et ~1100 px.

Périmètre : QA-revue2 (accueil, carte, 404) et ses planches, complétées par des mesures Playwright sur `/`, `/carte/`, `/maison/`, `/infos/`, `/404.html`. Preuves : `.shots-l-essentiel-raw-skills-revue2/cible/` (chemin depuis la racine du dépôt). La révélation des images et paraphes, les liens et axe ont été vérifiés sur le build reconstruit.

## Vérification de REVISION-1

| id | état | preuve |
|---|---|---|
| F0-1 | corrigé | `.salle img` chargée et visible à 390 et 1440 (`salle-390.png`) ; après défilement, plus aucune image rognée à 360, 390, 768, 832, 1440 |
| F1-1 | corrigé | horloge fixée à 11 dates (01/01/2027 au 15/01/2028) : état exact sur accueil et infos, jour surligné les seuls jours hors fermeture ; sans JS, texte neutre |
| F1-2 | corrigé | 7 périodes au 01/01 ; 6 au 06/01, 1 au 12/11 |
| F1-3 | corrigé | en-tête 94 px et sous-navigation à 94 px de 320 à 832 px ; 73/72 px à partir de 833 ; aucun titre d'ancre masqué |
| F1-4 | corrigé | citation entre « » et sourcée (`salle-390.png`) |
| F1-5 | corrigé | « Plan stylisé » : 0 occurrence ; bloc adresse et itinéraire (`acces-1440.png`) |
| F2-1 | corrigé | `.paraphe--separateur` en `.vu` et `clip-path: inset(0)` sur les 4 pages |
| F2-2 | corrigé | anciennes phrases : 0 occurrence dans `dist/` |
| F2-3 | corrigé | 4 liens visibles à 320, 360, 390, 620 (`ancre-premiere-390.png`) |
| F2-4 | corrigé | nom du homard sur 100 % de la ligne de 320 à 620 px |
| F2-5 | corrigé | photos de 626 px à 1440 et 350 px à 390, chargées au défilement (`chambres-1440.png`, `chambres-390.png`) |
| F2-6 | corrigé | « » avec espaces insécables (`citation-1440.png`) |

## Findings

### F1 majeur

**F1-6. Entre 833 et environ 1100 px, la colonne de texte de `/infos/` est écrasée et le message de fermeture passe sous la photo.** (non vu en passe 1 : page non capturée)
- Où : `src/styles/global.css:248` (`grid-template-columns: minmax(0, 1fr) minmax(0, 20rem)` sur `.page-infos .ouverture .panneau__plaque--a`), empilement seulement sous 52rem (`:256`).
- Preuve : largeur de `[data-etat]` = 35 px à 833, 64 px à 900, 117 px à 1024, 149 px à 1100. À 834 × 1112 (tablette en portrait), on lit « Fermetur », « Réouvertu », le reste est caché par la photo ; le texte descend un mot par ligne et « Infos et accès » se casse en trois lignes (`infos-834.png`, `planche-infos.png`).
- Correction : empiler la photo et le texte jusqu'à environ 72rem (règles de `.page-infos .ouverture` de la media query de la ligne 256, dans une requête séparée avec ce seuil), ou borner la colonne de texte (`minmax(14rem, 1fr) minmax(0, 18rem)`). Vérifier à 834, 900, 1024, 1100 et 1440 que le message est entier.

### F2 mineur

**F2-7. Alt faux sur la photo d'ouverture de `/infos/`.**
- Où : `src/pages/infos.astro:19`, « Salle sous une arche de brique, tables dressées. »
- Preuve : `05-salle-arche.jpg` montre une arche blanche enduite, du marbre noir et des persiennes, sans brique ; `/maison/` décrit la même photo correctement (`planche-infos.png`, dernière vignette).
- Correction : reprendre l'alt de `maison.astro` (« Arche blanche ouvrant sur une salle aux persiennes et au marbre noir. »).

### F3 finition

- **F3-1** (reste). axe : `landmark-no-duplicate-contentinfo` (modéré) sur les 5 pages à 390 et 1440.
- **F3-2** (reste). Apostrophes droites et typographiques mélangées (1 / 4 sur l'accueil, 3 / 4 sur la carte, 3 / 3 sur la maison) ; espaces sécables avant « : » et « ; ».
- **F3-3** (reste). L'accueil ne montre que les deux plats à supplément (`index.astro:16`), sans le gibier de la carte d'hiver.
- **F3-4** (reste). L'état de fermeture n'est qu'en bas de l'accueil, loin du premier bouton « Réserver une table ».
- **F3-5.** À 834 × 1112, l'enseigne du hero est coupée (le « l » à gauche, la fin sous la plaque titre) (`home-834.png`) ; ajuster `object-position` sur ce format.

Non retenu : l'alerte de contraste et la petite cible de la « 404 » du QA viennent de la sonde d'URL inexistante ; `404.html` du site n'a que F3-1. Les WARN « tirets » visent les plages horaires. Le sitemap est présent dans `dist/`.

## Ce qui est bien (à ne pas casser)

1. L'état de fermeture calculé chez le visiteur, avec repli neutre sans JS et liste datée complète.
2. La sous-navigation de la carte sur deux colonnes et le supplément sous le nom : lisibles de 320 à 620 px, ancres correctes.
3. La base technique : 0 erreur console, LCP mobile autour de 1 s, CLS 0, `noindex` et mention KYW sur les 5 pages.
