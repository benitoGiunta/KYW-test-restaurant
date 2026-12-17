# ETAT : le-myconos, portfolio, phase 3 sur 3 (17/12/2026)
Phase 3 faite : QA lue, nav mobile corrigée (5 liens visibles 320 à 390), build OK, RAPPORT.md écrit. Reste : UTILISATION.md (session mère), contraste footer KYW sur la 404 (paquet), retrait de l'annonce après le 01/01/2027.

# ETAT : le-myconos, portfolio, phase 2 sur 3 (17/12/2026)

## Phase 2 : fait
- **Signature du hero « Le soleil de Grèce »** : disque paille + 2 anneaux de rayons au trait derrière le titre (`.hero__soleil`, dans `.hero__inner`, centré sur le h1). Se lève à l'intro (`soleil()` dans `src/motion/setup.ts`, animation du `svg` enfant, jamais de l'élément positionné par `translate`), anneaux en rotation CSS lente (80 s / 120 s inverse). Reduced-motion : statique, tout visible.
- Favicon refait : fond marine, M blanc, anneau pointillé paille.
- Carte : survol d'un plat (décalage de 4 px à rebond, prix et pointillés colorés).
- Marquee d'état : testé à horloge simulée (mercredi fermé, jeudi soir seul, après 22h : « Fermé pour ce soir, prochain service demain/jeudi à … »). Libellé corrigé (avant : « Fermé aujourd'hui » même après un service).
- Mobile : cibles tactiles 44 px au doigt (nav du bas et marque, `@media (pointer: coarse)`), `scrollWidth` = largeur à 1440, 390, 360 et 320 sur les 5 pages, aucun objet du hero sur le titre ni sur les boutons.
- Vérifié en navigateur : aucune erreur console, table (glisser = inertie, flèches = 16 px) identique en reduced-motion, clics réels sur les 5 liens d'en-tête de chaque page (5/5), pied avec mention Maquette KYW et logo KYW visibles en bas de page sur les 5 pages.
- Build OK (`dist/le-myconos/portfolio/`, 6 pages). Serveur de test arrêté (PID noté puis tué).

## Reste (phase 3, après l'agent « captures »)
- Lire `QA-<étape>.md` des captures ; contraste du slogan bleu sur le disque paille (mesuré par calcul : bleu #1d4f91 sur paille #f1cf6b ~ 5:1, à confirmer par axe).
- Les anneaux pointillés passent derrière le slogan et l'adresse (opacité 0,38) : à juger sur capture, réduire encore si gêne.
- Photos de plats libres illustratives (aucune au dossier) : à décider ; sloplint, audit, RAPPORT.md ; `gabarits/UTILISATION.md` (protégé) : ligne « guinguette | le-myconos » à ajouter par la session mère.
- Header : fond transparent sur la partie droite et gauche quand une carte passe dessous (comportement du gabarit, non touché).

## Pièges
- Un `gsap.to(y)` sur un élément qui porte `translate: -50% -50%` en CSS le décale (GSAP intègre `translate`) : animer un enfant.
- Un script de clics sur 5 liens x 5 pages dépasse 120 s : tâche de fond.

# Phase 1 (rappel)
## Fait
- Gabarit guinguette copié et adapté ; DESIGN.md (matrice, décisions) ; `src/data/site.ts` + `carte.json` (carte réelle de mai 2026, 11 catégories, tirée de donnees.json par jq).
- 6 pages : accueil, carte, histoire (la maison), terrasse (terrasse et groupes), reservation, 404 ; page emporter supprimée (menu et sitemap suivent).
- 8 photos du dossier en WebP (`public/photos/` et `s/` 640 carré), horodatages 2005 recadrés (bas 14 %), og.jpg depuis la façade.
- Build OK : `dist/le-myconos/portfolio/` (6 pages), noindex, mention Maquette KYW, KywFooter.

## Phase 1 : reste à l'époque (traité en phase 2 sauf mention ci-dessus)
- Motion/QA navigateur non faits : vérifier hero 1440/390 (objets, titre « Le soleil de Grèce »), table (8 tirages en 2 rangées), carte accueil, loader brochette, contraste du texte sur ciel `#7fb4e8`, `scrollWidth` 320/360/390, états ouvert/fermé (mercredi fermé, jeudi soir seul).
- Favicon encore celui du gabarit (public/favicon.svg) : à refaire en bleu (M).
- Photos de plats libres illustratives (aucune au dossier) : à décider.
- Sloplint, audit, RAPPORT.md.

## Décisions et hypothèses
- Adresse : 8 rue de la Halle (site et menus), pas 12-14 (siège BCE).
- Téléphone seul : pas de bouton de réservation en ligne, pas d'e-mail (inconnu, jamais affiché).
- Slogan « mézès, grillades et nappes bleues, rue de la Halle » = copy proposée, `placeholder: true` (pastille « exemple »). Titre du hero tiré de l'extrait de presse.
- Photos 04 (serveur) et 07 (convives identifiables) non utilisées.
- Takis, Vangelis, Alexandra : source L'Avenir (janvier 2016), « à confirmer » au dossier (1986 : mois incertain). Aucune date relative ni nombre d'années affichés.
- Avis : sources limitées à la plateforme, pas de pseudonymes, pas de note.
- Annonce de fermeture (23-25, 30-31/12 et 1/01/2027) en dur dans `site.annonce` : à retirer après le 1er janvier 2027.
- Horaires du pied de page du site actuel (« 18h à 23h » sans jour) ignorés, comme au dossier.
- Titre d'objets : le gabarit garde les classes `corail`/`canard` (couleurs bleu ciel / marine).
- `gabarits/UTILISATION.md` non mis à jour (gabarits/ protégé) : ajouter « guinguette | le-myconos ».
- Sections « terrasse : places, saison, horaires » volontairement absentes (inconnues).
