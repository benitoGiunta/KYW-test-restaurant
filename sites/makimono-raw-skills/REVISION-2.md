# Révision raw-skills · Makimono · passe 2

Révision ciblée de REVUE-2 : aucun F0, un F1, aucun F2. Les F3 ne sont pas traités (hors périmètre).

| id | décision | changement (`src/styles/global.css`) | preuve |
|---|---|---|---|
| F1-1 débordement de la carte sur tablette | corrigé | `flex-wrap: wrap` sur `.famille > summary` ; `.plats` sur une colonne sous 64rem (au lieu de 48rem) | Playwright sur `carte/` à 320, 360, 390, 767, 768, 800, 834, 900, 1024, 1440, 1920 : débordement de page 0 px, 0 élément hors de sa carte, familles à l'ouverture puis toutes ouvertes ; capture à 768 ; build OK |

Le second changement répond à un défaut trouvé en vérifiant le premier : familles toutes ouvertes à 768 px, les Sushi Rolls sortaient encore de 11 px de leur carte (« dès 8,20 € » sur deux colonnes).

Non vérifié : les autres pages (la classe `.plats` n'existe que sur la carte) ; `pickup.deliverect.com/makimono/` reste à ouvrir dans un navigateur avant publication.
