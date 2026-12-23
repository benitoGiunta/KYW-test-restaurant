# ETAT : d07 « Quel symptôme ? »

## Phase 1 (structure et contenu) : faite
- `DESIGN.md` écrit. Cahier : `data/portfolio-installation-electrique/directions.json` (id d07).
- 18 pages : accueil, 6 fiches `/symptome/<slug>/`, dépannage, parlophonie, services, réalisations, tarifs, devis, questions, garanties, zone, conformité, 404.
- Données : `src/data/site.ts` (export `symptomes`, consignes d'exemple marquées à l'écran ; helpers `horairesCourts`, `telAffiche`, `prixDepannage`).
- Signature : titre bicolore (`Titre.astro`, chaque page), sélecteur radio en CSS pur (`index.astro`, `:has`), rail des six symptômes (`Rail.astro`, pages intérieures), onglet vertical et barre basse (`Onglet.astro`).
- Polices dans `public/fonts/` ; variantes d'images 640/960 (`Photo.astro`).
- Build OK (`scripts/q.sh d07-build node scripts/build-site.mjs gabarits/installation-electrique-d07`). Contrôle statique de `dist/` : liens et ancres valides, un h1 par page, mention KYW et noindex partout, aucun tiret cadratin.

## Phase 2 (signature, art direction, mouvement) : faite (23/12/2026)
- Titre en deux temps, CSS seul (`Titre.astro` + `base.css`) : ligne blanche peinte d'emblée ; ligne orange d'abord gris clair, puis copie décorative `::after` (`content: attr(data-t) / ''`) qui s'allume de gauche à droite par `clip-path` (0,9 s, après 0,35 s). Le texte réel reste dans le h1, aucun data-intro/data-reveal, aucun hidden. Vérifié aligné à 1440 et 390.
- Fiche qui glisse en 250 ms par `@starting-style` (vers le bas en mobile, depuis la gauche ≥ 1000 px), rubriques décalées de 40 ms ; sortie instantanée. Bureau : au premier choix, les six boutons glissent vers leur case 2 × 3 (FLIP WAAPI 250 ms, script de `index.astro`, ≥ 1000 px).
- États par rôle (hover sous `@media (hover: hover)`, mêmes états au `:focus-visible`) : Appel = remplissage blanc depuis la gauche (`::before` scaleX) ; symptômes (boutons et rail) = fond gris + filet orange 4 px à gauche + flèche qui avance (↓ sur le choisi en mobile) ; navigation = filet orange tracé depuis la gauche ; liens = soulignement qui s'épaissit ; onglet = sort de 8 px ; `:active` scale 0,97.
- Accordéon : signe + qui tourne en ×, dépliage en hauteur (`::details-content` + `interpolate-size`).
- Listes révélées en douceur à l'entrée dans l'écran (`motion/setup.ts`, jamais celles déjà visibles ni dans un `[data-reveal]`), transition de page : panneau nuit bordé d'orange, 0,4 s par sens.
- Repos : aucun mouvement (décision : le calme de quelqu'un qui sait quoi faire). Pas de préchargeur.
- Reduced motion : titre d'emblée bicolore (pas de `::after`), fiche sans glissement, accordéon direct, aucune révélation.
- Favicon (point d'interrogation orange sur nuit) et `og.jpg` (titre bicolore + six boutons, polices réelles) composés.
- Contrôles : build OK ; 0 erreur console ; `scrollWidth` = 0 et aucun élément hors écran à 1440 et 390 (accueil) ; aucun élément resté caché après défilement sur accueil, zone, tarifs, questions, conformité, réalisations (1440 et 390). Planche à deux avec l'étalon lupinelights : composition typographique tenue (I7, aucune photo au premier écran, voulu par le cahier).

## Phase 3 (QA) : faite (23/12/2026)
CLS mobile, onglet, accent du mot géant, cédille du titre corrigés ; apercu.png, FICHE.md, RAPPORT.md écrits. Rien de commité.

## Reste (historique de phase 2, traité sauf commit)
Phase 3 (sonnet)
- QA navigateur complète (agent captures), `apercu.png`, `FICHE.md`, `RAPPORT.md`, commit (rien n'est commité).
- Point à surveiller : à 1440 le haut droit du premier écran reste vide au-dessus de l'appel (choix de composition assumé) ; le FLIP ne s'applique qu'au premier choix (les choix suivants ne déplacent rien).

## Pièges
- Le sélecteur dépend de l'ordre DOM `input + label + section.fiche` : ne rien intercaler.
- `--lane` (onglet) et `--bar` (barre basse) réservent leur place par le padding du body.
- Le titre deux temps exige `data-t` identique au texte orange (Titre.astro le pose) ; toute retouche de `text-wrap` ou de padding du span doit rester commune au span et à son `::after`.
- og.jpg : une page `setContent` ne charge pas de police en `file://` ; passer les woff2 en data URL.
## À confirmer par le client
Consignes par symptôme ; certifications ; droits photos. Plages d'urgence et frais de déplacement inconnus : non affichés.
