# Révision 1 (avocat-v1), revue passe 1

12 findings F0 à F2 : 12 corrigés, 0 refusé, 0 impossible. F3 hors périmètre (F3-3 disparaît avec F0-1).
Preuves : build (7 pages), mini-script Playwright à 1440, 390, 360 et 320 px sur `dist/` servi, grep sur `dist/`.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | TVA 21 % et frais comptés séparément après chaque 125 € (index, rendez-vous, site.ts) ; bloc géant supprimé (honoraires) | grep : 3 occurrences de « 125 », toutes suivies des deux phrases ; 0 `.tarif` |
| F1-1 | corrigé | `enter()` défile vers l'ancre (engine/index.ts, engine/scroll.ts `jumpTo`) | clic sur les 3 entrées à 1440, 390, 320 : hash posé, cible à top = 0 |
| F1-2 | corrigé | adresse sous les boutons (index) | bas de l'adresse : 643 px sur 844 (390), 624 sur 800 (360) |
| F1-3 | corrigé | `.tete h1` à 11vw sous 22 rem (site.css) | 320 px : scrollWidth 320 sur cabinet, honoraires, mentions, rendez-vous, matières |
| F1-4 | corrigé | soulignement de `main p a, dd a, .ligne div a` (site.css) | style calculé « underline » sur mentions et rendez-vous |
| F2-1 | corrigé | coupes marquées « […] » (index) | grep dist/index.html |
| F2-2 | corrigé | `.meta`, signature, talon, navigation mobile à 16 px au moins ; descriptions de matières au corps ; boutons 17 px (site.css) | 0 élément contrôlé sous 16 px |
| F2-3 | corrigé | chapeau du cabinet supprimé ; master retiré de la liste (cabinet.astro, site.ts) | 1 seule occurrence de « gestion fiscale » sur /cabinet/ |
| F2-4 | corrigé | talon en `<section>`, signature de citation en `<p>` (Base, index) | un seul `<footer>` (kyw-footer) sur l'accueil |
| F2-5 | corrigé | photo au téléphone à la place de la photo d'entretien (index) | image d'entretien absente du dist |
| F2-6 | corrigé | « Ce site n'envoie… » (mentions) | grep : 0 « Cette maquette n » |
| F2-7 | corrigé | hero bureau moins haut (site.css) | 1440 × 900 : première ligne surlignée, bas à 848 px (capture) |
