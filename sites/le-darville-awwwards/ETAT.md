# ETAT : le-darville · awwwards · phase 3 (construction-3), 18/12/2026

## Fait (phase 1)
- Brief, Concept Card « La Balade » (cheminer), système, plan de composition, checklist 1 à 18 : `DESIGN.md`.
- Scaffold Astro 5, engine (sans GL, sans loader), 5 pages, contenu réel (`src/data/site.ts`), 19 photos, polices, favicon, OG.

## Fait (phase 2)
- Signature : `src/motion/sentier.ts` (module pilote). Marcheur à 62 % de la fenêtre, trait écarlate tracé derrière, pas en pointillé devant, bornes allumées au passage, compteur 0 m à 200 m sur l'accueil (bornes `data-m="0"` et `data-m="200"`), pointeur ±24 px, intro (le sentier se dessine depuis la porte). 404 : `data-hors`, sentier non tracé.
- Repos : `src/motion/idle.ts` (motion.md) ; pas qui avancent, point qui respire ; deux captures à 1,5 s diffèrent.
- Transition : rideau vert qui monte avec borne et nom de la station d'arrivée (`setup.ts`, `.curtain__dest` dans `Base.astro`), 0,8 s / 0,95 s.
- Hovers : 3 traitements (CTA remplissage qui monte, nav trait tracé et liens soulignés qui montent en bande, index borne + pas), tous sous `(hover: hover)` et sur `:focus-visible`, `:active`. Lien du pied KYW souligné au survol.
- Menu du téléphone (`Header.astro`, `src/motion/menu.ts`) : bouton « Menu »/« Fermer », `aria-expanded`, plein écran, focus piégé, Échap, retour du focus ; testé à 390 px.
- Réduit : ni Lenis ni pilote ni repos ; repli statique (trait fixe, bornes pleines) ; aucun texte caché hors rideau.
- Finitions : `theme-color` #16201a, CTA à 44 px de haut, photo du hero peinte au premier rendu (plus de `data-reveal="clip"`).
- Build OK (`scripts/q.sh awwwards2-build pnpm build:site sites/le-darville-awwwards`, 5 pages). Test Playwright maison : aucune erreur console ni requête échouée (1440, 390, réduit sur 5 pages), `scrollWidth` = largeur de fenêtre.
- DESIGN.md : section Mouvement réécrite, checklist 19 à 47 (35 et 45 à prouver en phase 3).

## Reste (phase 3)
- Shoot complet (agent captures), `report.json` : `hover.noHoverChange`, `idleMotion`, `reduced.*`, transitions, LCP (photo du hero, h1 en `data-intro`), axe, clavier, cibles.
- Hero en 3 s à 1440×900 (CTA autrefois à 1003 px), RAPPORT.md, points 42 à 63.
- Aperçu photo au curseur sur l'index de la carte : non fait (décision : le sentier porte la signature, le brief est calme) ; à reconsidérer seulement si le jury le demande.
- `pnpm index` par la session mère.

## Décisions et hypothèses
- Aucun loader, aucun GL, aucun suiveur de curseur (concept calme ; décisions écrites dans DESIGN.md).
- Le trait écarlate sur la section chaux est décoratif (2,4:1) ; le compteur de mètres a une pastille `--c-bg` pour rester lisible (5,9:1).
- Aucune heure de service, distinctions ni avis (inchangé depuis la phase 1). `agents/` non modifié (mode figé).
- Captures ciblées de contrôle dans `.shots/phase2/` (non commitées).

## Phase 3 (QA) : fait
- Corrections : cibles >= 24 px, hover logo et lien courant, hiddenText réduit 0, repos visible (idleMotion true), virgule orpheline, LCP /histoire/ 1936 ms. Build final OK, audit 0 FAIL / 1 WARN, shoots home, carte, réservation, histoire dans `.shots/` (non commité).
- DESIGN.md (checklist 42 à 63) et RAPPORT.md écrits. Auto-notation environ 8,0 (non indépendante).
- Reste : critique neuf (`/jury`), éventuel aperçu photo à l'index, `pnpm index` fait ; publication par la session mère.

Révision 1 faite le 2026-12-18 : voir REVISION-1.md.
