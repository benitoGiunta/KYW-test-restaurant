# d10 « L'enveloppe » : design

## Concept Card
- Idée : rénover l'enveloppe (toit, isolation, façade) se comprend quand on voit le contour d'un bâtiment, puis le chantier réel.
- Métaphore : le relevé à la craie sur l'ardoise du chantier, puis la photo.
- Signature : la façade de la grange (transformation-02) retracée à la main, puis la photo découverte de bas en haut, rang par rang. Verbe : tracer.
- Ton : C4, expert technique. Gamme G2. Parcours principal V2, secondaire V5.

## Système
- Palette : ardoise #2B3136, ardoise claire #3A4248, craie #ECEAE3, lichen #8DBA6E (filets, bouton, onglet actif), pierre #A7ADB0 (#C4C8CA sur ardoise claire).
- Typo (Google Fonts, auto-hébergées) : Instrument Serif 400 et italique (titres, onglets) ; Libre Franklin variable 400-500 (texte, étiquettes).
- Grille : ouverture 5/7 (texte collant), chapitres 6/6, une colonne sous 1024 px. Radius 0, aucune ombre, grain 3 %.
- Mouvement (M2) : un seul moment, l'ouverture. Onglets sans fondu. 404 en M0. Détail en fin de fichier (phase 2).

## Wireframes (1440 ; sous 1024 : une colonne)
```
Accueil                              Réalisations                 Fiche
[h1 / chapô / CTA] [dessin craie]    [titre]                      [titre, texte] [photo ou trait-photo]
                   [photo]           [9 titres  ] [photo active]  [photos légendées 6/6]
[grange, texte]    [3 photos col.]   [CTA]                        [services]  [CTA]
[longère]          [toit, texte]
[onglets x3]       [photo active]    Service                      Devis
[CTA, autres services]               [nom, résumé, capacité BCE]  [titre]
[titre]            [2 questions]     [inclus ] [photo active]     [form (type en onglets)] [tél, horaires]
[devis, CTA]       [tél, horaires]   [chantiers] [note] [CTA]     [3 étapes]

Entreprise                           Zone                         404
[titre, fondateur]                   [titre]                      [titre, liens]
[capacités] [lignes + service]       [4 zones en onglets]         [dessin seul]
[équipe] [engagements] [données]     [adresse, horaires] [FAQ]
[CTA]                                [CTA]
```

## Test de généricité
Sans la photo de la grange en isolation ni les mots du client (EPDM, bardage Eternit, pignon bâché), l'ouverture n'existe pas.

## Consignes du cahier et tenue
- 25 ans : rattachés à Eric Depasse seul (page entreprise). Gratuité : une fois par page (FAQ ou méthode). Aucun délai, garantie, prime, PEB.
- Aucune commune, année, surface ou budget de chantier. Légendes = sujet d'actifs.json, « (chantier en cours) » quand la phase le dit ; jamais sur « Avant travaux ».
- Grange : trois photos avec leur propre sujet, sans flèche ni récit avant-après.
- Intérieur et annexe-05 bornés à 640 px ; annexe-05 seulement dans l'onglet EPDM (filtrée des fiches et de l'index) ; neuf-01 absent de l'accueil.
- Photos sous 400 px de largeur_max écartées des fiches.
- SVG tracé à la main (outils/trace.py), viewBox 1696 x 902, sans branches ni personnages ni cote. Pas de canvas.
- Lichen réservé aux filets, au bouton et à l'onglet actif. CTA principal visible sans défiler à 1440x900 et 390x844.

## Mouvement (phase 2, 24/12/2026)
Verbe : tracer, puis découvrir de bas en haut. Tout passe par `data-motion` (moteur M2 du socle, GSAP chargé à la demande).
- Ouverture (`data-motion="trait"`, `src/motion/trait.ts`) : sous `html.motion`, la photo transformation-02 occupe la même
  cellule de grille que le SVG (même largeur, même ratio 1696 x 902) : superposition mesurée au pixel à 1024, 1280, 1440 et 390.
  Le relevé se trace d'abord (CSS, `pathLength=1`, 9 traits décalés de 0,1 s, 1 s chacun). Puis `--haut` (bord du masque
  `clip-path: inset()` posé sur l'img seule) descend de 100 à 72,28 / 54,88 / 37,58 / 0 % : un palier par rang de panneaux
  (65 % du segment en mouvement, 35 % tenu), un filet lichen (`.trait__couture`) suit le bord. La légende apparaît avec le
  premier rang, sous l'étiquette « Isolation de façade ».
  - Bureau (≥ 1024 px, scène qui tient dans l'écran) : la scène entière (titre et dessin) est collante dans
    `.ouverture-piste`, course 80 vh (`::after` de 80 vh, révision 2 ; classe `est-piste` posée par trait.ts) ; attente de 10 % avant le
    premier rang, scrub 0,5. Repères : 0 % dessin seul, 30 % un rang, 50 % deux rangs, 100 % photo entière.
  - Mobile, fiche grange, écran bas : une fois au passage (centre du trait à 60 % de l'écran), 1,2 s.
- Entrées : `rideau` (clip de bas en haut, même verbe) sur les trois photos de la grange et la longère ; rien d'autre.
- Survols : bouton principal rempli de craie de bas en haut ; liens soulignés d'un filet lichen qui se trace ; onglets en
  italique. Focus du socle inchangé.
- Au repos : rien ne bouge (décision : brief calme, la signature et les survols portent la vie).
- Reduced motion et sans JS : dessin et photo l'un sous l'autre, légende visible, aucune animation, aucun masque.
  Filet : si le moteur ne prend pas la main en 4 s, `.trait--libre` montre la photo entière.
