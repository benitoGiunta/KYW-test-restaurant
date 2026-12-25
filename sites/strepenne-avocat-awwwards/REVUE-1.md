# Revue awwwards · Laurent Strepenne, avocat · passe 1

Verdict : A_CORRIGER (0 F0, 0 F1, 3 F2, 7 F3). Les conditions de publication du prompt sont remplies ; les trois F2 sont à traiter en révision.

Lecture en une ligne de l'idée du site : une équerre orange, tirée de l'angle du monogramme LS, se trace autour de chaque bloc et « remet d'aplomb » le slogan fiscal du cabinet.

Scores /10 :
- design 7 : palette et grotesque du logo tenues, équerre lisible sur toutes les vues ; monogramme flou et pages intérieures pauvres (`p1440.png`, page Cabinet).
- usabilité 8 : nom, téléphone et adresse au premier écran à 10 tailles de 320 à 1366, ancres et retour arrière justes à 390 et 1440.
- créativité 6 : un seul geste (équerre et redressement), cohérent jusqu'à la 404 « hors d'équerre ».
- contenu 6 : tout est sourcé, mais la matière publiée est mince et répétée (5 matières trois fois sur l'accueil).
- technique 9 : axe 0 violation sur 6 pages x 2 largeurs, 0 erreur console, 0 requête en échec, 0 débordement, LCP mobile 0,8 à 1,9 s (QA).

## Contrôles de déontologie (aucun F0)

- ALERTE « préférentiel » (5 lignes du contrôle métier) : toutes justifiées. La fiche de l'annuaire AVOCATS.BE de Laurent Strepenne (relue le 25/12, HTTP 200) porte « Matière préférentielle » pour les 5 matières publiées, et « Barreau de Bruxelles (Francophone) ».
- Couples avocat ↔ matière : un seul avocat, 5 matières sur 5 dans les deux sens (accueil, Cabinet, Matières). Les méta abrègent les intitulés sans rien attribuer en plus. Les secteurs restent nommés « Secteurs d'activité ».
- Tarifs : aucun montant ; paragraphe Honoraires général conforme au § 5. Aucun titre de spécialiste, avis, chiffre, promesse ni cas client.
- Mentions contre le § 7 : dénomination et forme, BCE, TVA, adresse, deux téléphones `tel:`, e-mail `mailto:`, avocat et barreau, Ordre, `https://avocats.be/deontologie` (200), protection des données (responsable, contact, droits, APD en 200). Assureur non publié, donc absent. Aucun `sessionStorage`, `localStorage` ni cookie dans le build.
- Formulaire : mise en garde au-dessus du bouton ; JS coupé, bouton désactivé, URL inchangée à la soumission, `noscript` avec e-mail et mobile ; avec JS, `mailto:` correct avec « Zoé & fils » (chargement direct et via le routeur).
- Pied KYW à 17 px, mention, logo, `noindex, nofollow` sur les 6 pages.
- Textes génériques par matière (`src/data/site.ts:29-33`) : exacts en droit belge, sans chiffre ni engagement.

## Findings

### F2 mineur

1. **Monogramme agrandi et flou sur la page Cabinet** (`src/pages/cabinet.astro:15`, `src/styles/site.css:72`, `src/assets/monogramme-ls.png`). La source fait 105 x 88 px ; elle est affichée à 192 px CSS de large (soit 3,7 fois sur un écran à densité 2) et le `srcset` ne propose que 105w malgré `widths={[160, 320]}`. À 390 px, le bloc occupe en plus une grande hauteur purement décorative entre le titre et la présentation (`p390.png`, `p1440.png` : bords baveux). Correction attendue : retirer l'emblème, au minimum sous 64rem, ou le limiter à 6,5rem au plus ; ne pas redessiner le logo du cabinet. Même source agrandie dans `public/og.jpg` (F3 si l'OG est refaite).
2. **Citation à la première personne amputée et sans auteur visible** (`src/data/site.ts:19`, accueil section « Le cabinet », `cabinet.astro:21`). Le site actuel écrit « Je mets mon expertise et mon réseau à votre service… » ; la maquette écrit « Je mets mon réseau à votre service… ». La phrase fait dire au cabinet qu'il n'offre que son réseau, et ce « Je » surgit sans nom ni guillemets dans un site à la troisième personne (le titre « Le cabinet » de l'accueil est `sr-only`). Correction attendue : l'attribuer et la tourner sans réécrire le sens, par exemple « Me Strepenne se met à votre service pour que vous puissiez vivre sereinement votre fiscalité et vous concentrer pleinement sur vos activités : leur pérennité et leur développement. » (ne pas introduire « expert »).
3. **Accueil répétitif** (`src/pages/index.astro:16` et `:27-52`). Les 5 matières sont énumérées dans la fiche du hero, puis les impôts en « Deux côtés de l'impôt », puis « Sociétés, contrats, concurrence » avec une phrase qui les recite (« Avec les impôts directs et indirects… »). Visible sur `home/planche.png` (m-01 à m-03). Correction attendue : remplacer l'énumération du hero par une ligne courte (« Impôts directs et indirects, droit des sociétés et des affaires » est à proscrire car non sourcé : reprendre seulement « Impôts directs et indirects » et un lien « Toutes les matières préférentielles »).

### F3 finition

4. JS coupé à moins de 40rem : le bouton « Menu » reste affiché à côté de la navigation déjà dépliée et ne fait rien (`src/styles/site.css:160`, `nojs-390.png`). Correction : `html:not(.js) .menu-bouton { display: none; }`.
5. À 320 px, « Menu » passe seul à la ligne, aligné à gauche ; l'en-tête atteint 171 px sur 640 (`vp-320x640.png`). Correction : garder marque et bouton sur une ligne (corps de la marque ou monogramme réduits sous 22rem).
6. À 390 px, l'ordre de tabulation passe par le téléphone avant « Menu », placé visuellement au-dessus (`order: 3` sur `.entete__contact`, `site.css:159`).
7. Deux numéros concurrents au premier écran : fixe dans l'en-tête, mobile sur le bouton « Appeler le… » du hero (`index.astro:19`). Correction : préciser « Appeler le mobile » ou reprendre le même numéro.
8. `<title>` de l'accueil : « Avocat fiscaliste à Namur | Laurent Strepenne, avocat fiscaliste » (deux fois « avocat fiscaliste ») (`index.astro:8`).
9. Page Matières, chapô : « avec pour chacune un repère général » commente la page au lieu de parler au visiteur (`matieres.astro:11`). Raccourcir à « Les matières préférentielles de Me Laurent Strepenne. »
10. Page Rendez-vous, mise en garde : espace ordinaire avant « ; » (« messagerie ; n'y », `rendez-vous.astro:47`) ; mettre une espace insécable.

## Non retenu (vérifié, faux positifs ou hors site)

- Audit : « pas de sitemap » (le `sitemap-index.xml` existe), « phrase répétée » sur Matières (sommaire puis titres), robots.txt absent sous `base`.
- « Lien d'évitement en premier : non » du QA : le Tab réel donne « Aller au contenu » en premier.
- En-tête non fixe : aucun focus masqué (Tab et Maj+Tab à 390, 900, 1440).
- `https://kyngroup.be` (pied KYW partagé) : code 000 depuis le conteneur, non vérifiable ici ; hors périmètre du site.

## Ce qui est bien

1. Coordonnées au premier écran à toutes les largeurs testées et pied de page de contact complet sur chaque route.
2. Sobriété des faits : barreau exact de l'annuaire, aucun contenu inventé, sections sans source absentes.
3. Ancres après navigation, retour arrière, menu mobile (focus bouclé, Échap) et mouvement réduit : rien à reprendre, ne pas toucher au moteur.

## Preuves

Scripts et journaux : `.logs/strepenne-avocat-awwwards-mesure1.log`, `-mesure2.log`, `-web.log`, `-texte.log`. Planches ciblées (`p1440.png`, `p390.png`, `vp-320x640.png`, `nojs-390.png`) : `/tmp/claude-0/s/637628118786/scratchpad/strepenne-avocat-awwwards-*` (temporaires). Planches QA : `.shots-strepenne-avocat-awwwards-revue1/`.
