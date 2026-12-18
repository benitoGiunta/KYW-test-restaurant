# Revue awwwards · L’Eau Vive (Profondeville) · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l’idée du site : un site sombre à titre serif italique géant, dont l’assiette du héros est entourée d’ondes rouges qui reviennent au pied de page, sur la 404 et dans une transition en disque rouge (« l’eau vive »).

Preuves : `dist/` (09:17) postérieur à `src/` et à REVISION-1 (13:52 de la veille de passe, `find -newer` vide) ; captures de QA-revue2 (09:24) postérieures au dist, donc réutilisées (planches home et carte lues). Mesures propres sur serveur 4883 (PID 7522, arrêté) : axe-core complet de `node_modules`, 5 pages réelles (dont `404.html`) × 1440 et 390 px après défilement par 300 px ; console, requêtes, débordement, cibles < 24 px, balises ; contraste canvas sur les 169 nœuds « à vérifier » d’axe (fond mesuré texte masqué, centiles 50/95/99) ; test clavier du mur ; lignes par `Range` sur les horaires à 1440, 390 et 360 px ; captures d’élément (planches PIL). Texte extrait du HTML servi et confronté à `donnees.json` et `dossier.md`.

Scores /10
- Design 8 : signature intacte (héros assiette et ondes, transition en disque rouge, planches home et carte) ; vides noirs de la passe 1 non retouchés (F3).
- Usabilité 8 : le mur de photos mobile se pilote au clavier (scrollLeft 0 → 243 après 3 flèches, outline 2 px rouge), horaires de Réserver sur une ligne par service à 1440, 390 et 360 px.
- Créativité 8 : inchangée ; l’assiette de la carte reste la même pour Entrées, Plats, Fromages et Desserts (F3-2).
- Contenu 7 : prix, horaires, JSON-LD conformes ; une ancienneté calculée (« plus de trente-cinq ans ») absente du dossier (F2-1, manquée en passe 1).
- Technique 9 : 0 violation axe sur 10 cas (hors « à vérifier » tous levés), 0 erreur console, 0 requête en échec, `scrollWidth` = fenêtre, 1 `h1`, `lang="fr"`, `noindex, nofollow` (conforme au prompt § 3.3), mention KYW et 1 logo sur chaque page, 1 seul `<footer>`, LCP mobile 884 à 1244 ms et CLS ≤ 0,001 (QA-revue2). Reste le poids des images.

## Vérification des corrections de REVISION-1
| id | verdict | preuve |
|---|---|---|
| F1-1 mur de photos | confirmé | axe `scrollable-region-focusable` : 0 nœud à 390 et 1440 ; focus au clavier OK (scrollLeft 0 → 243) |
| F2-1 pied doublé | confirmé | 1 seul `<footer>` par page (`document.querySelectorAll('footer')` = 1 sur 10 cas) ; axe `landmark-no-duplicate-contentinfo` et `region` : 0 |
| F2-2 Black Angus | confirmé | « joue confite » : 0 dans `dist/carte` ; planche carte m-03 : « Tartare, pomme soufflée, caviar Osciètre impérial » |
| F2-3 horaires Réserver | confirmé | « Midi, 12 h à 14 h » / « Soir, 19 h à 21 h » : 1 ligne chacune, `white-space: nowrap`, U+00A0 avant « h », 1440/390/360 px ; jours abrégés en minuscules comme le pied ; données conformes à `donnees.json` |
| F2-4 contraste « La salle, sa cave vitrée » | confirmé | `.plein__voile` à 0,92/0,8 ; sur les 169 nœuds axe « à vérifier » (home 24+20, carte 17+12, histoire 17+12, réservation 21+16, 404 18+16), 0 sous 4,5 : 1 au 95e centile ; 1 faux positif (`Réserver`, bouton cerné sur fond transparent mesuré 1,0) |

## Findings
### F0 bloquants
Aucun.
### F1 majeurs
Aucun.
### F2 mineurs
- **F2-1 · Ancienneté inventée.** `src/pages/histoire.astro` : « Anne et Pierre Résimont tiennent la maison depuis plus de trente-cinq ans ». Le dossier (`dossier.md:21`) donne « 30 ans de service fêtés en novembre 2021 » pour Pierre, sans durée pour Anne ; « trente-cinq » est un calcul daté (2021 + 5) et lie Anne à une date que la source ne donne pas. Correction : « Pierre Résimont a fêté trente ans de service en 2021 (L’Avenir) », ou supprimer la durée.

### F3 finitions
- **F3-2 · Même assiette sur les quatre rubriques de la carte** (planche carte d-03 à d-05) : photo de Saint-Jacques en face de Fromages et Desserts. Reste de la passe 1.
- **F3-4 · Poids des images** : 9 fichiers > 300 Ko dans `dist/_astro/` ; `cascade…_ZgQOA1.webp` 628 Ko plus lourd que le JPG source (497 Ko). Reste de la passe 1.
- **F3-6 · 404.html** : `canonical` et `og:url` = `…/awwwards/404/` (adresse inexistante), mesuré aux 2 largeurs. Ne pas poser de canonical sur la 404.
- **F3-7 · « plus jeune chef étoilé de Belgique »** (`histoire.astro:21`) sans réserve ; le dossier note 1992 (L’Avenir) contre 1994 (Michelin, « à confirmer »). Ajouter « selon L’Avenir ».
- **F3-8 · « Il ne s’en est jamais fait un but »** (`histoire.astro:21`) : paraphrase libre de la citation « Je n’ai jamais couru après les étoiles » (dossier ligne 22), qui ajoute une intention. Retirer la phrase ou la remplacer par la citation seule.
- **F3-9 · `tabindex="0"` sur `.mur__liste` à 1440 px** : la liste ne défile pas (`scrollWidth` 1440 = `clientWidth`), d’où un arrêt de Tab superflu. Ne poser `tabindex` que dans la media query mobile (impossible en HTML pur : le garder est tolérable, finding mineur).
- Non rejugés cette passe (aucune correction annoncée, captures inchangées) : F3-1 (l’alt ne contient plus « à la table », grep dist : 0, résolu), F3-3 (alignement des menus), F3-5 (vides noirs).

## Ce qui est bien (à ne pas casser)
1. Le héros, les ondes et la transition en disque rouge (planches home d-90, 404) : une signature, pas un gabarit.
2. Les données : prix, horaires (pied, Réserver, JSON-LD) et liens conformes au dossier ; la page Réserver dit honnêtement qu’elle n’a pas d’outil de réservation.
3. L’accessibilité et la performance : 0 violation axe, focus rouge net sur le mur, LCP mobile < 1,3 s, CLS 0, aucun débordement.
