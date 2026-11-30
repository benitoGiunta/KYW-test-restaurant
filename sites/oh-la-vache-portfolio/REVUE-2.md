# Revue portfolio · Oh la Vache ! · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un grill convivial crème et noir, où l'on attrape des tirages photo comme sur une table, avec des taches de vache sur les bords des héros ; le vrai logo (tête de vache) est maintenant dans l'en-tête.

Preuves : dist vérifié frais (aucun fichier de `src/` plus récent que `dist/.../index.html`, 17:02) ; serveur propre port 4741 (PID 13552, arrêté) ; mesures propres sur 6 pages x 2 largeurs (1440, 390 : console, requêtes, débordement, axe-core complet, cibles < 24 px, landmarks, logo, mention, robots) ; JSON-LD ; planches et captures de `.shots-oh-la-vache-portfolio-revue2/` (`home/d-01-hero.png`, `home/m-06-scroll.png`, `home/planche.png`). Texte confronté à `donnees.json` (horaires, réservation, téléphone) et `dossier.md`.

## Vérification des corrections annoncées (REVISION-1)
| id | résultat | preuve |
|---|---|---|
| F1-1 bandeau | **partiel** : « Service du soir » et « via Téléphone » ont disparu, mais le nouveau texte est faux le week-end (voir F1-1b) | grep dist : 0 « Service du soir », 0 « via Téléphone » ; `d-01-hero.png` : « Réservation par téléphone : +32 494 29 44 72 » correct |
| F1-2 « arrivée jusqu'à » | confirmé | grep dist : 0 occurrence ; bandeau mesuré « Ouvert jusqu'à 22:30 » (lundi, cohérent) |
| F2-1 titre histoire | confirmé | `<title>La maison \| Oh la Vache !` |
| F2-2 terrasse | confirmé | « Pour réserver une table ou poser une question, appelez le … » |
| F2-3 slop | confirmé en partie | 1 eyebrow par page d'accueil (mesure), `em` des titres 4 (desktop) à 5 (mobile) mais rendus en romain d'après la révision ; palette crème/terracotta inchangée |
| F2-4 identité | partiel, accepté | logo réel présent dans l'en-tête des 6 pages (mesure `logo: true`) ; hero sans photo, choix motivé (la table à attraper est le concept) |
| F2-5 axe | **non confirmé** : un seul `<footer>` (landmark OK), mais l'accueil garde 1 violation axe serious (F2-1 ci-dessous) | axe 1440 et 390 : `color-contrast:serious:1` sur l'accueil |

## Findings
Bilan : F0 = 0, F1 = 1, F2 = 2, F3 = 4. Build OK (dist présent, 6 pages). 0 erreur console, 0 requête en échec, 0 débordement (scrollWidth = fenêtre sur 12 mesures), 0 cible < 24 px, 1 `h1` par page, noindex, mention « Maquette KYW, certaines données sont illustratives » et pied KYW (logo unique) présents sur les 6 pages, `robots.txt` et sitemaps présents.

### F1
- **F1-1b · T-faux · bandeau, toutes les pages** (`src/components/Marquee.astro:4`) : « Ouvert 7j/7 de 11:00 à 22:30 » est faux du vendredi au dimanche : `donnees.json` donne 11:00-23:45 ces jours-là, et le pied de page du site l'affiche (« Vendredi 11:00 à 23:45 », `m-06-scroll.png`). Le samedi, le bandeau dira donc « Ouvert jusqu'à 23:45 » à côté de « de 11:00 à 22:30 ». La passe 1 proposait « 22:30 ou 23:45 ». Correction : « Ouvert 7j/7 de 11:00 à 22:30 (23:45 du vendredi au dimanche) » ou simplement « Ouvert 7j/7 dès 11:00 ».

### F2
- **F2-1 · axe serious (accueil, 1 nœud, 1440 et 390)** : mot fantôme « Grill » (`p.avis__mot`, `aria-hidden`), contraste 2,29:1 (#e19788 sur #fffdf8). Décoratif, mais `aria-hidden` n'exclut pas axe ; la QA le signale aussi. Correction : teinte plus soutenue ou fond du mot rendu à ≥ 3:1.
- **F2-2 · typographie française (non traitée, passe 1 F3-2)** : apostrophes droites : 6 sur l'accueil, 49 sur la carte, 2 à 5 ailleurs ; espaces simples avant « ! ? : ; » (16 sur l'accueil, 18 sur la carte), « à table ! » peut se couper avant le point. Correction : U+2019 et U+00A0 par script sur `site.ts` et les `.astro`.

### F3
- **F3-1 · poids** : `entrecote-frites.webp` 472 Ko, `dessert-fondant.webp` 397 Ko, `terrasse-canapes.webp` 352 Ko (> 300 Ko).
- **F3-2 · finitions** : « À table ! » du pied coupé en son milieu par la bande de la mention à 390 px (`m-06-scroll.png`) ; taches du hero coupées par le haut, celle de droite touche le verre (`d-01-hero.png`) ; le logo de 38 px est rogné à droite (« Oh la vache ! » tronqué dans le disque).
- **F3-3 · pictos génériques** : parasol, frites, bouteille, fourchette, citron du gabarit guinguette restent au hero ; seul le verre et la vache parlent du lieu.
- **F3-4 · QA** : LCP mobile histoire 4 320 ms et CLS desktop 0,049 relevés par la QA (throttling 4x CPU) non reproduits : mes mesures sans throttling donnent LCP 68 à 108 ms et CLS ≤ 0,005 sur histoire, terrasse et accueil ; le CLS 0,049 reste à surveiller (seuil 0,05).

### Faux positifs de la QA (ne pas corriger)
- « no robots.txt / no sitemap » : présents dans `dist/oh-la-vache/portfolio/`.
- « sentence repeated 2x » : seconde copie du bandeau `aria-hidden`.
- Violation axe sur la 404 (2 nœuds) : non reproduite (0 violation à 1440).

## Ce qui est bien (à ne pas casser)
1. Contenu exact : carte inchangée (226 plats conformes), téléphone, adresse 581, réservation par téléphone seulement, aucune invention, titres de pages justes.
2. Robustesse : 0 console, 0 débordement, LCP/CLS excellents, JSON-LD `Restaurant` avec adresse et horaires sur 404 et accueil.
3. Identité renforcée : logo réel dans l'en-tête, signature « table à attraper » et taches de vache intactes.
