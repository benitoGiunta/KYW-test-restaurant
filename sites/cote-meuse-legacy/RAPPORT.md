# Côté Meuse · variante legacy · 2026-11-30 (QA, phase 3)

Périmètre : phase QA seule (captures et audit repris de QA-build.md). Sweep sloplint, finish review sous-agent, log Hallmark et checklist DESIGN.md 72 cases : non faits dans cette passe (pas d'outil Agent, budget QA).

## QA : corrigé
| Constat (QA-build) | Correction | Vérification |
|---|---|---|
| axe `label-content-name-mismatch` sur `.brand` (accueil, carte, 404) | `aria-label` retiré du lien logo (le texte visible fait le nom) | axe 1440 : 0 violation sur accueil, carte, 404.html |
| axe `color-contrast` 4,36:1 sur `.kyw-footer__note` (404) | override `color: var(--color-ink)` dans page.css | axe : 0 violation |
| WARN `og:image`, `twitter:card`, `og:url` absents | ajoutés dans Base.astro (og:image = photo quai 1280 webp, provisoire) | présent dans dist |
| axe `landmark-no-duplicate-contentinfo` (deux `<footer>` avec le pied KYW) | pied du site passé en `div role=region` | axe : 0 |
Build final : `pnpm build:site` exit 0, 8 pages ; noindex et `kyw-footer` présents sur toutes les routes ; `pnpm index` passé.

## Non corrigé
- LCP/CLS desktop non mesurés par l'outil. 52 WARN d'audit non rejugés (majorité og/twitter, désormais traités).
- 404 : 1 cible tactile sous le seuil et focus qui sort de la page après « Réalisé par » (comportement du pied KYW partagé, non touché).

## Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Heures d'ouverture | Horaires / pied (`.fill`) | à confirmer | horaires réels du restaurant |
| Placeholder téléphone « 0470 12 34 56 » | formulaires | format seulement | inchangé (pas un numéro réel) |
| og:image | Base.astro | photo quai 1280 webp | og.jpg 1200x630 dédié |
| Favicon | public/favicon.svg | « C » brun générique | logo réel |
| Actualités, Traiteur des fêtes | origine | fondus (`dropped`) | à recréer si souhaité |

## Demande de matériel
Photo qui manquerait le plus : image 1200x630 de la terrasse au soleil couchant pour og:image ; logo vectoriel du restaurant.

## Leçons
Voir data/usage/test-3/lecons-proposees/cote-meuse.md.
