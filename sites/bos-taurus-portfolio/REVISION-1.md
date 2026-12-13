# Révision 1 · Bos Taurus portfolio

| id | décision | changé (fichier) | vérifié |
|---|---|---|---|
| F1-1 en-tête transparent | corrigé | `src/motion/braise.ts` (classe `is-solid` si scrollY > 8), `src/styles/base.css` (fond bg 90 %, blur 8 px, filet) | mesure : fond 0,9 et blur(8px) après défilement à 1440 et 390 ; transparent en haut de page |
| F2-1 bœuf/cœur | corrigé | `site.ts`, `carte.json`, `carte.astro`, `index.astro`, `maison.astro`, `Base.astro` ; « 12H » devenu « 12 h » ; noms de fichiers photo conservés | grep `dist/` : 0 « boeuf »/« coeur » hors chemins d'images |
| F2-2 notes d'agence | corrigé | `carte.astro`, `index.astro` : « Carte du moment, prix susceptibles de changer. » | grep `dist/` : 0 « consultée », 0 « n'est documenté » (reste « droits à confirmer » du colophon photos, hors liste) |
| F2-3 aria-label sur `<p>` | corrigé | `braise.ts` : SplitText `aria: 'none'` | axe : 0 violation sur accueil 1440 et 390 |
| F2-4 contentinfo dupliqué / region | corrigé | `Footer.astro` (section « Coordonnées »), `Thermo.astro` (aside), `Barre.astro` (nav) | axe : 0 `landmark-no-duplicate-contentinfo`, 0 `region` sur accueil, carte, maison à 1440 et 390 ; `packages/kyw-footer` intact |
| F2-5 origines répétées | corrigé | `index.astro` : bandeau = noms de coupes dédoublonnés | à l'écran : liste d'origines seule porte les lieux |
| F3-1 à F3-5 | non traités (hors liste F0-F2) | | F3-5 : à signaler au propriétaire de `packages/kyw-footer` |

Build : `pnpm build:site` OK (5 pages), 0 erreur JS. Pas de QA complète (revue suivante). Hypothèse : en-tête reste transparent tout en haut de page (scrollY <= 8).
