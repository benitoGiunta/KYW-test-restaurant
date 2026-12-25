# Revue awwwards · Cabinet d’avocats STUBLA · passe 2

Verdict : PUBLIABLE. Aucun F0 ni F1. Trois F2 et six F3 à prendre à la correction.

Lecture en une ligne de l’idée du site : les matières sont des panneaux de lambris moulurés, repris des moulures du cabinet, sous une lumière rasante.

## Scores /10

- Design 7 : palette pétrole et ocre, Marcellus et moulures cohérents ; Honoraires laisse la moitié droite vide à 1440 (`suppl/honoraires-1440.png`).
- Usabilité 8,5 : téléphone et adresse au premier écran de 7 pages à 320, 390, 768, 844x390, 1024x700 et 1440 ; ancres à 16 px (mobile) et 16 px sous l’en-tête (bureau) ; Maj+Tab sans focus masqué.
- Créativité 6 : la moulure reste l’unité de composition partout, avec peu de variation d’une page à l’autre.
- Contenu 7,5 : matières, honoraires et mentions confrontés aux textes sources ; une phrase sur la TVA reste bancale.
- Technique 9 : aucune erreur console, aucun débordement, aucune violation axe (7 pages à 390 et 1440), LCP mobile 844 à 900 ms, CLS 0.

## Corrections de REVISION-1 : toutes vérifiées

| id | état | preuve |
|---|---|---|
| F0-1 | fait | TVA : `avocats: []`, panneau sans liste |
| F0-2 | fait | Planification : `avocats: []`, panneau sans liste |
| F1-1 | fait | « Notre mission : offrir… » sur Cabinet et Matières |
| F2-1 | fait | « Choisissez la matière… », « Page introuvable » |
| F2-2 | fait | chapô « Les avocats » retiré |
| F2-3 | fait | minuscule après la virgule sur les tuiles |
| F2-4 | fait | matières en `h3`, rubriques des fiches en `h4` |
| F2-5 | fait | panneau RC professionnelle fiscale, Me Stubla seul (`/equipe/`) |
| F2-6 | fait | huit durées de conservation, conformes à `vie-privee.txt` § 4 |

## Findings

### F2

- **F2-1** (revue 1 F3-2) `honoraires.astro:21` : « et éventuellement les débours » perd « s’il en fait l’avance » (conditions générales 6.7). L’effet reste conditionnel (« éventuellement »), d’où F2 et non F0. Correction : « … et éventuellement les débours, si l’avocat en fait l’avance ».
- **F2-2** `site.ts:74` : « La TVA au service de vos activités, projets et opérations… » est la phrase source privée de « Notre expertise en matière de » ; il reste que la TVA serait au service du client. Capture `stubla-item/planche.png`, `m-02`. Correction : « En matière de TVA : consultation et litiges avec l’autorité fiscale, pour vos activités, projets et opérations (notamment immobilières). »
- **F2-3** Rendez-vous : le h1 « Prendre rendez-vous » est répété en h2 par le bloc commun de bas de page, avec les mêmes boutons et « par le formulaire » juste sous le formulaire (`suppl/rendez-vous-1440.png`). Correction : ne pas rendre ce bloc sur `/rendez-vous/`.

### F3

- **F3-1** `site.ts:42` (revue 1 F3-1) : « contentieux en matières fiscales, en impôts directs et indirects » fusionne deux membres de `/equipe/`. Reprendre la phrase source.
- **F3-2** `site.ts:138` (revue 1 F3-3) : titre de la Semaine de la transmission raccourci ; la source ajoute « exploration des outils mis à disposition par le législateur afin de ».
- **F3-3** `mentions.astro:38` (revue 1 F3-4) : « Ce site ne transmet rien par lui-même » sonne comme une note technique ; garder « Le formulaire prépare un e-mail dans votre messagerie. ».
- **F3-4** Matières : les panneaux RC professionnelle et civil répètent leur titre dans la ligne d’avocat (WARN « phrases répétées » de l’audit). Pour le panneau RC, afficher le nom seul.
- **F3-5** `site.css:120` : dans le sommaire de Matières, les entrées sur deux lignes touchent les filets à 390 px (« Régularisation… », « Responsabilité civile… »). Ajouter `padding-block: .5rem` à `.index a`.
- **F3-6** (revue 1 F3-6 et F3-7) En-tête haut : 171 px à 320x640, 146 px à 768, 844x390 et 1024x700. Honoraires : un panneau de 42 rem à gauche, le reste vide à 1440.

## Contrôle métier, alertes jugées

- « préférentiel » (3 extraits, fiche de Me Stubla) : justifié, terme de l’annuaire (`donnees.json` > `matieres_preferentielles_annuaire`, relu en ligne à la passe 1) ; « professionnelle en matière fiscale » et « Droit fiscal » sont le contexte du même bloc.
- §9 : titre de conférence (« experts-comptables »), « succès » dans l’honoraire de résultat présenté en complément, « expert agréé » (mots de `/equipe/`, en `a_verifier`), « expert-conseil » (débours) : conformes. 10 % et 50 % conformes aux conditions générales. Aucun montant en euros.
- La ligne « 404 site » du tableau de `QA-revue2.md` (axe 1, petite cible 1) correspond à la réponse brute de `serve.mjs` (`summary.json`, URL `__shoot-missing-page`). La vraie `404.html` : axe 0.

## Vérifié sans défaut

- Cabinet, Honoraires, Mentions et Rendez-vous (non capturées par le QA) : capturées à 390 et 1440.
- Aucun texte sous 17 px, aucun titre ni lien coupé, un seul h1 par page ; `noindex`, mention KYW, JSON-LD et `og.jpg` à jour sur 7 pages.
- 18 liens internes, 0 mort ; menu mobile (Échap rend le focus) ; formulaire sans JavaScript : bouton désactivé, rien ne part.
- Photo du cabinet : document illisible même en recadrant la source de 2000 px.

## Ce qui est bien

1. La page Honoraires : conditions complètes, honoraire de résultat en complément dans le même bloc.
2. Téléphone et adresse au premier écran à toutes les largeurs mesurées.
3. Rattachements avocat ↔ matière désormais limités à ce que disent les fiches.

Captures : `.shots-stubla-awwwards-revue2/` (agent captures) et `.shots-stubla-awwwards-revue2/suppl/` ; mesures : `.logs/stubla-awwwards-revue2-{pages,nav}.log`.
