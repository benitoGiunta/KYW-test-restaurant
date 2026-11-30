# ETAT · Ko Lanta, variante legacy · phase 3 (QA) terminée

## Fait (phase 1 + 2)
- Phase 1 : audit, deal Atelier, comps, DESIGN.md, 5 routes, 16 photos, carte de 56 plats (voir DESIGN.md).
- Phase 2 : entrée du hero (poster qui se pose, titre/phrase/boutons en cascade), un reveal `[data-reveal]` sous `.js.rv`, nav edge-aligned avec menu `<nav popover>` sous 60rem (bouton Menu/Fermer, Échap, clic dehors), index de la carte collant avec rubrique en cours, horaires avec jour courant et statut d'ouverture (Bruxelles), états des contrôles (`:focus-visible`, `:active`, `:disabled`, hover sous `(hover: hover)`), horaires restackés au téléphone (créneaux insécables), safe-area (`viewport-fit=cover`), `overflow-x: clip` aussi inline dans Base, reduced-motion explicite.
- Hero review (self : pas d'outil Agent) : `ship`. Comp : trois questions répondues dans `comp.md`. sloplint hero + render : 0 FAIL, 0 REFLEX, 1 WARN 23 (lettrine ardoise, permise par le thème), 1 NOTE 58.
- Test Playwright (320, 375, 1280) : aucun débordement horizontal, menu s'ouvre et se ferme (Échap), statut d'ouverture correct, 0 erreur console, JS coupé : contenu visible et bouton Menu opérant, mouvement réduit : pas de reveal.
- Build `pnpm build:site sites/kolanta-legacy` passe ; pied KYW, noindex et mention sur les 5 routes ; aucun tiret cadratin.
- `RAPPORT.md` écrit.

## Reste (phase 3 et captures)
- sloplint `src --render` complet (pas seulement `--stage hero`), jugement gates § 5, revue de fin, QA 375 et 1920, `preflight.json`.
- Captures pleines pages : le reveal laisse masqué ce qui n'est pas défilé ; défiler avant de capturer (ou `reducedMotion: 'reduce'`).
- Polices Fontshare/Google par `<link>` (non auto-hébergées).
- Pas de formulaire ni de switcher : sans objet (réservation par `tel:`, carte en page à ancres).

## Décisions et pièges
- `Photo` ne porte plus `.about__photo` : un `div[data-reveal]` l'enveloppe.
- `.site-nav[popover]` est neutralisé au bureau (`position: static`, `display: flex` forcé) ; sous 60rem il repasse en panneau fixe sous la nav.
- Les waivers doivent avoir trois champs séparés par « · » (le 69 était rejeté en phase 1, corrigé) ; `answered` n'accepte que les findings Finish (WARN 23 laissé tel quel).
- Les commandes `curl` passent par q.sh (hook) ; un hook qui refuse bloque toute la commande composée.

## Phase 3 (QA)
Corrections QA appliquées et build final passé (voir RAPPORT.md). Reste : captures galerie/contact, contrastes accueil à vérifier à la main, finish review sous-agent non lancée (pas d'outil Agent), commit non fait.
