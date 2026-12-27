# ETAT · champs-elysees-raw-skills · fin de phase 2 (27/12/2026)

## Fait (phase 1)
- Skills du harnais et socle D installés au niveau utilisateur ; `DIRECTION.md`, `DESIGN.md`, `PLAN-SECTIONS.md`.
- 5 pages (accueil, carte, maison, infos, 404 de marque), données importées de `donnees.json` (`src/data/site.ts`).
- og 1200 × 630, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, noindex, pied du restaurant + `@kyw/footer`.

## Fait (phase 2)
- **Mouvement (R10)**, Emil Kowalski (emil-design-eng, choreograph) : `src/styles/motion.css` + `src/scripts/vivant.ts`.
  - Entrée de l'accueil : médaillon central qui s'ouvre (lead), titre, médaillons latéraux, texte et action, décalages décroissants ; pages intérieures : médaillon de tête + titre. Pas d'entrée quand on arrive par transition de page (`pagereveal` → `html.vt`).
  - Révélation au défilement liée à l'objet : la photo s'ouvre dans son cadre mouluré (clip-path en stade sur `picture`, `img` de 1,12 à 1) ; la frise se déplie du centre. Une fois, par IntersectionObserver sur le cadre (un élément rogné par clip-path n'intersecte pas : observer le cadre ou le parent).
  - Signature : l'index collant de la carte s'allume comme la frise au fil de la lecture (rubrique en cours en forêt plein, rubriques lues en vert médaillon, défilement horizontal de l'index vers la rubrique en cours) ; un clic sur l'index ouvre la rubrique.
  - Transition de page entre documents (`@view-transition { navigation: auto }`, sans ClientRouter) : élément partagé `medaillon-tete` (560 ms, ease-in-out), racine sortie 200 ms puis entrée 420 ms décalée, en-tête stable.
  - Survols : au moins 2 propriétés dont une de forme sur tous les liens (nav : anneau médaillon ; `.lien` : barre médaillon qui monte ; logo : inclinaison ; set : rayon + lift ; liens texte et pied : épaisseur + décalage du soulignement). Pied KYW intact.
  - Reduced motion : `html.motion` absent (aucun état de départ), `@view-transition` sous `prefers-reduced-motion: no-preference`, règle globale qui coupe animations et transitions. Aucune boucle infinie.
- **Carte (R11)** : filtre « Chercher sur la carte » (amélioration progressive, `hidden` sans JS) : sans accent ni casse, rubrique entière si le mot est dans son titre, état « aucune ligne », compteur `aria-live`, retour à l'état d'ouverture d'origine quand on vide.
- **R16** : bouton d'en-tête en contour (secondaire), un seul bouton plein par écran ; numéro géant une seule fois (infos). Restaurant à réservation, pas de commande : pas de CTA collant mobile.
- Finitions : mascotte en `object-fit: contain` (`.medaillon--dessin`, accueil et 404) ; h1 des pages intérieures en surimpression du médaillon à 1440 (139 à 179 px de recouvrement) ; og.png passé de 606 à 152 Ko (palette).
- Build OK (`scripts/q.sh champs-elysees-raw-skills-build node scripts/build-site.mjs sites/champs-elysees-raw-skills`) ; `verifier-livraison.mjs` : 5 pages, polices 43 Ko, 0 écart.
- Contrôle ciblé Playwright (script hors dépôt) : 390 et 1440, aucun débordement ; à 390 logo, médaillon et bouton dans le premier écran de chaque page (h1 accueil 403-580 px) ; h1 intérieurs à 162-195 px du haut à 1440 ; 97 liens survolés, 95 à ≥ 2 propriétés, les 2 restants changent d'une passe à l'autre (survol forcé sous l'en-tête collant, vérifié à la main sur le bouton de fin de carte : translate + fond) ; filtre « croquette » 5 lignes / 3 rubriques ; reduced motion : aucun clip, pas de view-transition-name ; 0 erreur console.

## Reste (phase 3)
- Captures image par image de la transition de page (R10) et relecture R20 composant par composant à 1440 et 390.
- Captures pleine page : défiler à la molette avant capture, sinon les médaillons sous le pli restent fermés (état `html.motion` sans `.vu`).
- Carte : re-mesurer la hauteur mobile à l'ouverture (< 6 000 px) ; R15 (vedettes reprises dans leur famille).
- Accueil : R3 (vides > 200 px dans les colonnes latérales à 1440), lisibilité du h1 sur la photo.
- `CONTROLE.md` (tableau R1 à R20 avec preuves).

## Décisions et hypothèses
- View transitions entre documents plutôt que ClientRouter d'Astro : aucune dépendance, pas de script de routage, repli natif (navigation normale) hors Chromium.
- Pas de GSAP : CSS + IntersectionObserver suffisent (aucune dépendance nouvelle).
- Instagram non publié ; aucune note d'avis ; menu des fêtes patronales omis (période passée) ; adresse « 5000 Namur » ; « 7/7 » déduit des horaires.
- Mention « Maquette KYW… » écrite une seule fois par page, par `@kyw/footer`.
