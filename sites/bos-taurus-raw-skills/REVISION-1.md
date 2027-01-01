# Révision 1 · raw-skills · Bos Taurus

12 findings F1/F2 : 12 corrigés, 0 refusé, 0 impossible. Aucun F0. F3 non traités (hors liste F0-F2).
Mesures Playwright à 320, 390, 768, 1024 et 1440 px sur 4 pages ; build OK, `verifier-livraison.mjs` OK, 0 erreur console.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 côtes à l'os à 768 | corrigé | 2 colonnes, photo dessous, jusqu'à 64rem (`site.css`) | à 768, noms 69-372 et 396-699, losanges 149-293 et 475-619 : plus de chevauchement |
| F1-2 débordement 320 | corrigé | 1 colonne sous 24rem | scrollWidth 320 sur carte, maison, infos |
| F1-3 règles de la carte | corrigé | encart « Avant de commander » (`carte.astro`, source `site-actuel/carte-1.txt`) ; paiements sur `/infos/` (dossier) | grep dist |
| F1-4 bons cadeaux | corrigé | lien vers `/bons-d-achats/` du client, pied et infos (`data.ts`, `Base.astro`, `infos.astro`) | grep dist |
| F1-5 burger et tagliata sans image | corrigé | carreaux typographiques (`index.astro`) ; photo 04 écartée : rien ne prouve que c'est le Wagyu A5 | capture 1440 et 390 |
| F2-6 chapeau maison | corrigé | deux phrases sur la salle (`maison.astro`, dossier) | capture 1440 |
| F2-7 « Ce site… » | corrigé | phrase supprimée | grep : 0 |
| F2-8 rubriques homonymes | corrigé | groupe « Suggestions du moment », sous-titre « Charcuteries et entrées » (libellé éditorial), composant `Rubrique.astro` | capture 768 |
| F2-9 carte étranglée à 768 | corrigé | index horizontal jusqu'à 64rem | capture 768 |
| F2-10 rues inventées | corrigé | rues sans nom retirées, légende visible, cadrage resserré (`infos.astro`) | grep « Plan schématique » |
| F2-11 en-têtes mobiles | corrigé | navigation au-dessus de la marque, elle défile ; marque et Réserver collants | à 390 : 56 px + index jusqu'à 107 px (avant 155) |
| F2-12 provenances 1440 | corrigé | grille 4 + 4, textes agrandis | capture 1440 |

À surveiller à la revue suivante : l'ordre visuel de l'en-tête mobile (navigation au-dessus) diffère de l'ordre de tabulation (marque puis navigation).
Le recadrage du plan (viewBox) et la marge d'ancre en tablette ont été posés après les captures : build vérifié, pas recapturés.
