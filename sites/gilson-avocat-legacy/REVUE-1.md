# Revue legacy · Van de Laer, Gilson & Associés · passe 1

Verdict : **BLOQUANT** (2 F0, 2 F1, 4 F2, 8 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un cabinet qu'on joint par deux portes, « nouveau client » (un numéro) ou « dossier ouvert » (la ligne directe de son avocat), les portraits servant d'annuaire.

## Scores /10

- Design : 7. Planches homogènes, titres condensés et bordeaux lisibles, aucun débordement à 1440, 390 et 320 ; le filet de la huitième case se lit comme un soulignement du 4e portrait (`focus.png`).
- Usabilité : 6,5. Numéro des nouveaux clients visible à toutes les largeurs testées, menu fermé par Échap et utilisable sans JS ; l'en-tête saute au chargement à 360 px et la ligne directe d'une fiche passe sous le premier écran.
- Créativité : 5,5. Les « deux portes » donnent une vraie structure ; les pages intérieures sont des listes à filets interchangeables.
- Contenu : 6,5. Faits sourcés, couples avocat ↔ matière exacts ; une affirmation non tenue, termes juridiques périmés, page Mentions inexacte.
- Technique : 7. Axe 0 violation sur les 15 pages (1440 et 390), 0 erreur console, 0 lien interne mort ; CLS mobile 0,07 à 0,28.

## Contrôles faits

- **Grep § 9** sur `dist/gilson-avocat/legacy/` : 5 occurrences, toutes légitimes (« études spécialisées en droit social » = diplôme ; « revenu garanti » ; « 4%2F1 » dans l'URL d'itinéraire ; « Les 30 ans de la Charte » = titre d'ouvrage).
- **Contrôle métier** (`QA-revue1.md`) : aucune ligne ALERTE. Les deux lignes « §9 » sont les faux positifs ci-dessus.
- **Couples avocat ↔ matière** (script, page Compétences contre `donnees.json`) : 7 matières sur 7 sans écart. Matières des fiches conformes aux fiches du cabinet.
- **Tarifs** : aucun montant publié. « Base horaire » et « mandat » conformes à l'accueil du cabinet. La consultation à 80 € TVAC (fiches de 2014 et 2017) est bien écartée.
- **Annuaire AVOCATS.BE** : barreau de Namur-Dinant confirmé ; « Accepte l'aide juridique » confirmé pour Lecrit, D'Ortona, G. Van de Laer et Degueldre.
- **Mentions contre § 7** : 7 avocats, 4 numéros BCE, adresses, 7 e-mails, téléphones, TVA Lambinet, Ordres et lien du code présents. Écarts : F0-1.
- **Liens externes** : 200 pour avocats.be (3), cdps.ulb.be, ichec.be et les 3 listes du cabinet ; `uclouvain.be` : connexion réinitialisée depuis ce poste (non vérifié).
- Pied KYW, mention et `noindex` sur les 15 pages ; aucun formulaire. Pas de sloplint relancé (journal du constructeur : 0 FAIL).

## Findings

### F0 (bloquant)

**F0-1 · deontologie (§ 7) · Page Mentions inexacte et incomplète** · `src/pages/mentions.astro:13`, `src/data/site.ts:8`
- « chaque avocat exerce à titre personnel » est contredit par l'annuaire : Olivier Van de Laer exerce par la SRL « Avocat Olivier VAN de LAER » (fiche annuaire relue ; `donnees.json > avocats[0].note`).
- Cette SRL, structure d'un avocat présenté, n'est citée nulle part.
- La dénomination de l'association, « Van de Laer & Gilson » (fiche d'informations légales), manque : seule l'enseigne « Van de Laer, Gilson & Associés » figure.
- Le paragraphe vie privée ne désigne pas le responsable du traitement.
- Correction : « Van de Laer & Gilson, association d'avocats sans personnalité juridique (association de frais) » ; retirer « chaque avocat exerce à titre personnel » ; sur la ligne d'Olivier, « SRL Avocat Olivier Van de Laer » ; nommer le responsable du traitement (le cabinet) et le contact. Signaler `a_verifier` le BCE de la SRL (0821.016.017 est rattaché à la personne dans la base).

**F0-2 · deontologie (§ 2, sincérité) · Affirmation non tenue sur chaque avocat** · `src/pages/competences.astro:9` (capture `gilson-avocat-item/planche.png`)
- « Chacun des membres de notre cabinet a développé des compétences particulières dans le cadre d'études complémentaires, de recherches scientifiques ou de charges d'enseignement. »
- La fiche de Rita D'Ortona ne montre qu'un master en droit : ni matière, ni étude complémentaire, ni recherche, ni enseignement. Rien de tel non plus pour Guillaume Van de Laer (bachelier et master). La phrase vient de la vieille page du cabinet (suivie de « meilleurs spécialistes », déjà écartée) et n'est ni dans `donnees.json` ni dans le dossier.
- Correction : supprimer le chapô, ou le remplacer par une phrase neutre (« Les matières que le cabinet pratique et les avocats qui les suivent. »).

### F1 (majeur)

**F1-1 · L'en-tête saute au chargement sur téléphone** · `src/styles/tokens.css:2` (`font-display: swap`), `.mast__coord` (`page.css:28`, `175-178`)
- CPU ×4 et 4G lente, deux passes identiques : CLS **0,28 à 360×740** (0,031 + 0,145 + 0,107) et 0,072 à 390×844 ; `QA-revue1.md` relève 0,07 à 0,072 sur les trois pages mesurées.
- Sources du décalage : `p.mast__coord` (hauteur 105 → 79 px à 360), `.mast__bouton`, `main`, au remplacement de la police d'affichage (131 Ko) et du sérif.
- Correction : polices de repli ajustées (`size-adjust`, `ascent-override`) ou `font-display: optional` avec préchargement ; rendre la hauteur de `.mast__coord` stable (adresse et numéro chacun sur sa ligne sous 60rem). Cible CLS ≤ 0,05 à 360 et 390.

**F1-2 · Fiches avocat : le portrait occupe le premier écran** · `src/styles/page.css:132-133`, `165-166` ; `src/pages/avocats/[slug].astro`
- Position du `h1` / du bouton « Appeler » sur la fiche d'Olivier : 320×640 : 537 / 728 px (bouton hors écran) ; 360×740 : 551 / 742 (hors écran) ; 844×390 : 652 / 791 ; 900×700 : 652 / 795. Captures `m-avocats_olivier-van-de-laer.png`.
- C'est la page d'un client qui cherche la ligne directe de son avocat.
- Correction : sous 60rem, placer nom et boutons avant la photo, ou limiter la photo à environ 40 % de la largeur à côté du nom.

### F2 (mineur)

**F2-1 · Termes juridiques périmés repris de la vieille page** · `src/data/site.ts:120` et `132` : « prépension » (devenu « chômage avec complément d'entreprise » en 2012), « revenu garanti aux personnes âgées » (GRAPA depuis 2001), « Pratiques du commerce » (« pratiques du marché » depuis 2010). Actualiser ou retirer, et noter `a_verifier` (déontologie § 1).

**F2-2 · Principe « Compétence » tronqué** · `src/data/site.ts:26` : il s'arrête sur « il n'est plus possible de prétendre en maîtriser toutes les branches. », la conclusion du cabinet ayant été coupée. Lu seul, c'est un aveu sans suite (`m-05-scroll.png`). Retirer l'entrée ou la compléter par un fait (« Le cabinet se concentre sur certaines d'entre elles. »).

**F2-3 · Formule comparative et engagement trop large** · `src/data/site.ts:27` : « Votre dossier n'est pas un numéro traité par un collaborateur de l'avocat que vous avez choisi. » Elle vise implicitement les autres cabinets, et la fiche légale du cabinet prévoit qu'un collaborateur peut assister ou suppléer. Garder la seconde phrase (« Notre cabinet vous offre un accueil et un suivi du dossier directs et personnalisés. »).

**F2-4 · « Listes complètes » et liens de fiches vers l'ancien site** · `src/data/site.ts:63-64`, `77` ; `src/pages/publications.astro:18` : les trois liens pointent vers `gilson-avocat.be/publications_detail….html`, qui répondent aujourd'hui mais disparaîtront quand ce site remplacera l'ancien au même domaine. Reprendre les listes (textes dans `site-actuel/textes/`) ou prévoir la conservation de ces adresses.

### F3 (finition)

- F3-1 : espace sécable manquante avant « ; » : « 1315 Incourt ; » (`mentions.astro:27`, `avocats/[slug].astro:23`) et « de frais) ; » (`site.ts:8`).
- F3-2 : titres de page de 71 à 80 caractères sur les fiches (audit, WARN).
- F3-3 : « Liens utiles » omet le lien « Barreau de Namur » publié par le cabinet (`site.ts:163-173`).
- F3-4 : accueil, le filet haut de la huitième case (`page.css:65`) se lit comme un soulignement du 4e portrait.
- F3-5 : `source-serif-4-400` et `-600` sont le même fichier (md5 identique), téléchargé deux fois : une seule déclaration `font-weight: 400 600`.
- F3-6 : « Un avocat vous oriente vers la personne la plus adéquate » (`index.astro:11`) : ajouter « Au téléphone, » ; la source lie la promesse à l'appel.
- F3-7 (`a_verifier`, rien à corriger sans le cabinet) : Guillaume Van de Laer a le même numéro qu'Olivier (081/73.10.93, fiche et accueil), contre 081/73.10.91 sur la page contact et 081/73.18.48 à l'annuaire.
- F3-8 (`a_verifier`) : assureur ETHIAS publié dans les fiches légales de 2014 et 2017, non repris dans Mentions : à confirmer auprès du cabinet avant de l'ajouter.

## Ce qui est bien (à ne pas casser)

1. Les deux portes « nouveau client / dossier déjà ouvert » avec les sept lignes directes : parcours immédiat, fidèle au cabinet.
2. Rattachements avocat ↔ matière prudents (précision « affaires, bail commercial… » pour Olivier, aucun avocat sous Droit des biens, Rita D'Ortona sans matière) ; aucun « spécialiste », aucun montant ; Justine Nienhaus écartée.
3. Accessibilité : axe 0 sur les 15 pages, contour de focus visible sur les 17 premiers arrêts, ancres depuis l'accueil correctes (`#roulage` à 44 px du haut), menu utilisable sans JS, JSON-LD `LegalService` sans donnée inventée.

## Preuves

- Captures QA : `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue1/`.
- Captures ciblées (15 pages, premiers écrans, menu, focus) : `/tmp/claude-0/s/637628118786/scratchpad/gilson-avocat-legacy-shots/`.
- Journaux : `.logs/gilson-avocat-legacy-revue1-{mesure,cls,croise,liens}.log`.
