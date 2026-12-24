# d08 « Calque annoté » : DESIGN

## Concept card
- Idée : une photo de gros œuvre prise au téléphone devient une preuve technique dès qu'on montre ce qu'elle contient.
- Métaphore : le plan d'exécution (repères cerclés, traits de rappel, cartouche). Verbe de mouvement : repérer.
- Émotion : voir que le travail caché a été bien fait. Ton C4 (expert technique). Code M1.
- Signature : la photo du gros œuvre (annexe-06), 4 repères, traits de rappel vers un cartouche de 4 colonnes ;
  survol, focus ou toucher d'une ligne remplit le repère et affiche l'inclus du service.

## Système
- Palette : fond #F7F7F5, encre #151515, secondaire #5C5C58, bleu de tirage #2442B8 (repères, traits, actif, action),
  filet #C9C9C4 (jamais du texte).
- Typo (Google Fonts, auto-hébergées) : IBM Plex Mono 400/500 (titres, étiquettes +0.08em, 13 px min), IBM Plex Sans
  variable 400-500 (texte, un seul fichier). Le zéro de Plex Mono est pointé, non barré.
- Grille 12 colonnes (82rem) : photos 8, fiche technique 4. Radius 0. Ronds 28 px, traits 1,5 px.
  Papier millimétré à 3 % sous les fiches.
- Mouvement : M1 (CSS + IntersectionObserver). Phase 2 : tracé des traits (300 ms, décalage 150 ms) puis repères.

## Wireframes
```
Accueil 1440                                   390
[nom        Réal. Serv. Entr. Zone [Devis]]    [nom  [Devis][Menu]]
 h1 Extensions et gros œuvre à Malonne         h1 (2 lignes)
 sous-titre                  [Voir les 9]      sous-titre / [Voir les 9]
[==== photo 2,2:1, ronds 1-4, traits ====]     [photo 4:3, ronds 1-4]
   [1 PORTIQUE|2 MURS|3 ÉTAIS|4 BAIE]          1 PORTIQUE / 2 MURS / 3 ÉTAIS / 4 BAIE
 statut + inclus du repère actif
 Annexe en brique foncée : 2x2 photos repérées    1 colonne
 Lots : 3x2 fiches (postes numérotés)             empilées
 9 chantiers : 3x3 photos 4:3, un repère          1 colonne
 Cartouche entreprise (BCE, capacités)
 Devis [Décrire mon projet][Appeler]
 Pied entreprise + pied KYW

/realisations/           h1, 3x3 photos repérées + type + texte
/realisations/[slug]/    h1, texte | [photos repérées, 8 col] [fiche : type, photos, lots, postes, actions 4 col]
/services/[id]/          h1, résumé | [photo, numéros = postes] [postes, conseil, capacité, action] / chantiers liés
/devis/                  [champs numérotés 1-9, cadre photos/plans] [tél, e-mail, adresse, horaires] / 3 étapes
/entreprise/             cartouche de plan pleine page / équipe en lignes / engagements
/zone/                   siège avec un repère, 4 zones numérotées / lots / 2 questions
/404                     rond vide, cartouche PAGE INTROUVABLE, 2 liens
```

## Test de généricité
Les légendes et les positions des repères viennent des sujets de photos de cette entreprise (`src/data/reperes.ts`) ;
une autre entreprise aurait d'autres éléments à repérer. Adapter = remplacer les photos et les repères.

## Consignes de construction et façon de les tenir
| Consigne | Tenue |
|---|---|
| 25 ans rattachés à Eric Depasse | seulement /entreprise/, phrase « Eric Depasse, fondateur, compte… » |
| Pas de « Devis gratuit » en bouton | boutons « Décrire mon projet » / « Demander un devis » ; gratuité une fois (méthode) sur /devis/ |
| Rien de promis (délai, visite, garantie, aide) | textes relus ; conseils `NOTES` sans fait |
| Ni commune, année, surface aux réalisations | aucun champ affiché ; « Malonne » ne situe que l'entreprise |
| Légende = sujet, en cours jamais « terminée » | sujet d'actifs.json sous chaque photo, `statutPhoto` |
| Pas d'avant/après ni de chantiers mélangés | chaque vignette porte son titre ; le 2x2 n'a que l'annexe foncée |
| Intérieurs ≤ 640 px | `largeurAffichee` (max-width) |
| Aucun visage, compteur, note, icône métier | équipe en lignes (Personne.astro) |
| annexe-05 et neuf-01 sur l'accueil | non utilisées sur l'accueil |
| Étiquettes = mots du sujet ou du texte | `reperes.ts` |
| Repères annexe-06 (portique, mur, étai vert, blocs courbes) | `OUVERTURE`, contrôlés à 1440 et 390 |
| 4 repères au plus, pas de poignée ni de vert | vrai partout |
| Gris #C9C9C4 jamais en texte | filets seulement |
| « Voir les 9 réalisations » sans défiler | vérifié 1440x900 et 390x844 ; nombre = realisations.length |

## Phase 2 : signature, états, mouvement (M1, CSS + IntersectionObserver)
- **Chorégraphie d'entrée** (`Reperage.astro` pose les classes, `calque.css` anime) : chaque trait existe en double,
  pointillé dessous (`.rep__attente`, image à 0 %) et plein dessus (`.rep__trait`). Pour le repère i (pas de 450 ms,
  départ à 200 ms) : le numéro du cartouche s'allume (500 ms), le trait part du cartouche et se trace jusqu'au repère
  en 300 ms (`stroke-dashoffset` de −L à 0), puis un anneau marque l'arrivée sur le repère (600 ms). 150 ms d'écart
  avant le repère suivant. Fin à 2,45 s. Image fixe : 0 % = photo, cartouche lisible, repères posés, traits en
  pointillés ; 50 % (1 s) = deux traits pleins ; 100 % et repos = quatre traits pleins, rien d'allumé.
- Traits recalés en pixels (viewBox = taille réelle, `ResizeObserver`) : longueur exacte par `getTotalLength()`.
- Même chorégraphie sur toutes les photos repérées (grilles), déclenchée à 35 % de visibilité par un
  IntersectionObserver propre (pas le filet M1 de 2,5 s, qui la jouerait hors de la vue).
- **390** : pas de traits (photo 4:3) ; la chorégraphie devient un pointage : numéro de la liste et rond s'allument
  ensemble, un par un. Toucher une ligne OU un rond (zone de 44 px) remplit le repère et affiche l'inclus.
- **Ouverture 1440** : cadrage passé de 2,2:1 à 2,5:1 pour que l'inclus du repère actif (placé avant le statut) se
  lise dans le premier écran 1440×900 ; repères recalculés par le composant (rond 4 à 77 %, cartouche à 84 %).
- **États** : repère actif rempli bleu (180 ms), trait actif à 3 px, ligne active fond bleu 6 % et numéro en pastille
  bleue ; inclus qui glisse de 0,35 rem. Vignettes à un repère : survol de la photo à la souris = repère actif, retour
  au repos à la sortie (pas d'état résiduel) ; l'ouverture garde le dernier repère choisi (l'inclus reste lisible).
  Boutons : principal bleu plus dense, secondaire filet et texte bleus, `:active` 1 px ; liens : soulignement 1 → 2 px.
- **Entrées des grilles basses** (`data-motion="vue"`) : `animation-timeline: view()`, fin de course quand la photo
  est entière à l'écran ; masquage M1 neutralisé pour cette valeur et pour `trace` (l'ouverture, image LCP, n'a
  plus de fondu).
- **Mouvement au repos : aucun**, décision : un document technique ne bouge pas ; pas de transition de page ni de
  loader (non demandés par le cahier).
- **Reduced motion** : pas de `html.motion`, donc traits pleins dès l'arrivée, aucune entrée, état actif sans
  transition (règle globale du socle).
- Retiré à la dernière passe : l'atténuation des traits non actifs (laissait voir les pointillés et faisait croire
  à un tracé inachevé).

## Phase 2b : pages intérieures
- Fiche : planches en flex à leur largeur utile, relevé des planches (lien, repères, statut) dans la fiche technique,
  « Du même lot ». Service : « Les autres lots » en nomenclature 01-06. Zone : cartouche de situation (siège repère 1,
  zones A-D). Entreprise : cartouche agrandi, ligne Source (preuve KBO). Aucun héros d'accueil ailleurs.
