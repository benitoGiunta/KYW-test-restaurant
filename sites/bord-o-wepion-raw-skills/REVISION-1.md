# Révision 1 · Bord’O raw-skills

F0, F1 et F2 : 12 corrigés, 0 refusé, 0 impossible. F3 non traités (hors périmètre). Build OK (`pnpm build:site`). Vérification ciblée Playwright : 5 pages à 320, 360, 390, 768, 1024, 1440 px, mobile avec défilement ; 0 erreur console.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | « À la carte / Les spécialités de la maison » (index) ; « de chaque table » et « au pied de la terrasse » retirés (maison) | grep dist : 0 occurrence |
| F1-1 | corrigé | `.marli { overflow: clip; overflow-clip-margin: 4px }` (global.css) | scrollWidth = largeur sur les 5 pages aux 6 largeurs |
| F1-2 | corrigé | script : familles avec résultats ouvertes, autres masquées (et leur lien d'index), compteurs recalculés (carte) | Végétarien : 4 familles ouvertes, 1/2/1/1 plats, compteurs égaux |
| F1-3 | corrigé | filtre « Poisson » retiré (carte) | grep `f-poisson` : 0 |
| F1-4 | corrigé | sous 900 px : disque porcelaine, lettrage bordeaux (mouvement.css) | captures 390 et 768 : anneau entier lisible |
| F1-5 | corrigé | offres avec `data-debut`/`data-fin`, masquées côté client hors période (heure de Bruxelles) ; « En ce moment » devient « De saison » | horloge au 20/12/2026 : visible ; au 02/01/2027 : masquée |
| F2-1 | corrigé | clic, hashchange et chargement ouvrent la famille visée ; le filtre est levé si elle était masquée (carte) | `#desserts` ouvert ; `#terre` sous filtre végétarien : ouvert et affiché |
| F2-2 | corrigé | 404 sous 600 px : marge du disque, titre et bouton réduits | capture 360 : bouton entier, loin de l'anneau |
| F2-3 | corrigé | `logo.png` recadré (500×500 vers 408×133), agrandi | 168 px de large à 1440, 86 px à 360 |
| F2-4 | corrigé | en-tête mobile en une rangée (Entete.astro, global.css) | 58 px à 360 et 390 ; 104 px à 320 (deux rangées) |
| F2-5 | corrigé | heures du midi, du soir et du dimanche (index) | source : horaires de `data.js` |
| F2-6 | corrigé | anneau « Semih » et son style retirés (maison) | grep `citation__rond` : 0 |

Limites : logo « BRASSERIE » petit en mobile (environ 6 px de capitale), un en-tête d'une rangée ne permet pas plus. Sans JavaScript, une offre expirée reste affichée avec ses dates. Une offre absente au build (Saint-Valentin) n'apparaît qu'après un nouveau build.
