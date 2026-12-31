# Révision 2 · Yummy Ramen · raw-skills (réponse à REVUE-2)

Révision ciblée : 0 F0, 1 F1, 2 F2. 3 corrigés, 0 refusé, 0 impossible. Les F3 ne sont pas traités. Fichier modifié : `src/styles/global.css`.

| id | décision | changement | preuve |
|---|---|---|---|
| F1.1 carte illisible de 761 à 900 px | corrigé | une seule colonne de plats et index horizontal jusqu'à 1000 px (`max-width: 1000px`) ; de 761 à 1000, l'index défile avec la page et la barre de filtre reste collante | 0 mot coupé (familles ouvertes) à 390, 760, 761, 768, 820, 900, 1000, 1001, 1024, 1100, 1101, 1440 ; capture `/carte/` à 768x900 |
| F2.1 titre sous le disque de 1361 à 1400 px | corrigé | règle d'écran moyen portée de 1360 à 1500 px | 0 % de « Yummy » et « Ramen » sur le disque à 1024, 1361, 1366, 1400, 1440, 1500, 1501, 1600, 1920 ; capture à 1366x768 |
| F2.2 index recouvert par les plats | corrigé | jusqu'à 1000 px, index horizontal ; au-delà, `minmax(0, 1fr)`, bande réduite, liens à .9375rem sans marge latérale (« Accompagnements 19 » dépassait encore de 16 px) | 0 px de débordement des liens à 1001, 1024, 1100, 1101, 1440, 1920 ; capture à 1024 |

Build `pnpm build:site` réussi ; largeur de page égale à la fenêtre à toutes les largeurs mesurées. Captures hors dépôt (scratchpad de session).
