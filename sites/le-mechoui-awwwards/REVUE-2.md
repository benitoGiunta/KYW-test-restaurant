# Revue awwwards · Le Méchoui · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site : un site nocturne bleu nuit, crème et orange où un filet vertical orange (la « broche », losange en pied) traverse chaque page, avec un rideau orange entre les pages et une carte de 59 plats découpée en sept « pièces » ; les corrections de la passe 1 sont tenues, il reste deux défauts mineurs dont un introduit par la révision.

Preuves : `QA-revue2.md` (captures `.shots-le-mechoui-awwwards-revue2/`, 3 planches lues : home, carte, 404 brute) ; dist du 17/12 21:00 postérieur à `src/` (`find -newer` vide) et captures de 21:07 postérieures au dist, donc réutilisées. Ajouts de cette passe, sur serveur propre port 4872 (PID 27467, arrêté par `kill` en fin de tâche) : script maison axe-core complet (node_modules), console, requêtes, débordement, noindex, mention, logo, h1, `lang`, nombre de `<footer>`, 5 pages (accueil, carte, à propos, réservation, vraie `404.html`) x 5 largeurs (1440, 1024, 768, 390, 320) = 25 cas ; recadrages x2 des h1 (1440 et 390) ; position du texte de l'index à 390 et 320 px ; menu mobile et Échap ; reduced-motion ; 15 liens internes ; LCP/CLS mobile sous CPU x4 + 4G en deux passes ; extraction du texte visible des pages et confrontation à `dossier.md` / `donnees.json`.

Mesures : build OK (QA, exit 0), 0 erreur console et 0 requête en échec (25 cas), 0 débordement (scrollWidth = fenêtre partout), 25/25 `noindex`, 25/25 mention « Maquette KYW… », 25/25 un seul logo KYW et un seul `h1`, `lang="fr"`, 0 lien interne mort (15), reduced-motion : 0 élément texte à opacité < 0,1, menu mobile ouvert (liens + « Fermer ») puis fermé par Échap, LCP mobile 2088 puis 2104 ms, CLS 0 (deux passes), 0 violation axe `aria-prohibited-attr`, 0 `landmark-no-duplicate-contentinfo`. Reste 1 violation axe (`region`, moderate) sur 3 pages (voir R2-01).

## Vérification de REVISION-1 (11 corrections annoncées)
| id | verdict | preuve |
|---|---|---|
| R1-01 accent « À propos » | confirmé | `rv…planche-h1-1440.png` et `-390` : « À » porte son accent ; « Réserver », « La carte » et le h1 de la 404 (accents « é », « è ») sont complets à 1440 et 390 px |
| R1-02 index mobile | confirmé | texte des 7 liens de l'index à x = 45 px à 390 et à 320 px (filet à x ≈ 21 px), plus de `style` en ligne (`getAttribute('style')` null) ; `home/m-03-scroll.png` : liste décalée et lisible. Note : REVISION annonce « x = 72 px », la mesure donne 45 px, sans conséquence |
| R1-03 « maison de quartier » | confirmé | texte visible de `/a-propos/` : plus qu'une étymologie et la phrase « cuisine marocaine, 100 % halal… » ; grep src + dist = 0 |
| R1-04 réservation par téléphone | confirmé | « Commandez en ligne via Takeaway.com… Le restaurant se joint au 0494 48 83 89… Aucune réservation de table en ligne n'est proposée à ce jour » ; `<title>` « Commander en ligne » ; grep « appelez la maison / Appelez avant / au téléphone » = 0 |
| R1-05 slogan faux | confirmé | accueil : « Ici, couscous, tajines et grillades à la carte. » ; « tout se pique sur la même broche » et « la broche fait le reste » absents. Reste « La pique, elle, est toujours en place » sur la 404 (R2-03) |
| R1-06 `aria-label` SplitText | confirmé | `#mashwi` sans `aria-label` ; axe : 0 `aria-prohibited-attr` sur 25 cas |
| R1-07 pied en `<div>` | confirmé mais voir R2-01 | `landmark-no-duplicate-contentinfo` à 0 ; la page n'a plus que `<footer class="kyw-footer">` en contentinfo (les 2 autres `<footer>` de l'accueil sont des signatures d'avis) ; en revanche le contenu du pied tombe hors de tout repère |
| R1-08 « À table » | confirmé | méta description et og:description de l'accueil : « À emporter ou livré, commande en ligne » ; grep « À table » = 0 |
| R1-09 légende de photo | confirmé | `m-04-scroll.png` : « Image illustrative (bandeau générique de la plateforme Takeaway.com), pas une photo du restaurant. » |
| R1-10 notes de coulisse | corrigé, avec un effet de bord (R2-02) | « Maquette KYW : cette page attend le récit… », « selon l'annuaire resto.be », « à confirmer » ont disparu du texte visible |
| R1-11 faute « du légumes » | confirmé | légende : « couscous, des légumes au mixed grill » ; grep « du légumes » = 0 |

Build, noindex, mention et logo : inchangés et présents (25/25).

## Findings

### F0 (bloquant)
Aucun.

### F1 (majeurs)
Aucun.

### F2 (mineurs)
- **R2-01 · Nouveau, introduit par R1-07 : axe `region` (moderate) sur à propos, réservation et 404** (15 nœuds sur 25 cas, 5 largeurs x 3 pages). Nœud : `<div class="piece__in cote-g">` du pied du site (`<div class="pied piece" data-layer="content">`, après `</main>`) : adresse « 17-18 / Avenue des Combattants », boutons « Appeler » et « Commander en ligne », liens « La carte · À propos · Réserver · Plan » sont maintenant hors de tout repère ARIA (relevé après défilement lent ; non relevé sur accueil et carte). Correction : donner au pied du site un repère distinct de contentinfo, par exemple `<aside class="pied piece" aria-label="Adresse et contact">` ou `<section aria-label="Adresse et contact">` ; ne pas toucher à `packages/kyw-footer`. Contrôle : axe complet sur les 5 pages à 0 violation.
- **R2-02 · Données « à confirmer » présentées comme acquises après suppression des notes** (`src/pages/reservation.astro:18` « Ligne fixe : 081 73 96 06. », `reservation.astro:27` « Terrasse et jardin. », et lien `tel:+3281739606` en pied). `dossier.md:92` : fixe « 081 73 96 06 (resto.be, Yelp) ; aucun sur le site (à confirmer) » ; `dossier.md:94` : « terrasse et jardin (à confirmer) » ; `donnees.json:18` « (à confirmer) ». `site.ts:25` porte pourtant `aConfirmer: true`, qui n'est plus rendu. R1-10 demandait de garder « à confirmer » sous forme discrète, pas de le retirer. Correction : afficher une marque discrète (« à confirmer », en petit, ou astérisque renvoyant à « données illustratives ») après le fixe et après « Terrasse et jardin », ou retirer « Terrasse et jardin » du texte de page.

### F3 (finition)
- **R1-12 (maintenu) · filet orange dans le texte** : 404 à 1440 px, le filet traverse « quitté » (`planche-h1-1440.png`, 4e capture) ; accueil hero et bloc orange idem (`home/planche.png`, d-01, d-02). C'est la signature, à placer sous le texte (z-index) ou hors des colonnes de titres.
- **R1-13 (maintenu) · crénage `-0,05em` des h1** : « r » et « o » soudés dans « À propos », « r » et « v » dans « Réserver » (`planche-h1-1440.png`, `letter-spacing: -12,36px` à 247 px). Passer à `-0,035em`.
- **R2-03 · « La pique, elle, est toujours en place »** (`src/pages/404.astro:11`, R1-14 non traité) : emploi impropre, écrire « La broche, elle, est toujours en place ».
- **R2-04 · Page « Réserver » sans réservation** : lien de nav et `h1` « Réserver » alors que la page dit qu'aucune réservation de table n'existe ; `<title>` « Commander en ligne » donc incohérent avec le h1. Renommer le h1 et le lien en « Commander » (ou garder « Réserver » et le dire), à décider par l'auteur.
- **R1-15 (maintenu) · répétitions** : bloc « Appeler le 0494… / Commander en ligne » deux fois sur la page réservation (WARN `audit.mjs`) ; « 59 plats » trois fois ; étymologie dite sur l'accueil et sur À propos.
- **R1-16 (maintenu) · avis tronqué sans marque** (`site.ts:38`) : « Très bon et généreusement servi. Viande d'agneau délicieuse. » est le début d'un avis plus long ; ajouter « […] » ou citer en entier.
- **R1-17 (maintenu) · mobile** : près de la moitié de la hauteur du hero est un aplat vide au-dessus du nom (`home/m-01-hero.png`) ; le chiffre « 2 à 25 € » (« 2 » géant, « à 25 € » petit) se lit mal. R1-18 (og:url de la 404) non revérifié.
- Faux positifs du QA à ne pas corriger : « 404 » de `shoot.mjs` (réponse brute de `serve.mjs`, 1 violation de contraste du pied KYW `#6b787d` sur `#fbfaf8` à 4,36 qui est celle de cette réponse brute, pas de `404.html`) ; `skipLinkFirst: false` (premier arrêt = « Aller au contenu ») ; WARN robots.txt / sitemap sous `base` ; 29 et 109 « à vérifier » de contraste d'axe (contrôle canvas passe 1 : 0 sous seuil, rien n'a changé dans les couleurs) ; survols sans changement h-03 (non bloquant).

## Ce qui est bien (à ne pas casser)
1. La carte : 59 plats aux prix identiques à `donnees.json` (passe 1), rubriques et fourchettes justes, note honnête sur les boissons alcoolisées, lisible à 390 px (`le-mechoui-item/planche.png`).
2. La signature (filet-broche à losange, bloc orange « mashwi », rideau orange de transition d-90) et la hiérarchie typographique : 0 débordement de 320 à 1440 px, LCP mobile 2,1 s, CLS 0.
3. Les textes réécrits en passe 1 sont désormais exacts et sobres (réservation = commande en ligne Takeaway.com, pas de promesse de table), mention illustrative, JSON-LD sans horaires inventés.

## Contrôle de passe 3 (pour le réviseur)
Rejouer : axe `region` à 0 sur à propos, réservation, 404 (1440 et 390, après défilement lent) ; « Ligne fixe » et « Terrasse et jardin » suivis d'une marque « à confirmer » ; `grep -n "La pique" src dist` = 0.
