# Revue legacy · Jean BOUDRY Avocats · passe 1

Verdict : **BLOQUANT** (1 F0, 3 F1, 8 F2, 8 F3)

Idée du site, sans avoir lu `DESIGN.md` : un « registre » typographique sobre, identité et appel à gauche, les quatre matières en lignes réglées à droite, bandeau sombre et logo du cabinet, aucune photo.

## Scores /10

- **Design 6** : hiérarchie nette et cohérente ; mais toutes les pages sont des listes à filets suivies du même bandeau noir et du même nom géant (planches des 12 pages).
- **Usabilité 6** : téléphone visible dès le premier écran à 390 px ; mais les matières n'ont pas l'air cliquables et la recherche répond « ne figure pas » à « garde ».
- **Créativité 4** : le registre et la recherche sont les seules idées ; le reste pourrait habiller n'importe quel cabinet.
- **Contenu 6** : factuel, sans remplissage, sans invention ; mais le barème est tronqué et un lieu est rattaché à la consultation à 150 €.
- **Technique 8** : 12 pages × 5 largeurs (1440, 1024, 768, 390, 320) avec 0 erreur console ; 31 liens, 0 interne mort ; un seul `h1` par page ; CLS 0 (QA). Manquent og et JSON-LD.

## Vérifications passées

- `noindex`, mention maquette et logo KYW sur les 12 pages (vrai `404.html` compris). Le contraste 4,36:1 de `QA-revue1.md` porte sur la 404 brute de `serve.mjs`, pas sur celle du site (axe ne le trouve pas sur `404.html`).
- Grep § 9 : 3 occurrences légitimes (« réussite » de l'honoraire complémentaire publié, « garantie locative » et « garantie décennale »).
- Aucun avis, chiffre d'expérience, comparaison, « spécialiste » ou « expert ».
- Formulaire : mise en garde présente, envoi vide signalé champ par champ, envoi rempli → « Rien n'a été envoyé », 0 requête POST.

## Findings

### F0

**F0-1 · deontologie § 2.7 · tarif publié non repris tel quel** (`src/data/site.ts:112` et `:117`, page `conditions-generales-et-tarifs/`)
- Preuve 1, barème : la source (`site-actuel/textes/conditions-generales-et-tarifs.txt`, l. 61-85) donne des colonnes « Cumul » et des « Total cumulé » : 300 / 600 € à 3.000, 1.650 / 4.050 € à 30.000, 11.775 / 36.450 € à 300.000. Le site les supprime (commentaire « les cumuls publiés ne sont pas repris ») et n'écrit nulle part que les taux se cumulent par tranche. On peut lire « 3,75 à 12 % de tout l'enjeu ».
- Preuve 2, frais : « Frais fixes 5 % » sans assiette. La source dit « forfait fixé à 5 % de l'ensemble des frais » (art. 3). On peut comprendre 5 % des honoraires.
- Preuve 3, débours : le chapeau dit « les frais et débours s'ajoutent », mais l'art. 4 (huissier, expertise, greffe, traduction) n'est repris nulle part.
- Correction : remettre les deux colonnes « Cumul » avec une phrase « calculé par tranches, qui se cumulent » ; écrire « Frais fixes (loyer, assurances, matériel) : 5 % de l'ensemble des frais » ; ajouter un paragraphe « Débours » avec les exemples de l'art. 4.

### F1

**F1-1 · T-faux · lieux rattachés à la consultation à 150 €** (`src/pages/index.astro:42`)
- Preuve : sous « La première consultation : 150 € TVAC », le site écrit « Elle a lieu au cabinet ; l'avocat peut aussi se rendre sur place […]. Des consultations en ligne… ». La source parle de la visite sur place comme d'une méthode de travail (accueil), sans la lier à ce forfait. Le déplacement est facturé 0,50 €/km. Le visiteur peut croire la visite à domicile ou en entreprise comprise dans les 150 €.
- Correction : sortir ces deux phrases dans un bloc distinct (« Où rencontrer l'avocat »), sans « Elle a lieu ».

**F1-2 · usabilité · les matières n'ont pas l'air de liens** (`src/styles/page.css:66-69`, accueil et `domaines-de-predilection/`)
- Preuve : capture accueil 390 px : quatre titres gras et leur texte, sans soulignement, flèche ni « Voir ». `.registre__nom` a un soulignement transparent ; il n'apparaît qu'au survol ou au focus, donc jamais au toucher. C'est le parcours 3 (trouver sa matière).
- Correction : un signe permanent (soulignement visible du titre ou flèche en bout de ligne), au bureau et au mobile.

**F1-3 · fonctionnel · la recherche de matière répond faux** (`src/components/Registre.astro`, script)
- Preuve (Playwright, 390 px) : « garde » → « ne figure pas dans ces listes », alors que le cabinet traite l'hébergement des enfants (son URL source est `familial-divorce-garde-d-enfants`). « héritage » → rien, alors que « succession » trouve. « pension » → 2 matières, car « sus**pension** » fait remonter l'urbanisme.
- Correction : synonymes d'usage sur des sujets sourcés (garde → hébergement, héritage → succession) ; comparer en début de mot et non en sous-chaîne.

### F2

- **F2-1 · vie privée trop réduite** (`utilisation-et-vie-privee.astro`) : le titre annonce « cookies » et la page n'en dit rien. Les finalités et les destinataires publiés à l'art. 6 de la source manquent. Correction : les reprendre et écrire une phrase exacte sur les cookies.
- **F2-2 · « Conditions générales » incomplètes** : paiement à 30 jours, intérêts et suspension (art. 7), limite de responsabilité (art. 9), résiliation (art. 10) et répétibilité (art. 12) sont absents sous ce titre. Correction : les résumer fidèlement, ou renommer la page « Honoraires et principales conditions ». Les art. 16 et 17 restent exclus.
- **F2-3 · aide juridique** (`conditions-generales-et-tarifs.astro`, dernière section) : seule la renonciation est écrite. Un visiteur ayant droit à l'aide ne sait pas où aller. Correction : reprendre la première partie de l'art. 13 (aide totalement ou partiellement gratuite, demande au Bureau d'aide juridique). Point à signaler au cabinet.
- **F2-4 · paraphrases qui changent le sens** : `index.astro:31` « qui peuvent vous faire économiser » (source : « pourraient ») ; page tarifs, « des objectifs fixés » (source : « de l'atteinte des objectifs fixés par le client »).
- **F2-5 · contact sans premier rendez-vous** : « Prendre rendez-vous » mène à une page qui ne dit ni les 150 € TVAC ni « sans obligation d'ouvrir un dossier ». Correction : 2 lignes au-dessus du formulaire.
- **F2-6 · prix en très grand sur l'accueil** (`index.astro:39`, vigilance § 2.7 sur le prix d'appel) : un h2 géant « 150 € TVAC » sans mention que le reste est facturé en plus. Correction : réduire au corps des autres h2 et ajouter « Les prestations suivantes et les frais sont facturés selon les conditions ».
- **F2-7 · SEO** : 0 balise `og:*`, 0 JSON-LD `LegalService`, pas de canonical sur les 12 pages. Correction : les ajouter avec les seules données de `donnees.json` (sans horaires).
- **F2-8 · cibles et corps (§ 8)** : « Toutes les matières » (169 × 17 px, 4 pages) et « Lire les conditions et les tarifs » (261 × 17 px) sous 44 px ; tableaux des tarifs à 15,2 px et étiquette à 14,4 px sous 17 px.

### F3

- F3-1 : axe `landmark-no-duplicate-contentinfo` (moderate) sur les 12 pages (pied du site + pied KYW).
- F3-2 : à 320 px, le lien « Autorité de protection des données » sort de sa colonne.
- F3-3 : « Liège, Huy, Verviers » n'affiche que « Tribunal de première instance de Liège » (`site.ts:84`) ; la source précise les divisions Liège, Huy, Verviers.
- F3-4 : « Selon le litige : négociation, médiation… » (`site.ts:41`) clôt toute la page urbanisme ; la source l'écrit pour les baux.
- F3-5 : sur « Le cabinet », les matières de prédilection sont en texte, sans lien.
- F3-6 : « rendez-vous » répété trois fois dans le bandeau final (titre et phrase), sur toutes les pages à bandeau.
- F3-7 : pas de lien « Vie privée » près du bouton d'envoi du formulaire.
- F3-8 : `sloplint --genre editorial --url` sur 4 pages : 3 FAIL (gate 58, densité de mots), 10 REFLEX, 1 WARN, alors qu'`ETAT.md` annonce 0 FAIL / 0 REFLEX (journal `.logs/avocat-boudry-legacy-revue1-sloplint.log`).

## Ce qui est bien (à ne pas casser)

1. Aucun contenu inventé ni cliché : pas de photo de palais, de balance ou de portrait filigrané ; titres « expertise » et « expert » du site actuel écartés.
2. Téléphone et adresse au premier écran mobile ; corps à 17 px, formulaire étiqueté, erreurs en clair, champs de 48 px.
3. Aucun débordement de page à 1440, 1024, 768 et 390 px, menu natif (`popover`), lien d'évitement en premier à la tabulation.
