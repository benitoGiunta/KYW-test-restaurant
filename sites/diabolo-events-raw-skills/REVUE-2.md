# Revue raw-skills · La Piste Mettet (Diabolo Events) · passe 2

Verdict : **PUBLIABLE** (F0 : 0 · F1 : 0 · F2 : 0 · F3 : 9)

Lecture en une ligne de l'idée du site : la soirée raclette racontée comme un Grand Prix au circuit de Mettet (écuries, virages, grille de départ, damier, coulée).

Base : captures et chiffres de `QA-revue2.md` (planches accueil et carte ; build exit 0), `dist/` du 02/01 à 02:55, plus récent que `src/` et antérieur aux captures. Complément sur un serveur propre (port 4617, arrêté) : 5 pages x 360, 390, 768, 1024, 1440, 1920 px (axe complet, console, requêtes, débordement, cibles, liens) ; Grand Prix, Infos et `404.html` vus à 1440 et 390 ; héros, menu, ancre et navigations ciblés.

Mesures : 0 violation axe, 0 erreur console, 0 requête en échec, 0 débordement, 0 cible < 24 px, 0 lien interne mort sur les 30 chargements ; CLS 0 et LCP mobile bridé (CPU x4) 724 à 860 ms ; `noindex`, mention et logo KYW présents. Les URL externes n'ont pas été appelées.

## Vérification des corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| F1-1 « à volonté » conditionné | fait | meta, chapeau et grille : « formules écurie, dès 4 pilotes » (reste le JSON-LD, F3-9) |
| F1-2 privatisation et devis | fait | bloc « De 30 à 75 personnes » et lien `/entreprises/` sur accueil et Infos |
| F1-3 règlement | fait | nom d'écurie, commissaires, critères, podium chaque soir, conformes à `reglement` et à `site-actuel` |
| F2-1 ordre des formules | fait | P1 Podium, P2 Grand Prix, P3 Grande Tablée (accueil, carte) |
| F2-2 suppléments et mentions | fait | 5 €, 8 €, 9 €, allergènes, TVAC sous la carte |
| F2-3 ancre des virages | fait | `#virage-2` : haut de section = bas de barre (134 px à 390, 146 à 1440) ; 3 prix à l'écran |
| F2-4 transition | fait | `d-90-transition-a` : balayage net, aucun titre superposé |
| F2-5 en-tête mobile | fait | 66 px à 360, 390 et 768 ; menu ouvert, 3 liens |
| F2-6 plan du circuit | fait | « La tour » retirée, « Schéma illustratif : ce n'est pas un plan du circuit » |
| F2-7 note Google | fait | 0 `aggregateRating` sur les 5 pages |
| F2-8 texte de dossier | fait | chapeau réécrit, section société absente |
| F2-9 images OG | fait | 4 images en Big Shoulders, titre détaché de la photo |
| F2-10 accroche | fait | « À table. Prêts. Raclez. » en tête du chapeau, CTA dans le premier écran |

13 corrections annoncées, 13 vérifiées ; aucune régression vue. Les 15 plats et prix de `donnees.json` sont sur la carte.

## Scores /10

- **Design : 8.** Système encre, crème, fromage tenu sur les 5 pages et les OG.
- **Usabilité : 8.** Ancre juste, en-tête de 66 px, prix et horaires immédiats ; menu sans fermeture par Échap.
- **Créativité : 7.** Le classement est désormais raconté ; la grille de départ et la coulée portent l'idée.
- **Contenu : 8.** Faits conformes, condition des formules dite ; apostrophes mêlées.
- **Technique : 9.** Axe 0, CLS 0, LCP mobile sous 1,1 s, page la plus lourde environ 410 Ko.

## Findings

Aucun F0, F1 ni F2. Les F3-1 à F3-5 viennent de la passe 1 (hors périmètre de la révision) et restent visibles.

- **F3-1** Apostrophes mêlées : 12 droites et 2 courbes dans le `main` de la carte (« L'Échappée », « à l'huile » contre « L’écurie »). Normaliser en « ’ » à l'affichage (`src/data.js`).
- **F3-2** `pages/infos/index.astro:30` : « P1 » à « P7 » devant les jours, sans sens. Les retirer.
- **F3-3** `pages/infos/index.astro:14` : à 1440, « 2e / étage » coupé en fin de ligne. Espace insécable (aussi ligne 45).
- **F3-4** Accueil 390 : le sur-titre chevauche le bas de la photo et laisse « éphémère » seul (`home-390`, `m-01-hero.png`). Le raccourcir ou le descendre.
- **F3-5** Accueil 390 : les lignes Jura, Morbier, Fumé sont des liens sans signe au repos (`m-02-scroll.png`). Montrer la flèche au tactile.
- **F3-6** `pages/carte/index.astro:33` : l'espace disparaît au build (`95&nbsp;€<small>par pilote</small>`), on lit « 44 €par pilote » (carte `m-02-scroll.png`). Ajouter `{' '}` ou une marge.
- **F3-7** `components/Entete.astro:22` : le menu `<details>` ne se ferme ni par Échap ni par un toucher hors du panneau (mesuré à 390).
- **F3-8** Téléphone en paysage (844x390) : la photo d'accueil (563 px) occupe tout l'écran, h1 bas à 857 px. Plafonner sa hauteur.
- **F3-9** `layouts/Base.astro:15` : JSON-LD `servesCuisine` « Raclette à volonté » sans condition. Écrire « Raclette, cuisine de brasserie ».

## Écartés

- `pageerror` « Transition was aborted » du QA sur la carte : non reproduit en 12 navigations (1440 et 390) ; le site n'a aucun script, c'est la transition native abandonnée par Chromium pendant la capture.
- Axe `color-contrast` et cible du « 404 » QA : page brute de `serve.mjs` ; `404.html` est propre.
- Lien d'évitement « non premier arrêt » : la première tabulation donne « Aller au contenu ».
- WARN tirets (noms de plats), robots et sitemap (chemin de base, `sitemap-index.xml` présent).

## Ce qui est bien (à garder)

1. Carte complète avec prix, suppléments et mentions, ancres des virages justes sous la barre collante.
2. Règlement en trois tours et bloc Grand Prix privé, fidèles aux faits du client.
3. En-tête mobile d'une ligne et premier écran (accroche, condition, action, dates).
