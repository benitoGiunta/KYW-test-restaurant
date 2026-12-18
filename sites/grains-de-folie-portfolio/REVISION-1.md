# Révision 1 · Grains de Folie · portfolio

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `site.ts` (histoire, garden party, food truck, walking dinner, salles), `formules.astro` (personnel qualifié) : « tables généreuses », « bar », « soirée décontractée », « comptoir », « cuisine de rue », « bouchées au plateau » supprimés ; détails non prouvés marqués « à confirmer » | grep `dist/` : 0 occurrence des phrases retirées |
| F1-2 | corrigé | `engine/reveal.ts` : SplitText `aria: 'none'` | axe `aria-prohibited-attr` : 0 sur 7 pages × 1440 et 390 px |
| F2-1 | corrigé | U+00A0 avant `: ; ? !` et dans « » (pages, données) | 35 U+00A0 dans `dist/`, 0 « mot : » à espace simple |
| F2-2 | corrigé | `Footer.astro` : `<footer>` du site devenu `<section aria-label>` | axe `landmark-no-duplicate-contentinfo` et `region` : 0 ; 1 seul `<footer>` par page |
| F2-3 | corrigé | `engine/loader.ts` : MIN 1,1 s → 0,4 s ; loader sauté sur les pages suivantes de la session (`sessionStorage`) | `is-loaded` 1 800 ms à la 1re page (bureau), 64 ms à la 2e |
| F2-4 | corrigé | italique retiré des titres sauf accueil, devis (h1) et 404 ; chiffres 01/02 retirés de /concepts/ | grep `<em>` des pages |
| F2-5 | corrigé | `base.css` : vignettes concepts 36 % en 4/3 ; `maison.astro` : cartes « photo à venir » remplacées par nom + fonction | capture ciblée /concepts/ 1440 |
| F2-6 | corrigé | `site.ts` : `placeholder: true` sur les 2 photos de concepts ; note « photos d'ambiance, sans lien prouvé avec le lieu » | grep dist |
| F2-7 | corrigé | `Footer.astro` : « Téléphone et adresse à confirmer avec le traiteur » | grep dist |
| F2-8 | refusé | faux positifs probables relevés par la revue ; éléments inchangés | revue elle-même |
| F3-1 | corrigé (bonus) | `Base.astro` : pas de canonical sur la 404 | `404.html` sans canonical |
| F3-3 | corrigé (bonus) | communes non fournies par le dossier (Bruxelles, Beez, Bioul, Mirwart, Feluy) → « à confirmer » | `site.ts` |
| F3-2, F3-4 | non traités | finition hors liste F0-F2 | |

Build : `pnpm build:site` OK (7 pages). Débordement horizontal : 0 à 390 et 1440 px. DESIGN.md inchangé (concept, palette, motion identiques ; titres seulement plus sobres).
Estimation : publiable.
