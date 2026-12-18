# Revue legacy · Lunch Garden · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : brasserie familiale de Jambes tout en vert profond, pensée comme un outil de service (carte, bons plans, horaires du jour, barre Appeler/Itinéraire sur téléphone), sobre et sans animation.

Preuves : dist (12:48) postérieur à `src/` (`find -newer` vide) et captures de QA-revue2 (12:53 à 12:55) postérieures au dist, donc réutilisées. Script maison sur serveur propre (port 4781) : axe-core complet de node_modules, 10 pages dont le vrai `404.html`, 1440 et 390 px, défilement par 300 px, console, requêtes, débordement, cibles, balises. Résultat : 0 erreur console, 0 requête en échec, 0 violation axe (cas « incomplete » `aria-prohibited-attr` sur accueil, kids, groupes : 1 nœud, non confirmé, déjà noté en passe 1), `scrollWidth` = fenêtre sur 20 cas, un seul `h1`, `lang="fr"`, `noindex`, description et OG image, mention « Maquette KYW, certaines données sont illustratives. » et un seul logo KYW sur les 10 pages, JSON-LD `Restaurant` avec `openingHoursSpecification`. Liens internes : 9 testés, 0 mort. Texte extrait de chaque page et confronté à `donnees.json`, `dossier.md` et `site-actuel/` (scampi du mardi 17 h, Goedemorgen, 02 700 07 00, 42 restaurants, Zaventem, 1966, 1993, parking, PMR, aire de jeux, 28 ans, salad bar, Lunchies) : 0 écart, 0 invention. Planches lues : `lg2-pA`, `pB`, `pC`, `pM` (la carte, contact, 404, carte client, jambes, à propos, kids, deals, accueil, accueil/carte/contact à 390 px).

## Vérification des corrections de REVISION-1
| id | annoncé | constat | verdict |
|---|---|---|---|
| F1-1 | notes de chantier retirées | « à compléter », « à confirmer », « seul établissement », « CIM » : 0 occurrence dans le texte rendu des 10 pages ; la carte et la carte client n'ont plus d'encadré de chantier (captures `pA`, `pB`) | corrigé |
| F2-1 | double point | « 15 € hors Kids Menu. » et « 6 € de plus. » : un seul point, `..` = 0 dans les 10 textes | corrigé |
| F2-2 | pied dupliqué sur contact et 404 | colonnes Venir/Horaires/Suivre absentes de contact et 404 (`pA`), présentes ailleurs | corrigé |
| F2-3 | néerlandais glosé | « Ontbijtkoek (pain d'épices belge) », « Suggesties / Suggestions du moment », « Pannenkoeken / Crêpes épaisses (pancakes) », « Kids Avonden / Soirées enfants », « Voordeelmenu / Menu avantage », « Dinsdag Deal / Offre du mardi » ; lecture sur accueil, carte, deals, kids, 1440 et 390 | corrigé |
| F2-4 | cibles ≥ 24 px | 0 lien ou bouton < 24 px sur 10 pages à 1440 et à 390 (mesure `getBoundingClientRect` hors liens en ligne) | corrigé |
| F2-5 | phrase de pied propre à chaque page | « Cher visiteur » : 0 occurrence ; phrases distinctes (« Un plat vous tente ? Rendez-vous à Jambes. », « Les enfants sont les bienvenus à Jambes. », « Venez goûter la maison à Jambes. »), aucune sur contact, 404, jambes, carte client | corrigé |

Aucune régression : menu mobile et barre d'actions non touchés, 0 débordement, 0 contraste axe.

## Scores /10
- Design : 6. Cohérent et lisible, vert sur vert uni sur les dix pages, rangées nom/filet/description répétées (`pA`, `pB`) ; la page jambes ajoute un pied qui redit ses propres horaires.
- Usabilité : 8. Barre Appeler/Itinéraire, ligne du jour surlignée, cibles ≥ 24 px, 0 débordement à 390.
- Créativité : 4. Pas de signature ni de motif ; seuls le gros « 9,99 € » et les pastilles portent un caractère, acceptable pour la variante legacy.
- Contenu : 8. 0 écart aux données, notes de chantier retirées, gloses en français ; reste le h1 néerlandais de à propos.
- Technique : 9. Build OK, axe 0, 0 console, 0 lien mort, LCP mobile 0,2 à 1,2 s et CLS ≤ 0,01 (QA-revue2) ; polices ttf restantes.

## Findings

### F0 bloquant
Aucun.

### F1 majeur
Aucun.

### F2 mineur
Aucun (F2-1 à F2-5 de la passe 1 levés).

### F3 finition (non traités, hors consigne de la révision 1, aucun ne bloque)
- **F3-1 · h1 de `a-propos` en néerlandais** « Daar vinden we elkaar. » sans traduction (`pB`, 3e colonne). Proposer « Là où l'on se retrouve » en h1.
- **F3-2 · 404** : « La table, elle, est toujours libre. » reste obscur (`pA`, 3e colonne). Dire « La carte, elle, est toujours ouverte. »
- **F3-3 · JSON-LD** sans `servesCuisine`, `priceRange` ; une seule image OG pour les 10 pages.
- **F3-4 · Polices ttf** : 33 WARN d'audit (kids, carte-client, groupes, jambes, a-propos, contact) ; convertir en woff2.
- **F3-5 · Contact** : « Un coup de fil, un message, ou passez directement » alors que seul un `mailto` existe ; dire « un e-mail ».
- **F3-6 · Groupes** : le lien externe pointe vers `lunchgarden.be/nl/groepen` ; préférer la version française si elle existe.
- **F3-7 · Pied de page sur `jambes` et `a-propos`** : les colonnes Venir/Horaires/Suivre redisent l'adresse et les horaires déjà affichés dans la page (`pB`, 2e colonne) ; même logique que F2-2.
- **F3-8 · Espace insécable** : « après 17 h » (accueil `index.astro:37`, deals, kids) a une espace simple et se coupe « 17 / h » à 390 px (`lg2-pM`, accueil) ; 4 cas simples contre 27 insécables sur l'accueil.
- **F3-9 · Monotonie** : mêmes fonds verts unis sur presque toutes les pages (voir créativité).

### Faux positifs à ne pas corriger
`skipLinkFirst: false` ; 404 de la planche QA (réponse brute de serve.mjs, le vrai `404.html` a axe 0 à 1440 et 390 ; la violation de contraste 4,36:1 du QA n'y est pas) ; `sloplint` statique sur `dist` (focus et overflow non lus dans la feuille externe) ; WARN sitemap/robots de l'audit sous `base`.

## Ce qui est bien (à ne pas casser)
1. La barre d'actions fixe Appeler | Itinéraire sur téléphone et le menu popover (liens de 52 px), sans recouvrir le pied de page.
2. La ligne du jour surlignée et les horaires exceptionnels (24, 25, 31 décembre, 1er janvier) conformes au dossier.
3. Contenu entièrement sourcé, gloses néerlandais/français sobres, zéro note de chantier, pied de page à phrase propre à chaque page.
