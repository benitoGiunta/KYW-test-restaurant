# REVISION-1 — cote-meuse awwwards (révision ciblée, passe 1)

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `src/assets/photos/table-champagne.jpg` recadrée (bandeau Réveillon, « 45 couverts » et logo retirés ; seau et verres gardés) ; un seul chiffre « plus de 44 » (bandeau supprimé) | capture carte : aucun texte incrusté ; `innerText` sans « 45 couverts » |
| F1-2 | corrigé | `Footer.astro` : `<p>` devenu `<h2>` (aria-label permis sur un titre) | axe serious/critical : 0 sur 4 pages à 1440 et 390 px |
| F2-1 | corrigé (hero + histoire) | `vue-meuse.jpg` (logo + URL) et `belrive-quai.jpg` (URL) recadrées ; `histoire.astro` ratio 7/2. Logos sur salle privée non traités | captures hero et histoire sans incrustation |
| F2-2 | corrigé | `photos.ts` : alt « sur la Meuse » | grep Citadelle dans dist : 0 |
| F2-3 | corrigé | `carte.astro` : note simplifiée, « carte de l'été 2026 » | grep « Option bio » : 0 |
| F2-4 | corrigé | `index.astro` : note parking/pied retirée (parking seulement sur réservation) ; `histoire.astro` : 2e « pied de l'Enjambée » remplacé ; titre de pied « Embarquez. » hors accueil | innerText : 670 seulement sur réservation |
| F2-5 | corrigé | `index.astro` : bandeau 24/44+/670 retiré | page accueil sans `.chiffres` |
| F2-6 | corrigé | `site.css` : padding-block + min-height 24 px (44 px sous 800 px) sur liens du pied | hauteurs mesurées : 47 px à 390, ≥ 30 px à 1440 ; scrollWidth = largeur (pas de débordement) |

F3 non traités (hors liste). Hypothèse : crop de la photo champagne à 518 px de large, un peu mou en grand écran. Build passé (`pnpm build:site`). Salle privée : logo « Meuse » restant (F2-1 partiel).
