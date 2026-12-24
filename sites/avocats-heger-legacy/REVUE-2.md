# Revue legacy · Heger Association · passe 2

Verdict : **PUBLIABLE** (F0 : 0 · F1 : 0 · F2 : 1 · F3 : 10)
Lecture en une ligne de l'idée du site : un index sobre, tout en texte, qui fait entrer par les six matières et par les situations écrites à la première personne par le cabinet.

## Scores /10
- Design : 6. Hiérarchie nette et portraits désormais au même cadre ; pages matières et cabinet restent nues.
- Usabilité : 8. Téléphone au premier écran, 39 liens internes et ancres sans erreur, erreurs de formulaire en français, matière présélectionnée.
- Créativité : 4. Le registre des situations reste la seule idée propre.
- Contenu : 7. Casse des listes et passage « protection juridique » corrigés, chaque sous-matière a sa phrase ; quelques tournures obscures.
- Technique : 8. 14 pages à 1440, 390, 360 et 320 : 0 violation axe, 0 erreur console, 0 débordement ; canonical, Open Graph et JSON-LD présents. LCP mobile 748 ms, CLS 0,009 (`QA-revue2.md`).

## Vérification des corrections de REVISION-1
| id | résultat | preuve |
|---|---|---|
| F1-1 casse des sous-matières | tenu dans les chapôs et le registre ; reste dans les meta descriptions (F3-7) | captures `m-01` accueil, pages immobilier et pénal |
| F1-2 protection juridique | tenu, sens conforme à l'original | `honoraires/` à 1440, `textes/honoraires.txt` l. 33-34 |
| F2-1 TVA | tenu (« entreprises assujetties ») | `honoraires/` |
| F2-2 vie privée | tenu (droits RGPD, APD, « ancien site ») ; introduit F2-1 ci-dessous | `mentions/` à 1440 et 390 |
| F2-3 sous-matières | tenu : une phrase par sous-matière, sans chiffre, rien de faux relevé ; routes déclarées dans `RAPPORT.md` l. 16 | `matieres/immobilier/`, `matieres/penal/`, lecture de `site.ts` |
| F2-4 portraits | tenu : 172 px à 1440, 171-172 px à 390, mêmes cadres pour les initiales | mesures Playwright, `avocats/` |
| F2-5 métadonnées | tenu : canonical, OG + `og.jpg` (logo), favicon, JSON-LD `LegalService` (nom, adresse, téléphone) | 14 pages ; réserve 404 (F3-8) |

## Déontologie
Grep du § 9 sur `dist/` : seules occurrences « 4% » (encodage d'URL), « expert(ise) » au sens d'expertise médicale ou judiciaire, « 5 ans » (conservation des données). Aucun avis, chiffre d'expérience, promesse, comparaison ni « spécialiste ». Mise en garde au-dessus du bouton, Mentions avec BCE et barreaux, mention KYW, signature et `noindex` sur les 14 pages.

## Findings

### F2 (mineur)
**F2-1 · Coupure de ligne entre « l’ » et le lien, sur Mentions.** `src/pages/mentions.astro` (paragraphe RGPD), cause `src/styles/page.css:74` (`.rang p > a { display: inline-block }`).
Preuve : à 1440 et à 390, « … une réclamation auprès de l’ » finit la ligne et « Autorité de protection des données » commence la suivante.
Attendu : mettre « l’ » dans le lien (`<a …>l’Autorité de protection des données</a>`), ou laisser en `display: inline` les liens placés au milieu d'une phrase.

### F3 (finition)
- **F3-1** (revue 1) Alt « Portrait de Emmanuelle van Helleputte » : élision « d’Emmanuelle » (`src/pages/avocats.astro`, `src/components/Equipe.astro`).
- **F3-2** (revue 1) Texte à 15 px (parcours, diplômes, sous-matières du registre) alors que la déontologie § 8 demande 17 px.
- **F3-3** (revue 1) « Avocat collaborateur » sous quatre femmes, à côté de « Collaboratrice du cabinet depuis… ».
- **F3-4** (revue 1) Pages matières à 1440 : « En parler » à 16 px de la liste « Avocats concernés », contre environ 50 px ou plus entre les autres blocs.
- **F3-5** (revue 1) « Le mandat se matérialise dans une convention d’honoraires » ; « ce formulaire n’est pas encore relié » après envoi ; bloc « Outils et organisation » sans intérêt pour le justiciable.
- **F3-6** (revue 1) Héros d'accueil : bouton « Appeler le cabinet », numéro juste dessous et numéro d'en-tête.
- **F3-7** Meta descriptions des pages matières : majuscule après les deux-points (« … routière : Infractions de roulage ») ; celle de la circulation routière fait 164 caractères (`src/pages/matieres/[slug].astro:9`).
- **F3-8** `404.html` : canonical vers `/avocats-heger/legacy/404/`, adresse qui n'existe pas dans `dist/` (`src/layouts/Base.astro`). Attendu : pas de canonical sur la 404.
- **F3-9** Deux phrases à éclaircir : « un conflit d’intérêts avec lui reste possible » (responsabilité médicale : entre qui et qui ?) ; honoraires, « indemnité de procédure » rangée parmi les frais non récupérés même en cas de gain, alors que la partie gagnante la reçoit (formulation du site d'origine) : la retirer de l'énumération.
- **F3-10** Contact : « Au bureau du cabinet. » sous une photo mise en ligne en 2023 par le cabinet, placée à côté de la nouvelle adresse (siège depuis le 01/11/2026) ; rien ne prouve que ce soient les locaux actuels. Attendu : légende neutre ou aucune.

## Non retenu
- `sloplint` par URL (8 pages) : 6 FAIL 58 (mots par écran) sur des pages d'information, sans effet sur l'exactitude ni l'usage. Lancé sur les chemins de fichiers de `dist/`, il rend les pages sans CSS (base `/avocats-heger/legacy/`) : ses FAIL sont alors faux.
- Survol sans changement visible sur le logo, le numéro et le lien de la page courante (`QA-revue2.md`).
- Contraste et cible signalés sur la « 404 » de `QA-revue2.md` : c'est la 404 racine de `dist/`, pas celle du site (0 violation).

Preuves : `QA-revue2.md` et ses planches, plus un passage Playwright sur les 14 pages (liens, axe, métadonnées, menu, formulaire). Build non relancé (`dist/` postérieur à `src/`, build OK selon `QA-revue2.md`).

## Ce qui est bien
1. Déontologie propre et faits conformes au dossier, honoraires repris tels que publiés.
2. Parcours de contact solide : téléphone et adresse au premier écran mobile, « Appeler » persistant, formulaire avec mise en garde et erreurs claires.
3. Accessibilité et légèreté : 0 violation axe, aucun débordement de 320 à 1440, lien d'évitement au premier Tab.
