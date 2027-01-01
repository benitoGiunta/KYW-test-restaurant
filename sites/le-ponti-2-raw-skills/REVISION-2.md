# Révision · Le Ponti 2 raw-skills · passe 2

Périmètre : F0, F1, F2 de REVUE-2.md (les F3 ne sont pas traités).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-5 ancres de la carte mobile | corrigé | `scroll-margin-top` sur `.rubrique` et `.travee-carte` : 6.5rem sous 48rem, 3.5rem de 48 à 64rem (`src/styles/site.css`) | 4 rubriques, clic d'index en descendant et en remontant, à 360, 390, 767, 768, 900 px : 0 titre masqué sur 40. Marge sous la barre : 30 à 31 px (remontée), 78 à 79 px (descente sous 48rem) |
| F2-10 navigation sur deux lignes à 768-800 px | corrigé | `white-space: nowrap` sur les liens ; de 48 à 56rem, `gap` d'en-tête 1rem, `gap` de nav 1.1rem, `padding-inline` 1.25rem (`src/styles/site.css`) | 5 pages à 768, 800, 834, 880, 900, 1024 : en-tête 80 px, liens sur une ligne (43 px), débordement 0 |

Bilan : 2 corrigés, 0 refusé, 0 impossible (aucun F0). Build `pnpm build:site` passe, serveur arrêté. `DESIGN.md` inchangé.

Observé pendant la vérification, hors périmètre : après un clic d'index à 390 px, la puce active peut désigner la rubrique suivante (même famille que F3-8).
