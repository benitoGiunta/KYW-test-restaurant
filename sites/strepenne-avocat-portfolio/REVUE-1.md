# Revue portfolio · Laurent Strepenne, avocat · passe 1

Verdict : PUBLIABLE (0 F0, 0 F1, 5 F2, 7 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une route qui bifurque entre impôts directs et impôts indirects, puis des jalons sur chaque page intérieure.

Scores /10
- Design : 7. La fourche et les jalons orange donnent une identité nette, reprise sur l'image OG ; la jonction du tronc fait un renflement et les pages Cabinet et Mentions restent très nues.
- Usabilité : 8. Téléphone, adresse et nom au premier écran à 11 tailles (320x640 à 1440x900, plus 844x390) ; ancres, retour arrière, menu et formulaire fonctionnent.
- Créativité : 6. La fourche est une vraie idée ; le reste est une suite de listes.
- Contenu : 6. Exact et sobre, mais très répétitif (les cinq matières listées trois fois sur `/matieres/`).
- Technique : 9. 0 erreur console, 156 liens et ancres internes sans mort, aucun débordement, CLS 0, LCP mobile d'environ 1,1 s.

## Contrôles de déontologie (tous passés)

- Contrôle métier, trois ALERTE « préférentiel » : justifiées. La fiche de l'annuaire, relue le 25/12/2026 (`https://avocats.be/trouver-une-avocate?name=strepenne`, HTTP 200), porte « Matière préférentielle : » devant chacune des cinq matières, et « Barreau de Bruxelles (Francophone) ». Faux positifs.
- Grep § 9 : 8 « préférentiel » (justifiés) et des `%` d'URL encodées. Rien d'autre.
- Couples avocat ↔ matière : un seul avocat ; les cinq matières sont complètes sur l'accueil (2 + 3), `/matieres/`, la liste du formulaire et le JSON-LD.
- Tarifs : aucun montant. Le paragraphe honoraires est le paragraphe général du § 5.
- Mentions contre § 7 : forme SRL, adresse, BCE, TVA, deux téléphones (`tel:`), e-mail (`mailto:`), barreau, AVOCATS.BE, lien `https://avocats.be/deontologie`, protection des données. Assureur non publié, donc absent. « Aucun cookie » : aucun `sessionStorage`, `localStorage` ni cookie dans `src/`.
- Formulaire : mise en garde au-dessus du bouton ; sans JS, bouton `disabled`, `noscript` présent, Entrée n'envoie rien ; « Zoé & fils » correctement encodé dans le `mailto:` ; aucun « envoyé ».
- Mention maquette, logo KYW, `noindex` sur les 6 pages ; aucun texte sous 17 px (pied KYW compris).

## Findings

### F2 mineur

1. **`/matieres/` répète tout trois fois** (`src/pages/matieres.astro:9` et `:17`). Jalons, puis `h2`, puis lien « Prendre rendez-vous : <matière> » reprenant l'intitulé entier (3 lignes pour la concurrence à 390 px) ; 3 blocs sur 5 ne contiennent que ces deux éléments. Preuve : planche `strepenne-avocat-item` (m-01 à m-03), 2 WARN de `audit.mjs`. Correction : lien visible court (« Prendre rendez-vous ») avec l'intitulé complet en nom accessible, et blocs sans texte resserrés. N'ajouter aucun texte de matière.
2. **Page Cabinet : doublon du pied** (`src/pages/cabinet.astro`). Adresse, deux téléphones et e-mail sont écrits dans le bloc puis aussitôt dans le pied ; les matières n'y figurent pas. Preuve : `cible/planche-1440.png`, `cible/planche-390.png`. Correction : lister les cinq matières (liens) à la place des coordonnées répétées, en gardant structure et langue.
3. **Bouton « Laurent Strepenne » sous « Le cabinet »** (`src/pages/index.astro:32`). Le libellé ne dit pas où il mène. Preuve : planche `home`, m-05. Correction : « Voir le cabinet ».
4. **Au téléphone, la consigne vient après les choix** (`src/components/Fourche.astro:35`). On lit « Impôts directs / Impôts indirects », puis « Votre fiscalité. Choisissez une voie. ». Preuve : `cible/v-home-320.png`, planche `home` m-01. Correction : placer la note au-dessus des bandes sous 768 px.
5. **Renflement à la jonction de la fourche** (`src/components/Fourche.astro:20`, `.route__jonction`). Le tronc s'épaissit entre x = 500 et 600 à 1440 px puis se pince avant les deux voies ; c'est la signature, au premier écran. Preuve : `cible/1440-focus-voie.png`, `cible/planche-etats.png`. Correction : jonction dans le prolongement exact des bords du tronc (y 480,5 à 523,5) sans lèvre à x = 598-614.

### F3 finition

6. **TVA rangée sous le titre « Ordre »** dans le pied (`src/components/Footer.astro:18-20`), sur les 6 pages. Correction : intertitre « Ordre et TVA », ou TVA dans la colonne du cabinet.
7. **Deux « Prendre rendez-vous » l'un sous l'autre** au premier écran mobile (lien du hero `Fourche.astro:38` et barre fixe). Preuve : `cible/v-home-320.png`. Correction : masquer le lien du hero sous 900 px.
8. **Espaces ordinaires dans la ponctuation française** : 25 occurrences de « : », « ! » ou guillemets « » précédés ou suivis d'une espace sécable (accueil 5, Matières 5, Mentions 9, Contact 5, Cabinet 1). À 320 px sur Contact, « » » passe seul à la ligne après « Nom et prénom ». Correction : U+00A0.
9. **Même phrase deux fois** : « … : l'une des matières préférentielles de Me Laurent Strepenne. » sous impôts directs puis indirects (`Fourche.astro:46`). Correction : la retirer (le titre « Trois autres matières préférentielles » porte déjà l'information ; garder une mention commune si besoin).
10. **axe `region` (modéré)** sur les 6 pages : la bande adresse et téléphone `.coords` est hors repère (`src/components/Header.astro:13`). Correction : l'inclure dans le `<header>`.
11. **Mentions à 390 px** : les intertitres « Avocat » et « Ordre et règles professionnelles » collent au paragraphe précédent ; les liens téléphone et e-mail en ligne font 35 px de haut. Preuve : `cible/planche-390.png`. Correction : marge haute sur les `h2` de `.mentions`, une liste pour les trois coordonnées.
12. **Soulignement coupé** entre « Prendre rendez-vous » et la flèche « → » du hero. Preuve : `cible/1440-focus-voie.png`. Correction : ne pas souligner la flèche.

## Vérifié sans défaut

- Tab et Maj+Tab à 390, 900 et 1440 sur les 6 pages : aucun focus sous l'en-tête collant. Les signalements « Maj+Tab Prendre rendez-vous » à 390 sont les coins arrondis de la barre fixe (capture `cible/390-focus-bar-0.png`, focus visible). Le « sans contour » des voies est un faux positif (remplissage foncé et liseré visibles).
- Ancre après navigation (cible à 72 px), retour arrière, menu mobile (Échap, navigation), choix d'une voie puis « Revoir les deux voies » (focus rendu), mouvement réduit et sans JS.
- La jalonnière sans ligne rouge sur Contact à 1440 n'apparaît qu'en capture pleine page : la ligne est bien là en fenêtre (`cible/v-contact-1440.png`).
- Captures ciblées dans `/home/user/KYW-test-restaurant/.shots-strepenne-avocat-portfolio-revue1/cible/`.

## Ce qui est bien (à ne pas casser)

1. La fourche, avec ses deux voies cliquables, sa reprise en bandes au téléphone et sur l'image OG.
2. La sobriété déontologique : seuls des faits prouvés, barreau au libellé exact, aucun « spécialiste », « expertise » du site actuel non repris.
3. Le formulaire : champs minimaux, matière préremplie depuis le lien, mise en garde, repli sans JS.
