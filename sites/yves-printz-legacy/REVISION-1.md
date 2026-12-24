# Révision 1 · Cabinet d'avocat Yves Printz (legacy, avocat-v1)

Périmètre : F0, F1, F2 de REVUE-1 (révision ciblée, sans QA complète). F3 non traités.

| Finding | Décision | Changement | Preuve |
|---|---|---|---|
| F0-1 majoration d'urgence | corrigé | `src/pages/nos-honoraires.astro` ; `majoration_urgence` ajouté à `data/avocats/yves-printz/donnees.json` (conditions générales, § tarification horaire) | grep dist « majoré de 25 » |
| F1-1 matières coupées | corrigé | `src/pages/index.astro` : liste complète des situations | grep dist « Défense pénale », « Impôts », « Pension alimentaire » |
| F1-2 lien déontologie | corrigé | `src/pages/mentions-legales.astro` : `https://avocats.be/deontologie` | grep dist |
| F2-1 lignes non cliquables | corrigé | `src/styles/page.css` : titre de matière souligné (bronze) au repos | capture de l'index 1440 ; `text-decoration-line: underline` à 390 |
| F2-2 Google Fonts | corrigé | 4 woff2 latin dans `public/fonts/`, `@font-face` et préchargements dans `Base.astro` | 0 requête Google, 4 polices chargées, CLS 0 (sans limitation réseau) |
| F2-3 JSON-LD | corrigé | `LegalService` dans `Base.astro` ; `geo` ajouté à `site.ts` (source `donnees.json`) | présent sur toutes les pages du dist, JSON lu dans le navigateur |
| F2-4 « en droit et en droit » | corrigé | `src/pages/index.astro` | grep dist « titulaire d'une licence » |

Contrôles : build exit 0 ; accueil et honoraires à 1440 et 390 px sans erreur ni débordement ; sloplint (src) 0 FAIL.

Bilan : 7 corrigés, 0 refusé, 0 impossible. Publiable (F3 restants, non bloquants).
