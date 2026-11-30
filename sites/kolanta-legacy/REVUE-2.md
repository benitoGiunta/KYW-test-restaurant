# Revue legacy · Ko Lanta · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : fiche éditoriale crème, photos du client en grand, serif sur sans, téléphone comme seul outil de réservation et carte de 56 plats en deux colonnes ; inchangé depuis la passe 1, sobre et propre.

Base : `QA-revue2.md` et `.shots` absents (l'agent captures n'a pas livré). `dist/kolanta/legacy/` (21:54) est postérieur à REVISION-1 (21:49) et à tout fichier de `src/` et `public/` (`find -newer` vide) : mesuré tel quel, sans rebuild. Script maison unique (Playwright, axe-core complet de node_modules sans filtre, défilement par 300 px, console, requêtes, débordement, cibles < 24 px, balises) sur 5 pages (accueil, carte, galerie, contact, 404.html réel) × 1440 et 390 px ; captures et planches dans `.shots-r2/` (`pl-A`, `pl-B`, `pl-C`, lues toutes les trois).

Mesures : 0 erreur console, 0 requête en échec ou statut >= 400, 0 débordement (sw = iw partout), 0 image cassée, 0 image sans alt ; axe complet : 0 violation, de tout niveau, sur les 10 cas (la modérée `landmark-no-duplicate-contentinfo` de la passe 1 a disparu) ; 0 cible < 24 px ; 73 liens et sources internes du dist résolus, 0 mort ; 1 h1, lang fr, noindex, description, mention « Maquette KYW, certaines données sont illustratives » et 1 logo kyw-footer sur chaque page ; JSON-LD Restaurant (adresse, horaires, sameAs) ; canonical et og:image présents ; 0 tiret cadratin, 0 apostrophe droite, 0 « Boeuf » visible (« Bœuf », « Bœufs »), ponctuation française correcte.

## Vérification des corrections de REVISION-1
| id | annoncé | constat | preuve |
|---|---|---|---|
| F1-1 | corrigé | CONFIRMÉ | contact 1440 px : dd = 405 px (7 sur 7), dl 640 px à x = 64, `.book__tel` à x = 64 (aligné) ; 390 px : dd 228 px, dl 358 px, sw = 390 ; `pl-A` (adresse sur 2 lignes, plus de colonne écrasée) |
| F2-1 | corrigé | CONFIRMÉ | `footer` = 1 par page ; axe 0 violation |
| F2-2 | corrigé | CONFIRMÉ | 0 cible < 24 px à 390 px sur 5 pages (`pl-B`, « Accès et contact » lisible sous le crédit) |
| F2-3 | corrigé | CONFIRMÉ | texte accueil : « Tom Kha, pad thaï, canard, bœuf, scampi et une rubrique végétarienne », piment, menus 38,90 et 49,90 € : tous présents dans `donnees.json` (menus l.451, riz et prix dossier.md l.47-49) ; plus de « authentiques » ni « touche contemporaine » |
| F2-4 | corrigé | CONFIRMÉ | contact : « Thaïlandaise, asiatique, options végétariennes » (la carte a bien une rubrique végétarienne) |
| F3-1 | corrigé | CONFIRMÉ | « Bœufs » dans index et titre de la carte |
| F3-2 | corrigé (accueil) | CONFIRMÉ, et aussi contact | « centre médical » : 1 occurrence sur l'accueil, 1 sur contact, 0 ailleurs |
| F3-3 à F3-7 | non traités | CONFIRMÉ non traités | voir restes ci-dessous |

## Findings
### F0, F1, F2
Aucun.

### F3 (finition, restes et observations nouvelles)
- **F3-3 (reste)** Titre « Un voyage où l'Orient s'invite dans l'assiette. » : cliché repris du site d'origine, sans plat de la maison (index.astro, `pl-A`).
- **F3-4 (reste)** `sitemap-index.xml` et `sitemap-0.xml` (200) alors que toutes les pages sont en noindex.
- **F3-5 (reste)** Photo « salle » de l'accueil : voitures et parking visibles par la baie (`pl-A`, bandeau pleine largeur) ; `ronde` ou `banquette` conviendraient mieux.
- **F3-6 (reste)** Hero mobile : le recadrage n'affiche que les tranches d'orange (`pl-B`, 2e colonne) ; ajuster `object-position` pour montrer l'assiette entière.
- **F3-7 (reste, non mesuré ici)** police livrée en .ttf (constat de la passe 1, non revérifié).
- **F3-8 (nouveau)** Incohérence de formulation : l'accueil dit « signalés d'un piment », la carte dit « un ou deux piments » et 6 plats portent 2 piments (carte.json). Écrire « d'un ou deux piments » sur l'accueil.
- **F3-9 (nouveau)** Sur l'accueil, l'adresse revient trois fois (bloc « Ouvert tous les jours », « Réserver une table », pied de site) et le téléphone quatre ; sur contact, adresse et horaires sont répétés par le pied (`pl-A`). Acceptable pour un site d'un restaurant, à alléger si le temps le permet.
- **F3-10 (nouveau)** Accroche du héros « Currys, soupes et pad thaï, servis avec du riz blanc » : le dossier dit que *tous les plats* sont servis avec du riz ; la formulation restreint à tort aux trois familles. Non faux, mais à aligner sur la page carte.
- Non retenu : sur la capture fullPage de 404.html, l'en-tête fixe chevauche le titre ; artefact de capture (mesure sans défilement : en-tête bas à 73 px, h1 à 169 px à 1440, 65 / 129 px à 390).

## Ce qui est bien (à ne pas casser)
1. Page contact corrigée : colonne de faits lisible, téléphone aligné, deux photos de façade avec légendes justes (`pl-A`, `pl-B`).
2. Carte et accueil : 56 plats, deux menus aux prix exacts, horaires avec jour courant, toutes données conformes à `donnees.json` ; 0 invention.
3. Technique : 0 violation axe, 0 débordement, 0 lien mort, mobile en burger sans accroc, 404.html dédiée et conforme.
