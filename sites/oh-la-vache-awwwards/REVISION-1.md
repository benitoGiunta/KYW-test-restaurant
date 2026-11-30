# Révision 1 · Oh la Vache ! awwwards

| id | décision | changement | preuve |
|---|---|---|---|
| F0 | aucun | n/a | n/a |
| F1-1 | corrigé | `site.css` `.tete` : fond plein `#0c0c0c`, `mix-blend-mode: difference` retiré (le texte blanc, la marque et le bouton Appeler étaient déjà prévus pour fond noir). Le titre collant (`top: 5rem`) reste sous l'en-tête (~57 px). | axe `color-contrast` à 4 positions de défilement, 4 pages × 1440/390 px : 0 violation (un nœud transitoire à 500 ms sur une légende en cours de révélation, 0 après 2,5 s) ; captures carte 1440 et 390 lisibles |
| F2-1 | corrigé | `carte.astro` : id `r-<heure>-<index>` | 0 id dupliqué dans `dist/.../carte/index.html` ; axe `landmark-unique` 0 |
| F2-2 | corrigé | `.nl` : `gap: 0.4em` | build ; non recapturé en haut de carte 390 px |
| F2-3 | corrigé | `photos.ts` alts et légendes (`index.astro`, `histoire.astro`) alignés sur `sujet` | grep : plus de « tables dressées », « en journée », « Le soir » |
| F2-4 | corrigé | `Footer.astro` : « selon le site du restaurant » ; JSON-LD inchangé (conforme à `donnees.json`) | grep dist : présent |
| F3-1 | corrigé en passant | crédit « Photos : Oh la Vache ! · Police » | build |
| F3-2 à F3-6 | non traités (hors liste) | | |

Bilan : 5 corrigés (F1-1, F2-1 à F2-4), 0 refusé, 0 impossible. Rebuild via `scripts/q.sh` : OK. Hypothèse : en-tête noir fixe quel que soit le thème de section. DESIGN.md non modifié (le changement est un détail d'en-tête). Publiable : oui.
