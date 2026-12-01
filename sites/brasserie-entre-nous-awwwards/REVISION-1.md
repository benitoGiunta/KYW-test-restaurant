# Révision 1 · Brasserie Entre Nous · awwwards (F2 seulement, ciblée)

| id | décision | changé | preuve |
|---|---|---|---|
| F2-1 | corrige | `src/pages/a-propos.astro` (chapeau : « …une carte lisible, ouverte du lundi au samedi. ») ; `src/data/site.ts:44` (« Le nom dit le reste : une table à Namur, entre nous. ») | grep `parler bas`/`parle bas` dans `dist/.../a-propos/index.html` : 0 ; la 404 (« dite à voix trop basse ») gardée |
| F2-2 | corrige | `src/styles/site.css` : `.lien` en `inline-flex` (le `min-height: 1.5rem` existant ne s'appliquait pas à un lien inline) | `getBoundingClientRect` : 0 lien < 24 px à 768, 390, 1440 sur accueil, a-propos, reservation ; scrollWidth = largeur (0 débordement) |
| F2-3 | corrige | `src/components/Footer.astro` : 3 titres du pied `h3` -> `h2.etiquette` (rendu identique : 12 px, 600, marges 0/12 px) | axe `heading-order` sur `404.html` à 1440 : 0 violation |

F3 non traités (hors périmètre de cette passe ciblée). Pas de changement de DESIGN.md. Build OK (`q.sh revision-build`). Hypothèse : la phrase de remplacement ne porte que sur des faits du dossier (ville, jours d'ouverture).
