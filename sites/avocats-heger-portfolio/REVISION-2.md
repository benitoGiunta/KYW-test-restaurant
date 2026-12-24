# Révision portfolio · Heger Association · passe 2

Liste traitée : F0-1, F2-1, F2-2, F2-3 (F3 hors périmètre de cette révision ciblée).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 responsabilité médicale | corrigé | Colot et Pierard retirées de la matière (`src/data/site.ts`, liste de la matière et `matieres` des deux avocates) ; « dommages corporels » ne renvoie plus à la page médicale depuis leurs fiches (`src/lib/texte.ts`) | page `matieres/responsabilite-medicale/` : fauconval, bayet, van-helleputte seulement ; textes du site du cabinet relus par grep (aucune mention médicale de ces matières pour les deux) |
| F2-1 corps 17 px | corrigé | `.pesee__condition`, `.pesee__annonce` à 1.0625rem (`src/styles/base.css`) | 17 px mesurés à 360, 390, 768, 1024, 1280, 1440 (accueil, honoraires) |
| F2-2 taux unique | corrigé | grand taux et pastille retirés (`Pesee.astro`, `motion/setup.ts`, `base.css`) ; le taux reste sur le disque avec sa tranche, et dans l'annonce | 0 élément `.disque__grand` / `.pesee__repere` après saisie de 200 000 €, grep de `dist/` vide |
| F2-3 titre du barème | corrigé | titre au-dessus du champ à toutes les largeurs ; grille `auto 1fr` (`base.css`) | titre aligné à gauche, au-dessus du libellé, une ligne à 768-1440 après saisie ; capture 1280×720 ; débordement horizontal 0 aux 6 largeurs |

Build : `scripts/q.sh rev2-heger-build pnpm build:site sites/avocats-heger-portfolio` (19 pages, succès). `DESIGN.md` mis à jour.
