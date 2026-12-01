# ETAT · la-toque-noire · variante legacy · construction-3 (phase 3 sur 3, terminée)

## Fait (phase 1)
Audit, deal Solstice 3/3, scaffold, comp c1, DESIGN.md, contenu (`site.ts`, `carte.json`), 4 pages (/, /avis/, /contact/, 404), KywFooter partout.

## Fait (phase 2)
- Nav : bouton Menu + `<nav popover>` sous 60rem (fermeture au clic, `aria-expanded` synchronisé, repli sans Popover), « Réserver » en outlined (un seul primaire rempli par écran), liens à 56px dans le menu.
- Signature : puits téléphone devenu un lien unique `tel:` ; ombre dure fixe, la face s’enfonce au survol et à l’appui (transform seul).
- Rail d’ancres de la carte (non collant), `:target` souligné d’or ; ligne du jour dans les horaires (script court, Europe/Brussels, sans effet sans JS).
- Hero : titre agrandi (7,2vw, cap 9rem), hero compacte, la carte affleure dans le pli. sloplint hero 1280/1440/1920/375 : 0 FAIL, 0 REFLEX, 1 WAIVED 44c (page.css:5), 1 NOTE 58 (carte longue, attendue).
- Finitions : focus or sur la bande d’encre, cibles 44px en `pointer: coarse` (pied, liens de texte), boutons pleine largeur sous 40rem, `--text-md` pour les prix à 375, no horizontal scroll vérifié à 320/375/820/1280 sur les 3 routes.
- Comp : trois questions répondues dans `comp.md`. DESIGN.md : composants, motion et checklist 2, 6b, 7, 17, 19 à 24, 29, 30, 48, 49, 56, 58, 63, 72 cochés avec preuves.
- Build : `scripts/q.sh build pnpm build:site sites/la-toque-noire-legacy` passe ; `sloplint src` clean ; noindex et kyw-signature sur les 4 pages.

## Décisions et hypothèses
- Pas de formulaire de réservation : l’original réservait par téléphone, le `tel:` est la réservation (pas de faux envoi).
- Pas d’onglets ni de reveal : posture « still » de la phase 1 gardée ; le rail d’ancres remplace le switcher.
- Hero-review : pas d’outil Agent en session, review faite en auto-lecture des 4 captures (`self`). Le nom écrit de la nav est masqué sous 380px (le logo le porte).
- Waive 44c : le hero finit à 74 % de l’écran à 1440 mais « La carte » commence dans le pli.

## Reste (phase 3)
- Agent captures : shoot complet (375, 1440, 1920), contrastes, axe, clavier, `RAPPORT.md`, preflight.json, hero review par sous-agent si disponible.
- Vérifier visuellement la photo de remplacement (lazy, non chargée dans mes clips) et le menu mobile à 320.
- Le bandeau Astro dev (barre sombre en bas des captures dev) n’est pas dans le build.

## Pièges
- `sloplint` 44c se mesure sur le bas du contenu du hero, pas sur sa hauteur ; une section suivante qui affleure supprime la REFLEX 79.
- Le clip Playwright d’un élément sous nav sticky est recouvert : mettre `.nav{position:static}` pour les captures de section.

## Fait (phase 3)
QA par captures ciblées (QA-build.md absent), 4 corrections (voir RAPPORT.md), build et `pnpm index` passés, sloplint 0 FAIL. Reste : log hallmark, finish review par sous-agent, REFLEX 59/77/78 non traités (voir RAPPORT.md).

## Publication (test-3)
- Build de contrôle OK, index régénéré, vérification locale (kyw-footer présent, liens dans l'index") le 2026-12-01. Variantes publiables : portfolio, awwwards, legacy. Mise en ligne Vercel non faite (faite par la session de correction via publier.sh).
