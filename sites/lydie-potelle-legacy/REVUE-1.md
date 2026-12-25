# Revue legacy · Lydie Potelle · passe 1

Verdict : BLOQUANT (1 F0, 2 F1, 5 F2, 4 F3). Le F0 tient en une phrase à réécrire.

Lecture en une ligne de l'idée du site (avant DESIGN.md) : une fiche sobre à la personne, ses portraits à Namur, et le double filet du monogramme qui sépare les matières.

## Scores /10

- design : 7,5. Palette et filet double tenus sur les 11 pages ; la ligne d'adresse posée en tête des pages intérieures se lit comme un reste (`p1440.png`, `p390.png`).
- usabilité : 8,5. Téléphone, adresse et nom au premier écran à 12 tailles sur 11 pages, aucun débordement ni mot coupé.
- créativité : 6. Le double filet est la seule signature ; les pages de matière sont des listes titre et texte.
- contenu : 6,5. Faits rattachés aux sources, mais un superlatif, une phrase de barreau redondante et des phrases sans verbe principal.
- technique : 9. axe 0 violation à 390 et 1440, 26 liens internes sans 404, 0 erreur console, CLS 0, sloplint 0 FAIL.

## Findings

### F0

**R1 · déontologie § 2.5 (superlatif)** · `src/pages/a-propos.astro:37`
Preuve (dist, `/a-propos/`) : « Je m'efforce de fournir l'assistance **la plus complète et la plus dévouée** pour aider mes clients à surmonter leurs défis juridiques. » La phrase vient du site du cabinet, mais le § 2 interdit les superlatifs sans exception. Le contrôle métier et le grep § 9 ne les cherchent pas.
Correction attendue : « Je m'efforce de fournir une assistance complète et dévouée pour aider mes clients à surmonter leurs défis juridiques. » Mettre `donnees.json` > `valeurs` en note.

### F1

**R2 · phrase de barreau redondante, qui paraît fautive** · `src/pages/a-propos.astro:11`
Preuve : « Avocate au Barreau de Namur depuis 2020, je suis inscrite au Barreau de Namur-Dinant. » Deux barreaux dans la même phrase ; elle colle la ligne de la page équipe de Derenne et le libellé de l'annuaire.
Correction attendue : « Avocate depuis 2020, je suis inscrite au Barreau de Namur-Dinant. » (libellé de l'annuaire, déontologie § 3).

**R3 · phrases sans verbe principal sur les pages de matière** · `src/data/site.ts:77, 90, 91`
Preuves :
- Responsabilité, « Construction » : « Que vous soyez propriétaire, entrepreneur, concepteur ou sous-traitant. » (la phrase s'arrête là).
- Assurances, « RC vie privée et familiale » : « Vous accompagner pour comprendre vos obligations et vos droits… »
- Assurances, « RC immeuble » : « La responsabilité du propriétaire ou du gestionnaire…, et la négociation avec l'assureur. »

Correction attendue, avec les mots de la source : « Que vous soyez propriétaire, entrepreneur, concepteur ou sous-traitant, je suis là pour vous guider. » ; « Je vous accompagne et vous conseille pour comprendre… » ; « La RC immeuble est la responsabilité du propriétaire ou du gestionnaire… Il est souvent nécessaire de négocier avec l'assureur. »

### F2

**R4 · « je négocie en votre nom » sans objet, après « votre employeur »** · `src/data/site.ts:65`
La source écrit « négocier en votre nom pour une compensation équitable » ; la coupe laisse lire une négociation avec l'employeur, alors que l'accident du travail est indemnisé par l'assureur-loi.
Correction attendue : retirer « et je négocie en votre nom » ou rendre l'objet de la source ; noter `a_verifier`.

**R5 · l'assurance incendie rangée parmi les responsabilités civiles** · `src/data/site.ts:85` (page Assurances et page Matières)
Preuve : « divers types de responsabilité civile, tels que la RC auto, […] ou encore l'assurance incendie ». La phrase est celle du cabinet, mais elle est inexacte en droit (§ 1).
Correction attendue : « Mon rôle est de vous aider à comprendre et à gérer la RC auto, la RC exploitation pour les entreprises, la RC vie privée et familiale, ou encore l'assurance incendie. » ; `a_verifier`.

**R6 · ligne d'adresse isolée en tête de chaque page intérieure** · `src/layouts/Base.astro:42`, `src/styles/page.css:149-152`
Preuve : `p390.png` (adresse seule, environ 60 px de vide, puis le titre) ; `p1440.png` (sur les pages de matière, bande crème claire entre l'en-tête et le bloc de titre) ; Contact affiche l'adresse trois fois.
Correction attendue : la rattacher au bloc de titre (même fond, sous le titre ou le chapô) et la retirer de Contact si les deux cabinets restent au premier écran. Garder l'adresse au premier écran à 320, 360, 390 et 1024x700.

**R7 · cibles de 30 px pour le téléphone et l'e-mail du pied** · `src/styles/page.css:129`
Preuve (390 px) : « 081 25 75 97 » 148x30, « contact@lydiepotelle.be » 303x30, sur les 11 pages (§ 8 : 44 px).
Correction attendue : agrandir la zone cliquable sans écarter les lignes (`padding-block` sur les liens en ligne) ou mettre chaque lien sur sa ligne avec `.seul`.

**R8 · formation et « depuis 2020 » tirés d'un site tiers, hors `a_verifier`** · `data/avocats/lydie-potelle/donnees.json`
Les trois diplômes et l'année viennent de `derenne-depauw.be/equipe/` (vérifié le 25/12/2026 : 200, contenu identique), ni le site du cabinet ni une source officielle citée au § 1.
Correction attendue : aucune sur le site ; ajouter « formation et année 2020 : page équipe de Derenne & Associés, à confirmer » à `a_verifier`.

### F3

- **R9** `src/pages/faqs.astro:10` : « Poser une autre question » précède la première question ; écrire « Poser une question ».
- **R10** `src/data/site.ts:75, 78, 79` : les pages de matière alternent première personne et infinitif (« Examiner les circonstances… ») ; passer à « J'examine… ».
- **R11** `src/pages/domaines-dexpertise.astro:10` : h1 « Domaines d'intervention », navigation et `<title>` « Matières » ; aligner.
- **R12** sloplint : 0 FAIL, 9 WARN 77 (3 ou 4 sections par page), waivers 44c et 78 rejetés (« reason shares no word with the page »). Ne pas ajouter de contenu pour les lever ; reformuler les deux motifs avec un mot de la page.

## Contrôle métier et contrôles croisés

- Aucune ligne ALERTE. « experts », « expertises » (évaluations) et « finalité spécialisée » (intitulés de diplômes) jugés légitimes ; les autres occurrences du grep § 9 sont des URL ou du CSS.
- Avocat et matières, dans les deux sens : une avocate, quatre matières identiques sur l'accueil, Matières, les quatre fiches, les méta et `donnees.json`. Aucun « spécialiste » ni « préférentiel ».
- Honoraires : aucun montant ; la FAQ reprend la réponse du cabinet.
- Mentions (§ 7) : dénomination, BCE, TVA, barreau, deux adresses, `tel:`, `mailto:`, Ordre, code, protection des données : présents. Assureur non publié. TVA déduite du BCE, déjà en `a_verifier`. Aucun cookie ni stockage local trouvé.
- Formulaire : mise en garde au-dessus du bouton ; sans JavaScript, bouton désactivé et rien ne part ; « Zoé & fils » correctement encodé dans le `mailto:`.
- Maj+Tab et Tab à 390, 900, 1440 : aucun focus sous l'en-tête (le seul signalement, lien du code sur deux lignes dans Mentions, est un artefact de mesure). Évitement puis retour arrière : position rendue (1200 px).
- Pied KYW : 17 px partout ; mention et `noindex` présents.
- Photos : six vues du cabinet, aucun écran ni dossier lisible, aucun crédit ; `og.jpg` à jour.

## Ce qui est bien (à ne pas casser)

1. Le premier écran : nom, matières, deux actions, adresse et portrait à Namur, stable de 320 à 1440 px.
2. Les textes élagués des promesses, « expert » et « meilleur résultat » du site actuel, sans note de travail visible.
3. Le formulaire : erreurs en clair, repli sans JavaScript, mise en garde.
