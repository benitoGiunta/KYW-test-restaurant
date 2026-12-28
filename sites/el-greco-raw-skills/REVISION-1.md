# Révision 1 · El Greco raw-skills (sur REVUE-1.md)

10 findings F0 à F2 : 10 corrigés, 0 refusé, 0 impossible. F3 non traités (hors périmètre de la révision ciblée).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| 1 | corrigé | `padding-right` 3,4 rem, 4 rem au survol (`site.css`) | fin du texte 6 px avant la fin de l'aplat opaque, 5 pages à 320/390/768/1024/1440 (au repos) |
| 2 | corrigé | lavis refait à 2425 px et 1400 px mobile (`outils/lavis.py`, `public/lavis*.webp`, `Base.astro`) ; 245 Ko et 114 Ko (avant : 28 Ko) | capture du héros 1440 et 390 nette ; LCP 390 px bridé (CPU x4, 4G lente, 2 passes) 980 et 972 ms, élément LCP : marque d'en-tête |
| 3 | corrigé | plan dessiné, rue transversale et « Namur centre » retirés ; adresse et lien OSM (`infos.astro`, `site.css`) | captures 1440/390 ; grep : plus de `plan__dessin`, `plan__rue`, « Namur centre → » |
| 4 | corrigé | ligne d'accompagnement sous Spécialités, Grillades, Poissons, Menus enfant (`donnees.json` clé `accompagnement`, `data.ts`, `carte.astro`) | `.accompagnement` = 4 sur la carte |
| 5 | corrigé | « de 18 h à 23 h » (`data.ts`) | présent dans `dist/…/infos` |
| 6 | corrigé | « avis relayé par Trustindex » (`index.astro`) ; source « Google non confirmée » dans `donnees.json` | grep « Google relayé » : 0 |
| 7 | corrigé | accueil : Ced, trouilhet edith, « Un avis » ; La maison : deux cartes, Ferdinando Longo et lf gh | chaque auteur une seule fois sur les deux pages |
| 8 | corrigé (minimum demandé) | taches retirées, grille 2 + 3 à filets (`index.astro`, `site.css`). Aucune image ajoutée : les photos du dossier ne montrent ni plat ni lieu (R7) | captures 1440/390 |
| 9 | corrigé | sous 60 rem, la rangée des pages passe au-dessus et défile ; marque + Réserver restent collés (`site.css`) | bas de l'en-tête après défilement : 54 px (avant 112) à 320/390/768 ; rail de la carte collé dessous |
| 10 | corrigé | Grillades et Poissons ouverts (`carte.astro`) | 5 familles ouvertes ; hauteur à 390 px : 6044 px (seuil R11 de 6000 dépassé de 44 px, accepté) |

Contrôles : build OK, `verifier-livraison.mjs` OK, 0 débordement horizontal, 0 erreur de page ni réponse 4xx. Pas de QA complète ni d'axe (revue suivante). Le focus clavier dans la rangée des pages fait redescendre l'en-tête (`:has(:focus-visible)`), non testé au clavier.
