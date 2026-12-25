# d06 « Cinq engagements »

## Concept Card
- Idée : les engagements d'une entreprise se lisent un par un, chacun à côté de ce qui se fait sur ses chantiers.
- Métaphore : un classeur à cinq intercalaires dont les onglets restent visibles.
- Signature : cinq aplats (sapin, brique, ardoise, ocre, prune) empilés au défilement, onglets en escalier.
- Émotion : être pris au sérieux par quelqu'un qui tient parole. Verbe : empiler.
- Étalon : dwell.au (une phrase par écran sur un aplat). Principes repris de derckx (numéros 01 à 05) et santalarch.

## Système
- Règle de couleur unique (révision 1) : une teinte = un engagement ; un service (et le type de réalisation qui lui
  correspond) prend la teinte de l'engagement qu'il porte en onglet (`SERVICE`, `data/collection.ts`).
- Couleurs : crème #F4F1E4 (fond, texte sur aplat), encre #1E1A10 (texte, texte sur ocre), sapin #1F4A3A,
  brique #8C3B26, ardoise #33475B, ocre #C9A13A, prune #4E2A44. Teintes dans `tokens.css` (`--t-*`), classes `.t-*`.
- Types : Literata 400/600 opsz 72 (titres, phrases), Work Sans 400/500 (texte, onglets, légendes). Google Fonts,
  auto-hébergées, `font-display: swap`. Corps 20 px dans les aplats sous 900 px.
- Grille : 80 rem ; aplat en 6/5 (texte, photo ≤ 560 px) dès 900 px, une colonne avant. Onglet : 56 px, 1/5 de la
  largeur, décalé de rang × 20 % (mobile : 70 % de large, décalé de rang × 7,5 %).
- Radius 0, aucune ombre, aucune texture, aucun filtre sur les photos.
- Mouvement (M1, phase 2) : aucune animation de texte ; seule la pile bouge, en CSS seul (timeline de défilement
  `view-timeline: --pile`, aucun script de mouvement). Scène collante de la hauteur de l'écran sous l'en-tête ;
  chaque aplat reste posé `--palier` = 18 vh (lecture, révision 1), puis le suivant monte et se pose sous son onglet
  en `--pas` = 30 vh (ease-out) ; `--repos` = 12 vh sur la pile complète. Course : (n − 1) × 48 + 12 vh (204 vh à
  l'accueil, 156 vh sur /realisations/) ; contenu calé en haut de l'aplat, réserve d'un onglet en bas (WARN
  `epinglage-trop-long` justifié par l'exception 250 vh).
  Image fixe : 0 % sapin plein, 50 % trois onglets + ardoise, 100 % et repos cinq onglets + prune.
  Pile active à partir de 900 × 700, sans reduced motion et avec `animation-timeline` ; sinon, ou si un aplat ne tient
  pas (`.classeur--flux`), aplats en flux. Onglet : barre crème de 4 px en haut au survol et au focus (6 px à
  l'appui), nom souligné ; clic = retour à l'aplat posé ; focus clavier dans un aplat = l'aplat posé.
  Mobile 390 : décision du cahier tenue, aplats en flux avec onglet en tête décalé de rang × 7,5 %, sans mouvement
  (aucun texte ne passe sous un onglet collant, aucun empilement).

## Wireframes
```
Accueil                                    Onglets à 100 %
[en-tête : nom · liens · tél · action]     [01]
[01]_________________________________        ....[02]
| h1 (3 lignes)       |  photo      |        ........[03]
| sous-titre, phrase  |  légende    |        ............[04]
| [Décrire mon projet]              |        ................[05]
[02..05] phrase            | photo           | phrase 05        | photo |
méthode (lignes 1-3) · services (6 lignes + inclus) · 4 vignettes · contact sombre + horaires · pied

/realisations/        h1 · un aplat à onglet par type (vignettes légendées) · action
/realisations/[slug]/ fil · onglet-titre (h1) sur aplat du type : texte, photos 360 px · travaux · engagement 01 ·
                      autres réalisations du type en onglets
/services/[id]/       fil · onglet-titre : résumé, inclus, photo · engagement en onglet · réalisations · méthode
/devis/               h1 · formulaire en 3 intercalaires (projet, joindre, photos) + colonne contact · méthode
/entreprise/          h1 · cinq aplats en liste · équipe en lignes · faits BCE, capacités · méthode
/zone/                onglet « Où intervenez-vous ? » : réponse, 4 zones, adresse · FAQ (2) · horaires
/404                  onglet-titre sapin · cinq onglets d'engagement en liens
```

## Test de généricité
Les phrases sont les engagements écrits par l'entreprise, mot à mot, et chaque photo vient de ses chantiers ; un autre
entrepreneur aurait d'autres onglets et d'autres photos.

## Consignes du cahier et façon de les tenir
- 25 ans : uniquement « Eric Depasse, fondateur, compte 25 ans d'expérience » (/entreprise/).
- Aucun « Devis gratuit » en bouton : action « Décrire mon projet » ; la gratuité n'apparaît que par `methode[1]`.
- Aucune promesse de délai, visite, garantie, aide ; aucune commune, année, surface, budget de chantier.
- Légendes = sujet d'`actifs.json` + « en cours » selon `phase` (`legendeCourte`, `data/collection.ts`).
- Photos par engagement fixées dans `data/collection.ts` ; annexe-05 en vignette seulement, neuf-01 absente de l'accueil.
- Photos d'intérieur en vignettes (< 640 px). Aucun visage ni avatar (Personne en ligne de texte).
- Engagements repris de `engagements[]` sans reformulation.
- Onglets en escalier, cinq positions ; contraste : crème sur aplats sombres, encre sur ocre.
- « preuve » / « prouvé » jamais écrits. « Décrire mon projet » visible à 1440 × 900 et 390 × 844.
