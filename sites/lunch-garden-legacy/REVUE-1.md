# Revue legacy · Lunch Garden · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un site de brasserie familiale tout en vert profond, orienté service (carte, bons plans, horaires du jour, barre Appeler/Itinéraire sur téléphone), sobre, sans animation ni formulaire, centré sur le restaurant de Jambes.

Preuves : QA-revue1.md (3 pages capturées), puis script maison (axe-core de node_modules, 10 pages dont `404.html` réel, 1440 et 390 px, défilement par 300 px, console, requêtes, débordement, cibles, balises) : 0 erreur console, 0 requête en échec, 0 violation axe (cas `incomplete` : `aria-prohibited-attr` sur accueil, kids, groupes, 1 nœud, non confirmé), `scrollWidth` = fenêtre partout, 1 seul `h1` par page, `lang="fr"`, noindex, mention « Maquette KYW… » et un seul logo KYW sur les 10 pages. Liens internes : 9 testés, 0 mort. Menu mobile ouvert (390) : axe 0, Échap ferme, 8 liens de 52 px. Clavier : lien d'évitement en premier, contour 2 à 3 px sur 14 arrêts. Reduced-motion : 0 texte à opacité < 1. JSON-LD `Restaurant` présent (adresse, téléphone, horaires, géo). Planches lues : accueil et carte (1440), 8 pages à 1440 et à 390 (`.shots-lunch-garden-legacy-revue1/home`, `lunch-garden-item`, et captures maison du scratchpad `lg1-shots/pA` à `pE`, `menu390`, `bas390`).

## Scores /10
- Design : 6. Cohérent, lisible, contrastes bons, grille propre ; mais dix pages vert uni sur vert uni, mêmes rangées « nom, filet, description » partout et même bloc de pied de page (`pA.png`, `pB.png`).
- Usabilité : 8. Barre Appeler/Itinéraire à 390 px qui ne cache rien en bas de page (`bas390.png`), menu popover net, ligne du jour surlignée, 0 débordement.
- Créativité : 4. Aucune signature (pas d'animation, pas de motif, titres seuls) ; l'unique gros chiffre « 9,99 € » et les pastilles d'équipements portent tout le caractère. Acceptable pour la variante legacy, plat pour une maquette de démonstration.
- Contenu : 7. Faits, prix, horaires et listes de plats confrontés à `donnees.json`, `dossier.md` et `site-actuel/pages` : 0 écart, 0 invention (Kids Menu, dessert, frites fraîches, dix pour cent Carrefour, repas offert de 30 €, bouteille BRU, tout est dans le site d'origine) ; défauts : notes de travail visibles, ponctuation, néerlandais non expliqué.
- Technique : 9. Build OK, axe 0, LCP mobile 0,7 à 1,2 s, CLS ≤ 0,01 (QA), 593 Ko pour la page la plus lourde ; reste polices en ttf et cibles de 19 à 22 px en pied.

## Findings

### F0 bloquant
Aucun.

### F1 majeur
- **F1-1 · Notes de travail visibles dans le produit.** Quatre phrases de chantier sont rendues aux visiteurs : « Prix des plats : à compléter, le site d’origine n’en affiche presque aucun. » (`src/pages/la-carte.astro:9`, capture `pE.png` colonne droite), « Fonctionnement de la carte client (inscription, points) : à compléter, absent du site d’origine. » (`carte-client.astro:19`, encadré en pointillés, `pA.png`), « Le restaurant de Jambes est le seul établissement Lunch Garden de la région namuroise listé sur le site d’origine. » (`jambes.astro:14`), « Histoire à confirmer : reprise partielle par CIM Capital en 2025 (source externe). » (`a-propos.astro:14`). Un client qui ouvre la maquette lit un journal de recherche. Correction : retirer les trois premières du rendu (ou les remplacer par une mention « illustratif » déjà couverte par le pied de page) et reformuler la quatrième sans « à confirmer » (le dossier la marque « à confirmer » : soit la supprimer, soit l'écrire au conditionnel sourcé). La première est en plus inexacte : `site-actuel/infos.json` contient des prix de suggestions d'hiver (12,00 €, 16,99 €, 18,99 €), ce que « presque aucun » minimise.

### F2 mineur
- **F2-1 · Double point.** Accueil, « Les bons plans » : « …par tranche d’achat de 15 € hors Kids Menu.. » et « …les deux pour 6 € de plus.. » (`src/pages/index.astro:52` : `{d.d.split('. ')[0]}.` ajoute un point à une phrase qui se termine déjà par un point ; capture `pE.png`). Correction : ne pas rajouter de point si la chaîne en porte un, ou retirer le point final des données.
- **F2-2 · Bloc de contact dupliqué.** Sur la page Contact et sur la 404, le bloc « Cher visiteur… Venir à Jambes / Horaires / Suivre » du pied de page répète mot pour mot l'adresse, le téléphone, l'e-mail et les réseaux déjà affichés au-dessus (`pB.png`, 3e et 4e colonnes). Correction : masquer le bloc d'invitation sur `contact` et `404`, ou ne garder qu'une des deux versions.
- **F2-3 · Néerlandais non expliqué pour un lecteur francophone.** « Ontbijtkoek » (trois formules du petit-déjeuner, jamais traduit), « Suggesties », « Dinsdag Deal », « Voordeelmenu », « Kids Avonden », « Verwenontbijt », « Pannenkoeken » : ce sont les noms du site d'origine, mais seuls certains sont glosés (« Hamrolletjes… Rouleaux de jambon aux chicons »). Correction : ajouter un sous-titre français aux noms de formules (ex. « Ontbijtkoek, pain d'épices belge »), au moins sur l'accueil et la carte. Les ingrédients sont, eux, bien traduits.
- **F2-4 · Cibles tactiles sous 24 px au bureau.** Pied de page, 5 liens à 1440 px : `0490/47.59.25` 99×19 et 109×22, `info@lunchgarden.be` 161×22, `Itinéraire sur la carte` 160×22, `lunchgarden.be` 103×19, plus « Toute la carte » 105×22 sur l'accueil. 0 à 390 px (mesure `lg1-mesure`). Correction : `padding-block` ou `min-height: 24px` sur ces liens (WCAG 2.5.8).
- **F2-5 · Pied de page en trois exemplaires de la même phrase d'accueil.** Chaque page se termine par le même titre « Cher visiteur, la table est mise. Passez quand vous voulez : on est là chaque jour. » ; c'est du remplissage sans contenu propre à Jambes et il double l'info « ouvert tous les jours » déjà dite en bandeau, en hero et dans le bloc horaires. Correction : une phrase propre à chaque page, ou rien.

### F3 finition
- **F3-1 · `a-propos` : h1 « Daar vinden we elkaar. »** laissé en néerlandais, sans traduction (la baseline de marque est déjà dans l'en-tête). Proposer « Là où l'on se retrouve » en h1 et garder la baseline en citation.
- **F3-2 · 404** : « La table, elle, est toujours libre. » est obscur (de quelle table ?). Dire « Cette page n'existe plus. La carte, elle, est toujours ouverte. »
- **F3-3 · JSON-LD** : pas de `servesCuisine`, `priceRange` ni `image` ; sur `/jambes/` l'`url` pointe vers l'accueil ; une seule image OG (`salle-1280.webp`) pour les 10 pages.
- **F3-4 · Polices ttf** : 33 WARN de l'audit (3 polices ttf sur kids, carte-client, groupes, jambes, a-propos, contact, 286 Ko) ; convertir en woff2 (déjà au « reste » de l'ETAT).
- **F3-5 · Contact** : le sous-titre promet « un message » mais la page n'offre qu'un `mailto` ; reformuler « Un coup de fil, un e-mail, ou passez directement ».
- **F3-6 · Lien « Réserver pour un groupe »** pointe vers `lunchgarden.be/nl/groepen` (version néerlandaise) ; si la version `/fr/groepen` existe (le site d'origine déclare un `hreflang fr`), la préférer.
- **F3-7 · Monotonie visuelle** : alterner fond uni et bandeau plus clair sur toutes les pages (aujourd'hui seules accueil, kids, carte-client le font) ou introduire un motif propre à la marque (ex. rappel de la table ronde des photos de groupe).

### Faux positifs et écarts de mesure à ne pas corriger
- `sloplint` lancé sur le `dist` (kids, carte, accueil) annonce « FAIL 26a no :focus-visible styling », « FAIL 34 no overflow-x: clip », « REFLEX :active / :disabled » : il ne lit pas la feuille de style externe ; le focus est mesuré à 2 à 3 px solide sur 14 arrêts clavier, `scrollWidth` = fenêtre. Le sweep `--render` complet n'a pas été relancé (budget).
- 404 du QA : axe 4,36:1 sur `.kyw-footer__note` observé uniquement sur la réponse brute de `serve.mjs` ; sur le vrai `404.html`, axe = 0 à 1440 et à 390.
- `skipLinkFirst: false` (le lien d'évitement est bien le premier arrêt) ; pas de `robots.txt` à la racine du `dist/` servi sous `base` (faux positif récurrent).

## Ce qui est bien (à ne pas casser à la révision)
1. La barre d'actions fixe du téléphone (Appeler | Itinéraire) : lisible, sans recouvrir les derniers contenus, pied de page et mention KYW restent accessibles (`bas390.png`) ; le menu popover à 52 px de haut par lien.
2. La ligne du jour surlignée dans les horaires (Vendredi encadré), avec les cas 24, 25, 31 décembre et 1er janvier exacts par rapport au dossier.
3. Contenu entièrement sourcé : prix (9,99 €, 3,50 €, 6,99 €, 18,99 €, +3 €), conditions (moins de 28 ans, 15 € d'achat, 12 ans, 15 personnes) et équipements concordent avec le site d'origine ; photos et légendes cohérentes avec les `sujet` ; accessibilité propre (axe 0, un h1, focus visible).
