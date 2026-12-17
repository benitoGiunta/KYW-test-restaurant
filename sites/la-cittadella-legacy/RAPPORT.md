# La Cittadella · variante legacy · 2026-12-17

Passe construction-3 (QA seule, mode test : pas de sweep sloplint ni de sous-agent de revue refait ; voir ETAT.md).

## Corrections QA
| Constat (QA-build.md) | Correction | Vérification |
|---|---|---|
| axe `label-content-name-mismatch` sur `.nav__brand` (8 pages) | `aria-label` retiré, nom accessible = texte visible + « : accueil » en `.visually-hidden` | axe sur les 8 pages : 0 occurrence ; capture 375 px de l'accueil |
| Cibles tactiles de 17 px (liens `.link`, accueil) | `.link` en `inline-flex`, `min-height: 44px` | build OK, capture accueil 375 |
| Focus « sans style » sur Pizzas et Pâtes | Faux positif : le focus est dessiné sur la rangée entière (`.rows > li:has(a:focus-visible)`) | lecture du CSS |

## Non corrigé
- 404 : `color-contrast` 4,36:1 sur `.kyw-footer__note` (composant `packages/kyw-footer`, interdit de modifier). Les autres pages passent.
- Cible tactile restante : lien de crédit « Shixart1985 » (59x17, pied de page, texte de 13 px).
- 44 WARN de l'audit (fontes .ttf/.otf, 376 Ko) : non traités ici.
- Pages hors accueil : axe relancé sur 8 pages, pas de capture complète.

## Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Photo mains pétrissant la pâte (`placeholder`) | accueil, histoire | Shixart1985, CC BY 2.0 | photo réelle de la cuisine |
| Horaires | pied de page, /contact/, accueil | trois sources divergentes | horaires confirmés par le restaurant |
| Formulaire de contact | /contact/ | non relié (aucun faux envoi) | service d'envoi réel |

## Build
`pnpm build:site sites/la-cittadella-legacy` OK (8 pages), noindex et `kyw-footer` présents sur toutes, 0 tiret cadratin, `pnpm index` passé.
