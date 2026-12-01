# ETAT, chez-rouge-portfolio, phase 3 sur 3 terminée (QA)

Phase 3 : QA ciblée faite (QA-build.md absent), aucun défaut, build final OK, RAPPORT.md écrit. Reste : voir « Non vérifié » de RAPPORT.md ; UTILISATION.md (session mère).

## Phase 2 (historique)

## Fait (phases 1 et 2)
- Phase 1 : gabarit cahier adapté, 6 pages, données réelles, aucun placeholder (voir DESIGN.md).
- Phase 2 : voir DESIGN.md § « Motion et interactions ».
  - Signature menu du moment : tracé Caveat + filet pointillé qui se tire + tampon du prochain midi + coup de tampon sur la feuille.
  - Marque-page de lecture sous l'en-tête (`--lu`), absent en reduced motion.
  - Polaroids : ratio réel des images (le gabarit rognait en 4/3 le scan Le Vif et le logo carré), redressement au survol (pointeur fin).
  - États : appui des boutons, validation du formulaire, message d'état après envoi de démonstration, menu mobile (Escape + retour du focus, fermeture au clic et à l'élargissement).
  - Mobile : cibles 44 px au doigt, tampon qui passe à la ligne sous 480 px, lignes manuscrites non rognées (`overflow: visible`), jambage du « g » de « Rouge » dégagé.
  - Nettoyage : CSS et drivers morts supprimés (timbres, fiches, formules, cellule Commander, composant `Timbre.astro`, classe `polaroid--presse`).
- Build OK : `scripts/q.sh <id> pnpm build:site sites/chez-rouge-portfolio` (6 pages).
- Contrôles faits en navigateur (Chromium, serveur propre, port 4461, arrêté) : pas de débordement horizontal de 320 à 1440 sur les 5 pages (`scrollWidth` = `clientWidth`), pas d'erreur console, tampon et lignes manuscrites lisibles en 390 et 1440 (animé et reduced motion), clics réels sur l'en-tête, bas de page avec KywFooter et mention « Maquette KYW ».

## Reste (phase 3 : captures puis revue/finitions)
- Shoot complet et audit par l'agent « captures » (non fait ici, consigne).
- RAPPORT.md à écrire (placeholders : aucun ; leçons : voir `data/usage/test-3/lecons-proposees/chez-rouge.md`).
- `gabarits/UTILISATION.md` (protégé) : ajouter « cahier | chez-rouge » (session mère).
- Non vérifié : LCP et loader en série, jeu au clavier complet (Tab sur le menu mobile ouvert), contraste du tampon bille sur kraft.

## Pièges
- Le formulaire de réservation est sous `data-reveal="up"` : invisible tant qu'il n'a pas été amené à l'écran (une automatisation doit défiler à la molette avant `fill`).
- Les `getBoundingClientRect` des polaroids penchés dépassent de quelques px à droite (rotation) sans créer de défilement horizontal : faux positif d'un contrôle de débordement naïf.
- Le tampon du menu du moment est écrit en JS (date du prochain midi de service) : à 1 décembre 2026 il affiche « mardi 1 décembre, midi ».
- `gsap` anime la variable CSS `--filet` (filet des lignes du menu) ; sans JS, la valeur par défaut `1` laisse tout visible.
