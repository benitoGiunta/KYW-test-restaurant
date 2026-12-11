# Revue awwwards · Pizza Mania Florennes · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le numéro de pizza (1 à 40) sert de fil conducteur, avec un « 40 » géant en héros, des numéros sur chaque ligne de la carte et un compteur « N° xx /40 » qui suit le défilement, en rouge tomate, encre et sable, tout en typographie condensée (aucune photo de plat).

Scores /10 :
- Design 8 : concept net et tenu sur 5 pages (héros « 40 PIZZAS À FLORENNES », bandeau rouge « Dix euros la Margherita. Quinze la Mania. », liste « Cinq familles »), palette cohérente, pas de slop générique ; les pages a-propos et réservation sont plus ternes (grands vides à 1440 px).
- Usabilité 8 : téléphone et Takeaway à portée à chaque écran, menu mobile fonctionnel (capture `menu390.png`, Echap ferme), carte avec rail d'onglets ; 0 cible tactile < 24 px sur les vraies pages ; un contraste sous le seuil sur la carte mobile (F1).
- Créativité 8 : compteur de carte lié au défilement, numérotation 1 à 40, ton parlé (« Un coup de fil, et ça part. ») ; pas de photo, donc l'image reste portée par la typo seule.
- Contenu 7 : 75 lignes de carte confrontées à `donnees.json` par script (noms normalisés, prix, compositions) : 0 écart de prix, coquilles du client corrigées (proscuitto, préstigieuses) ; quelques tournures non prouvées (F2) et espaces insécables manquantes.
- Technique 8 : build OK, 0 erreur console et 0 requête en échec sur 5 pages × 2 largeurs, 0 débordement (360, 390, 768, 1024, 1440, 1920), LCP mobile 1140 à 1240 ms, CLS 0, page la plus lourde ~263 Ko, JSON-LD `Restaurant` avec adresse, géo et horaires.

## Contrôles du critère PUBLIABLE
Build OK ; 0 erreur console ; 0 lien mort (9 liens internes en 200, 10 ancres de la carte présentes, `/404.html` en 200, og.png, favicons et sitemap en 200 ; liens externes conformes au dossier : Takeaway, Facebook, tel +3271712892) ; 0 fait faux (carte, adresse, horaires 17 h 30 à 22 h, 4,5/5 sur 92 avis conformes) ; 0 débordement ; 0 violation axe critique (1 « serious » mobile, voir F1) ; mention « Maquette KYW, certaines données sont illustratives », logo KYW (`.kyw-footer__logo` = 1) et `noindex, nofollow` présents sur les 5 pages (conforme au § 3.3 du prompt) ; 1 seul `h1`, `lang="fr"`, skip link présent. Reste : F1 et 3 × F2 ci-dessous.

## Findings (triés par gravité)

### F1 (majeur)
- **A11Y-1 · contraste du compteur du rail sur la carte à 390 px.** Axe complet (`color-contrast`, serious, 2 nœuds : `.rail__compteur` et `span[data-compteur]`) et mesure canvas : `rgb(168, 36, 20)` sur `rgb(227, 201, 155)` = **4,47 : 1** pour 4,5 requis, texte de 14 px (12 occurrences « N° 00 … 40 » dans la capture). Invisible au QA, qui ne lance axe qu'à 1440 px (0 violation) ; reproduit à 390 px sur `/carte/` seulement (script `pm-rev1-mesures.mjs`, journal `.logs/relecteur-site-pm-mesures.log`). Correction : assombrir le rouge du compteur (par exemple `#9c2112`, ≥ 5 : 1) ou passer le compteur en 18,7 px gras (texte « large »), à la variable de couleur du rail dans `src/styles/` ou `src/components/` (chercher `rail__compteur`).

### F2 (mineur)
- **T-1 · espaces insécables manquantes (français).** Dans le HTML servi : `a-propos` : « à 10 € », « à 15 € », « à 11 € » avec une espace simple avant `€` (capture `full-apropos-390.png` : le « € » passe seul à la ligne après « 10 » et « 11 ») ; accueil : « à 10 € », « à 15 € », « 8,90 € » (hero et bandeau rouge) ; les 3 guillemets `« … »` de la section Avis de l'accueil sont suivis d'une espace simple (`« Pizzas délicieuses… »`, `« Encore une fois… »`). La carte, elle, est correcte. Correction : U+00A0 avant `€` et à l'intérieur des guillemets dans `src/pages/index.astro` et `src/pages/a-propos.astro` (ou dans `src/data/`).
- **T-2 · trois tournures non prouvées par le dossier.** (a) `reservation` : « au cœur de la commune » (le dossier ne donne que l'adresse Place Baurain 3). (b) `a-propos` : « des pizzas aux fromages d'ici, comme le Maredsous » (le dossier dit seulement « pizzas au Maredsous » ; « d'ici » est une affirmation d'origine). (c) accueil : étiquette « La pizza de la maison » au-dessus de « La Mania », et a-propos « jusqu'à la Mania, la maison » : le dossier dit « La Pizza la Mania », rien ne prouve que ce soit la pizza maison. Correction : « sur la Place Baurain, à Florennes » ; « des pizzas au Maredsous » ; remplacer l'étiquette par « La pizza la Mania » et « la Mania, à 15 € ».
- **T-3 · citations d'avis retouchées sans le dire.** Accueil : le texte entre guillemets est corrigé (« idem pour les penne scampis », « notifiés ») alors que la source est « pizza délicieuses et Bien garnies. idem pour les pennes scampis… notifié sur la commande ». Guillemets = texte du client. Correction : soit citer tel quel, soit ajouter « (orthographe corrigée) » à la source.

### F3 (finition)
- **D-1 · pages a-propos et réservation pauvres à 1440 px** (`full-apropos-1440.png`, `full-reservation-1440.png`) : grand vide entre le titre et le texte, colonne de texte étroite de 18 px, notes en 13 px gris clair (« Texte de maquette… », « À confirmer auprès du restaurant… »), seul visuel = logo client dans une boîte blanche collée sur le sable (pas de détourage ni de fond assorti). Mobile correct.
- **D-2 · interligne irrégulier sur la page réservation mobile** (`full-reservation-390.png`) : « Appelez le 071 71 28 92 entre / 17 h 30 et 22 h. » plus espacé que les autres lignes (le lien téléphone agrandit la ligne). Mettre `line-height` fixe sur le lien.
- **C-1 · sélection d'avis** : l'accueil ne montre que 2 avis positifs sur 6 du dossier (3 négatifs sur la livraison écartés). Le 4,5/5 sur 92 avis est exact et sourcé ; pour une maquette c'est acceptable, à signaler au restaurant.
- **S-1 · `robots.txt` absent** (WARN d'`audit.mjs`, `curl` = 404) : sans effet sur des pages `noindex`, à ajouter pour compléter.

### Non retenus (faux positifs documentés)
- 404 du QA (« color-contrast #6b787d sur #fbfaf8 », cible « la page d'accueil » 128 × 20) : c'est la réponse brute de `serve.mjs`. La vraie `/404.html` (mesurée à 1440 et 390 px) : 0 violation axe, 0 contraste sous seuil, h1 présent, mention et logo présents.
- `skipLinkFirst: false`, WARN sitemap, `idleMotion` false sur pages de lecture, « no hover » sur le lien de la page courante : conformes aux leçons ; `Avis des clients` « coupé 128 > 1 » : `h2` sr-only.
- Contraste « à vérifier » d'axe (27 accueil, 235 carte) : mesure canvas sur tous les nœuds texte après défilement par pas de 400 px, 5 pages × 2 largeurs, 0 sous le seuil sauf F1.

## Ce qui est bien (à ne pas casser)
1. Le fil « Quarante » : héros « 40 », numérotation 1 à 40 des lignes, compteur de carte et bandeau rouge « Dix euros la Margherita. Quinze la Mania. » (`home/planche.png`) ; rien de générique.
2. La carte : 75 lignes exactes (prix, compositions, coquilles du client corrigées), rail d'onglets avec 10 ancres valides, lisible à 390 px (`pizza-mania-florennes-item/planche.png`).
3. Honnêteté des données : aucune photo ni note Google inventée, « à confirmer » explicite pour zone de livraison, e-mail et dimanche, avis sourcés Takeaway ; menu mobile, pied de page KYW et mention présents partout.

## Preuves
`QA-revue1.md` + planches `home/planche.png` et `pizza-mania-florennes-item/planche.png` (`.shots-pizza-mania-florennes-awwwards-revue1/`, postérieures au `dist/` de 09:44) ; scripts maison `pm-rev1-mesures.mjs` (axe-core complet, console, requêtes, débordement, mots coupés, liens), `pm-rev1-pages.mjs` (captures pleine page a-propos, réservation, 404), `pm-rev1-contraste.mjs` (canvas 1x1), `pm-rev1-menu.mjs` (menu, largeurs 360 à 1920) dans le scratchpad ; serveur propre sur le port 4733, arrêté (`kill` du PID noté).
