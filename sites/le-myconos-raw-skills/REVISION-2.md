# Révision 2 · Le Myconos · raw-skills

Périmètre : F0, F1, F2 de REVUE-2.md (aucun F0). Les F3 ne sont pas traités.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `.famille { scroll-margin-top: 8rem }` sous 900 px, 12.5rem quand « Sans viande » est coché, sa note agrandissant la barre (`src/styles/global.css`) | clic dans l'index et changement d'adresse à 320/390/600/820/900/1440, filtres « tout » et « sans viande » : 24 mesures sur 24 avec le titre sous la pile collante ; chargement de `/carte/#vins-grecs` à 390 : titre à y = 209, pile à 193 ; capture relue |
| F2-1 | corrigé | « Calamars enfant » passe en `mer`, les 9 autres plats enfants restent en `terre` (`src/data.js`) | « De la terre » : 9 plats enfants, calamars masqués ; « De la mer » : seul « Calamars enfant » ; `data-genre="mer"` dans `dist/` |

Rebuild : `scripts/q.sh myco-rev2-build pnpm build:site sites/le-myconos-raw-skills` (exit 0). Desktop inchangé (règles sous 900 px seulement). Ni commit ni publication.
