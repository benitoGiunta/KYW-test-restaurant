# Révision 2 · Dumont Bouge · raw-skills

Périmètre : findings F0/F1/F2 de REVUE-2.md (F0 : aucun). F3 et points « à trancher avec le client » non traités.

| Id | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F1-A étiquettes Dagobert chevauchées | corrigé | `src/styles/site.css` : sous 30rem de large pour le tableau, les 5 formats passent sur deux rangs (`repeat(3, minmax(0, 1fr))`) ; la réduction de police sous 22.5rem est retirée | carte à 320, 360, 390, 430, 480 px : 3 colonnes, 0 cellule débordante, 0 étiquette plus large que sa cellule ; captures `.shots-dumont-bouge-raw-skills-rev2/dagobert-320.png` et `-390.png` lues |
| F2-A tableau tronqué 768-860, axe sérieuse | corrigé | `src/styles/site.css` : `.formats { container-type: inline-size }` et mise en lignes par `@container (max-width: 36rem)` au lieu de la requête de fenêtre | 17 largeurs de 320 à 1440 : `scrollWidth` du tableau égal à sa largeur, `scrollWidth` de la page égal à la fenêtre ; axe à 320, 390, 768, 1440 : 0 violation ; capture `dagobert-768.png` lue (colonne Sandwich visible) |

Build : `pnpm build:site` passe (5 pages). Corrigés : 2 ; refusés : 0 ; impossibles : 0.
