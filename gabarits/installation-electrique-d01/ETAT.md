# État : installation-electrique-d01

## Phase 1 (structure et contenu) : FAITE, build OK (11 pages)
- `DESIGN.md` ; `src/data/site.ts` (données client, `textes` composés marqués placeholder, `scenes` = photo de chaque page).
- Pages : `/`, `/depannage/`, `/services/`, `/tarifs/`, `/realisations/`, `/conformite/`, `/devis/` (Contact),
  `/faq/`, `/certifications/`, `/zone/`, `404.html`. « À propos » du socle supprimée (absente du cahier).
- Composants : `Scene` (signature, variantes accueil / page / coupee), `Levier`, `Forfaits`, `Faq`, `Appel`, `Barre`, `Photo` (srcset).
- Photos : WebP 640 / 960 / 1600 (portrait : 1200) depuis `client/photos` ; hero accueil 960 = 18 Ko.
- Polices locales `public/fonts/`. Aucune vérification navigateur ni capture (hors phase 1).
- Build : `scripts/q.sh d01-build node scripts/build-site.mjs gabarits/installation-electrique-d01`.

## Phase 2 (signature, art direction, mouvement) : FAITE, build OK (11 pages), 0 erreur console
- **Geste** (`Scene.astro`) : `@property --courant` (lumière : voile `clip-path`, lueur) et `--poignee` (levier,
  courbe à dépassement) ; GSAP Draggable (proxy, `trigger` = SVG du levier, `dragClickables`), course 56 unités du
  viewBox, seuil 60 % (le fond bascule au seuil, la photo s'allume sous le doigt), retour élastique sous le seuil.
  Clic / Entrée / Espace / flèches basculent ; clic qui suit un geste ignoré (< 350 ms). Accueil coupé : défilement
  de 30 % de la scène depuis le haut = allumage (ScrollTrigger `start: 0`, molette jamais captée).
  Mémorisé `sessionStorage['courant-releve']`. Vérifié par Playwright : 50 % → retour à 0, 100 % → 1, clic, flèche,
  recharge allumée, défilement mobile, reduced motion servi allumé.
- **Entrée** accueil coupé (premier passage, `data-entree` posé par le script inline) : numéro 0,15 s puis levier
  0,5 s, en CSS (aucun flash, titre peint d'emblée). Libellé du levier : « Rétablir le courant » (clair sur noir) /
  « Couper le courant ».
- **Mobile 390** : sur l'accueil, levier posé sur la photo (même case, 50svh), la lumière revient sous le pouce ;
  levier bas 658 px, numéro bas 757 px < 844. Pages : petit levier sur la photo 4:3 (inchangé).
- **Lueur** #FFD8A0 (radial, 0,55 → 0,12) centrée sur le bord gauche de la photo, opacité = `--courant` ; masquée < 900 px.
- **Phrase** (`index.astro`) : mots du gris #c9c6bb à l'encre au défilement (scrub). **Forfaits** en cascade
  (`data-delay` 0,09 s). **Transition de page** (`motion/setup.ts`) : le noir gagne depuis la droite (0,42 s) puis se
  retire vers la droite (0,6 s), même mécanique que le voile. Aucun préchargeur.
- **Favicon** : levier + voyant (SVG). **og.jpg** : capture 1200 × 630 du geste à mi-course (écran du concept).
- Levier d'accueil desktop agrandi à `max(38vh, 16rem)`. Planche étalon (basepower) : un fond, un titre, un objet, tient.
- Au repos : seul le voyant clignote (état coupé), décision de retenue conservée.

## Reste
### Phase 3 (QA)
- Captures 1440 / 390 de toutes les routes, débordements, axe, CLS du premier état coupé, navigation ClientRouter
  vers l'accueil (l'état coupé est posé après l'échange : surveiller un flash) ; `apercu.png`, `FICHE.md`, `RAPPORT.md`.

  À vérifier en plus : glisser au doigt réel (touch) sur la page Services et la 404 ; hover / focus du levier au clavier
  (anneau témoin 2 px décalé de 3 px) ; transition ClientRouter vers l'accueil coupé (flash possible avant le script inline).
## Pièges
- Le fond de `.scene` est discret (`--fond` par `data-courant`) ; seuls voile, lueur et poignée suivent `--courant`
  en continu. Les règles mobiles de l'accueil sont en `.scene.scene--accueil > …` (sinon `.scene > .scene__media` gagne).
- Ne pas poser `data-reveal` / `data-intro` sur la scène (hero peint au premier rendu).
- Plages d'urgence, frais de déplacement, certifications : inconnus, affichés « à confirmer » avec astérisque.
- `.logs/build.log` est partagé entre agents : utiliser un nom propre (`d01-build`).

## Phase 3 (QA) : FAITE
- Corrections et contrôles : voir `RAPPORT.md`. `FICHE.md`, `apercu.png` écrits ; dist reconstruit. Rien commité.

## Révision de collection (23/12/2026) : FAITE, build OK (11 pages)
- 3 F2 de `REVUE-COLLECTION.md` faites (scène 62 % / 45 %, numéro en lumière, photo d'accueil `cuisine-niche.webp` tirée de `eclairage-cuisine.jpg`) + survol des boutons (défaut commun 2). Détail et preuves : `REVISION-collection.md`.
- Reste (clôture) : `apercu.png` à régénérer ; `og.jpg` montre l'ancienne photo (F3). Rien commité.
