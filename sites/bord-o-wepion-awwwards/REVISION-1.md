# Révision 1 · Bord'O awwwards (revue REVUE-1.md)
Hypothèses : photos de plats non prouvées retirées plutôt que remplacées ; « Comptoir » = Comptoir de l'Écailler (dossier.md).

| Finding | Décision | Changement | Preuve |
|---|---|---|---|
| F1-1 photos/plats | corrige | `site.ts` : plus de `photo` sauf Tartare (tartine) ; `index.astro` : cercle vide à liseré pour les 4 autres (`.rond--vide`) ; `carte.astro` : bandes = ambiance (soir, banquettes, ronde, vue Meuse) | capture `.signatures` 1440 : seule la tartine garde une vignette |
| F1-2 « nouvel onglet » | corrige | `target="_blank" rel="noopener noreferrer"` sur Réserver en ligne, plan (réservation et pied), carte des boissons ; mention « (nouvel onglet) » ajoutée où absente | grep dist : `target="_blank"` 1 / 3 / 2 / 1 / 1 par page |
| F2-1 espaces insécables | corrige | U+00A0 avant : ; ? ! » et après « dans `site.ts`, `carte.ts`, 404, carte, histoire, index, réservation, Footer | script sur texte visible du dist : 0 occurrence restante |
| F2-2 contraste « Venir par l'eau » | corrige | 2e dégradé sombre à gauche de `.eau-venir::before` | pixels sous le texte (Range) : titre min 5,87:1 (1440), 4,99:1 (390) ; paragraphes ≥ 5,09:1 ; axe color-contrast reste « à vérifier » (pseudo-contenu) |
| F2-3 double contentinfo | corrige | `Footer.astro` : `<footer>` en `<section aria-label="Contact et horaires">` | axe : 0 violation sur 5 pages x 1440/390 (ni landmark ni region) ; 1 `<footer>` par page |
| F2-4 textes carte | corrige | « à la carte du Comptoir » ; « vins » retiré | grep dist : 0 « détail sur place », 0 « vins) » |
| F3-1 pied | corrige (bonus) | titre du pied divisé par 2, mot coloré supprimé | pied 887 px à 1440 |
| F3-2 à F3-5 | non traités (hors liste) | | |

Débordement : scrollWidth = largeur de fenêtre sur 10 cas (5 pages x 1440/390). Build final `pnpm build:site` exit 0. Serveur arrêté. Pas de QA complète (revue suivante).
