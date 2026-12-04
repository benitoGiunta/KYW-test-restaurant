# De Vous à Nous · variante legacy · 2026-12-04

## QA (phase 3, passe construction-3)
Entrées : QA-build.md (captures et audit de l'agent captures), planche home lue. Pas de capture complète refaite ; contrôle ciblé Playwright après corrections (1440).

| Constat QA-build | Décision | Preuve |
|---|---|---|
| og:image et twitter:card absents | corrigé (`Base.astro`, façade 01-facade.webp) | grep dist : 2 balises |
| 8 cibles desktop < 24 px (contact, colophon) | corrigé (`page.css`, inline-block, min-height 24 px) | mesure : 0 lien < 24 px sur la home |
| 404 : contraste `.kyw-footer__note` 4,36:1 | non corrigé : instantané en plein fondu ; couleur finale #55646a sur #fbfaf8 conforme ; pied KYW jamais modifié | couleur calculée relevée |
| robots.txt, sitemap | faux positif connu (base), maquette noindex | leçons communes |
| police ttf livrée | non corrigé : servie par le CDN Fontshare, hors dépôt | |
| phrases répétées (adresse, horaires, note produits frais) | conservé ; à réduire en post-production | |
| Débordement, console, axe home, LCP 536 / 856 ms, CLS ≤ 0,001 | rien à faire | report.json |

Build final : `pnpm build:site sites/de-vous-a-nous-legacy` OK, 2 pages, noindex et kyw-signature présents.
Non fait (budget, pas de sous-agent) : sweep sloplint complet, finish review, complétion des 72 cases de DESIGN.md, entrée du journal `$LOG`.

## Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Heures des horaires | section Horaires | `data-placeholder` (Restaurant Guru) | horaires confirmés |
| Plats et prix des suggestions | section Suggestions | issus du site d'origine, à valider | carte à jour |
| Mention « produits frais » | carte | reprise du site d'origine | à valider |

Aucun formulaire de réservation (absent de l'original) : téléphone et e-mail.

## Demande de matériel
Photo de la salle en service (large, 2400 px) : la plus utile pour le héros, aujourd'hui la façade à 1151 px (flou possible en 1920).

## Leçons
data/usage/test-4/lecons-proposees/de-vous-a-nous.md
