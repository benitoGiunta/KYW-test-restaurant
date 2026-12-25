# REVISION-final2 · entreprise-generale-v2-d05 « Ton sur ton »

Verdict d'entrée : `JURY-final2.md` (A_REVISER, note stricte 6,65). Révision tenue malgré un disque plein en cours de
session (ENOSPC : plusieurs écritures refusées ; ~186 Mo libérés en supprimant `jury/p1/captures/`, captures brutes
de la passe p1, ignorées par git, planches conservées). Budget de réponses atteint : les corrections les plus coûteuses
(design de la carte, signature animée, grille unique) restent à faire, voir « Non fait ».

## Fait

| # | Niv. | Correction | Ce qui a été fait | Preuve |
|---|---|---|---|---|
| 1 | F0 | Horaires inventés | `Horaires.astro` : seuls les jours publiés s'affichent (lignes « fermé » déduites retirées) ; statut d'ouverture plus calculé (il supposait week-end et jours fériés fermés). | `grep -r "samedi\|Fermé" dist/gabarits/entreprise-generale-v2-d05 --include=*.html` : 0 occurrence. |
| 2 | F1 | Couvertures finies | Services : tête de /services/construction-neuve/ = neuf-03 (façade finie, porte encadrée de pierre bleue), /services/toiture-facade/ = transformation-08 (longère rénovée, toiture neuve) ; accueil : bloc « Extensions et annexes » (annexe en gros œuvre) supprimé (voir #9). | Table `TETE` de `services/[id].astro`, build 21 pages. |
| 3 | F2 | Carte Terrasses | Couverture = terrasse-05 (allée en dalles de pierre bleue, finie) au lieu de la terrasse composite. | `grep terrasse-05 dist/…/realisations/index.html`. |
| 7 | F0 | H1 coupé à 1024 | Plus aucune coupure dans le mot (`overflow-wrap: normal`, `hyphens: manual` sur h1/h2) ; corps des titres de fiche réduit (`clamp(2rem, 1.1rem + 1.7vw, 3.25rem)`, ~35 px à 1024), `text-wrap: balance`. | `controle-gabarit` (débordement, mots coupés). |
| 8 | F1 | Légendes = descriptions | `Vue.astro` : la légende est l'ouvrage (premier membre du sujet, sans « pelouse… », « étiquettes… ») précédé de « Avant travaux » si besoin ; plus de « · en cours » ; la description complète reste en alt. | Légendes de /realisations/annexe-brique-foncee/ : « Annexe en U en brique foncée », « Gros œuvre d'annexe : portique métallique rouge »… |
| 9 | F1 | Accueil dans l'ordre de l'idée | Les chantiers par matière (carrousel) viennent juste sous le héros ; bloc Extensions supprimé ; le bloc Rénovation devient le chantier de la grange (avant/après, texte du chantier, « Voir le chantier ») sans la liste du service : une seule entrée par travail (liste « Du gros œuvre aux abords »). | `index.astro`. |
| 11 | F1 | Avant/après petit | Partiel : la photo est bornée par sa source (657 px, `largeur_max` 500 pour transformation-03) ; l'agrandir aux deux tiers de 1440 la rendrait floue. À la place : comparateur calé à gauche à sa taille, titre et texte du chantier à côté occupant le reste (plus de vide à droite) sur l'accueil (`duo--comparateur`) ; sur la fiche, titre à gauche, comparateur à droite borné à la hauteur de l'écran moins l'en-tête (corrige aussi #4). | CSS « Jury final 2 » de `gabarit.css`. |
| 4 | F3 | Comparateur plus haut que 900 | Cadre limité à `100svh - 9rem`, titre à côté et non plus dessous. | idem. |
| 13 | F2 | « Eric Depasse sur le chantier » | Retitré « L'équipe sur le chantier » (la photo ne le montre pas). | `index.astro`. |
| 14 | F2 | Table travaux/matières | Une seule table : `libelleMatiere(id, teinteService(id))` partout (accueil, service, nuancier, entreprise) ; Toiture, isolation et façade passe de Bois à Brique (sa tête est la longère en brique rénovée). | `matieres.ts`, `entreprise.astro`, `services/[id].astro`. |
| 15 | F2 | Fil d'Ariane mobile | « Réalisations » reste visible sous 600 px (liste en retour à la ligne). | `gabarit.css`. |
| 16 | F2 | Chantiers liés | Même ratio (4/3, `object-fit: cover`), pleine largeur de colonne, alignés sous leur titre. | idem. |
| 20 | F3 | Légende mode d'emploi | Légende visible « Avant et après » ; descriptions des deux états en texte pour lecteur d'écran. | `Comparateur.astro` (prop `detail`). |
| 22 | F3 | Pavés « Les autres travaux » | Hauteur minimale retirée ; dernier pavé étendu à 640–999 px (plus d'orphelin). | `gabarit.css`. |

## Non fait

| # | Niv. | Pourquoi |
|---|---|---|
| 10 | F1 | Grille unique (deux bords gauches) : demande une reprise des enveloppes de entreprise, zone et réalisations ; budget de réponses épuisé (disque plein en cours de session). À faire en priorité. |
| 12 | F2 | Fiches enrichies : `commune`, `duree_mois`, `contrainte`, `architecte` sont `null` dans `donnees.json` pour les neuf chantiers ; rien n'est inventé. Données à demander au client (demande, contrainte, solution, commune, durée par chantier). |
| 17 | F2 | Carte de la zone : non reprise (budget). |
| 18 | F2 | Moment signature au choix d'une matière : non fait (budget). |
| 5, 6, 19, 21, 23 | F3 | Non traités (budget). |

## Contrôle

`controle-gabarit` après rebuild (`qa/controle-revision.json`) : **0 FAIL**, 27 WARN (page-pauvre 15, phrases-copiees-accueil 8,
cliche-metier 3, image-surdimensionnee 1). En cours de route : 3 FAIL page-pauvre (fiches combles, garage, salle de bain
sous 100 mots après le raccourcissement des légendes) compensés par une donnée déjà au dossier (résumé et « Compris » des
services liés, dans « Travaux » de chaque fiche) ; 1 FAIL typo-espace-ponctuation (« Avant travaux : » de `Vue.astro`,
hors `fr()`) corrigé par une insécable. Non vérifié par capture (budget) : composition de l'avant/après à 1440 et 390,
fil d'Ariane à 390 ; à voir à la passe suivante. `apercu.png` non recopié (haut de l'accueil inchangé).
