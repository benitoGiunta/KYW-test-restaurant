# Revue portfolio · Heger Association · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le barème dégressif des honoraires, dessiné en cinq
disques, sert d'entrée au cabinet et revient en fin de page avec une phrase à compléter.

Scores /10 :
- Design 6 : disques et serif distinctifs (`home/planche.png`), mais le barème écrase le nom des matières et le `h1` (26 px).
- Usabilité 5,5 : téléphone et adresse au premier écran, mais les matières n'arrivent qu'après le barème, les frais et la phrase (`home/planche.png`, d-05).
- Créativité 7 : la pesée et la phrase à compléter sont une signature propre au site.
- Contenu 6 : faits sourcés, mais barème isolé sur 18 pages et un avocat rattaché au droit de la famille pour la seule RC familiale.
- Technique 8,5 : 19 pages à 1440, 390 et 320 px sans erreur console, sans lien interne mort ; axe ne signale qu'un doublon de `contentinfo` (modéré).

Contrôles : `dist/` postérieur à `src/` (rien de plus récent que `index.html`). Grep déontologique du § 9 : seuls
« expertise(s) » (terme juridique) et des pourcentages du barème ou du CSS. noindex, mention et logo KYW sur les 19 pages.
Aucun débordement de page. Contenu entier en mouvement réduit. Mise en garde présente sur les deux formulaires.
LCP et CLS : voir `QA-revue1.md` (CLS 0, LCP mobile environ 1 s).

## Findings

### F0 (bloquants)

**F0-1 · deontologie (§ 2.7, tarif isolé) · `src/components/Phrase.astro`, `src/lib/bareme.ts:28`, `dist/.../og.jpg`**
- La mini pesée « 15 % / 12 % / 10 % / 8 % / 6 % » est au pied de presque toutes les pages, y compris droit pénal, droit de la famille, mentions et 404.
- Elle n'a pour toute condition que « Le taux dépend de la tranche du montant en jeu » : ni enjeu évaluable en argent, ni sommes récupérées, ni minimum au taux horaire, ni TVA, ni frais, ni lien vers Honoraires.
- Sur `matieres/penal/`, « Droit pénal » est présélectionné au-dessus du barème proportionnel (capture ciblée), ce que le cabinet ne publie pas.
- Accueil : en 1280×720 et à 390 px, les taux sont au premier écran et la condition (« minimum au taux horaire », TVA) sous la ligne de flottaison ; à 390 px elle vient après les cinq grands disques.
- `og.jpg` (partage) montre les cinq taux sans la condition.
- Correction : retirer les taux de `Phrase.astro` (et du formulaire `dossier/` s'ils y sont sans condition). Là où le barème reste (accueil, honoraires, dossier), mettre la condition complète avant ou contre les disques : « lorsque l'enjeu est évaluable en argent », minimum au taux horaire de 125 € HTVA, frais, débours, TVA, lien vers Honoraires. Refaire `og.jpg` sans taux.

**F0-2 · deontologie (§ 7, renvoi aux règles professionnelles) · `src/data/site.ts:416`**
- « Déontologie (AVOCATS.BE) » (pied) et « Règles professionnelles sur AVOCATS.BE » (mentions) pointent vers `https://avocats.be`, la page d'accueil, et non vers le code de déontologie.
- Correction : mettre l'URL du code de déontologie sur avocats.be, vérifiée en ligne avant intégration.

### F1 (majeurs)

**F1-1 · T-faux · `src/data/site.ts:256-275`, `matieres/famille/`**
- Me de Fauconval figure sous « Droit de la famille », titre « Les avocats qui la déclarent parmi leurs matières ».
- La source (`maitre-gregory-de-fauconval.txt`, ligne 8) ne cite « familiale » que dans « Droit des assurances et des responsabilités (médicale, professionnelle, incendie, familiale, etc.) », c'est-à-dire la RC familiale. Il ne déclare pas le droit de la famille (divorces, successions).
- Correction : le retirer de `famille.avocats` (il reste Me Pierard), ou préciser « RC familiale » sous son nom.

**F1-2 · design / usabilité · `src/pages/index.astro:16`, accueil**
- Le premier écran est « Montant en jeu : 0 € » et le barème ; « Montant en jeu » est plus gros que le `h1` (26 px), relégué à droite.
- Aucune matière n'est visible avant plusieurs écrans : une personne en divorce ou citée au pénal voit d'abord des pourcentages (`home720.png`, `home390.png`, `home/planche.png`).
- À 390 px, les cinq disques empilés prennent plus d'un écran et demi.
- Correction : faire du `h1` le titre dominant (cabinet d'avocats à Namur et ses matières), donner un accès aux matières au premier écran, réduire les disques au téléphone. La signature reste, après le titre.

### F2 (mineurs)

**F2-1 · responsive · en-tête à 768 px** : « Rendez-vous » passe sous le nom du cabinet, la navigation reste à droite, et le `h1` tient en 7 lignes d'une colonne étroite (`home768.png`). Correction : point de rupture intermédiaire pour l'en-tête, `h1` sur toute la largeur.

**F2-2 · exactitude · `Pesee.astro`, `Phrase.astro`** : « repérer sa tranche », « Le taux dépend de la tranche du montant en jeu » et le grand « 8 % » font lire un taux unique (200 000 € → 8 %). La source parle d'un « pourcentage dégressif » selon une échelle, sans dire si le calcul est cumulatif. Correction : reprendre les mots de la source (« échelle dégressive ») sans affirmer de méthode de calcul.

**F2-3 · français / ton** :
- `h1` « Les tranches de nos honoraires proportionnels, affichées. » parle du site, pas du cabinet.
- `matieres/index.astro:10` : « Choisissez le disque qui ressemble à votre situation. » (un disque ne ressemble pas à une situation). Titre « 6 matières ».
- Correction : « Matières », « Choisissez la matière proche de votre situation. »

**F2-4 · contenu perdu · fiche `avocats/fauconval/`** : les précisions entre parenthèses de la source ont disparu (RC médicale, professionnelle, incendie, familiale ; défense pénale et civile au roulage ; maîtres d'ouvrage, architecte, ingénieur, entrepreneur). Son rattachement à la responsabilité médicale et aux obligations devient inexplicable. Correction : reprendre les libellés complets.

**F2-5 · fonctionnel · `src/pages/dossier.astro:58`** : l'e-mail préparé porte les clés techniques (« matiere : famille », « montant », « date_audience », « creneaux »). Correction : utiliser le libellé du champ et le texte de l'option (« Matière : Droit de la famille »).

### F3 (finitions)

- **F3-1** : `landmark-no-duplicate-contentinfo` sur les 19 pages (pied du site et `kyw-footer` en deux `footer` de premier niveau).
- **F3-2** : `avocats/van-helleputte/` : portrait avec `alt` vide (les fiches Bayet et Fauconval le renseignent), fichier de 172 px affiché à 272 px ; légende « collaboratrice » répétée sous la photo. Réduire l'affichage à la taille du fichier.
- **F3-3** : `dossier/` : message, nom et téléphone sont obligatoires sans indication visible.
- **F3-4** : « Au temps passé » : « notamment » de la source est tombé, la liste des majorations paraît limitative.
- **F3-5** : 404 avec la même méta-description que l'accueil ; titre « Des clients publics et privés » dont le texte ne parle que d'entreprises et de particuliers.
- **F3-6** : bouton rond « Rendez-vous » sur le portrait (accueil, fiches) en 12 px ; à 1440 px, le disque « 6 % » sort de la fenêtre à droite (bord à 1575 px).

## Ce qui est bien
1. Faits tenus : adresse actuelle, taux, frais, parcours et publications confrontés au dossier ; aucun avis, chiffre d'expérience, horaire ni promesse.
2. Formulaires honnêtes : mise en garde de confidentialité, « rien n'est envoyé par ce site », préremplissage qui passe de la phrase au dossier.
3. Signature cohérente et propre : disques, serif Newsreader, sans débordement de 320 à 1440 px, contenu entier sans JS et en mouvement réduit.
