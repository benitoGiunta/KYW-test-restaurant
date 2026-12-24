# Revue awwwards · CITALEX · passe 2

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site : deux avocates de Namur photographiées au-dessus de la Meuse, et le fleuve devient un fil qui longe les matières et sépare les chapitres.

Scores /10 :
- Design 7 : titres nets, photos réelles, liste des matières sur toute la largeur (1440, pleine page) ; grands vides entre chapitres.
- Usabilité 8 : téléphone et adresse au premier écran mobile, contact écrit mort supprimé ; deux liens de `/rendez-vous/` restent bas (22 à 24 px).
- Créativité 6 : le fil est désormais visible et lié à la liste (vertical, point de tête, un repère par ligne) ; les repères ne le touchent pas toujours.
- Contenu 8 : faits conformes au dossier ; un chapeau maladroit sur `/rendez-vous/`.
- Technique 9 : 7 pages à 360, 390, 768, 1024 et 1440 sans violation axe, erreur console ni débordement ; CLS 0, LCP mobile 1,33 s (QA).

## Vérification des corrections annoncées (REVISION-1.md)

| id | état | preuve |
|---|---|---|
| 1 titre des matières | corrigé | « Les matières du cabinet » dans `dist/`, « Votre question » absent |
| 2 liste bridée | corrigé | `li` de 1375 px à 1440 |
| 3 signature | corrigé | captures à la molette 390 et 1440 : fil vertical `is-en-cours`, fils entre chapitres ; dessinés en entier sans JS et en mouvement réduit |
| 4 contact vers l'ancien site | corrigé | plus aucun lien vers l'ancien site ni « formulaire du cabinet » (voir le finding 1 sur le texte de remplacement) |
| 5 `aria-prohibited-attr` | corrigé | axe : 0 violation, 35 combinaisons page × largeur |
| 6 retrait une ligne sur deux | corrigé | noms alignés |
| 7 corps sous 17 px | corrigé | 0 texte sous 17 px hors pied KYW |
| 8 cibles sous 44 px | partiel | noms et numéros corrigés ; deux liens isolés restent (finding 2) |
| 9 phrase de 2005 | corrigé | placée sous « À qui parlerez-vous ? » |
| 10 photos `/cabinet/` | appliqué | équipe sur 7 colonnes, toge rapprochée (résidu en finding 8) |
| 11 « Telles que le cabinet… » | corrigé | absent de `dist/` |

Contrôles : grep déontologie § 9 (6 occurrences : « garanti(es) » et « Expertise », mots du cabinet) ; 27 liens, aucun lien interne mort ni ancre absente ; un `h1`, `lang="fr"`, noindex et mention KYW sur les 7 pages ; lien d'évitement au premier Tab ; menu fermé par Échap ; aucun tiret cadratin. Aucun F0, aucun F1.

La violation `color-contrast` de la « 404 » dans `QA-revue2.md` porte sur la 404 racine renvoyée par `serve.mjs` ; `404.html` du site n'en a aucune. « Pas de sitemap » est un faux positif (`sitemap-index.xml` présent dans `dist/`).

## Findings

### F2 (mineur)

1. **Chapeau « Par téléphone, au numéro du cabinet. »** (`src/pages/rendez-vous.astro`, `p.chapo`). La phrase n'apprend rien et « au numéro du cabinet » est redondant, sur la page de conversion (`rdv-390.png`). Correction : « Appelez le cabinet pour convenir d'un rendez-vous. »
2. **Cibles sous 44 px** (déontologie § 8) sur `/rendez-vous/` : « Ouvrir le plan sur OpenStreetMap » et « Lire comment les honoraires sont calculés », liens isolés de 22 px (360, 390) à 24 px (1440). Correction : même règle `inline-flex` + `min-height: 44px` que les noms.

### F3 (finition)

3. Repères des matières détachés du fil : en 390, 5 à 7 px de vide entre le trait et « — » sur « Droit des biens » et « Droit de la construction » (le trait ondule, les repères sont droits). Allonger les repères ou réduire l'amplitude (`Fil.astro`, `site.css`).
4. Menu mobile ouvert : toujours ni téléphone ni adresse (`menu.png`).
5. 404 : « Le cabinet, lui, n'a pas bougé. » alors qu'il a déménagé le 1er septembre 2025 (`src/pages/404.astro`). Écrire l'adresse actuelle.
6. Accueil : titre « La première consultation » suivi d'un paragraphe qui commence par les mêmes mots (`src/pages/index.astro`).
7. Mentions : « publié sur avocats.be » pointe vers la page d'accueil, pas vers le code de déontologie.
8. `/cabinet/` en 1440 : la photo d'équipe (environ 790 × 525 px) reste un peu plus grande que celle de chaque associée (environ 760 × 430 px).
9. Meta description de `/honoraires/` : « tarif horaire ou forfait » présente la liste comme complète ; ajouter « notamment » (la page dit « parmi lesquelles »).

## Ce qui est bien (à ne pas casser)

1. Hero : photo réelle des deux avocates, noms dans le `h1`, deux actions et l'adresse au premier écran.
2. Contenu vérifiable : matières dans les mots du cabinet, honoraires et frais complets, aucun cliché ni promesse.
3. Fil de la Meuse : lisible en mouvement, complet sans JS et en mouvement réduit, sans texte masqué.

## Hypothèses et limites

- Build, LCP et CLS repris de `QA-revue2.md` (non relancés). Pages absentes du QA (`cabinet`, `honoraires`, `rendez-vous`, `mentions`, `404.html`) capturées et mesurées par script ciblé ; captures dans le scratchpad de la session.
