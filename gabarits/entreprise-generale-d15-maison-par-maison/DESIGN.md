# d15 · Maison par maison

## Concept Card
- Sujet : Entreprise Depasse, Malonne (indépendant, 2 ouvriers, 1 apprenti). Public : propriétaires qui préparent une
  maison neuve, une annexe ou une rénovation. Rôle du site : faire demander un rendez-vous ou un devis (V5, V1, V2).
- Idée : chaque réalisation mérite son numéro, un numéro honnête : ce que montrent les photos, le type de travaux,
  rien qu'on ne sache pas. Métaphore : la revue maison qu'on feuillette sur la table du salon.
- Verbe : feuilleter. Moment mémorable (phase 2) : la page tournée. La couverture du numéro suivant glisse depuis le
  bord droit (Astro View Transitions, aucun `transition:name`) ; couverture -> article par fondu court.
- Étalon : koto.design (triptyque : texte court face à une grande photo en hauteur et deux vignettes, grands vides).
  Références : bcgbuildingdesign (photo et texte dans le vide), dinesen (teinte propre à chaque projet),
  icandtprojects (crédit seulement si connu), oakwrights (type en étiquette).

## Système
- Couleurs : kraft `#E4D9C6` (fond), papier `#F3EEE4` (article, fiche), encre `#1B2229`, sourdine `#5A5148`,
  bleu de Prusse `#1F4E79` (liens, focus, bouton principal). Une teinte par numéro, calculée à la construction depuis
  la photo (`astro.config.mjs` -> `__TEINTES__`), décorative (pastille devant le numéro, jamais sous du texte).
- Typo : Boska (Fontshare) 400, 700, italique 400, titres, -0.02em ; Synonym (Fontshare) 400, 500, texte.
- Grille : 12 colonnes, max 84rem. Couverture : titre 1-4, photo 4:5 en 5-12. Article : texte 1-4, grande photo 5-9,
  vignettes 10-12. Radius 0. Aucune texture, aucune lettrine.
- Révision 2 (JURY-2) : l'accueil est une couverture : nom de la revue en Boska 400 sur toute la largeur de la grille
  (`--plaque` = largeur / 7,08), ligne « N° 01 · À la une » entre deux filets encre, puis titre en regard de la photo
  4:5 qui tient dans la fenêtre. Archive et rangée de l'accueil : couvertures miniatures (`Couverture revue` : papier
  4:5, « Maison par maison » en italique et grand numéro en tête, titre au pied ; N° 08 « à écrire » = couverture vide
  à bord tireté). Survol : filet tracé sous le titre, numéro qui passe en encre. Étalonnage commun des photos
  (`--etalonnage` : saturation 0,8, sépia 0,08, contraste 0,93). Triptyque posé dans 72rem (~144 px de marge à 1440),
  photos au-delà de trois en « planches » pleine largeur sous lui. Fin d'article : fiche (avec « Ce que montrent les
  photos »), numéro suivant, parler de votre maison ; plus de rangée « Autres numéros ».
- Révision finale (REVUE-COLLECTION, `.couv`) : sous la plaque, vraie couverture de revue en trois colonnes
  (1fr · 2,4fr · 1fr) : sommaire des 7 numéros à gauche (N° + titre en Boska, filets), photo 4:5 au centre (52 % de
  la largeur), grand numéro, N°/type, titre, chapeau et appel à droite, les deux colonnes ouvertes par un filet encre.
  La une passe au N° 01 et à `neuf-07` (`neuf-01` ouvre d10 ; `neuf-01-une.webp` remplacé par `neuf-07-une.webp`).
  Rangée « Tous les numéros » : 4 × 2 (7 numéros + N° 08 vide, composant `CouvertureVide`), légende sur une ligne.
  Contact : coordonnées sous un filet, étiquetées, téléphone en Synonym `--t-m`.
- Motion (phase 2, révision 1) : fondus courts, page tournée, feuilleter (la photo de la couverture cliquée s'agrandit
  jusqu'à l'ouverture de l'article, le titre la suit : noms de View Transition posés au clic par `motion/setup.ts`),
  survols dans la voix de la revue (filet qui se trace sous la navigation, flèche qui avance sur les boutons, photo de
  couverture qui avance de 4 %), rien au repos. Plus de bande sous les photos : la teinte est une pastille légendée.
  Reduced motion : fondu court, sans glissement.

## Wireframes
```
En-tête   [Entreprise Depasse]                 Numéros  Services  L'entreprise      (Contact)

Accueil = numéro à la une
| MAISON PAR MAISON (toute la largeur)                         |
| N° 01 · À la une ─────────────────── sous-titre              |
| Au sommaire | ┌──────────────────────┐ | 01                    |
| 01 titre    | │ photo 4:5 (52 %)     │ | N° 01 · type          |
| 02 titre    | │                      │ | titre, chapeau        |
| …07         | └──────────────────────┘ | [Lire le numéro]      |
| texte court 1-4 | grande 5-9 | vig 10-12 |   [Lire le numéro en entier]
| Tous les numéros : 4 × 2 (7 couvertures + N° 08 vide)        |
| Parler de votre maison  [Rendez-vous] [Devis] tél.           |
| pied entreprise + pied KYW                                   |

Article : couverture -> triptyque (+ 0 à 2 photos) -> fiche (filets) -> numéro suivant (droite) -> autres numéros
          -> parler de votre maison
Numéros : titre + grille 4 colonnes (7 couvertures + 1 couverture vide « Votre maison »)
Services : 6 rubriques (photo / texte / inclus / numéros liés) + aide TVA (exemple)
Entreprise : fondateur, équipe, engagements, méthode (étapes d'exemple marquées), garanties, zone
Contact : téléphone en grand, formulaire rendez-vous ou devis (mailto), coordonnées, FAQ
404 : couverture vide « Numéro épuisé »
390 px : couverture 4:5 pleine largeur puis titre ; article en une colonne, photos 4:3.
```

## Décisions (phase 1)
- « Dernier numéro » remplacé par « À la une » : aucune date de chantier connue, on ne peut pas dire lequel est récent.
  La une est la baie cintrée (N° 01 depuis la révision finale, couverture `neuf-07`) ; réglable dans `magazine.aLaUne`.
- Crédits photo : champ prévu, `null` (photographe inconnu) ; la fiche dit seulement que les photos sont publiées par
  l'entreprise (vrai).
- `transformation-01/02/03` : marges blanches et filigrane retirés par recadrage des copies du gabarit.
- Textes d'article illustratifs, écrits sur les seuls sujets des photos, marqués à l'écran.

## Test de généricité
Remplacer par un autre constructeur sans ses photos casse la revue : chaque titre, texte, teinte et couverture vient
d'une maison précise. Aucun récit d'architecte, aucune commune, aucun chiffre de chantier.
