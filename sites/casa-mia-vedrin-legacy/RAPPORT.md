# Casa Mia · variante legacy · 2026-12-17 (phase 3, QA)

## QA (lue depuis QA-build.md, pas de shoot complet refait)
| Constat | Décision | Preuve |
|---|---|---|
| Cibles tactiles petites : lien téléphone 81x19, logo « CASA MIA » 51x20 | Corrigé : `.nav__brand` et `.link` en `inline-flex`, `min-height: 44px` | Mesure Playwright 1440 après rebuild : seul reste le lien « Réalisé par » (181x24, composant `kyw-footer` partagé, hors périmètre) |
| twitter:card manquant | Corrigé (`summary_large_image`, Base.astro) | `grep -c twitter:card dist/.../index.html` = 1 |
| Violation axe color-contrast sur 404 | Non reproductible : la planche 404 montre la page 404 générique du serveur de captures (Inter, « Page introuvable »), pas `404.astro` du site | Planche 404 |
| CLS mobile 0,13 / desktop 0,072 | Non corrigé : images déjà dimensionnées (width/height), cause probable = échange de polices Google Fonts (`display=swap`). Piste : auto-héberger en woff2 avec `size-adjust` | Base.astro l. 43 |
| Polices ttf (Google Fonts), 375 Ko | Non corrigé : chargées depuis fonts.googleapis.com, pas livrées par le site. Piste : auto-héberger, retirer des graisses | QA-build WARN 5 à 9 |
| robots.txt, sitemap | Sans objet : maquette `noindex` (le sitemap Astro est généré dans le paquet) | |
| Phrase « 18 h 00 à 22 h 00 » x4 | Conservé : horaires identiques par jour, repris du site d'origine | |
| Clavier, console, requêtes, axe home | 0 erreur, 0 violation, focus visible, pas de piège | QA-build |

Build final : `pnpm build:site sites/casa-mia-vedrin-legacy` exit 0 ; noindex présent sur `index.html` et `404.html`.

## Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Photo de salle 800 px étirée | hero | fichier la-carte.be | photo du client en haute résolution (1920 px) |
| Réservation | tout le site | lien `tel:` | formulaire ou service de réservation si le client en a un |
| Données issues du site d'origine | horaires, carte, prix | reprises telles quelles | à faire valider par le restaurateur |

Aucun slot `.fill`. Non faits (hors QA) : stamp sloplint/reviews de la phase 3 complète, entrée `$LOG`, `pnpm index` (dist/index.html partagé, à faire à la publication).
