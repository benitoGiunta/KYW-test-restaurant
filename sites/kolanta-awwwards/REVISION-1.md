# Révision 1 · Ko Lanta · awwwards

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | `histoire.astro`, `reservation.astro` : `.bande` avec `tabindex="0" role="region" aria-label` | axe complet 390 et 1440 px sur 4 pages : 0 violation ; grep dist : 1 aria-label par page |
| F2-1 | corrige | `histoire.astro` : « du sud de la Thaïlande » retiré, « (précision illustrative, hors dossier du restaurant) » ajouté | grep dist : « du sud » absent |
| F2-2 | corrige | `reservation.astro` : « L'enseigne dorée signale l'entrée. » | grep dist : « visible depuis » absent |
| F2-3 | corrige | `reservation.astro` : « Parking : non précisé, nous appeler. » | grep dist : « ne vous y garez pas » absent |
| F3-1 | corrige | `carte.json` plat 31 : « Sauté au bœuf, basilic thaï, légumes, piments » | grep dist carte : 0 « aux bœuf » |
| F3-2 | corrige | `Base.astro` : pas de canonical si `actif === '404'` | grep dist 404.html : 0 canonical |
| F3-3 | corrige | `Footer.astro` : `<footer>` devenu `<section aria-label="Contact et horaires">` | axe : plus de `landmark-no-duplicate-contentinfo` (4 pages, 2 largeurs) |
| F3-4 | corrige | `site.css` : dégradé d'en-tête opaque jusqu'à 80 %, 88 % en bas | capture 390 px histoire : texte encore lisible sous le dégradé mais fortement atténué |
| F3-5 | corrige | `site.css` : `.paire__a img { object-position: 50% 80% }` | capture 390 px : enseigne dorée visible en bas du cadre ; résolution source inchangée |

Hypothèses : F2-1 gardé avec marque illustrative (la note KYW du pied reste). scrollWidth 390 et 1440 sur 4 pages. Rebuild OK via scripts/q.sh. DESIGN.md inchangé.
