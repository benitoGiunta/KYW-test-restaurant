# ETAT d10 « Trajet du kilowatt »

## Phase 1 (structure et contenu) : faite, non commitée
- `DESIGN.md`, 13 pages, build OK : `scripts/q.sh d10-build node scripts/build-site.mjs gabarits/installation-electrique-d10`.
- Contrôles statiques sur `dist/` : 1 h1, noindex, mention KYW et maquette sur chaque page ; aucun lien sans base ni lien mort.
- Signature : `components/Maquette.astro` (SVG calculé au build, variantes `accueil` et `bandeau` via `components/Tete.astro`), géométrie `lib/axo.ts`, états et appareils dans `data/site.ts` (`maquette`).
- En place : changement d'état par boutons et flèches (soleil, flux, texte aria-live), fiches à l'accueil (sinon lien vers la page), appareils ouverts cochés dans le devis (`sessionStorage appareils`, `?equipement=`).
- Retirés du socle : Loader, page à-propos (contenu réparti), ancienne page services (réécrite).

## Phase 2 (signature, art direction, mouvement) : faite, non commitée
- `src/motion/maquette.ts` (appelé par `Maquette.astro`, une instance par `[data-maquette]`) : changement d'état, soleil glissé au pointeur sur l'arc (prises `[data-prise]` : groupe `.soleil` et `.arc-prise` large de 40 px, masquée < 768 px), état au cran le plus proche pendant le geste, retour au cran au lâcher, tween GSAP 0,9 s au clic des boutons ; canvas de particules (pistes échantillonnées une fois, 300 au plus, 250 en mobile, pause hors écran et onglet caché), tube pâle sous les particules (`.flux-vivant`).
- Pastille survolée ou focalisée : appareil et rappel allumés (`data-survol`, `data-rappel`) ; focus contour 2 px ; actif plein.
- Tracé d'entrée à l'accueil seulement (CSS, `pathLength="1"` sur les formes de `.trait`, ~1,1 s), flux et pastilles après ; halo du soleil au repos jusqu'à la première interaction (`.a-joue`), rayons en rotation lente ; fiche 250 ms (plein écran mobile, filet solaire, bouton Fermer en pastille).
- Titres de section en `data-reveal` ; photos de preuve en glissement horizontal au scrub (`Preuve.astro`, `[data-glisse]`).
- Dessin : arbre déplacé à gauche (l'ancien cercle derrière le toit lisait comme un dôme), étiquettes Panneaux et Tableau replacées (le soleil du soir passait sous Panneaux) ; panneau d'accueil aligné en haut (le titre sautait de 200 px à l'ouverture d'une fiche).
- Vérifié (Playwright, port 4518) : glisser midi → soir (état, texte, bouton pressé), survol, fiche + Échap (focus rendu à la pastille), reduced motion (pas de canvas ni tracé, état instantané, reveals visibles), 0 erreur console ; 1440 et 390 sur accueil, batteries, bornes, conformité ; `scrollWidth` 0. Le seul « élément sorti » de l'accueil est l'image de preuve agrandie dans son cadre `overflow: hidden` (voulu).

## Reste (phase 3)
- QA complète (agent captures) : LCP mobile, CLS du tracé et du panneau aligné en haut, axe, clavier sur toutes les pages.
- `public/og.jpg` encore celui du socle ; `apercu.png` à prendre après ~6 s (tracé d'entrée) ; `FICHE.md`, `RAPPORT.md`.
- Insécable avant « : » à relever ailleurs dans `site.ts` (seul le chapô de l'accueil est corrigé).

## Pièges
- `certifications` vide : mention « à confirmer » marquée illustratif. Méthode publiée pour les bornes seulement.
- Le clic sur une pastille à l'accueil fait `preventDefault` et `stopPropagation` pour que le routeur ne suive pas le lien.
- Les écouteurs du glisser sont sur le groupe `.soleil` (le disque est dessiné au-dessus du cercle de prise : un écouteur sur la prise seule ne reçoit rien).
- `pathLength` ne doit pas aller sur `.arc` (son pointillé `2 7` deviendrait un trait plein).
- Droits des photos du client à confirmer. `pnpm-lock.yaml` a changé à l'installation.

## Phase 3 (QA) : faite, non commitée
Voir `RAPPORT.md` et `FICHE.md`. `apercu.png` et `public/og.jpg` pris après 6 s ; `dist/` reconstruit. Les points « Reste (phase 3) » ci-dessus sont traités.

## Révision 1 (JURY-1) : faite, non commitée
Voir `REVISION-1.md` : F1 urgence (barre basse Appeler/Devis, `Urgence.astro` accueil + services), F1 note de zone retirée ; F2 `Vignette.astro` (étapes, familles de services) et séparateur pointillé solaire ; devis en 3 étapes, champs fichier maison, échéance en liste ; réalisations (méta, fiches illustratives, filtre) ; survol heures/pastilles ; rideau crème ; conformité en 6 étapes « qui fait quoi ». Restent : nav bureau (F3), pages appareil à étoffer.
