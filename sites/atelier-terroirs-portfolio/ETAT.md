# ETAT : atelier-terroirs-portfolio, phase 3 sur 3 TERMINEE (QA) : build final OK, voir RAPPORT.md (seule correction : meta description accueil à 156 car.)

# Historique phase 2

## Fait (phase 2)
- Signets de la carte : bande d'onglets kraft collée sous l'en-tête (`.signets`, `Sommaire` reçoit un `id`), onglet courant marqué par IntersectionObserver (`aria-current`), défilante en mobile.
- Ancres : `anchors: true` de Lenis ne défilait pas (scrollY resté à 0) ; remplacé par `ancres()` dans `motion/cahier.ts` (tween GSAP du défilement natif, marge lue dans `scroll-margin-top`, focus sur la cible). `anchors: false` dans `engine/scroll.ts`.
- Signature : bande « menu au cahier » inchangée (tracé + tampon) mais CORRECTION : `prochainMidi` supprimé (il écrivait « dimanche 13 décembre, midi » dans le tampon alors que la maison est fermée le dimanche) ; le tampon garde « du 7 au 20 décembre ».
- Motion ajouté : carte postale « Au bar » qui se retourne (`data-postale`), plan au trait (rue tracée, point « ici » claqué, repères écrits), filet de progression de lecture sous l'en-tête (`.progression`), polaroids qui se redressent au survol (pointeur fin), `.formule` qui se soulève.
- États : `:active` des boutons/cellules/signets, `.btn[disabled]`, formulaire de réservation validé en ligne (messages en marge, focus sur le premier champ en défaut, état « noté au cahier » en `role=status`), `novalidate` + `aria-invalid`.
- Mobile 390 : plus aucun débordement horizontal (7 pages, `.page-cahier { overflow-x: clip }`), cibles tactiles >= 40 px (sommaire et liens à 44 px en `pointer: coarse`), menu Escape OK.
- Reduced motion (vérifié sur /, /carte/, /reservation/) : aucun élément caché, aucun tracé en cours, progression masquée, signets et polaroids sans transition.
- Impression : en-tête, signets et loader masqués.
- Contrôles navigateur (Playwright, ports 4471, serveur tué) : 16 clics réels en-tête OK sur / et /carte/ (elementFromPoint = `a`), 0 erreur console sur 7 pages x 2 viewports, bas de page 1440 : mention « Maquette KYW » et logo KYW visibles.
- Build : `scripts/q.sh … node scripts/build-site.mjs sites/atelier-terroirs-portfolio` passe (8 pages).

## Reste (phase 3 / captures / correction)
- Shoot et audit complets non lancés (agent « captures »). À regarder : tampon de la bande à 390 après le retrait de la date, hero mobile (étiquette encore en fondu sur une capture à 2,8 s), signets sur mobile (bande défilante de 1069 px dans 358 px).
- `pnpm index` non lancé (dist/index.html modifié par d'autres agents) ; `gabarits/UTILISATION.md` non mis à jour ; RAPPORT.md à écrire (placeholders : aucun).
- Question ouverte : adresse Floreffe (BCE) contre « Namur (Suarlée) » du site actuel.

## Pièges
- Lenis : un `defaultPrevented` posé par son gestionnaire d'ancres masquait mon clic ; ne pas réactiver `anchors`.
- Mobile Playwright (`isMobile`) agrandit le viewport de mise en page quand la page déborde : `scrollWidth` 406 signale un vrai débordement.
- Leçon proposée dans `data/usage/test-4/lecons-proposees/atelier-terroirs.md` (agents/ non modifié).
