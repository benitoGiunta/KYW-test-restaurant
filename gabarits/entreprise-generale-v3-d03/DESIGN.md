# d03 « Table des services » (entreprise générale v3)

## Concept Card
- Idée : l'accueil est la table des six services, en trois groupes ; une ligne ouverte s'écarte sur ses photos et ses travaux.
- Métaphore : le sommaire d'un catalogue dont chaque entrée s'ouvre sur ses pages.
- Signature (verbe : écarter) : ouverture de ligne, `grid-template-rows` 0fr vers 1fr en 400 ms, une seule ligne ouverte.
- Émotion : clarté. Ton C2. Gamme G2. Parcours V5 puis V2.

## Système
- Palette : fond #F8F8F6, section #ECEDEA, encre #1C1E1D, secondaire #55585A, filets #C8CBC7, olive #5C6721 (ligne active, boutons), sombre #2B2F2C.
- Typo : Hanken Grotesk (Google Fonts), un fichier variable 400 à 700 (`public/fonts/hanken-grotesk.woff2`), titres 700 à -0,02em.
- Grille : largeur 76rem ; table 2 / 6 / 3 / 1 (catégorie, nom, résumé, flèche) ; bande 2/3 photos, 1/3 inclus. Rayon 2 px (photos 0).
- Mouvement M1 (phase 2) : courbe unique `cubic-bezier(0.65, 0, 0.35, 1)` (--ease-ecart), 400 ms.
  - Écarter : la bande s'ouvre pendant que l'ancienne se ferme ; filet olive (::after) qui se retire vers la droite sous l'ancienne ligne et se trace depuis la gauche sous la nouvelle ; l'inclus se pose ligne après ligne (40 ms) ; la page suit la ligne cliquée sur la même courbe jusqu'à la position où nom et bande tiennent sous l'en-tête (rAF, aucun recalage après coup). 2 photos : la bande se partage en deux (pas de case vide).
  - Survol (pointeur fin) : nom décalé de 6 px, filet olive amorcé à 14 % ; focus clavier : anneau du socle + même amorce. Flèche : s'allonge à 48 px. Réalisations : filet de table sous la photo, filet olive tracé au survol.
  - Arrivée (une fois) : filets gris tracés ligne après ligne (60 ms), puis le filet olive ; aucun texte ni image animé (LCP intact).
  - Pas d'entrée au défilement sous la table (décision : clarté ; le filet 2,5 s de M1 les rendrait invisibles de toute façon). Aucun `data-motion` sur la page.
  - Mouvement réduit : bandes ouvertes sans hauteur animée, page calée d'un coup, filets posés, même contenu.
- Engagement : rangée de table sur fond sombre (h2 dans la colonne des noms, phrase sous les résumés, filet clair).

## Wireframes
```
ACCUEIL
[nom]                    Accueil Services Réalisations Contact [tél] [Devis]
H1 (7)                                  | sous-titre + 2 boutons (4)
Construire | NOM OUVERT            | résumé        | ->
           | [photo][photo][photo] | inclus + 2 liens
           | NOM                   | résumé        | ->    (x5)
[section teintée] 6 réalisations, 3 colonnes, titre + service
[section sombre]  titre | une phrase
[devis] titre (4) | formulaire en lignes (8)

/services/            h1, puis par catégorie : lignes (nom, résumé, inclus | photo 4:3)
/services/[id]/       texte (7) | photo (5) ; travaux en lignes, certaines s'ouvrent ; déroulé (appel sur Échange) ;
                      chantiers liés ; fin sombre + appel pré-rempli
/realisations/        h1, filtres, table Réalisation | Service | Type, ligne ouverte = 3 photos + lien fiche
/realisations/[slug]/ nom + service | photo ; Le projet | Les travaux ; photos en table (avant, pendant, fini) ;
                      travaux du service ; chantiers liés ; fin sombre + appel
/contact/             formulaire en lignes (8) | coordonnées une par ligne, horaires (4)
/404                  titre + table de trois liens
```

## Généricité
Sans le nom, la table reste celle d'une entreprise générale : ses six métiers, leurs travaux et leurs chantiers. Elle ne
conviendrait ni à un artisan d'un seul métier ni à une agence.

## Consignes du cahier
| Consigne | Tenue par |
| --- | --- |
| h1 exact | `pages/index.astro` |
| 3 photos au plus au premier écran | bande de la ligne ouverte, seules images |
| noms en h2, catégories non-titres de 14 px, aucun numéro | `TableServices.astro` |
| une ligne ouverte, clavier, `aria-expanded` | bouton natif + script |
| nom et bande entiers à 1440×900, bande ≤ 220 px | photos à 200 px ; ligne ouverte 258 à 555 px |
| photos nettes du service, jamais neuf-05, sanitaire-06, annexe-01, annexe-08 | `data/photos.ts` |
| toiture : transformation-02, 03 (petit), 08 | bande 02 et 08 ; 03 en couverture à petit format |
| aucun cadre photo latéral | aucun |
| Deroule avec appel sur Échange | pages service |
| null jamais affiché, aucun délai ni visite | composants du socle |

## Règles v3
| Règle | Où |
| --- | --- |
| R1 | table au premier écran, lien par service (flèche + bande), « Services » en navigation |
| R2 | un h1, 2 niveaux, 1 bouton principal + 1 secondaire, 3 images |
| R3 | signature en majeur sur l'accueil ; échos : filets, lignes ouvrables, olive, flèche |
| R4 | l'ouverture révèle photos et inclus ; page recalée après ouverture (vérifié 1366 et 1440) |
| R5 | `Deroule.astro` sur les pages service ; fiches : photos en table par état |
| R6 | pages service et réalisation en sections distinctes |
| R7 | grille régulière de 6 (`RangeeRealisations`, prop `couvertures`) |
| R8 | alternance fond, teinté, sombre |
| R9 | garanties `base.css` |
| R10 | neuf, extension, rénovation, intérieur, extérieur à l'accueil |
| R11 | aucune légende visible |

## Arbitrages (règle ou véracité avant le cahier)
- Pas de barre d'appel en bas à 390 : « Appeler » est dans l'en-tête collant (garantie du socle).
- Rénovation et toiture n'ont que deux photos en bande : pas de troisième vue nette sans doublon.
- La ligne ouverte (construction neuve) ne montre que des chantiers en cours : le dossier n'a pas de vue finie du neuf.
- « Devis gratuit, clair et détaillé. » : texte du cahier, fait présent dans les données (WARN `cliche-metier`).
- Colonne « Type » du registre : la catégorie (Construire, Rénover, Aménager).
