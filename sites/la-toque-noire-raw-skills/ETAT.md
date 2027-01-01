# ETAT · la-toque-noire-raw-skills · fin de phase 2 (construction-2, 01/01/2027)

## Fait en phase 1 (rappel)
Direction « la toque posée sur son liseré », DESIGN.md, PLAN-SECTIONS.md, logo vectorisé, 4 pages + 404, données normalisées, R19 (`verifier-livraison.mjs`). Détail : historique git (commit 2daa8a705).

## Fait en phase 2
- Skills Emil Kowalski (emil-design-eng, improve-animations, choreograph, fix-layout-shift @ 3ee2f06) copiées dans `~/.claude/skills/` ; courbes `--ease-out` / `--ease-in-out` et durées reprises de emil-design-eng (survols et pressions < 300 ms).
- **Séquence d'entrée** (CSS, sans JS) : le liseré se trace depuis le mot (0 ms), le h1 monte (0 à 700 ms), la toque se pose en pivotant (120 ms), le chapeau puis les actions montent (250 et 350 ms), le paraphe s'écrit (400 ms). Même principe sur les ouvertures intérieures (liseré + paraphe, toque de la maison).
- **Révélation au défilement liée à l'objet** : chaque liseré de section et du pied trace ses deux filets vert et rouge depuis le mot (`animation-timeline: view()`, variable enregistrée `--trace`, repos = tracé complet) ; la toque du plan (infos) se pose en entrant.
- **Interaction signature** (carte) : filtre « Une envie, un ingrédient » (Toute la carte, Truffe 8, Scampis 6, Burrata 6, Gorgonzola 3, Ricotta 5) ; la toque se pose sur l'ingrédient choisi, la carte ne garde que ses lignes, ouvre les familles concernées, masque les autres (index compris) et annonce le résultat (`aria-live`). Filtre masqué sans JS (`hidden`).
- **Transition de page à élément partagé** : `@view-transition` + `view-transition-name: titre` sur chaque h1 (550 ms, ease-in-out) ; l'ancien titre s'efface en 160 ms avant que le nouveau n'apparaisse (200 ms) : aucune superposition (vérifié image par image au ralenti ×0,1). En-tête nommé (`entete`) : il ne clignote pas. Entrée du h1 annulée quand la page arrive par une transition (`pagereveal` → `html.vt`).
- **Survols** : logo d'en-tête et de pied (la toque se soulève et rougit : transform + fill), boutons (forme + fond, pression `scale .97`), filtres (forme + déplacement), barre mobile (soulignement + couleur) ; liens existants déjà à 2 propriétés ou plus. Pied KYW intact.
- **États** : index de carte qui suit la lecture (`aria-current="location"`, bande ramenée sur la famille en cours), famille ouverte au clic sur l'index ou par l'ancre d'arrivée, ouverture des familles en hauteur réelle (`::details-content`, `interpolate-size`), `[hidden]` forcé.
- **Mobile (R16, R17)** : restaurant de commande (Takeaway) → barre collante « Réserver | Commander » sous 640 px, repliée tant qu'un bouton principal de la page est à l'écran (un seul CTA par écran) ; CTA d'en-tête retiré sous 640 px, navigation sur une ligne. À 390×844 : toque, h1 (270-471) et CTA (636-688) dans le premier écran ; `scrollWidth` = 390 sur les 5 pages.
- **Héros 1440 recomposé** : la toque se pose sur le paraphe à droite du titre, comme dans le logo (tailles en em du titre, `.scene__titrage`), sans recouvrir le texte noir ; CTA dans le premier écran 1440×900 (bas à 897 px, serré). viewBox de la toque recadré sur la toque seule (`160 0 98 116`, l'éclat de paraphe exclu) ; tailles de la toque ajustées (maison, plan, filtre).
- **Reduced motion** : aucune animation (`getAnimations()` = 0), transitions à 0 s, pas de `@view-transition`, pas de défilement doux. Aucune boucle infinie.
- Italique Bodoni préchargée sur l'accueil (le h1 l'utilise : moins de décalage au chargement).
- Build OK (`scripts/q.sh ltn-build node scripts/build-site.mjs sites/la-toque-noire-raw-skills`), `verifier-livraison.mjs` OK (polices 55 Ko), 0 erreur console, hauteur mobile de la carte 5 748 px (< 6 000).

## Reste (phase 3)
- R3 à 1440 sur les pages intérieures : l'ouverture de la carte (et celle d'infos) laisse la moitié droite vide au premier écran ; à composer (toque ou index en colonne).
- CTA de l'accueil à 897 px sur 900 : gagner 30 à 40 px si la revue le juge trop serré (marge du chapeau, interlignage du h1).
- Mobile : la toque au-dessus du titre laisse un vide à gauche ; envisager de la poser sur le paraphe aussi en 390.
- `CONTROLE.md` (tableau R1 à R22 avec preuves) et relecture R20 sur les captures de l'agent « captures ».
- `pnpm index` à la clôture du site.

## Décisions et hypothèses
- Phase 1 inchangée (photos, horaires, réservation, histoire, vins) : voir le commit de phase 1.
- Barre mobile : « Commander » renvoie vers la page Takeaway (`site_actuel` de donnees.json), signalée comme lien externe.
- Ingrédients du filtre tirés des mots les plus fréquents de la carte ; les comptes sont calculés au build.
- Sans JS : barre mobile toujours visible, filtre absent, familles en `<details>` natifs.
