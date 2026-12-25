# Révision 1 (avocat-v2), davreux-avocats awwwards

Périmètre : F0, F1, F2 de REVUE-1.md. F3 non traités. 6 corrigés, 0 refusé, 0 impossible.

| Finding | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F0-1 | corrigé | Ligne « Photos : THALES » et sa règle CSS supprimées (Base.astro, site.css) | grep dist/ : 0 |
| F0-2 | corrigé | « Appelez le cabinet ou écrivez-lui. » (matieres.astro) | grep dist/ |
| F1-1 | corrigé | Bandes en `min-height` au lieu de `height` : la bande grandit avec son texte (site.css) | 900, 960, 1024, 1100, 1180 px : aucun texte coupé ; capture 1024x700 |
| F2-1 | corrigé | Largeur de la règle bornée à `100% + gouttière - 6px` (site.css) | `scrollWidth` = fenêtre à 320, 360, 390 et jusqu'à 1920, pendant le balayage |
| F2-2 | corrigé | Au défilement, la règle s'arrête seulement sur les bords des bandes (thales.ts, `crans`) | 1024 et 1440, défilements 100, 250, 400, 600 : aucun texte barré au repos |
| F2-3 | corrigé | Un seul responsable (le cabinet), texte proposé par la revue (mentions.astro) | grep dist/ |

Build : exit 0, 6 pages. Contrôle métier : aucune ligne ALERTE (la ligne §9 « Expertise immobilière » est l'intitulé publié par le cabinet).
Image OG non régénérée : aucun texte du premier écran n'a changé. Le balayage de repos (3,6 s, transitoire) traverse toujours la figure.
