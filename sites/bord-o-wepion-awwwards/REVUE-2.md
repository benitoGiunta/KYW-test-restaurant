# Revue awwwards · Bord’O · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : une brasserie de bord de Meuse racontée par l'assiette ronde (photos et boutons en cercles à liseré bordeaux, pointillés de marli) sur fond crème et vert-noir, en grand serif Boska ; sobre, aéré, éditorial (inchangé depuis la passe 1).

Périmètre : dist (16:33) postérieur à `src/` (`find -newer` vide) et captures du QA-revue2 (16:39 à 16:40) postérieures au dist : réutilisées (3 planches lues avec Read : accueil, carte, 404 brute). La « 404 » du QA est la réponse brute de serve.mjs : la vraie `404.html` est mesurée et regardée à part. Mesures propres (serveur sur 4893, PID 7331 puis arrêté ; le port 4871 que j'avais choisi d'abord était tenu par un autre agent, EADDRINUSE) : 5 pages x 1440 / 390 / 320 px, défilement par pas de 300 px puis 2,5 s de repos, axe-core complet (`node_modules/axe-core`), console, requêtes, débordement par `getBoundingClientRect`, cibles < 24 px, balises, insécables, statuts HTTP des liens, ancres. Captures d'élément : signatures, « Venir par l'eau », pied (1440 et 390), 404.html 1440, réservation 390.

## Scores /10
- Design 8 : hiérarchie tenue sur 5 pages, pied de page ramené à 887 px (plus d'un écran avant) ; reste une colonne de vignettes vide sur 4 lignes de l'index d'accueil (F2-1) et des vides de hero/histoire/réservation non traités.
- Usabilité 8 : les 3 liens promis « nouvel onglet » le sont (`target="_blank"`, `rel="noopener noreferrer"`), 0 cible < 24 px, formulaire honnête (mailto), nav sans burger tenant à 320 px.
- Créativité 6,5 : le cercle à liseré reste une vraie signature, mais la mise en page est éditoriale classique, sans scène ni GL ; le pied est maintenant sobre (un seul ton, plus de mot coloré).
- Contenu 8 : plus de photo rattachée à un plat non prouvé (une seule vignette, tartine/Tartare, dont le sujet « viande crue » concorde ; bandes de la carte = ambiance, sujets de `photos/index.json` : terrasse, banquettes, table ronde, soir) ; 0 espace simple avant : ; ? ! » sur les 5 pages ; « Comptoir » étayé par dossier.md l.43 ; reste le filler « tombée à l'eau ».
- Technique 9 : 0 erreur console, 0 requête en échec, 0 débordement (15 cas), axe 0 violation (15 cas), 1 seul `<footer>`, LCP mobile 956 à 1084 ms et CLS 0 à 0,001 (QA-revue2, postérieur à la révision).

## Vérification des corrections annoncées (REVISION-1.md)
| Finding | Annoncé | Constaté |
|---|---|---|
| F1-1 photos/plats | corrigé | CONFIRMÉ : `.signatures img` = 1 seule (`15-tartine-assiette`, sur Tartare Signature) ; `carte` : 4 bandes `09-table-ambiance-soir`, `07-salle-banquettes`, `08-salle-table-ronde`, `03-terrasse-vue-meuse` (planche carte, `bow-rev2-sig-1440`). Réserve : le « cercle vide à liseré » annoncé ne s'affiche pas en mouvement normal (F2-1). |
| F1-2 « nouvel onglet » | corrigé | CONFIRMÉ : `a[target=_blank]` = 1 / 2 / 1 / 3 / 1 (accueil, carte, histoire, réservation, 404), tous `rel="noopener noreferrer"` ; textes « (nouvel onglet) » présents sur réservation et pied. |
| F2-1 insécables | corrigé | CONFIRMÉ : regex `[^\u00a0\u202f\s] [:;?!»]` et `« ` sur le texte visible : 0 sur 15 cas. |
| F2-2 contraste « Venir par l'eau » | corrigé | CONFIRMÉ à l'œil sur `bow-rev2-eau-1440` et `-390` : titre et paragraphe nettement lisibles sur le dégradé sombre à gauche ; axe garde « à vérifier » (pseudo-contenu), sans violation. Chiffres de pixels du RAPPORT non recalculés. |
| F2-3 double contentinfo | corrigé | CONFIRMÉ : `footers=1` sur 15 cas, 0 violation axe (ni landmark ni region). |
| F2-4 textes carte | corrigé | CONFIRMÉ : 0 « détail sur place », 0 « vins) » ; phrase actuelle « à la carte du Comptoir » (dossier.md l.43). |
| F3-1 pied | corrigé (bonus) | CONFIRMÉ : pied 887 px à 1440, 1203 px à 390 ; titre « À table, au bord de la Meuse. » d'un seul ton (`bow-rev2-pied-1440`). |
| F3-2 à F3-5 | non traités | confirmé non traités (voir F3). |

## Findings

### F0, F1 : aucun

### F2 (mineur)
**F2-1 · Les « cercles vides à liseré » annoncés par la révision sont invisibles.** `src/pages/index.astro:43` rend `<span class="rond rond--vignette rond--vide">` pour 4 plats sur 5 ; `site.css:234` (`.motion .rond { border-color: transparent }`) laisse le liseré au SVG `.rond__lisere` que ce `<span>` n'a pas : `getComputedStyle(...).borderColor` = `rgba(0, 0, 0, 0)` en mouvement normal (rgb(142, 27, 45) seulement en reduced-motion). Résultat : 4 lignes avec une colonne de 115 px (68 px à 390) vide à gauche, au lieu de la rangée de cercles décrite (`bow-rev2-vide-no-preference.png`, `bow-rev2-sig-390.png`). Aucun défaut fonctionnel, mais le rythme « une assiette par plat » est rompu et la ligne de plat se lit décalée. Correction : mettre `border-color: var(--c-accent)` sur `.motion .rond--vide`, ou retirer la colonne (`grid-template-columns` sans vignette quand il n'y a pas de photo).

### F3 (finitions, non traités)
- **F3-1 · Vides** (ex-F3-2) : bande ~150 px entre « Bord'O » et l'accroche (hero bureau, planche accueil), ~250 px sous le titre de l'histoire, colonne gauche vide à côté du formulaire de réservation.
- **F3-2 · `og.png` 478 581 octets** (ex-F3-3), RAPPORT dit « aucune image > 500 Ko » : exact mais limite ; sans effet sur le LCP (texte).
- **F3-3 · Robots/sitemap** (ex-F3-4) : `robots.txt` répond 404, `sitemap-index.xml` existe (200) et est référencé dans le `<head>` de pages `noindex` : inoffensif (noindex conforme au prompt § 3.3).
- **F3-4 · Filler** : titre/description de la 404 « Cette page est tombée à l'eau » et « Le courant l'a emportée » (déjà noté en passe 1, hors liste) ; à garder ou sobrifier.
- Non recontrôlé : F3-5 (italique du pied) sans objet puisque le mot coloré a disparu.

## Vérifié, sans écart
Build OK (QA : exit 0, 5 pages) ; `noindex` sur 5/5 pages ; mention « Maquette KYW, certaines données sont illustratives » et un seul `.kyw-footer__logo` sur 5/5 ; `lang="fr"`, un seul `h1`, title/description uniques sur 5 pages, JSON-LD présent (1 bloc par page) ; liens internes et ancres `#ecailler`, `#acces` résolus, `og.png`, `favicon.svg`, `404.html` en 200 ; 0 erreur console, 0 requête en échec, 0 débordement, 0 cible < 24 px à 1440 / 390 / 320 ; axe 0 violation sur 15 cas (reste `color-contrast` « à vérifier » : 4 accueil, 1 carte/histoire/réservation, 2 404). QA : audit 0 FAIL, 2 WARN (robots, sitemap : faux positifs connus sous `base`). Le QA signale « 404 : 1 violation `color-contrast` kyw-footer__note 4,36:1 » et « cible 128 x 20 » : c'est la 404 brute de serve.mjs, la vraie `404.html` a 0 violation et 0 cible courte.
Non vérifié : liens externes (`aurorarestaurant.pro`, OpenStreetMap, `bord-o.be`) non testés par `curl` (proxy) ; saut d'évitement en premier arrêt Tab non retesté (le lien existe, `position: fixed`, hors écran au repos ; vérifié en passe 1, non touché par la révision) ; LCP/CLS repris du QA ; critique jury indépendante non faite.

## Ce qui est bien (à ne pas casser)
1. Le motif du cercle à liseré (hero, 404, bouton rond du pied) : signature cohérente d'une page à l'autre et à 320 px.
2. La carte : 60 plats exacts, filets pointillés, notes de portion ; bandes photo désormais d'ambiance, sans fausse association.
3. Horaires et coordonnées insécables et identiques partout, ponctuation française propre, pied de page sobre et lisible.
