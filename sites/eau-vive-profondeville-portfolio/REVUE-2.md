# Revue portfolio · L'Eau Vive (Profondeville) · passe 2
Verdict : A_CORRIGER (0 F0, 0 F1, 2 F2, 4 F3)

Lecture en une ligne de l'idée du site : salle sombre anthracite et brique, rideau entre les pages et chiffres monumentaux en serif fin pour une table étoilée sobre et théâtrale (inchangée depuis la passe 1).

Sources : `QA-revue2.md` (captures 09:12, postérieures au dist 09:04 ; aucun fichier de `src/` ou `public/` plus récent que le dist : réutilisées) + mesures propres sur serveur à moi (port 4851, PID noté puis tué) : 7 pages (dont `404.html` réelle) x 1440/768/390 px = 21 cas, axe-core complet de `node_modules` après défilement, console, requêtes, débordement (grilles et éléments de `main` hors fenêtre), balises, liens internes sur fichiers (133, 0 mort), JSON-LD, sitemap, Tab, burger, reduced-motion, LCP/CLS sous CPU x4 + 4G (2 passes), captures vues (pied 1440/1024/768, réservation 1440/390, menus 1440, histoire 390, burger 390).
Limites : la planche du QA (home, carte, 404 brute) n'a pas été rouverte, les 21 cas mesurés la couvrent ; les `incomplete` d'axe (`color-contrast`, 2 à 20 nœuds) sont ceux du QA et de la passe 1 (textes sur photo), non mesurés nœud par nœud.

## Vérification des corrections de REVISION-1 (6 annoncées)

| id | verdict | preuve |
|---|---|---|
| F1-1 Réserver décrit la source | **confirmé** | /reservation/ : « Réservez par téléphone au +32 81 41 11 51, par e-mail à resto@eau-vive.be ou en ligne depuis le site de la maison. », bouton « Réserver en ligne » (href https://www.eau-vive.be, inchangé), « Appeler le +32 81 41 11 51 » ; /privatisation/ : « Parlez-nous de votre projet : téléphone ou e-mail. » ; coordonnées exactes, procédure compatible avec `donnees.json` (« téléphone et e-mail aussi proposés », bouton Réserver sur le site) ; capture reservation-1440/390 propre. Reste une trace du même défaut sur la home, voir F2-2 |
| F1-2 Galerie non focusable | **confirmé** | `.galerie__bande` : `role=region`, `aria-label="Galerie de photos"`, `tabindex=0` ; axe `scrollable-region-focusable` : 0 à 1440, 768 et 390 ; à 390 px atteinte au 13e Tab, contour 2 px visible (rgb 232,165,149), flèche droite fait défiler (scrollLeft 16) |
| F2-1 « midi et soir » | **confirmé** | grep sur les 7 pages du `dist/` : 0 occurrence ; /menu/ : « 3 services, le midi en semaine » gardé pour le lunch seulement, menus 4 et 6 services sans créneau ; prix 100/150/200 € inchangés |
| F2-2 Routes inversées | **confirmé** | nav : La carte => /carte/ (h1 « La carte », `<title>` « La carte \| L'Eau Vive »), Les menus => /menu/ (« Les menus ») ; sitemap : /, /carte/, /histoire/, /menu/, /privatisation/, /reservation/ ; 133 liens internes du `dist/`, 0 mort ; canonical et JSON-LD cohérents |
| F2-3 Colonne Services étroite | **partiel** | corrigé à 1440 (colonne 368 px, plus longue valeur 3 lignes, capture pied-1440 propre) et acceptable à 1280. Non corrigé sous 1024 px : voir F2-1 ci-dessous. La révision n'avait mesuré que ≥ 900 px à 1440 |
| F2-4 contentinfo dupliqué | **confirmé** | un seul `<footer>` par page (7 pages x 3 largeurs), `<section aria-label="Coordonnées et horaires">` pour le pied du site ; axe : plus de `landmark-no-duplicate-contentinfo` ni de `region` ; un seul logo `kyw-signature` et mention « Maquette KYW, certaines données sont illustratives » sur chaque page |

Aucune régression introduite par la révision : 0 erreur console, 0 requête en échec, 0 débordement (scrollWidth et éléments hors fenêtre) sur 21 cas ; un seul h1, `lang="fr"`, `noindex, nofollow` (conforme au prompt de variante), burger fonctionnel à 390 px (4 liens visibles + Réserver), reduced-motion : 0 texte caché ; LCP mobile CPU x4 + 4G : accueil 1,28 s (2 passes), /menu/ 2,2 s (2 passes, sous 2,5 s), CLS 0.

Scores /10
- Design 7,5 : identité tenue (rideau, chiffres, photos), hauts de page encore à moitié vides à 1440 (reservation-1440, menu-1440) ; pied de page à 768 px dégradé.
- Usabilité 7,5 : page Réserver désormais utilisable (téléphone, e-mail, en ligne), galerie atteignable au clavier, routes cohérentes ; le pied de page à 768 px se chevauche.
- Créativité 7 : inchangé, signature rideau stable ; gabarit velours peu personnalisé.
- Contenu 7,5 : plus de note de méthode sur /reservation/ et /privatisation/, plus de créneau inventé ; reste une mention de provenance sur la home (F2-2) et la citation non attribuée (F3).
- Technique 8,5 : axe complet à 0 sauf le filigrane « 35 » de /histoire/ (3 largeurs), console 0, perf bonne, structure propre (un `<footer>`, landmarks).

## Findings (triés par gravité)

**F2-1 · Pied de page : le texte des services chevauche la colonne Pages à 768 px, colonnes très étroites à 1024 px** (`src/styles/base.css`, règle du pied sous 900 px ; capture `pied-768`, `pied-1024`)
Preuve : à 768 px la grille du pied a 3 colonnes de 219 px et les valeurs d'horaires (`dd`) ne mesurent que 74 px : « du jeudi au lundi, 19:00 à 21:00 » sur 4 lignes et se superpose à « La carte » (« du jeudi au » écrase « La carte »), « jeudi, vendredi, dimanche et lundi, 12:00 à 14:00 » sur 6 lignes, « Fermeture annuelle… » sur 5 lignes, « vendredi, » touche « Salon et table d'hôtes » ; à 1024 px les mêmes lignes passent sur 4 à 5 lignes (122 px). La correction F2-3 n'a traité que ≥ 900 px à 1440. 390 px est correct (une colonne).
Correction : empiler libellé et valeur (`dt` au-dessus de `dd`, pleine largeur de la colonne) sous 1100 px, ou donner à la colonne Services deux colonnes de grille (`grid-column: span 2`) à 768 px ; vérifier 768, 820, 1024 sans chevauchement.

**F2-2 · Mention de provenance restée sur la home : « Membre (logo du site de la maison) »** (`src/data/site.ts:157`, rendu dans `.guides__detail` sur l'accueil, section guides/labels)
Preuve : même défaut que F1-1 (le texte décrit la source de la donnée, pas le restaurant) ; `grep "site de la maison"` : 5 occurrences en source, dont ce détail visible. L'appartenance aux Grandes Tables du Monde est prouvée par le logo du site client, mais le visiteur lit une note de méthode.
Correction : `detail: 'Membre'` (ou « Membre de l'association »), garder la preuve dans un commentaire du fichier de données.

**F3-1 · Filigrane « 35 » de /histoire/ toujours à 1,2:1** (`components/HeroPage.astro:9`, F3-1 de la passe 1, non traité par consigne)
Preuve : axe `color-contrast` serious sur 1 nœud à 1440, 768 et 390 px (seule violation axe restante du site) ; à 390 px le « 35 » passe sous l'en-tête et l'eyebrow « Anne et Pierre Résimont » (capture histoire-390). Correction : `inert`/pseudo-élément pour sortir le filigrane de l'arbre d'accessibilité, le descendre sous le titre à 390 px.

**F3-2 · Apostrophes mêlées** (F3-3 passe 1, non traité) : accueil 12 `'` droites contre 2 `’` dans le texte visible, /histoire/ 8 contre 0 « L'Eau Vive … » puis « d’hôtes ». Normaliser en `’` dans `site.ts` et les pages.

**F3-3 · Citation de L'Avenir toujours présentée en ligne de maison** (`/histoire/` : « Le goût, le goût et encore le goût » en puce sans guillemets ni attribution ; passe 1 F3-4). Mettre des guillemets « » et la source.

**F3-4 · Détails restants** : /reservation/ liste toujours les jours à partir de jeudi ; « Réserver en ligne » renvoie à la page d'accueil du site client (outil exact inconnu, acceptable, à ajuster si le client précise) ; « le site de la maison » désigne dans le texte de la maquette le site que la maquette remplace, formulation à neutraliser (« sur eau-vive.be »).

## Ce qui est bien (à ne pas casser)
1. Le rideau, les chiffres brique et le thème anthracite : cohérents sur 7 pages, stables en reduced-motion, CLS 0.
2. La carte (14 lignes) et les 3 menus aux prix exacts, sans créneau inventé, avec la mention « à confirmer » honnête sur la seule ligne douteuse.
3. La page Réserver : trois moyens clairs (en ligne, appel, e-mail), horaires lisibles, fonctionne à 390 px ; l'ossature technique (un h1, un `<footer>`, JSON-LD avec 9 plages d'horaires, 0 lien mort).
