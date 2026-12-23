# Rapport avocats-d14

**Concept.** Une question, deux voies : la route du site se divise et le visiteur choisit la sienne.

## État QA (phase 3)

- Build : 17 pages. Audit : 0 FAIL, 60 WARN (phrases répétées par conception, `robots.txt` et sitemap non vus à la
  racine de l'origine, tirets présents dans les textes du cabinet).
- 17 pages à 1440 et 390 px (mouvement réduit) : 0 erreur console, 0 violation axe sérieuse, pas de débordement.
- Accueil (mesure de l'agent captures, avant les retouches) : CLS 0, LCP mobile 1,3 s ; fiche famille 1,1 s, CLS 0,002.
- Clavier : lien d'évitement, voies (desktop) et bandes (mobile) atteintes ; Entrée ou toucher ouvrent la voie.
- Corrigé : formulaire de rendez-vous qui débordait de 44 px à 390 px, liste des matières qui repoussait le titre des
  fiches en mobile, titre de 85 caractères, tiret des horaires.
- La violation de contraste des captures « 404 » venait de la 404 de la racine du dépôt (URL sonde), pas du gabarit.

## Placeholders

Export `placeholders` de `src/data/site.ts` (champs non prouvés, avec `placeholder: true`). Étapes et documents du
rendez-vous marqués « exemple » ; premier rendez-vous (durée, coût) inconnu et non affiché.

## Ce qui manque

- Relecture par le cabinet des `fils` (forme et nœuds), des textes repris de sa FAQ et des honoraires.
- Envoi réel des formulaires. Droits des portraits à confirmer.

## Leçons structurelles

- Un `select` à options longues dans un label en grille déborde en mobile : colonne `minmax(0,1fr)` et `min-width: 0`.
- L'URL sonde 404 de `shoot.mjs` tombe sur la 404 de la racine servie, pas sur celle du gabarit : tester `404.html`.
