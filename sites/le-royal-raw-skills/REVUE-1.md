# Revue raw-skills · Le Royal Namur · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 4 · F2 : 7 · F3 : 7)

Lecture en une ligne (sans avoir lu DESIGN.md) : la couronne et les crénelures du Royal comme signature d'une brasserie de place, en brique, crème et noir parasol.

| Axe | Note /10 | Preuve |
|---|---|---|
| Design | 7 | Palette, serif condensée et découpe couronne cohérentes sur 5 pages ; La place et le plan d'Infos retombent dans le générique. |
| Usabilité | 5 | Recherche de la carte et ancres de familles défectueuses (F1-1, F1-2). |
| Créativité | 7 | Motif couronne en découpe de photos, séparateurs et repère de page active. |
| Contenu | 6 | 64 lignes et prix sans écart avec `donnees.json` ; réserves effacées et une procédure inventée (F1-3, F1-4). |
| Technique | 7 | 0 erreur console, 0 requête en échec, 0 débordement de 320 à 1440, CLS 0 ; LCP mobile d'accueil 2,66 s. |

Méthode : captures et audit du QA, plus scripts ciblés `.logs/lr-rs-mesures.mjs`, `lr-rs-comp{,2,3}.mjs` (5 pages x 1440/768/390/320, axe, recherche, ancres, sans JS, mouvement réduit, LCP CPU x4).

## Findings

### F1 majeurs

- **F1-1 · La recherche ne filtre pas les lignes.** `src/styles/site.css:140` : `.ligne { display: grid }` annule l'attribut `hidden` posé par le script. Preuve : « chouffe » affiche les 7 bières au fût au lieu de 2 ; les lignes masquées d'une famille qui correspond restent visibles. Correction : `.ligne[hidden] { display: none; }`, puis vérifier « chouffe » = Chouffe et Chouffe Cherry seulement.
- **F1-2 · Les liens de famille mènent à un accordéon fermé.** `src/pages/carte.astro:59` (2 familles ouvertes sur 13) : un clic sur « Salades » (index ou carte photo) ou « Desserts du moment » défile jusqu'à une barre fermée, sans plat, et l'index marque la famille suivante (« Pâtes fraîches », « Vin du patron »). Identique à 1440 et 390, page fraîche (capture `a2-salades-1440`). Correction : ouvrir le `details` ciblé au clic, au `hashchange` et au chargement avec ancre ; corriger le repérage actif.
- **F1-3 · Réserve « à confirmer » effacée : « Desserts du moment ».** `src/data.js:35` remplace « (suggestions, relevés sur la photo 06 ; à confirmer) » par « du moment ». Le dossier dit : absents de la carte PDF, « saison passée possible ». Deux desserts avec prix sont donc présentés comme actuels. Correction : « Desserts (suggestions vues en photo, à confirmer) », dans le titre et l'index.
- **F1-4 · Procédure inventée.** `src/pages/carte.astro:71` : « Sélection ; la liste complète est présentée à table. » (2 fois, cocktails et boissons). Rien dans `carte.txt` ni dans le dossier ; seul « (extraits) » existe. Correction : « Sélection de la carte. » ou supprimer.

### F2 mineurs

- **F2-1 · Recherche : « boeuf » et « verre » sans résultat.** `carte.astro:100` : NFD ne décompose pas « œ », donc « boeuf » rend « Aucun plat ne correspond ». « verre » donne le même message alors que « Le verre 5,00 € » (vins du patron, hors filtre) reste affiché. Correction : remplacer `œ` par `oe` dans `norm` ; inclure le bloc vins du patron dans le filtre.
- **F2-2 · Ardoise à 20 € sans réserve, et dite deux fois.** `src/pages/index.astro:58-62` : le titre et le paragraphe répètent « mardi et jeudi » et « ardoise ». `donnees.json` (menus) dit « conditions exactes inconnues (à confirmer) ». Correction : un titre, puis « Relevé sur l'ardoise en 2026, à confirmer » avec le prix. Le bloc sombre presque vide (planche `home-1440`) gagnerait à montrer la photo de l'ardoise.
- **F2-3 · La place : remplissage et gabarit générique.** `src/pages/la-place.astro:30-50` : « Trois bonnes raisons » en trois colonnes égales, « sans chichis », « vit au rythme de sa voisine », puis une section pleine largeur « Une couronne, trois pointes / C'est le signe du Royal » qui n'apprend rien (capture `place-1440`). Correction : supprimer la section couronne ; remplacer les trois colonnes par deux ou trois faits (terrasse, horaires, moules).
- **F2-4 · Surtitres et mot coloré.** Surtitre au-dessus de six titres (« À la carte », « Sur la terrasse », « Namur, au cœur de la ville », « Au fût, en terrasse », « Infos pratiques », « Par téléphone ou en ligne ») et « 13 » isolé en brique dans le `h1` de La place. Correction : garder au plus un surtitre par page ; composer « 13 » dans la couleur du titre.
- **F2-5 · Plan d'Infos en rectangles.** `src/pages/infos.astro:57-67` : il a l'air d'une maquette filaire, sa géométrie n'est pas vérifiée, et à 390 px le texte tombe à environ 10 px (17 px dans un viewBox de 600 affiché sur 350). Correction : le retirer (le lien « Itinéraire » existe) ou le remplacer par la photo de terrasse face au Théâtre.
- **F2-6 · LCP mobile de l'accueil 2,66 s** (deux passes, CPU x4, 1,6 Mbit/s, 150 ms) : héros `04-terrasse-theatre` en AVIF de 240 Ko. Correction : réduire la qualité ou plafonner la largeur mobile à 960 px, puis viser moins de 2,5 s.
- **F2-7 · Jargon dans la méta description de la carte.** `carte.astro:24` : « 64 lignes ». Correction : « 64 plats et boissons » ou sans chiffre.

### F3 finitions

- **F3-1** Mobile, tout en bas : bande crème vide de 76 px sous le pied KYW quand la barre se cache (`mouvement.css:29`, `body { padding-bottom: 4.75rem }`).
- **F3-2** Typographie : apostrophes droites partout sauf « Pays d’Oc » ; espaces sécables avant « : » et « ? » (« sauce au choix : », « sur la place ? »).
- **F3-3** axe (modéré) : `landmark-no-duplicate-contentinfo` sur les 5 pages (`.pied` et `kyw-footer`), `region` sur `.barre-mobile` ; liens de pied hauts de 20 px. La violation de contraste « 404 » du QA vise la réponse brute de `serve.mjs` : faux positif.
- **F3-4** « Sept bières à la pompe » est illustré par cinq bouteilles (La place) : retirer « à la pompe » du titre ou changer de photo.
- **F3-5** Accueil mobile : la frise de couronnes touche l'ardoise en bas de la photo héros (`home-390`).
- **F3-6** Après effacement de la recherche, les familles ouvertes par le filtre le restent.
- **F3-7** JSON-LD : `openingHours` en une seule chaîne ; passer à un tableau de deux valeurs.

## Ce qui est bien (à ne pas casser)

1. Carte exacte : 64 lignes, prix, descriptions et note du coin du boucher conformes ; menu des fêtes périmé non affiché.
2. Identité tirée du vrai : couronne, brique, photos de la terrasse et de la façade ; mention, logo KYW et `noindex` sur les 5 pages.
3. Socle solide : contenu visible sans JS et en mouvement réduit, focus net, lien d'évitement en premier (le « non » du QA est un faux positif), CLS 0, aucun débordement.

Hypothèses : mode figé respecté (rien modifié dans `agents/`, aucun artefact de suivi publié) ; tirets demi-cadratins des plages horaires jugés corrects (avertissements d'audit non retenus).
