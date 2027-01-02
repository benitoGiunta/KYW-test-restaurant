# Revue raw-skills · Le Grill des amiS · passe 2

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site : le losange du monogramme GS taille les photos, l'échiquier et les repères, sur fond charbon, crème et rouge, pour raconter la viande découpée sur place puis passée à la braise.

## Scores /10
- Design : 7,5. Système losange tenu sur les 5 pages, faux plan retiré (planches QA, captures maison et infos à 1440 et 390 px).
- Usabilité : 8. 11 liens d'index sur 11 et 5 liens d'accueil sur 5 arrivent sur leur cible à 1440 et 390 px ; restent des détails (F3).
- Créativité : 7. L'échiquier de losanges et la taille ouverte sont propres au lieu.
- Contenu : 8. Les textes corrigés sont factuels ; un titre inexact (F2-1) et l'adresse répétée sur les infos.
- Technique : 9. 0 erreur console, 24 URL internes sur 24 en 200, 0 violation axe (accueil, carte, maison, infos, 404 du site, 1440 et 390 px), CLS 0 et LCP 864 à 960 ms à 390 px (CPU x4, réseau ralenti).

## Vérification de REVISION-1
Captures QA (`QA-revue2.md`) complétées par un script Playwright ciblé (maison, infos, 404 du site, ancres, recherche, losanges).

| Finding | État | Mesure |
|---|---|---|
| F0-1 ancres de la carte | tenu | les 11 liens d’index à top=146 (1440) et 157 (390) ; 4 liens d’accueil à 146 (1440) |
| F1-1 famille repliée sur mobile | tenu | les 4 liens de l'accueil donnent une famille ouverte à 157 ; `#vedette` à 96 |
| F1-2 « tartare » | tenu | état vide : « hampe », « onglet » ou « cocktail » ; « onglet » donne 1 ligne |
| F1-3 fautes | tenu | « du Grill », « de la sélection et de la découpe », « appelez avant de venir » |
| F1-4 affirmations | tenu | « Fait ici », « Par téléphone : » |
| F1-5 notes de recherche | tenu | deux phrases écrites pour le visiteur sur l'accueil |
| F2-1 photos attribuées à des plats | tenu | sélection en texte seul, photo 02 en ouverture uniquement |
| F2-2 « boeuf » | tenu | « boeuf », « bœuf », « BŒUF » : 6 lignes |
| F2-3 faux plan | tenu | absent des captures infos |
| F2-4 fente sous l'en-tête | tenu | en-tête/index : 93,4/93 (390), 136,4/136 (320), 82,8/82 (1440) |
| F2-5 titres et losanges | tenu sauf à 320 px | texte dans le losange de 340 à 1440 px ; à 320 px un mot est coupé (F2-2) |
| F2-6 titres de remplissage | tenu, avec une inexactitude | voir F2-1 |

## Findings

Chemins relatifs à `src/`. Aucun F0 ni F1.

### F2 (mineur)
**F2-1. « Trois plats de la carte » contient un cocktail.** `pages/carte.astro:7` et `:27`. La troisième entrée est « Le Pornstar Martini » (`grill-des-amis-item/d-02-scroll`, `m-03-scroll`). Correction : remplacer par une grillade (La Hampe de bœuf) ou titrer « Trois choix à la carte ».

**F2-2. À 320 px, « L'Entrecôte » est coupé en « L'ENTRECÔT / E ».** `styles/global.css:119` et `:125`, accueil, échiquier. Le h3 mesure 67 px et le mot occupe 2 lignes (`REVISION-1.md` annonçait un dépassement de 1 px). Correction testée : `@media (max-width: 359px) { .echiquier li h3 { max-width: none; } }` donne 78 px et le mot sur 1 ligne.

### F3 (finition)
- **F3-1.** Bureau, carte en deux colonnes : après un clic sur « Les grillades au feu de bois », l'index marque « À partager (grillades) » (`pages/carte.astro:95`, ancien F3-5).
- **F3-2.** Recherche active puis clic sur une famille masquée (« onglet » puis « Cocktails ») : rien ne se passe. Vider le filtre au clic sur l'index.
- **F3-3.** Accueil mobile : « 18 h– / 21 h 30 » coupé au milieu de la plage (`m-06-scroll`, ancien F3-3).
- **F3-4.** « G · S » isolé en bas du héros (`pages/index.astro`, `d-01-hero`, ancien F3-1).
- **F3-5.** À 320 px, l'en-tête passe sur trois rangées (136 px sur 640, ancien F3-4).
- **F3-6.** Infos : H1 coupé « Rue Saint- / Joseph, 10 » à 1440 et 390 px (ancien F3-6) ; l'adresse revient quatre fois sur la page (H1, bloc Adresse, section Accès, pied).
- **F3-7.** Maison à 1440 px : le tréma de « Gaëtan » touche la ligne du dessus (interligne du H1 trop serré).
- **F3-8.** Survol du CTA « Réserver une table » presque imperceptible : seul le biseau change (`styles/global.css:287`, ancien F3-2).

## Hors périmètre et à confirmer
- La violation axe « color-contrast » de `QA-revue2.md` vient de la 404 racine de `dist/` (liste des maquettes), pas de la 404 du site, qui n'a aucune violation.
- Avec le client : menu à 59 € du « jeudredi » (omis), identité des personnes sur la photo « Chez Elise et Gaëtan », horaires des mardi, mercredi et dimanche.
- Non revérifié en passe 2 : parcours clavier de la maison et des infos.

## Ce qui est bien
1. La navigation de la carte : ancres justes, famille ouverte à l'arrivée, recherche tolérante à « œ ».
2. Le système losange, des photos aux repères, sans débordement horizontal.
3. La tenue technique et les mentions : « Maquette KYW », un logo KYW et `noindex` sur les 5 pages, JSON-LD `Restaurant` avec adresse et horaires.
