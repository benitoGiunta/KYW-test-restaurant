# ETAT · napoli-jambes · raw-skills · phase 1 sur 3 (30/12/2026)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (nœud papillon tricolore, lettrage « Napoli », carré blanc Takeaway), critères écrits, choix : **le nœud papillon tricolore du logo** (`photos/05-logo.png`).
- `DESIGN.md` : front matter design.md (lint : 0 erreur, 2 avertissements « wing-green / wing-red non référencés par un composant », assumés : ornement seul) ; export `css-vars` → `src/styles/design-tokens.css`. Implementation principles, palette du logo (R9), deux voix (Bodoni Moda + Figtree, 45 Ko), composants Noeud / Ailes / Pli / Bord-aile / Logo (R1), table photo, R1–R22 en Do's and Don'ts, « Outils raw-skills » (O2, O5, O7, O8, O12 retenus ; autres écartés avec raison).
- `PLAN-SECTIONS.md` : sections par page, forme exclusive par page, R11/R13/R15/R16 logés.
- Site : `src/data.ts` (tout depuis donnees.json : pizzas 30/50 fusionnées par nom, « di polo » = « di pollo », œ, ponctuation, prix fr-BE), `Base.astro` (noindex, og complet, canonical, JSON-LD Restaurant, favicon, polices préchargées, logo réel en en-tête, pied restaurant + `@kyw/footer`, CTA collant mobile), pages accueil / carte / maison / infos / 404.
- Build OK (`scripts/q.sh napoli-jambes-raw-skills-build …`), `verifier-livraison.mjs` : R19 complet. Contrôles par script sur dist : 144 prix sur 144 (R12), 0 glyphe d'icône Unicode (R21), 0 « à confirmer / source », mention KYW une fois par page, un h1 par page.

## Reste (phases 2 et 3)
- Aucune capture faite (phase 1) : vérifier en navigateur la scène du nœud (chevauchement h1 / masque à 1440 et 390, R3, R17), la hauteur mobile de la carte (< 6000 px avec pizzas + spéciales ouvertes, sinon n'ouvrir que les pizzas), l'index collant mobile sous l'en-tête (top: 6.6rem à mesurer), la frise horaire et le plan stylisé.
- R10 mouvement : entrée du nœud (ailes qui se nouent), révélation des ailes de prix, interaction signature (bascule 30 / 50 cm sur la carte), transition de page avec `view-transition-name` (logo + h1).
- R5 : mesurer naturalWidth / largeur affichée du héros (srcset 640–2130, sizes 90vw).
- R22 : `scrollWidth` à 390 / 768 / 1280, `.telephone__numero` en nowrap à 390 (clamp 3 rem) à vérifier.
- CONTROLE.md (tableau R1–R22) et relecture R20.

## Décisions et hypothèses
- Socle D (Refero, web-typography, Modern Web Guidance, Emil Kowalski) non téléchargé en phase 1 (sobriété) ; seul design.md (lint + export) a été utilisé. Skills du harnais copiées dans `~/.claude/skills/` et lues en SKILL.md.
- Seule photo : l'image générique Takeaway, en héros de l'accueil seulement, légendée « Photo d'illustration » ; stratégie R7 = système typographique fort.
- Téléphone : 081 30 45 51 (champ `telephone` de donnees.json), en très grand une seule fois (infos).
- Horaires : champ `horaires` (site client) ; aucun statut ouvert/fermé (R14).
- Avis : note 4,5 / 952 (Takeaway) sur l'accueil seulement ; une seule citation (extrait du 16/11/2026, coupé avant « A recommander++++ ») en grande citation sur la maison ; les autres extraits ont des fautes et ne sont pas cités.
- Mention « Hallal » et numéros secondaires non repris (incertains).
- Boissons : descriptions publicitaires de la plateforme non reprises ; noms laissés tels quels.
