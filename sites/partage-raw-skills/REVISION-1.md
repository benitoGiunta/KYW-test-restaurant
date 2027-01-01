# Révision 1 · raw-skills · Partage

Révision ciblée de REVUE-1 (F1 et F2) : 14 corrigés, 0 refusé, 0 impossible. F3 non traités. Vérifications à 360, 390 et 1440 px sur `serve.mjs dist`, build final passé.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-01 | corrigé | « Du mardi soir au samedi » (`infos.astro`, `carte.astro`) | grep `dist/` : 0 ancienne formule |
| F1-02 | corrigé | œ/æ normalisés, nom de famille indexé (`mouvement.js`) | « boeuf » 1 ligne, « oeuf » 3, « gin » 9 (les 6 Gins et 3 lignes contenant « gin ») |
| F1-03 | corrigé | pastille +/− dans chaque `summary` (`global.css`) | capture à 390 px |
| F1-04 | corrigé | le `details` visé s'ouvre au clic et à l'arrivée ; `scroll-margin-top` 170 px sous 760 px | `#gins` ouvert aux 3 largeurs, haut 170 px sous une barre finissant à 100 px |
| F1-05 | corrigé | phrase supprimée (`maison.astro`) | grep `dist/` : 0 |
| F1-06 | corrigé | sur-titres `.lin` en #7a3f24 | axe : 0 violation sur 4 pages × 3 largeurs |
| F2-07 | corrigé | note visible sur mobile, lame compacte | visible à 360 (3 lignes) et 390 (2 lignes) |
| F2-08 | corrigé | `h1` proportionnel à sa lame (`cqi`), pile resserrée, accroche élargie | marges du titre équilibrées de 901 à 1920 px (gauche 27-40, droite 32-53) |
| F2-09 | corrigé | en-tête compacté ; sous 760 px la nav se replie en descendant et revient en remontant, marge compensatrice | 84 px puis 54 px ; position du `h1` dans le document inchangée ; barre carte à 100 px en bas ; « Infos » à 312 px sur 360 |
| F2-10 | corrigé | barre limitée aux 4 familles de cuisine et « Le bar » | 5 entrées, 0 hors écran à 1440 |
| F2-11 | corrigé | 12:00-14:00 et 19:00-21:00, signalées « à confirmer » (`site.ts`, `infos.astro`) | 0 débordement à 360 |
| F2-12 | corrigé | URL du site, `openingHoursSpecification`, `aggregateRating` retiré, note datée août 2025 | grep `dist/` |
| F2-13 | corrigé | verres une seule fois (image de la colonne bar retirée), légendes retirées (`carte.astro`) | source |
| F2-14 | corrigé | « Schéma non à l'échelle, illustratif. » sous le plan | capture à 390 px |

Console : 0 erreur. Débordement de page : 0 px.
