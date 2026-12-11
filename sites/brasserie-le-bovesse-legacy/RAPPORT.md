# Brasserie Le Bovesse · variante legacy · 2026-12-11 (QA, phase 3)

## 1. QA : constats de QA-build.md et suites
| Constat | Verdict | Action |
|---|---|---|
| 404 : contraste `.kyw-footer__note` et lien 128x20 | Faux positif : la capture visait la 404 racine du dépôt (page « Page introuvable » générique), pas celle du site. Notre 404 : axe 0 violation, 0 cible < 24 px | aucune |
| axe (réel, toutes pages) : `landmark-no-duplicate-contentinfo` (`.colophon` + `kyw-footer`) | Corrigé | `<footer>` du colophon remplacé par `<section aria-label>` ; axe 0 violation sur 404, accueil, carte, contact |
| Contact : og:title, og:description, twitter:card absents | Corrigé | meta ajoutées dans `Base.astro` (toutes pages) ; og:image laissé absent (pas d'image de partage dédiée) |
| Focus « Voir toute la carte » invisible | Non reproduit : contour 2 px jaune décalé de 2 px, visible sur capture ciblée | aucune |
| Survol : 3 cibles sur 5 sans réaction (accueil) | Non corrigé : liens de texte soulignés (a:hover épaissit le soulignement), mesure automatique sans effet visuel de fond | à juger à l'œil |
| Phrase « 9 h 00 à 23 h 00 » répétée | Non reproduite dans le HTML construit (espaces insécables) | aucune |
| robots.txt / sitemap, fontes .ttf | Hors périmètre maquette noindex ; woff2 non converti | noté |

Build final : passe (4 pages), noindex et `kyw-footer` présents sur les 4 routes, `pnpm index` passé. Serveur local arrêté par PID.

## 2. Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Horaires 9 h à 23 h (minuit ven. et sam.) | contact, accueil | issus du site officiel | confirmation du restaurant |
| À emporter | slot `.fill` | vide | infos du restaurant |
| Photo de clôture (serveur) | accueil | personne reconnaissable, ambiance | photo libre de droits ou accord |
| Jours fériés | pastille « Aujourd'hui » | non gérés | calendrier du restaurant |
| Image de partage og:image | meta | absente | visuel dédié |

## 3. Demande de matériel
Photo qui améliorerait le plus la page : une photo de salle ou de terrasse récente, 1920x1080, avec accord du restaurant.

## 4. Leçon
Les captures de la 404 ciblent la 404 racine du dépôt, pas celle du site (voir data/usage/test-4/lecons-proposees/).
