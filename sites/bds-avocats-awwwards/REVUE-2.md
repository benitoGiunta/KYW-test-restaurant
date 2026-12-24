# Revue awwwards · BDS Avocats · passe 2

Verdict : BLOQUANT (un seul F0, correction d'une ligne ; les corrections F0 à F2 de la passe 1 tiennent, F2-7 en partie)

Lecture en une ligne de l'idée du site : l'équipe photographiée au bord de l'eau ; on choisit une matière, les avocats concernés restent en couleur, soulignés par une ligne d'eau et nommés en dessous.

Scores /10 :
- design 7,5 : titres entiers et posés à toutes les largeurs (320 à 1920) ; la photo d'équipe reste tranchée au premier écran à 1366 × 768.
- usabilité 8 : filtre nommé en texte avec liens (avec et sans JS), téléphone au premier écran, 0 débordement sur 7 pages × 10 largeurs.
- créativité 5,5 : la ligne d'eau, désormais segmentée, reste un filet sous les portraits.
- contenu 8 : faits conformes à `donnees.json`, aucun chiffre ni promesse ; « Huit avocats » au-dessus d'une photo de neuf personnes.
- technique 8,5 : 0 erreur console, 0 requête en échec, 0 lien interne mort, CLS 0, LCP mobile 1,75 s (QA), axe : 1 violation modérée.

Mesures : `dist/` (build QA postérieur à `src/`) servi en local ; 7 pages × 10 largeurs (débordement, titres, mots coupés, noindex, mention, logo KYW), axe à 390 et 1440, filtre aux 10 choix à 1440, 1024 et 390 px avec et sans JS, captures et planches de `QA-revue2.md`.

## Vérification de REVISION-1

| id | état | preuve |
|---|---|---|
| F0-1 titre « Honoraires » | tenu | 0 texte hors boîte à 10 largeurs ; captures 1024 et 1440 |
| F1-1 « rendez-vous » | tenu | « Prendre / rendez-vous » à 320, 390, 1024, 1440 |
| F1-2 résultat du filtre | tenu | `role="status"` : bons noms aux 9 matières, liens vers les fiches, sans JS aussi |
| F2-1 retenus hors écran au téléphone | tenu | ligne visible à 390 (« Droit pénal : Didier D’Harveng, Guillaume Tellier ») |
| F2-2 filet | tenu | masque par segments : 0-166 et 828-994 px à 1440 (les 2 retenus seuls) |
| F2-3 lien d'évitement | tenu | bas à y = -16 ; visible au premier Tab (top 58) |
| F2-4 logo | tenu | 24 × 84 bureau ; fichier identique au logo du cabinet |
| F2-5 corps 17 px | tenu | seuls restent à 15 px la légende de la photo et les noms sous les vignettes des matières (`--t-xs`) |
| F2-6 métaphore | tenu | « Huit avocats à Namur. », « Parlons-en. » ; « autre rive » sur la seule 404 |
| F2-7 photo du premier écran | en partie | visages visibles à 1440 × 900 et 1920 × 1080, coupés à 1366 × 768 et 1280 × 720 (F2-1 ci-dessous) |

## Findings

### F0 (bloquant)

- **F0-1 · deontologie · Lien des règles professionnelles vers l'accueil, pas vers le code** (`src/pages/mentions.astro:22`). `<a href="https://avocats.be">` ; la déontologie § 7 demande un lien vers le code sur avocats.be, et le § 9 classe tout manquement aux § 1 à 7 en F0. La passe 1 ne l'avait pas relevé.
  Correction attendue : `href="https://avocats.be/deontologie"` (répond 200, titre « Déontologie | AVOCATS.BE »). Ne pas mettre `/fr/deontologie` (404).

### F1 (majeur)

Aucun.

### F2 (mineur)

- **F2-1 · Photo d'équipe tranchée au premier écran sur portable** (`src/pages/index.astro`, héros et `.panorama`). À 1366 × 768 et 1280 × 720, le bas de la fenêtre coupe les têtes du rang arrière aux lunettes et au front, et le rang avant est absent (captures de fenêtre à ces deux tailles).
  Correction attendue : réduire l'espace au-dessus et au-dessous du h1 sous `(max-height: 820px)`, ou faire commencer la photo sous la ligne de flottaison ; contrôler à 1280 × 720, 1366 × 768 et 1440 × 900.

### F3 (finition)

- **F3-1** « baux à loyers » (2 occurrences dans `dist/`, contre 1 « baux à loyer ») ; reste de la passe 1.
- **F3-2** « Droit économique » ne retient personne alors que la légende annonce « ou une matière proche » et que David et Philippot citent le droit commercial (`site.ts:73`). Les rattacher (en le notant au dossier) ou retirer « une matière proche ».
- **F3-3** « Huit avocats à Namur. » surplombe une photo de neuf personnes (la neuvième n'est pas identifiée, `photos/index.json`). Le chiffre est exact (huit fiches) ; ne nommer personne. Titre sans nombre possible si la question se pose au cabinet.
- **F3-4** Au survol d'une autre matière, la bande montre l'aperçu (ex. biens : David, D'Harveng) pendant que la ligne de statut garde « Droit pénal : … » (`QuiSurLaRive.astro:8-12`, `:checked` contre `data-vue`).
- **F3-5** À 390 px, la ligne de statut est à environ 800 px sous le premier filtre : après « Responsabilité », le résultat nommé est au bord ou hors de l'écran.
- **F3-6** Rendez-vous : titre « Écrire au cabinet » collé à son paragraphe et identique au bouton juste au-dessus.
- **F3-7** `landmark-no-duplicate-contentinfo` (axe modéré, 7 pages) : pied du site et `kyw-footer`.
- **F3-8** JSON-LD `LegalService` sans l'adresse d'Embourg.
- **F3-9** Aplat sombre vide au-dessus des adresses quand le pied est compact (404, Rendez-vous).

Hors périmètre, à signaler à la session mère : les variantes `portfolio` et `legacy` du même cabinet lient `https://avocats.be/fr/deontologie`, qui répond 404.

Non vérifié : `https://kyngroup.be` (pied KYW, pas de réponse depuis ce conteneur) et les liens OpenStreetMap (429, limite de débit).

## Ce qui est bien (à ne pas casser)

1. La ligne de statut du filtre : noms exacts, liens, fonctionne sans JavaScript et au clavier (contour de 3 px).
2. Titres tenus à toutes les largeurs, sans mot coupé ni débordement.
3. Contenu strictement sourcé, formulaire `mailto:` avec la mise en garde, mentions avec les deux BCE, `noindex`, mention et logo KYW sur les 7 pages.
