# Révision 2 · Derenne & Associés (portfolio) · REVUE-2

Bilan : 3 findings corrigés (F1-1, F2-1, F2-2), 0 refusé, 0 impossible. Les F3 ne sont pas traités (hors révision ciblée).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 ancres depuis une autre page | corrigé | L'échange de page recharge les polices : la position est reposée après `document.fonts.ready`, sous le rideau (`src/engine/index.ts`), puis après `enter()` (`src/engine/astro.ts`) | Clic réel depuis l'accueil et Matières vers 7 fiches et 5 matières (16 liens), 360, 390, 390 mouvement réduit, 1440 : 0 écart de plus de 2 px (avant : 6 à 390, 8 à 1440) |
| F2-1 décalage sur connexion lente | corrigé | Replis de titres avec `size-adjust` mesuré sur Big Shoulders 800 et 900 (`src/layouts/Base.astro`, `src/styles/tokens.css`) | CPU x4 + 4G lente, une passe : CLS accueil 0,005 (1440) et 0,003 (390), Matières 0,004 (390) et 0,007 (1440), Avocats 0,002, Rendez-vous 0,001. Mesuré avec Liberation Sans ; Arial Narrow et Roboto non mesurés sur appareil |
| F2-2 « à distance » | corrigé | « Consultations uniquement sur rendez-vous. Premier rendez-vous à Namur ou à distance. » (`src/pages/rendez-vous.astro`) | grep dans `dist/` |

Contrôle métier après build : aucune ALERTE ; lignes §9 déjà jugées par la revue 2. Image OG inchangée (aucun texte de l'accueil modifié).
