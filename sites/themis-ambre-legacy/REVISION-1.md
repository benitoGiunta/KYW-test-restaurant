# Révision legacy · Themisambre · passe 1

Périmètre : F0, F1, F2 de REVUE-1.md (F3 non traités). Chemins relatifs à `src/`.

| id | décision | changement (fichier) | vérification |
|---|---|---|---|
| F0-1 | corrige | paragraphe « droit commercial / commerçant » supprimé (`pages/droit-civil-et-entreprises.astro`) | grep dist « commerçant », « actes de commerce » : 0 |
| F1-1 | corrige | texte de la revue, curatelle rétablie (`data/site.ts`, page civil) | grep dist « mandat de curateur » : accueil, domaines, page civil |
| F1-2 | corrige | phrase sur le protocole et l'homologation retirée (`pages/actualites.astro`) | grep dist « homologuer » : 0 |
| F2-1 | corrige | « Ce site n'enregistre… » (`cabinet/informations-legales.astro`) | grep « site de maquette » : 0 |
| F2-2 | corrige | chapeau des CG supprimé ; « Le cabinet traite aussi les litiges familiaux. » | grep des deux anciennes phrases : 0 |
| F2-3 | corrige | texte tiré de la présentation du cabinet (disciplines avec les droits intellectuels) pour « Droit des étrangers » (`data/site.ts`) | présent dans dist |
| F2-4 | corrige | entrée d'actualité sans texte retirée | grep : 0 |
| F2-5 | corrige | page équipe : avocats en h2, même taille que la secrétaire ; accueil : h3 ; h2 masqué avant la liste des domaines (classe `.sr-only` ajoutée) | 1440/390/360 : aucun saut de niveau, trois noms à la même taille |
| F2-6 | corrige | droit pénal et médiation ajoutés, lien vers les domaines (`pages/cabinet.astro`) | build, mesure de la page |
| F2-7 | corrige | chapeau cité entre guillemets avec « Source : AVOCATS.BE » ; « peut demander moins » (`pages/mediation.astro`). Le lien vise `https://avocats.be` : l'adresse citée par le cabinet (`/fr/la-médiation`) répond 404 | grep dist |
| F2-8 | corrige | h1 : `opsz` 11 et graisse 500 (`styles/page.css`), `public/og.png` recomposé. `opsz` 24 à 48 seul ne changeait presque rien | capture du titre à 1440 |
| F2-9 | corrige | classe `.lien` (44 px) sur e-mail, plan d'accès, médiation, déontologie | aucun `a.lien` visible sous 44 px (1440/390/360) |

Contrôles : build via `scripts/q.sh` (14 pages) ; débordement 0 sur les 8 pages touchées ou voisines ; sloplint 0 FAIL, 0 WARN (lancé avant le dernier réglage `opsz`/graisse).
