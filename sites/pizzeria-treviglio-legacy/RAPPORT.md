# Pizzeria Treviglio · variante legacy · 17/12/2026

## 1. Approche conservée vs site d'origine
| | Origine | Legacy |
|---|---|---|
| Type | multi-pages (accueil, carte, à propos, contact) | idem, 4 routes + 404 |
| Hero | verre blanc sur photo floutée, bandeau cookies | titre + index de la carte (68 plats) |
| Nav | en-tête classique | masthead aligné à l'arête ; panneau popover sous 60rem |
| Carte | liste avec prix | chapitres, barre collante, prix tabulaires |
| Animations | défilement doux SPA | aucune (caractère still), reduced motion à 0,01 ms |
Dérogation : vidéo « Signature Treviglio » retirée (phase 1, mentionnée au DESIGN.md).

## 2. Axes traités
Tokens, capitales espacées, gouttières mobiles, `dvh`, hero court, horaires dits une fois, une matière (lie-de-vin), photos en tirages : faits, preuves au DESIGN.md. Non traité : og:image, canonical, polices en woff2 (WARN audit, hors périmètre maquette).

## 3. Résultat sloplint
Before : 226 FAIL, 46 REFLEX. After : 0 FAIL réel (gate 34 faux positif `@import`), REFLEX 44c, 59, 77, 79 waivés (hero court assumé, rythme des coupures), WARN 49 (libellés longs) écartés : `.btn` est en `nowrap` (`page.css:24`). Kept : « nothing recorded » (le before porte sur `site-actuel/*.html`, non rendus par l'outil) ; liens, `tel:`, `mailto:`, formulaire vérifiés à la main en phase 2. Dropped : vidéo. Render : 20 captures `.hallmark/shots/`. Build : OK, 5 pages, `pnpm index` OK.

## 4. Reviews
Hero review et finish review : auto-notation `self`. Finding unique : à propos à 375 px, corps de texte écrasé en colonne d'une lettre (sélecteur `:not()` plus spécifique que la règle responsive) ; corrigé, vérifié (corps 343 px). QA captures : 0 erreur console, CLS < 0,01, LCP mobile max 1,6 s (carte), axe 0 sur les vraies pages. Ce que l'ancien site faisait mieux : un bouton Itinéraire dans le hero et la vidéo d'ambiance. Jury non lancé.

## 5. Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Envoi du formulaire | `/contact/` (`data-placeholder`) | non branché, message honnête | backend du client |
| Avis (3) | accueil | repris mot pour mot, auteur et plateforme inconnus | à vérifier avec le client |
| Photos | partout | 8 vignettes 300 px agrandies | photos haute définition |
Slots `.fill` : 2 (note formulaire, champs obligatoires). Aucune donnée inventée.

## 6. Demande de matériel
Photo qui améliore le plus : le four à bois en action, 1920 x 1080 (hero et tirage de l'accueil). Aussi : salle (1600 px), un plat de pizza vu du dessus, coordonnées GPS confirmées pour l'itinéraire.

## 7. Leçons
Un sélecteur `:not()` dans la règle de base bat une règle responsive plus courte : lister les sélecteurs de base avec `:not()` en écrivant le bloc mobile (proposée dans `data/usage/test-4/lecons-proposees/`).
