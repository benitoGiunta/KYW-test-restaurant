# d02 · Cadres emboîtés

## Concept Card
- Idée : la preuve d'une entreprise de gros œuvre est la suite des photos d'un même chantier, dans l'ordre.
- Métaphore : poupées gigognes, chaque phase s'ouvre dans la précédente.
- Signature : « Garage et piscine », cinq photos emboîtées (200 vh, une tous les 40 vh), aplat sable, béton puis bleu.
- Verbe : s'emboîter. Émotion : un vrai chantier, mené jusqu'au bout.
- Références : zzdp (douceur de l'emboîtement, étalon), havenconstructions (image qui grandit), bellevarde (série réelle).

## Système
- Palette : sable #E7D3A8, béton #B9B5AD, piscine #3FA3B5, encre #1C1B19, blanc chaud #FAF8F3. Texte toujours encre
  (5,9:1 au minimum sur le bleu) ; focus encre.
- Typo (Google Fonts, auto-hébergée) : titres Syne 700/800, -0.02em ; texte et légendes Instrument Sans 400/500.
- Grille : 80rem ; cadre central de 10 colonnes sur 12 en 16/10 (4/5 en mobile) ; légendes calées à gauche du cadre.
- Radius : 0 pour les cadres, 999 px pour les étiquettes de phase et les boutons.
- Mouvement (M2, phase 2 faite) : verbe « s'emboîter » (un cadre naît dans le cadre).
  - Signature (`Emboitement.astro`, `motion/gsap.ts` → `emboiter`, partition `motion/emboitement-temps.ts`) : bureau
    ≥ 768 px, scène collante `top: 0` sur 200 vh (20 vh de repos, 4 × [25 vh d'ouverture + 15 vh de repos], 20 vh de
    fin ; révision 1). Au repos, la photo suivante est invisible : elle naît au centre pendant le premier quart de
    l'ouverture jusqu'au rectangle de 18 % de la largeur du cadre précédent (clip-path inset calculé, même
    centre) et grandit jusqu'à son cadre (garage-piscine-04 : 600 px) ; contre-zoom 1,18 → 1 seulement si la photo
    reste sous `--max` ; aplat de la scène interpolé à mi-ouverture (sable → béton → bleu) ; légende active (étiquette
    encre) bascule à mi-ouverture, les autres `visibility: hidden`. États fixes : 0 % fouilles seules ; 50 % dalle
    pleine seule ; 100 % piscine sur bleu (révision 1 : aucune vignette posée sur une photo au repos). Boutons Précédente/Suivante · étape n/5
    (aperçu de l'étape hors de l'image, bornés, `disabled` aux extrémités) qui défilent jusqu'au repos de l'étape.
  - 390 : défilement horizontal à 88 %, la suivante entrouverte au bord (clip vertical 24 %) qui s'ouvre en entrant
    (CSS `view-timeline` inline, sans JS) ; boutons qui défilent la liste d'une photo.
  - Entrées : titres de section, étiquettes et aplats de services `monte` ; cadres des autres réalisations `ouvre`
    (rectangle de 18 % → plein, 1,3 s expo.out, décalé de 0,08 s par colonne). L'ouverture, la vignette et l'image LCP
    n'ont aucune entrée.
  - Survol/focus par rôle : boutons (cadre intérieur à 4 px qui se resserre), en-tête Appeler/Devis (filet intérieur),
    navigation (soulignement tracé), liens (soulignement qui descend), cadres titrés (la photo se resserre de 0,75 rem
    dans son cadre, l'aplat apparaît autour ; lien étiré sur la carte), aplats de services (cadre intérieur encre).
  - Repos : aucun mouvement au repos, décision assumée (direction « patiente », documentaire) ; la vie passe par la
    signature et les survols.
  - Reduced motion / sans JS (`html.motion` absente) : colonne des cinq cadres sur leurs aplats, légendés, aucun
    clip-path, aucune entrée.
- Imagerie : photos documentaires, jamais au-delà de `largeur_max` ; intérieurs sous 640 px ; aucun filtre.

## Wireframes
```
ACCUEIL (sable)                          MOBILE 390
[nom]  nav      [tél] [Demander un devis] [nom] [Appeler][Devis][Menu]
H1 sur 2 lignes (Syne 800)   [vignette ]  H1
sous-titre                   [320px    ]  [Voir les 9 réalisations]
[Voir les 9 réalisations]    [légende  ]  [vignette]
+----------- cadre 16/10 ------------+    <- [cadre 4/5][suite >  défilement horizontal
|          [photo suivante]          |
| (étiquette sujet)                  |
+------------------------------------+
x5 : sable, sable, béton, béton, bleu  (04 : cadre intérieur 600 px)
CE QUE ÇA DEMANDE (blanc) : 5 inclus en étiquettes de phase numérotées
AUTRES RÉALISATIONS (sable) : 8 cadres + titre
SERVICES (blanc) : 6 aplats cliquables
DEVIS (béton) : titre + téléphone | formulaire

/realisations/   H1 ; 9 rangées sur aplats alternés [texte | cadre + 2e photo au survol]
/realisations/x/ H1, texte ; photos emboîtées dans une case (suivante en rectangle), [Précédente][Photo suivante],
                 index d'étiquettes ; aplat de la phase ; services ; [Décrire mon projet][suivante]
/services/x/     aplat du service : H1, résumé | inclus en étiquettes + capacité ; cadres à 2 photos ; CTA
/devis/          aplat sable : formulaire 1 colonne, champs numérotés | téléphone, horaires ; méthode 3 étapes
/entreprise/     H1 ; cadre [entreprise [équipe [engagements]]]
/zone/           adresse ; 4 bandes d'aplat (une par entrée de zone) ; CTA ; questions
/404             cadre vide au centre d'un aplat sable
```

## Test de généricité
La page repose sur un seul chantier réel et ses cinq photos publiées : sans suite de photos d'un même chantier,
un concurrent ne peut pas la remplir.

## Consignes de construction et façon de les tenir
1. 25 ans : seulement sur /entreprise/, rattachés à Eric Depasse (donnée `experience_annees`).
2. Pas de « Devis gratuit » sur les boutons ; la gratuité seulement via la méthode (étape 2), une fois par page.
3. Aucun délai, déplacement, visite, garantie légale ou aide : rien d'écrit.
4. Réalisations sans lieu, date, surface : rien d'affiché, aucun chantier situé à Malonne.
5, 6, 13. Légendes = sujet ; statut lu dans actifs.json (`phase`) ; seule garage-piscine-08 sans « en cours ».
7. Aucune page gonflée.
8. Intérieurs : `Cadre.astro` plafonne à 640 px et à `largeur_max`.
9, 10. Aucun visage, avatar, compteur, étoile ni icône d'outil.
11. Accueil : les cadres prennent `photos[0]` (annexe-01, neuf-05) ; annexe-05 et neuf-01 n'y sont pas en grand.
12, 15. Ordre des photos = `realisations[garage-et-piscine].photos` (`data/chantier.ts`).
14. Épinglage de 250 vh : phase 2.
16. Dernière légende = donnée « Piscine avec plage en dalles claires » ; aucun texte ne dit « nous construisons des piscines ».
17. garage-piscine-04 : cadre intérieur de 600 px au plus.
18, 19. Vignette 320 px de garage-piscine-08 et « Voir les 9 réalisations » au premier écran.

## Révision 1 (jury p1)
- Aucune photo suivante visible au repos (registre, services, fiche, accueil) ; elle s'ouvre au survol, au clic ou
  pendant l'ouverture de la scène ; absente sans mouvement.
- Accueil : grande photo de la piscine finie (7/12 colonnes, prioritaire) au lieu de la vignette de 320 px.
- Fiche : case à la largeur de la photo active (légende et flèches collées), miniatures numérotées, balayage au doigt.
- Titres : jamais de mot coupé (`overflow-wrap: normal`), corps calé sur le mot le plus long (`--mot`).
- Registre : trois mises en page tournantes et filtre par type. Entreprise : équipe et photo de chantier d'abord,
  engagements numérotés hors des boîtes, identité légale en petit tableau.
