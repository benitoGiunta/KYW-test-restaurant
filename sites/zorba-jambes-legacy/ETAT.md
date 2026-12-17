# ETAT · zorba-jambes-legacy · phase 3 sur 3 (QA) (17/12/2026)

## Fait (phase 1 inchangée : audit, tirage Vellum, 8 routes, carte de 73 lignes, 7 photos du client)
- Nav : edge-aligned sticky (`--z-sticky-nav`), menu mobile en `<nav popover>` sous 60rem (Échap, clic extérieur), bouton d'appel en contour (un seul primaire plein par page), « Réserver » seul sous 40rem (nom accessible complet), lien d'évitement au-dessus.
- Contrôles : `.btn`, `.btn--ghost`, `.link`, bouton de menu : hover sous `@media (hover: hover)`, focus-visible, `:active`, `:disabled`. Survol des rangs de carte retiré (non interactifs).
- Formulaire de contact : validation blur puis input, `aria-invalid`/`aria-describedby`, aide `1lh`, message « Rien n’a été envoyé : ce formulaire n’est pas encore relié. ». Réservation = `tel:` conservé.
- Mouvement : Vellum est still, aucun reveal ni parallax ; menu et survols seulement ; reduced motion par la règle globale de `base.css`.
- Responsive : classes `.split--half/--hor/--mid` à la place de styles en ligne (cassaient le mobile), horaires sur une ligne par jour à 320, `.tel` à 44 px, hero en `svh`, mast à gouttière 120 px.
- Hero review : **auto-notation `self`** (pas d'outil Agent, `review-hero.md` non ouvert) sur les 4 captures : un finding (« Réserverau » collé, espace avalé par inline-flex), résolu. Comp : trois questions répondues dans `comp.md`, plaque plus haute que la comp (la comp tronquait la phrase), gardée.
- Mesures (Playwright, 320/375/768/1024/1440 × 7 routes) : aucun débordement, aucune cible < 44 px, en-tête 68 px. Sloplint src + rendu accueil, contact, carte, plats : 0 REFLEX, seul FAIL 34 (faux positif connu, règle dans `base.css:2`). Build passe ; KywFooter, noindex, mention sur les 8 pages.
- DESIGN.md : composants et cases 2, 5, 6, 7, 17 à 24, 29, 30, 48, 49, 56, 58, 63, 72 cochées avec preuve.

## Reste (phase 3 et captures)
- Shoot complet 375 et 1440 de toutes les pages (agent captures), images lazy à faire défiler avant capture pleine page.
- Sweep sloplint final ; clic sur les liens ; `pnpm index` et publication (hors périmètre ici) ; `dist/` des autres restaurants non touché.
- À contrôler en capture : menu ouvert à 375 (vu une fois, correct), état erreur du formulaire (vu à 375).

## Pièges
- Ne jamais poser `display` sur `.site-nav` hors `@media (min-width: 60.0625rem)` : le popover fermé redevient visible.
- Les polices du hero peuvent se replier en capture (réseau) : recapturer. Le « pilule noire » en bas des captures dev est la barre Astro, absente du build.
- Horaires à confirmer avec le restaurant (flyer 2023 : 15 h et 23 h), inchangé depuis la phase 1.
- Leçon proposée : `data/usage/test-4/lecons-proposees/zorba-jambes.md`.

## Phase 3 (QA, 17/12/2026)
- Corrigé : mismatch du nom accessible du bouton d'appel, contentinfo en double, région. Axe 0 violation (4 vues). Build passé, RAPPORT.md écrit.
- Non fait : sweep sloplint final, finish review, entrée du log, cases DESIGN.md restantes, jury, publication.
