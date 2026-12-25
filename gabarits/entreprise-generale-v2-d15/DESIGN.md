# DESIGN · d15 « Ce qui ne se voit plus »

## Concept Card
- Idée : le client d'une construction neuve paie surtout ce qu'il ne verra plus ; la page le montre avant la finition.
- Métaphore : descendre sous la maison, couche après couche. Verbe de mouvement : descendre.
- Signature : la coupe verticale (façade, sous le parement, trait de sol, dalle, fondations, fouilles), jauge de profondeur en mots.
- Étalon : cover.build (savoir à chaque instant où l'on en est), sans panneau d'étapes, photo à droite ni coins arrondis.

## Système
- Palette (tokens.css) : terre-0 #2E2620, terre-1 à terre-4 interpolées, terre-5 #15110E ; texte #EDE6DC ; secondaire #B0A79B ;
  repères #A39A8E ; accent bleu acier #6BA6CF (texte #15110E).
- Typo : Source Serif 4 600, opsz 60 (titres, `public/fonts/serif.woff2`) ; Karla 400 à 600 (texte et jauge,
  `karla.woff2`). Google Fonts, instances latines. Repères en capitales +0.08em, 13 px.
- Grille : 75rem ; jauge 6rem à gauche (≥ 1024), barre de 40 px sous l'en-tête en dessous ; titre sur 8 colonnes ;
  texte de strate sur 34rem ; photos à leur `largeur_max` (intérieurs ≤ 600, floues ≤ 720). Rayon 0, aucune ombre.
- Mouvement (M2, phase 2, fait) : aucun épinglage, aucun mouvement au repos (décision : méthodique, rassurant).
  - Jauge (`data-motion="jauge"`, `motion/gsap.ts`) : un seul ScrollTrigger au scrub (0,4) ; le repère i s'allume
    quand le haut de sa cible passe 70 % de l'écran ; la course finit quand le bas de la dernière strate touche le bas
    de l'écran. Bureau : sonde bleue (scaleY) et plomb carré de 8 px qui descendent d'un repère au suivant, repères
    franchis en gris discret. Barre mobile : le repère courant se remplit de gauche à droite (`--av`), les franchis
    restent bleus, le libellé se pose d'en haut à chaque changement (keyframes `jauge-pose`).
  - Entrées : textes de strate `descend` (y −24 → 0), photos d'ouvrage `lampe` (clip-path de haut en bas, 1,1 s),
    trait de sol `trait` (scaleX depuis la gauche, 0,9 s). L'arche (LCP) ne bouge pas.
  - Premier écran (révision héros, tour 1) : **photo pleine**. neuf-04 couvre la strate d'ouverture (hauteur
    min(100svh − en-tête, 900 px), `object-fit: cover`, calée en bas), bornée à 1200 px (= `largeur_max`) et collée au
    bord droit : bord à bord jusqu'à 1296 px, au-delà la terre de surface à gauche, fondue sur 3 à 14rem. Titre,
    chapeau (#C9C0B4) et bouton en haut à gauche sur un voile de terre (radial depuis le coin, 0,94 → 0) ; légende en
    pied de photo sur un dégradé terre-5. 390 : photo pleine largeur au bas du premier écran (hauteur ≤ 135vw, arche
    entière), haut fondu dans la terre sous le titre. **Révision finale** : en 390 aussi la photo couvre tout le premier écran derrière le titre (voile de terre dégressif, 0,9 → 0 à 66 %), comme en bureau, pour ne plus se confondre avec d10.
  - Teintes : au-dessus du trait, terre de surface uniforme ; dessous, fond continu (dégradés raccordés terre-1 →
    terre-5 sur dalle, fondations, fouilles).
  - États : sonde et repère courant en accent ; survol des repères en texte clair ; registre : filet haut en accent
    au survol et au focus ; titre de réalisation en légende éclairci au survol.
  - Fond de coupe : la dernière strate montre la photo des fouilles, puis sur une ligne le nom de la strate (7 col.)
    et la demande de devis (5 col.) ; la bande « fond » séparée est supprimée. Image fixe à 100 % (1440×900) : photo
    entière (haut à 81 px, sous l'en-tête de 76), strate, bouton, jauge sur « en fond de fouille ».
  Rail ≥ 1280 hors accueil (révision finale) : chaque repère prend une part du rail proportionnelle à la longueur de
    sa partie de page (`components/jauge-proportion.ts`, `--part`) ; libellés 12 px, jamais coupés dans un mot.
  Révision final 2 : le rail ≥ 1280 est une colonne opaque (terre-5) et, hors accueil, un sommaire compact en tête
    (plus de parts proportionnelles) ; barre < 1280 de 48 px, libellé entier, sans « n/N » ; /devis/ sans rail.
  Mouvement réduit : jauge en liens d'ancre, repère courant à 70 % de l'écran (script de `Jauge.astro`), même contenu.

## Wireframes
```
ACCUEIL                                   390
|j| [ arche neuf-04 pleine, ≤ 1200 ]     [logo][Appeler][Devis][Menu]
|a|  h1 / sous-titre / [bouton] sur voile [en façade ___ _ _ _ _]
|u|  ....... légende en pied de photo     h1 / texte / bouton ; arche pleine largeur dessous
|g| Maçonnerie… [ blocs annexe-07 ]       strates empilées, même ordre
|e| ////// niveau du sol //////
| | Dalle + égouttage [ garage-06 ]
| | Les fondations [ garage-04 ≤ 600 ]
| | Terrassement [ garage-05 ]
  [bouton] · gros œuvre (5 inclus) · registre 9 chantiers · méthode · contact · pied
INDEX    rail : un repère par chantier | tête | bande (titre, texte, photo ; photo étroite : texte à droite) x9 | appel
FICHE    rail : le chantier puis chaque photo (sujet court) | tête | photo maîtresse | ////// | phases | travaux liés | appel
         (photo plus étroite que la colonne : légende en cote à droite, sur un filet tiré depuis la photo)
SERVICE  tête | une bande par inclus (photo si elle existe) | chantiers liés + capacité BCE | appel
DEVIS    tête | formulaire sur un seul aplat, blocs « Les travaux / Vous / La maison » = libellés du rail | contacts | méthode
ENTREPR. tête | équipe | début 2010 | engagements | registres et capacités | appel
ZONE     tête + adresse | une bande par secteur | horaires + 2 questions ouvertes | appel
404      ////// Page introuvable | strate vide (pointillé) | Décrire mon projet, accueil, réalisations, tél.
```

## Test de généricité
Les strates sont les ouvrages photographiés du client, nommées par les inclus de son service gros œuvre ; un autre
entrepreneur aurait d'autres ouvrages et d'autres photos.

## Consignes de construction : comment elles sont tenues
- 25 ans : uniquement « Eric Depasse, fondateur, compte 25 ans » (/entreprise/) ; 2010 pour l'entreprise.
- Gratuité : une mention par page (méthode) ; aucun « Devis gratuit » sur un bouton ; rien de promis (délai, visite, garantie).
- Aucune commune, année, surface, durée ou budget de chantier.
- Légende = sujet d'actifs.json (sans parenthèses) + titre de la réalisation + « en cours » lu dans `phase` (`Ouvrage.astro`).
- Accueil : ordre arche, blocs, trait, dalle, fondations (600 px), fouilles ; recadrages pour garage-05 et -06 ; inclus mot à mot.
- neuf-05 et les photos floues : jamais choisies en grand sur les index (`photoBande`) ; ≤ 720 px sinon.
- annexe-05 et neuf-01 : vignette (≤ 176 px) seulement sur l'accueil. Intérieurs ≤ 600 px. Aucun visage, compteur, étoile, icône.
- h1 exact ; bouton visible sans défiler (bas à 447 px à 1440×900, 390 px à 390×844).
