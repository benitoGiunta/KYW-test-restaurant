# Revue legacy · Bos Taurus · passe 1
Verdict : A_CORRIGER (0 F0, 1 F1, 3 F2, 4 F3)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : une seule page sombre, brun-noir et rose saumon, serif Young Serif, qui met le bœuf (photo de trois pièces crues) puis un gros chiffre « 130 à 150 € » pour la côte au kilo, avant une carte lisible en lignes nom / prix.

Méthode : captures et audit lus dans `QA-revue1.md` et `.shots-bos-taurus-legacy-revue1/` (home : d-01, d-02, d-05, d-07 et planche 390 px ; QA postérieure au dist : dist 17:33, captures 17:39, aucun fichier de `src/` plus récent). Mesures ciblées de ma part (serveur 4871, PID noté puis arrêté) : axe-core complet à 1440 et 390 px sur accueil et `404.html` réel, débordement, cibles < 24 px, console, boîte du chiffre du kilo à 6 largeurs, captures `.shots-bos-taurus-legacy-revue1/rel/` (404, menu 390, kilo). Sloplint non relancé (hors QA, aucun rapport dans le dossier). Le texte du site a été confronté à `donnees.json`, `dossier.md`, `site-actuel/carte-1.txt`, `carte-2.txt` et `page.html`.

Scores /10
- Design 7 : palette sombre cohérente, hero net (d-01), hiérarchie prix/plat propre ; le chiffre du kilo casse sa carte (F1) et la page reste une pile de blocs sans surprise après le hero.
- Usabilité 7 : un CTA « Réserver » toujours visible, menu popover qui s'ouvre et se referme (menu-390.png), statut d'ouverture calculé exact (dimanche : « réouverture mardi dès 18 h 00 ») ; nom accessible du bouton Menu faux (F2).
- Créativité 6 : un seul geste (le gros chiffre au kilo et son filet rose), le reste est un gabarit de carte propre ; reveal identique sur chaque section.
- Contenu 7 : 0 prix faux (carte et suggestions recoupées ligne à ligne), 0 invention ; texte d'accueil repris tel quel du site client (voir F3-4) ; une phrase de la carte originale manque (F2-2).
- Technique 7 : 0 erreur console, 0 requête en échec, CLS 0, LCP mobile 1,1 s, 674 Ko, `scrollWidth` = fenêtre à 1920, 1440, 390 ; mais débordement caché du chiffre (F1) et un axe « serious » à 390 px que le QA ne voit pas.

## Findings

**F1-1 · Le chiffre « 130 à 150 € » sort de sa carte et recouvre la liste voisine (desktop ≥ 1024 px)**
- Fichier : `src/styles/page.css:75` (`.kilo__chiffre`, `font-size: clamp(3.25rem, 9vw, 9rem)`, `white-space: nowrap`) ; la règle mobile ligne 189 est seule à le borner.
- Preuve : `rel/kilo-1440.png` : le « € » dépasse la carte et chevauche « Côte à l'os Rubia Gallega » et « Espagne » (illisible). Mesure du texte visible contre `.kilo__puits` (right) : 1920 px 1200 / 1056 (+144), 1440 px 877 / 816 (+61), 1280 px 794 / 723 (+71), 1024 px 661 / 573 (+88). Correct à 820 et 390 px. Invisible pour `scrollWidth`, axe et le shoot (offenders 0) car la grille ne déborde pas de la page.
- Correction : borner le chiffre à la largeur de sa carte, par exemple `font-size: clamp(3.25rem, 6vw, 6.75rem)` (à 1440 le texte mesure ~5,8 × la taille : 6vw = 86 px donne ~500 px pour 624 px disponibles) ; revérifier à 1024, 1280, 1440, 1920.

**F2-1 · Bouton « Menu » : nom accessible différent du texte visible (axe `label-content-name-mismatch`, serious, 390 px, accueil et 404)**
- Fichier : `src/components/Nav.astro` (`<button class="nav__menu" popovertarget="menu" aria-label="Sections du site">Menu</button>`).
- Preuve : axe-core complet à 390 px (script maison) ; absent à 1440 px (bouton masqué), donc non vu par le QA qui ne lance axe qu'en desktop.
- Correction : supprimer l'`aria-label` (le texte « Menu » suffit) ou le mettre à « Menu, sections du site ».

**F2-2 · Mention de la carte omise : « Toutes les viandes sont accompagnées de crudités et de frites »**
- Preuve : présente dans `site-actuel/carte-1.txt`, absente du `dist` (`grep -c crudités` = 0). La ligne « Supplément frites 2,50 € » laisse croire que les frites ne sont pas comprises ; le visiteur ne sait pas ce que comprend un plat à 42 €.
- Correction : ajouter cette phrase sous la liste des plats de `site.ts` (donnée réelle, pas d'invention), ou sous « Suppléments et sauces ».

**F2-3 · Pas de pied de page de la 404 collé en bas : bandeau KYW flottant au milieu de la fenêtre**
- Preuve : `rel/404-1440.png` : le bandeau clair KYW s'arrête à y = 783 et 117 px de fond sombre suivent ; sur grand écran la hauteur de contenu ne remplit pas la fenêtre.
- Correction : `main { min-height }` calculé pour que le pied de page touche le bas (flex colonne sur `body`), vérifier à 1440 x 900 et 1920 x 1080.

**F3-1 · Statut d'ouverture : « 18 h 00 » coupé en « 18 / h 00 » sur mobile**
- Preuve : planche m-05 (« réouverture mardi dès 18 / h 00 ») ; le texte est composé en JS avec des espaces ordinaires (`textContent` : 0 espace insécable), alors que le HTML statique en a 28.
- Correction : produire `18 h 00` dans la fonction `txt()` du script inline de `Base.astro` (ou de la page).

**F3-2 · Majuscule parasite : « Danemark, Maturé 4 à 6 semaines »** (Ribeye Himmerland, suggestions) alors que la côte voisine écrit « maturée » ; détail de `site.ts:69` (`'Maturé 4 à 6 semaines'` → `'maturé 4 à 6 semaines'`). Preuve : d-05-scroll.png.

**F3-3 · Barre de navigation translucide sans flou : le texte défile lisible sous la pilule** (fond à 0,92 d'opacité, `backdrop-filter: none`). Preuve : d-05-scroll.png (« Cecina de Wag… » et « Ribeye Aberdeen » visibles derrière « Bos Taurus » et « La maison »), d-07 (« Un seul paiement par t… »). Correction : fond opaque ou `backdrop-filter: blur()`.

**F3-4 · Filler repris du site client, à signaler plutôt qu'à corriger** : le titre de « La maison » (« passion, culture, quête de perfection »), « chaque assiette, une signature » et la baseline « La viande dans sa plus noble expression » viennent mot pour mot de `site-actuel/page.html` (donc pas des inventions : `baseline: null` dans donnees.json mais la phrase est le H1 du site existant). Aucune action requise ; si la révision veut du texte plus propre au lieu, la phrase factuelle de la carte (« Une page, quelques plats, des viandes cuites bleues ou saignantes ») fait déjà mieux le travail.

### Points vérifiés sans écart
- Faits : nom, adresse, téléphone, e-mail, Zenchef (rid 376775), horaires mar-sam 18-22, paiements (« espèces » vient du site client), 40 lignes de prix et noms de plats (cartes 1 et 2) : 0 écart. Aucune histoire, aucun chef, aucun avis rendu. « Sélection du chef » est un intitulé de la carte-2 d'origine.
- Mention « Maquette KYW, certaines données sont illustratives », un seul logo KYW (`kyw-footer__logo` = 1), `noindex`, `lang="fr"`, un seul `h1`, un seul `<footer>`, JSON-LD `Restaurant` avec adresse, géo et 5 `openingHoursSpecification`, canonical, OG, favicon : présents sur l'accueil et la 404. 0 tiret cadratin, 0 apostrophe droite, ponctuation française correcte (espace avant « : »).
- Liens : 5 ancres internes valides (`#maison`, `#carte`, `#suggestions`, `#venir`, `#contenu`), liens externes tous issus du dossier (Zenchef, Instagram, Facebook, bostaurus.be). Une seule page : aucun lien interne mort possible.
- Faux positifs du QA écartés : `skipLinkFirst: false` (premier arrêt = « Aller au contenu »), « pas de sitemap » (`sitemap-index.xml` présent), contraste du `.kyw-footer__note` sur la 404 (non reproduit sur `/404.html` réel après repos : 0 violation, 0 incomplet), cible de 128 x 20 px (la 404 brute du serveur, pas le vrai `404.html`). L'absence de `robots.txt` est sans effet pour une maquette `noindex`. Contraste « à vérifier » (10 nœuds) : le texte atténué est oklch 67 % sur 15 % (≈ 6,5:1 estimé), pas de risque.
- Répétitions du WARN audit (« 18 h 00 à 22 h 00 » x5, côte Rubia Gallega x2) : voulues (tableau des jours, bloc kilo + suggestions), à garder.

## Ce qui est bien (à ne pas casser)
1. Hero desktop et mobile : nom en serif, deux CTA, photo de bœuf pleine et bien cadrée, composition mobile réellement repensée (photo sous le texte, CTA pleine largeur).
2. Carte en lignes nom / détail / prix alignées, prix tous exacts, lisible à 390 px comme à 1440 px ; statut « Ouvert / Fermé » calculé en fuseau Europe/Bruxelles et jour courant mis en évidence.
3. Technique propre : 0 erreur, CLS 0, LCP mobile 1,1 s, polices locales, menu popover au clavier, `prefers-reduced-motion` respecté, pied de page KYW unique.
