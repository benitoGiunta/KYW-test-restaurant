# Revue legacy · Helius Avocats · passe 1

Verdict : A_CORRIGER (0 F0, 1 F1, 3 F2, 7 F3)

Lecture en une ligne de l'idée du site : un cabinet de droit administratif et immobilier présenté sobrement, qui ouvre sur une porte entrouverte sur sa salle de réunion et range ses six matières avec les avocats concernés.

## Scores /10
- Design : 7. Composition calme et cohérente, une vraie photo du lieu ; logo presque illisible, peu de variété hors du hero.
- Usabilité : 8. Téléphone et adresse au premier écran de 320 à 1440 px, Maj+Tab sans focus masqué ; sur mobile, la page matières intercale les avocats avant le texte.
- Créativité : 5. Une seule signature (la porte), le reste est une mise en page en deux colonnes répétée.
- Contenu : 7. Textes du cabinet, aucun fait inventé ; une phrase de la page Cookies contredit la politique de vie privée.
- Technique : 8. axe 0 violation sur les 9 pages à 390 et 1440, 261 liens internes sans mort, CLS 0 ; pas de JSON-LD.

## Preuves (mesures de cette passe)
- Build et captures : `QA-revue1.md` (build exit 0, 0 erreur console). Six pages non couvertes par le crawl capturées à 390 et 1440 (scripts temporaires du scratchpad).
- 9 pages x 10 largeurs (320x640 à 1440x900, dont 844x390 et 1024x700) : 0 débordement, 0 texte rogné, 0 erreur ni requête 4xx. Les battants du hero signalés hors écran sont l'animation, rognée par le cadre.
- Maj+Tab à 390, 900, 1152 et 1440 : 0 focus masqué. Ancres et retour arrière à 390 et 1440 : corrects (section à 120 px sous un en-tête de 113 px).
- Formulaire : sans JS, bouton désactivé, URL inchangée ; avec JS, « Zoé & fils » encodé dans le `mailto:` ; envoi à vide : 4 champs signalés, focus sur Prénom.
- Menu (320, 390, 844) : 4 liens, Échap ferme. Mouvement réduit : battants en `display: none`. Aucun texte sous 17 px, pied KYW compris.
- sloplint `--render` sur 8 routes : 0 FAIL, 2 WARN (59 et F3, ce dernier faux : `text-wrap: balance` est posé dans `page.css`).

## Déontologie et contrôles croisés : aucun F0
- Grep § 9 : « expert » (frais d'expert, débours), « expertise » (situation de la page matières), « expertises » (bio) : permis ; « 3% » et « 86% » sont de l'encodage d'URL.
- ALERTE titres en question (7) : questions neutres de FAQ et de vie privée, adressées à aucune personne en difficulté : permises.
- ALERTE « frais de justice, d'huissier ou d'expert » : débours repris de la FAQ : permise. Aucun montant ; « résultat obtenu » reste dans le bloc et la phrase de la base horaire.
- Couples avocat et matière, dans les deux sens, accueil, page matières, fiches, méta : conformes à `donnees.json` et aux textes sources ; Gilles Vandermeeren est lié à l'immobilier par la seule partie prouvée (biens, construction). Pas de « préférentielles ».
- Mentions contre le § 7 : forme, adresse, deux BCE, TVA, téléphone, e-mails, GSM, barreau, Ordre, code (`https://avocats.be/deontologie`), paragraphe de protection des données : tout y est ; aucun assureur publié.
- Aide juridique limitée à Eve Ramaekers. Crédit photo : aucun.

## Findings

### F1-1 · La page Cookies contredit la politique de vie privée
- `src/pages/cookies.astro:10` : « Ce site ne place aucun cookie et ne mesure pas votre navigation. »
- La politique reprise sur `/vie-privee/` dit que le responsable recueille « l'ensemble de l'information concernant les pages que l'utilisateur a consultées sur le site web » pour « réaliser des statistiques ». La page Cookies source cite des cookies WordPress et `_ga` (`donnees.json`, `mentions.cookies`). « ne mesure pas votre navigation » n'est pas sourcé.
- Correction : s'en tenir au fait technique, « Ce site ne dépose aucun cookie. Aucun bandeau de consentement n'est donc affiché. », et retirer « ne mesure pas votre navigation » ; la politique reste reprise telle quelle et l'écart reste dans « À vérifier ».

### F2-1 · Logo presque illisible
- `public/photos/01-logo.svg` (viewBox carré 375 x 375), `src/styles/page.css:26-27` et `:67`.
- Encre mesurée : 66 x 30 px à 1440 (boîte de 96), 44 x 20 px à 390 (boîte de 64) ; « AVOCATS » fait environ 4 px puis 3 px de haut (capture de l'en-tête agrandie, et `og.jpg`).
- Correction : recadrer le viewBox sur l'encre (copie du SVG) et donner au mot-symbole environ 130 px de large au bureau, 96 px au téléphone ; refaire `og.jpg`. Vérifier 320 px (téléphone et adresse à côté).

### F2-2 · Page matières : la description se lit sous « Avocats concernés »
- `src/pages/nos-competences.astro:14-23`.
- À 390 px, l'ordre est : titre de matière, « Avocats concernés », deux noms, puis sans séparation le texte de la matière et ses situations, qui paraissent attachés au dernier avocat. L'ordre des titres donne le même effet au lecteur d'écran (le texte suit le h3).
- Correction : placer dans le DOM le texte et les situations avant le bloc « Avocats concernés » et remettre les avocats à gauche au bureau par la grille.

### F2-3 · Pas de données structurées LegalService
- `src/layouts/Base.astro` : 0 `application/ld+json` sur les 9 pages (le prompt du relecteur § C l'exige).
- Correction : JSON-LD `LegalService` avec nom, adresse, téléphone, e-mail de `donnees.json` seulement (pas d'horaires, pas de géo, pas de note).

### F3
1. « aides d'état » doit s'écrire « aides d'État » : `src/data/site.ts:41`, `:46`, `:93`, `src/pages/notre-cabinet.astro:16`.
2. Alt « Portrait de Eve Ramaekers » : « Portrait d'Eve Ramaekers » (`src/pages/index.astro:57`, `notre-cabinet.astro:23`).
3. Index de l'accueil (`index.astro:36`) et « Avocats concernés » : libellés répétant le titre (« Droit communal / Gilles Vandermeeren : droit communal », « Droit administratif … : droit administratif »). N'afficher le libellé que s'il diffère du nom de la matière.
4. Vie privée (`src/pages/vie-privee.astro:11`) : les énumérations après « suivantes : » et « ci-dessous : » sont des paragraphes en minuscule ; les baliser en `ul`.
5. Lien « Réalisé par » du pied KYW : 24 px de haut à 390 et 1440 (cible de 44 px au § 8) ; surcharger dans la feuille du site comme la taille de texte.
6. Photo de Contact (`05-contact.jpg`) : pile de dossiers et téléphone sur le meuble ; aucun texte lisible en gros plan. Publiable, à signaler au cabinet (déjà au RAPPORT).
7. Ni `rel="canonical"` ni `twitter:card` (`audit.mjs`, 8 pages).

## Ce qui est bien
- Aucun fait inventé ; matières, situations et fiches fidèles aux sources, coquilles du site d'origine corrigées.
- Formulaire exemplaire : mise en garde, inerte sans JS, erreurs claires, encodage correct.
- En-tête avec téléphone cliquable et adresse visibles partout, sans focus masqué ni débordement de 320 à 1440 px.
