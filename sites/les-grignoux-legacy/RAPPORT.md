# Brasserie Sauvenière (Les Grignoux) · variante legacy · 2026-12-18

Passe construction-3, phase QA (budget réduit : pas de sweep sloplint complet, pas de finish review, pas de ligne `$LOG`).

## QA : corrections (source : QA-build.md)
| Constat | Correction | Vérification |
|---|---|---|
| axe color-contrast `.today` 4,38:1 | couleur `oklch(46% 0.2 24)` (page.css) | build ; non remesuré par axe |
| axe label-content-name-mismatch `.mast__brand` | aria-label contient le texte visible | présent dans dist/index.html |
| WARN `twitter:card` manquant | meta ajoutée dans Base.astro | présent dans dist |
| Cibles tactiles tel, mail, listes (17 px) | `display:inline-block; padding-block:.25em` | mesure Playwright : plus de lien seul < 24 px |
| 404 : contraste `.kyw-footer__note` 4,36:1 | non corrigé (paquet partagé `packages/kyw-footer`, hors périmètre) | à traiter côté paquet |
| Erreur console ViewTransition (desktop) | non corrigée : `@view-transition` CSS natif, avorté par le navigateur de test (headless) | à revoir hors headless |
| WARN og:image, robots.txt, sitemap | non corrigés : pas d'image OG disponible ; robots/sitemap non pertinents pour une maquette noindex | |
| Liens de crédits photo 17 px | non corrigés : liens inline dans une légende | |

Build : `pnpm build:site sites/les-grignoux-legacy` OK, 5 pages, noindex et `kyw-signature` présents sur toutes ; `pnpm index` OK.

## Placeholders et faits manquants
| Élément | Où | Valeur actuelle | À remplacer par |
|---|---|---|---|
| Image OG | toutes les pages | absente | visuel 1200x630 fourni par le client |
| Photos de la carte (tireuses, gâteau) | accueil, carte | illustratives, Wikimedia (CC BY 4.0 / CC0) | photos du restaurant |
| Prix et horaires | accueil, pratique | issus du site client, à confirmer | validation par le restaurant |

## Non fait dans cette passe
Sweep sloplint final, finish review, checklist 72 cases, ligne `$LOG`, jury : non exécutés (budget). Pages `/pratique/` et `/autres-brasseries/` non capturées par l'agent captures.

## Demande de matériel
Photo la plus utile : la salle ou le plat du jour en lumière naturelle, 1600x1000, pour remplacer l'image illustrative du bandeau.
