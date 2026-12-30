# Révision 1 · Les Coulisses (raw-skills) · 30/12/2026

17 findings F0 à F2 : 17 corrigés, 0 refusé, 0 impossible. F3 hors périmètre.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | animation `ecrire` en `backwards`, découpe finale élargie (site.css) | h1 `clip-path: none` à 360 à 1536 ; captures 1280/1440/1536 : nom entier |
| F0-2 | corrigé | titre « Le lunch à midi, le Menu des Artistes en trois ou quatre actes » (index) | capture formules |
| F0-3 | corrigé | « Hors vin maison, les prix des vins ne figurent pas sur cette maquette » (carte) | grep dist : « affichés sur place » absent |
| F1-1 | corrigé | motif `/Champagnes\|vin/i` (carte) | grep : Blancs doux, macération, vins oranges présents |
| F1-2 | corrigé | groupes « Le midi » / « Menu des Artistes », sans « Acte n » (index, site.css) | grep « Acte IV » absent ; capture |
| F1-3 | corrigé | jours fériés dans la phrase et la ligne d'horaires (donnees.ts) | grep : accueil, Venir, pied des pages |
| F1-4 | corrigé | légende « Photo : ancienne adresse, à Namur » (index) ; polaroïd « L'ardoise, à Namur » (carte) | captures 1440 et 390 |
| F1-5 | corrigé | « L'accueil, les repas… » (donnees.ts) | grep « L accueil » absent |
| F1-6 | corrigé | rues fictives retirées, ardoise d'adresse centrée (infos) | grep `class="route"` absent ; capture |
| F2-1 | corrigé | spécificité de `.craie-trait.vu` (site.css) | après défilement : 0 trait non tracé, 4 pages, 6 largeurs |
| F2-2 | corrigé | singulier « 1 référence » (carte) | grep dist |
| F2-3 | corrigé | trois phrases réécrites (coulisses, infos) | build |
| F2-4 | corrigé | parking, terrasse, wifi, paiements, repris de `site-actuel/infos.json` (infos) | capture 390 |
| F2-5 | corrigé | « Les spécialités » (champ `specialites` du dossier) (carte) | capture |
| F2-6 | corrigé | en-tête non collant sous 760 px, index à `top: 0` (site.css) | index mesuré à top = 0 à 390 ; scrollWidth = largeur à 360/390 |
| F2-7 | corrigé | liens du pied `inline-block` avec padding (site.css) | 0 lien du pied sous 24 px |
| F2-8 | corrigé | plats et citation en Figtree (site.css) | captures |

Build OK. 0 erreur console. Pas de débordement horizontal (accueil, carte, coulisses, Venir ; 360 à 1536).
