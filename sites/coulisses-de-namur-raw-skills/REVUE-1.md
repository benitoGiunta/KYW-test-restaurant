# Revue raw-skills · Les Coulisses (Floreffe) · passe 1

Verdict : **BLOQUANT** (3 F0, 6 F1, 8 F2, 4 F3)

Lecture de l'idée (sans avoir lu DESIGN.md) : la maison comme une ardoise de théâtre : tableaux cadrés de bois, écriture cursive à la craie, chevalet, polaroïds punaisés et « actes » pour rythmer les formules et l'histoire.

Sources : `QA-revue1.md` et ses planches (accueil, carte, 404 brute), plus mes mesures ciblées sur les 5 pages (dont `/coulisses/`, `/infos/`, `404.html`) à 1440, 768, 390 et 360 px, et la largeur du h1 de 390 à 2560 px.

## Scores /10

- Design 6 : univers cohérent et reconnaissable, mais le nom est tronqué en tête d'accueil sur les largeurs courantes et la cursive sert aussi aux noms de plats et aux longues citations.
- Usabilité 6 : liens, focus et réservation fonctionnent ; la numérotation « Acte I à V » brouille les formules et l'en-tête mobile prend 110 à 166 px.
- Créativité 7 : ardoise, chevalet et affichettes viennent du lieu et du nom, pas d'un gabarit.
- Contenu 5 : une affirmation fausse sur les formules, une procédure inventée, 10 vins absents, les jours fériés oubliés.
- Technique 7 : 0 erreur console, 0 lien interne mort, axe 0 violation sur les 5 pages (dont `404.html`), pas de débordement de page ; deux défauts CSS visibles (h1 coupé, traits jamais tracés).

## Findings

### F0 bloquant

**F0-1 · Le nom du restaurant est coupé dans le h1 de l'accueil, de façon permanente, à 1280, 1366, 1440 et 1536 px.**
On lit « Les Coulisse » : le « s » est tranché et la virgule disparaît.
Fichiers : `src/styles/site.css:115` (`margin-right: -38%`), `:263` et `:267` (`clip-path` final `inset(-25% -4%)` conservé par `both`).
Preuve : le texte dépasse la zone de découpe de 83, 88, 91 et 71 px à ces quatre largeurs ; visible encore après 3,2 s et après défilement complet ; correct en mouvement réduit et à 1920 px. Visible aussi sur `.shots-…-revue1/home/planche.png` (d-01-hero).
Correction : terminer l'animation sans découpe (`animation-fill-mode: backwards`, ou `clip-path: none` à 100 %), puis vérifier à 1280, 1440 et 1536.

**F0-2 · Titre des formules faux (T-faux).**
« Le midi en un acte, le soir en trois ou quatre » (`src/pages/index.astro:56`).
Preuve : `donnees.json` > `menus` : le midi propose le plat du jour, le lunch 2 services et le lunch 3 services. Rien ne réserve le Menu des Artistes (3 ou 4 services) au soir.
Correction : un titre sans répartition midi/soir non prouvée, par exemple « Le lunch à midi, le Menu des Artistes en trois ou quatre actes ».

**F0-3 · « Prix des vins affichés sur place. » est inventé (T-invente, non marqué).**
`src/pages/carte.astro:74`.
Preuve : le dossier dit seulement que les vins sont publiés sans prix. La phrase est aussi contredite par le « Vin maison », dont les prix figurent sur la même page.
Correction : supprimer la phrase, ou écrire « Les prix des vins ne figurent pas sur cette maquette ».

### F1 majeur

**F1-1 · 10 vins de la carte du client sont absents.**
« Blancs doux et vins doux naturels » (8) et « Blancs de macération et vins oranges » (2) ne sont pas rendus.
`src/pages/carte.astro:18` : le motif `/Champagnes|Vin/` est sensible à la casse, et ces deux catégories écrivent « vins » en minuscule.
Preuve : `grep` de « Blancs doux », « macération » et « vins oranges » dans `dist/.../carte/index.html` : 0 occurrence.
Correction : `/Champagnes|vin/i` (le droit de bouchon est déjà exclu en amont) et ordre des rubriques à contrôler.

**F1-2 · La numérotation « Acte I à V » se confond avec les « actes » (services) du client.**
On lit « Acte IV : Menu des Artistes en 3 actes » et « Acte V : … en 4 actes ». La note « Actes I à III : uniquement le midi » est incompréhensible au premier coup d'œil.
`src/pages/index.astro:62` et `:69`. Preuve : `home/planche.png` (d-04, m-03, m-04).
Correction : retirer les « Acte n » des cinq tableaux et grouper « Le midi » / « Menu des Artistes ».

**F1-3 · Les jours fériés sont omis.**
Le site du client indique « Jours fériés, restaurant ouvert uniquement pour le service du soir » (`site-actuel/infos.json`, repris dans `dossier.md`). La maquette annonce midi et soir du mardi au samedi sans réserve, sur l'accueil, « Venir » et le pied.
Correction : ajouter la phrase près des horaires (accueil et « Venir »).

**F1-4 · La photo d'ouverture « Les Coulisses, à Floreffe » montre l'ancien local de Namur, sans le dire.**
`src/pages/index.astro:31`. Preuve : `dossier.md` : « toutes datent de 2018 : ancien local de Namur, pas la salle de Floreffe ». La page « Les coulisses » légende ces photos « à Namur », mais pas l'accueil ni le polaroïd « L'ardoise de la maison » de la carte.
Correction : légende discrète « Photo : ancienne adresse, à Namur », ou image libre marquée illustrative.

**F1-5 · La grande citation de l'accueil affiche une faute : « L accueil les repas et la bonne humeur… ».**
`src/pages/index.astro`, section avis ; `.shots-…-revue1/home/planche.png` (d-05, m-05).
Correction : « L’accueil, les repas… » (correction typographique seule), ou mettre en grand la citation de Joel R. (« conseil vin impeccable »).

**F1-6 · Le plan de « Venir » dessine des rues inventées, sans mention.**
`src/pages/infos.astro:18-25` : trois courbes SVG fictives qui se croisent au repère « Les Coulisses, rue Emile Lessire 1 ».
Preuve : capture 1440 et 390 de `/infos/` ; aucune géométrie dans le dossier (seulement le point GPS).
Correction : retirer le faux plan (le bouton « Itinéraire » suffit), ou le légender « Plan schématique, sans valeur d'itinéraire ».

### F2 mineur

- **F2-1 · Les traits de craie sous les h2 ne se tracent jamais** (il ne reste qu'un point). `src/styles/site.css:279` est plus spécifique que `:280`, donc `.vu` ne l'emporte pas. Preuve : `stroke-dashoffset` reste à `1.05px` sur les traits 2 et 3 après défilement ; point visible sous « Ce que la cuisine écrit à l'ardoise » et « Le midi en un acte ». Correction : `.motion main .craie-trait.vu:not(h1 + .craie-trait) path`.
- **F2-2 · Accord** : « Vins rosés 1 références » (`src/pages/carte.astro:77`).
- **F2-3 · Français et remplissage** : « Les Coulisses ont d'abord reçu rue de la Tour » (écrire « ont d'abord ouvert leurs portes rue de la Tour ») ; « Choisir à l'avance ce qui sera à table » sous « Avant le lever de rideau » (`infos.astro:51`, sens obscur) ; « gardées comme on garde les affiches d'une ancienne saison » (`coulisses.astro`).
- **F2-4 · « Venir » oublie le pratique** : parking, terrasse, wifi et modes de paiement figurent sur le site du client (`site-actuel/infos.json`).
- **F2-5 · Les trois mêmes plats reviennent** sur l'accueil, dans « Les trois qu'on recommande » de la carte, puis dans « Les pièces » (`carte.astro:51`). Aucune recommandation de ce type n'est au dossier. Correction : supprimer le bloc de la carte, ou l'intituler « Les spécialités ».
- **F2-6 · En-tête mobile trop haut** : 110 px collants à 390 px, plus 56 px d'index sur la carte, soit 166 px sur 780 à 844. Correction : en-tête sur une ligne ou navigation non collante au défilement.
- **F2-7 · Cibles tactiles de 20 px de haut** dans le pied à 390 px (adresse, téléphone, e-mail, Facebook, quatre liens), sur les 5 pages ; minimum attendu 24 px.
- **F2-8 · Cursive scolaire sur le contenu à lire** : noms de plats de l'accueil, signatures, citation de trois lignes. La liste d'accueil se parcourt mal (quatre lignes identiques en poids, prix minuscules au loin). Correction : réserver la cursive aux titres et passer les plats en Figtree.

### F3 finition

- **F3-1** · Mobile, accueil : le sur-titre « Restaurant · rue Emile Lessire » chevauche la photo, et le h1 tombe en « Les / Coulisses, / à Floreffe » (`m-01-hero`).
- **F3-2** · `/coulisses/` à 1440 px : la photo d'en-tête n'est qu'un bandeau de 437 × 151 px perdu à droite ; le certificat Tripadvisor 2018 (ancienne adresse) occupe une section pleine largeur.
- **F3-3** · `/coulisses/` nomme le restaurant Racines, avec qui le dossier ne documente aucun lien : « dans de nouveaux locaux » suffit.
- **F3-4** · Accueil, bloc avis : colonne de droite décrochée, note Resto.be flottante au milieu d'un grand vide (`d-05-scroll`).

## Ce qui est bien (à ne pas casser)

1. Carte complète en HTML avec prix, index latéral collant et rubriques de boissons repliables ; mention, logo KYW et `noindex` sur les 5 pages ; JSON-LD avec adresse et horaires.
2. Direction tirée du lieu (ardoise, chevalet, affichettes de l'ancienne adresse bien légendées sur « Les coulisses ») et photo de table nette en grand format.
3. Socle technique sain : 0 erreur console, 0 violation axe, focus visible (3 px), lien d'évitement, contenu entier en mouvement réduit, LCP mobile ≤ 1 s et CLS 0 (mesures QA).
