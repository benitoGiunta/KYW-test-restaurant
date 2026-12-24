# d05 « Ligne de lumière » : design

## Concept Card

- Idée : le site se comporte comme un ruban LED ; il ne s'allume que là où il faut.
- Métaphore : le ruban glissé dans une gorge de plafond, on ne voit que la ligne et ce qu'elle révèle.
- Signature : une ligne ambrée (3000 K, 2 px) relie les points de lumière réels de chaque photo puis descend vers le
  chantier suivant. Aucun trait ne passe sur un texte.
- Émotion : l'émerveillement retenu d'une pièce qu'on allume pour la première fois. Verbe : éclairer.
- Références : ifilighting (finesse de la ligne, étalon), lupinelights (triptyque d'usages, mot sombre en pied),
  occhio (projet vedette puis rangée).

## Système

| Rôle | Valeur |
|---|---|
| noir (fond) | #0B0B0A |
| surface | #24211D |
| texte | #F1ECE2 |
| ambre 3000 K (ligne, action) | #E8B65C |
| gris pierre (texte doux, 5,4:1 sur le noir) | #8C877C |
| gris pierre clair (texte doux sur surface) | #A9A398 |

- Typo : Boska 300 et 500 italique (titres, Fontshare, -0.02em) ; Satoshi 400 et 500 (texte, +0.01em). Fichiers locaux.
- Grille : 12 colonnes ; photo d'ouverture colonnes 3 à 10 ; titre colonnes 1 à 5 sous l'image ; chapitres sur 6 colonnes
  alternées. Une seule verticale d'alignement du texte : le bord du `.wrap`.
- Radius : 0. Textures : aucune. Rythme lent, longs silences noirs traversés par le fil de lumière.
- Motion language (phase 2) : le trait se dessine (scrub), les points respirent (opacité), tout le reste apparaît
  doucement (400 à 700 ms, `cubic-bezier(0.22, 1, 0.36, 1)`). Aucun halo, aucune étincelle, aucun bleu.

## Wireframes (1440)

```
Ouverture                              Annevoie
| Dyvelec   Éclairage Domotique ... [Devis éclairage]     |   | [applique 9:16, col 1-5]   col 7-12 |
|      .--------- cour, col 3-10 ----------.              |   |   o  <- la ligne s'arrête   titre    |
|      |   o---------o---o------------o    |              |   |                             légende  |
|      '-----------------------------------'              |   |                             action   |
| Poser la          chapô + 2 actions (col 8-12)          |
| lumière           |                                     |
                 fil                                                        fil

Trois lieux (3 hautes photos 3:4)      Réalisations (rangée horizontale, cartes 4:5)
| [cuisine]  [magasin]  [chapelle]  |  | titre                         tout voir          |
|  o------------o-----------o      |   | [fiche][fiche][fiche][fiche][fi>                 |
|  intérieur   commerce  patrimoine|

Garanties (2 colonnes filetées) · Questions (accordéon) · Projet d'éclairage (formulaire) · « lumière » · KYW
```

## 390 px

Cour recadrée en 4:5 sur trois appliques (fichier dédié), titre dessous ; la ligne relie les points puis descend ; les
trois lieux s'empilent reliés par le fil ; la rangée devient un carrousel au doigt (scroll-snap).

## Test de généricité

Sans le nom, il reste la cour du château d'Annevoie, une chapelle et un magasin éclairés par le client : des preuves
introuvables ailleurs.

## Crochets pour la phase 2

- `[data-ligne]` : conteneur SVG d'une ligne sur photo ; `data-points="x,y x,y …"` en % de l'image ; `path` à tracer,
  `.point` (span) à faire respirer. Remplacer ou doubler par un canvas (`pointer-events: none`), tracé au scrub.
- `[data-fil]` : liaison verticale entre deux sections (`path` de `Fil.astro`).
- `[data-rangee]` : rangée à piloter au défilement vertical en desktop (aujourd'hui défilement natif et flèches clavier).

## Mouvement réalisé (phase 2)

- Signature : `src/motion/ligne.ts`. Chaque `[data-ligne]` reçoit un canvas 2D (`pointer-events: none`, DPR ≤ 2,
  ResizeObserver) qui retrace le relevé (points en % convertis en pixels, 250 points au plus) ; un point (`.point[data-i]`)
  ne s'allume (`.is-on`) que quand la ligne l'atteint. Le SVG reste la version reduced motion et sans JS
  (masqué sous `.motion`, classe posée avant le premier rendu).
- Premier écran (ouverture de l'accueil, `.entete` des pages intérieures et des fiches) : tracé de 1,6 s
  (`power2.inOut`) dans l'intro. Ailleurs (lieux, chapitre mobile) : scrub 0,6 entre `top 85%` et `bottom 55%`.
- Fils (`[data-fil]`) : dévoilés de haut en bas au scrub par `clip-path: inset()` (la courbe descend toujours ; le
  tracé par `pathLength` + `vector-effect` donnait des pointillés). Le premier part à x = 94 pour ne pas toucher les boutons.
- Chapitre Annevoie, desktop ≥ 1024 : épinglé sur +70 % ; la ligne descend du plafond jusqu'à l'applique, qui
  s'allume, puis la photo passe de `brightness(0.35)` à 1 (« on allume la pièce »). Mobile : ligne au scrub, sans épinglage.
- Réalisations, desktop ≥ 1024 : scène épinglée (`center center`, +distance), la rangée glisse en `x` pendant le
  défilement vertical ; la molette n'est jamais captée. Focus clavier sur une fiche : la page est déplacée pour
  l'amener à l'écran. Mobile : carrousel natif au doigt (scroll-snap), inchangé.
- Entrées : titres `h2.titre` en `data-split="lines"` (24) ; chapô et actions de l'ouverture en fondu dans l'intro
  (0,5 s) ; le h1 (LCP) et la photo n'ont aucun reveal.
- États par rôle : navigation, un filet ambré qui se dessine sous le lien (hover, focus, page courante) ; photos-liens
  (fiches, lieux), la photo s'allume (brightness 0,82 → 1) et une ligne de 2 px se trace sous la fiche ; boutons
  inchangés (bord ou fond ambré). Accordéon : dépliage en hauteur (`::details-content`, `interpolate-size`), signe qui pivote.
- Transition de page : panneau noir dont les bords d'attaque sont la ligne ambrée (0,8 s / 0,9 s, `expo.inOut`).
- Mouvement au repos : seuls les points allumés respirent (opacité 1 → 0,5, 3,6 s, décalés). Rien d'autre ne bouge.
- Décision canvas : la ligne est un canvas comme le demande le cahier ; aucun halo ni lueur ajouté.
