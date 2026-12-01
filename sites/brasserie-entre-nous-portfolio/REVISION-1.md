# REVISION-1 — brasserie-entre-nous (portfolio)

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F0 | aucun finding | - | - |
| F1-1 | corrigé | `src/data/carte.ts` (descriptions « prix à confirmer », « (à confirmer) » retirées, pastille « inconnu » vidée), `pages/carte.astro` (note retirée), `index.astro`, `emporter.astro`, `histoire.astro`, `terrasse.astro`, `reservation.astro` (phrases de travail retirées) | grep dist : 0 « à confirmer », « inconnu », « transcrite », « retenu », « pas connus » |
| F2-1 | corrigé | `src/motion/setup.ts` : « Ouvert, jusqu'à … » | grep « arrivée jusqu » : 0 |
| F2-2 | corrigé | `Footer.astro` (`<section aria-label>`), `Marquee.astro` (`<section>`) | axe 7 pages x 390/1440 : 0 violation ; scrollWidth = largeur |
| F2-3 | corrigé | `site.ts` (tirages sans terrasse-cafe ni biscuits, rangées réespacées), `histoire.astro`, `terrasse.astro` | grep dist : plus de référence ; capture accueil OK |
| F2-4 | corrigé | `site.ts` + `Base.astro` (geo retiré), Itinéraire par recherche d'adresse | grep « mlat », « GeoCoordinates » : 0 |
| F2-5 | corrigé | `site.ts` baseline « Brasserie belge à Namur, Rue des Carmes : … » | grep « centre de Namur » : seul le slogan déjà marqué « exemple » |

Hypothèse : tagliatelles gardées sans prix (ligne sans pastille). Non fait : fichiers photos inutilisés restent dans public/ et credits.json.
Rebuild : `pnpm build:site` OK. Site publiable.
