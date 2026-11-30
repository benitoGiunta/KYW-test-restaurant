# Révision 1 · napoli-jambes legacy (revue passe 1, ciblée F0/F1/F2)

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 ligne « Votre commande 0,00 € » | corrigé | ligne supprimée de `src/data/carte.json` ; compteurs calculés (Carte.astro) : 143 références, Boissons 20 | grep `dist/` : 0 « Votre commande », « 143 références », Boissons 20. `data/restaurants/napoli-jambes/donnees.json` (source du dossier) garde la ligne, non modifié : à nettoyer en amont |
| F2-1 « ou par téléphone » | corrigé | `src/pages/index.astro` : « En ligne, sur le site de commande Takeaway.com. » ; numéro gardé comme contact (bouton Appeler) | grep `dist/` : 0 « ou par téléphone » |
| F2-2 LCP mobile 2784 ms, hero 410 Ko | corrigé | hero remplacé par `public/photos/takeaway-generique-1100.webp` (1100 px, 146 Ko), `src/data/site.ts` ; ancien fichier supprimé | mesure Playwright 390 px, CPU x4, 4G lente, 2 passes : LCP 1596 et 1604 ms (IMG), scrollWidth 390 |
| F2-3 libellés de plateforme | corrigé | `carte.json` : 14 libellés boissons (ex. « Coca-Cola 1,5 L », « Fanta Orange 33 cl », « Sprite 33 cl », « Fanta Citron 1,5 L »), virgule décimale, espaces insécables | liste lue dans le DOM : 0 « Soft drink », « Lemonade », « SLEEKCAN » |
| F2-4 JSON-LD sans horaires | corrigé | `src/layouts/Base.astro` : `openingHoursSpecification` (12 plages issues de `horaires`) + `hasMenu` ; pas de `priceRange` (non prouvé dans le dossier) | JSON-LD parsé dans le navigateur : 12 plages, hasMenu `…/legacy/#carte` |
| F3-1 virgules (bonus, trivial) | corrigé | `carte.json` | grep `dist/` : 2 descriptions avec espace |
| F3-2 à F3-5 | non traités (hors périmètre F0 à F2) | | |

Hypothèses : les noms de marques gardent la contenance du dossier (Fanta Lemon rendu « Fanta Citron »). Pas de sloplint relancé (revue : outil non fiable sur ce site, aucun changement de DA). DESIGN.md inchangé. Rebuild via `scripts/q.sh` OK (5 pages), `pnpm index` régénéré.
Comptes : F0 0, F1 1 corrigé, F2 4 corrigés, refusés 0, impossibles 0. Publiable : oui.
