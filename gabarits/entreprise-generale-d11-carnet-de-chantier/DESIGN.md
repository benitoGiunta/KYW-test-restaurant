# Carnet de chantier (d11) : direction

## Concept Card
- Idea: le sérieux d'un chantier se lit sur les photos ; on désigne précisément ce qu'elles montrent.
- Metaphor: la planche de relevé du conducteur de travaux (photo posée droite, repère tracé, légende technique).
- Signature: « le repère qui se pose » : le cadre rouge à repères d'angle se trace (stroke-dashoffset, 0,5 s), puis la légende mono s'écrit (SplitText chars).
- Emotion: voir le travail tel qu'il est, désigné avec précision.
- Motion verb: annoter.
- Screenshot: Pl. 04, l'arche coffrée, cadre rouge autour de l'arche, légende dessous, index en marge.

## Système
- Palette: papier #F2EEE4, filet #D9D2C3, encre #23211D, texte doux #6B655B (5,2:1), repère #C2352B (cadres, focus, survol ; jamais en aplat décoratif).
- Typo: Martian Mono 400/600, largeur 100 à 112 (titres, numéros, légendes, contrôles) ; IBM Plex Sans 400/500 (texte). Google Fonts, auto-hébergées.
- Grille: marge 3/12 (téléphone, bureau, index des planches), contenu 4-12. Couverture : nom en ligne d'affiche (mono 600, capitales, 11vw, un mot par ligne, `width: min-content`) au-dessus de la planche 00. Rythme (révision 1) : par album, une planche maîtresse pleine colonne puis une rangée de 2 ou 3 vignettes (accueil) ; page d'album : maîtresse (paysage) et paire décalée en alternance, une photo en hauteur ne devient jamais maîtresse. Intertitres d'album en titre de chapitre (jusqu'à 5,25rem). Photo jamais recadrée par CSS (le cadre est en % de la photo) ; bandes blanches et logo client retirés à l'import (cadres recalculés).
- Radius 0. Aucune texture : ni quadrillage, ni ruban, ni photo penchée, ni manuscrit.
- Motion (phase 2, `src/motion/repere.ts` + `setup.ts`) : verbe « annoter ».
  - Signature (révision 2) : `[data-pose]` = cadre SVG tracé (0,5 s, power2.inOut), voile hors sélection posé avec le tracé (box-shadow encre 0,28, 0,42 au survol/focus), 8 poignées (angles puis milieux, back.out, 0,03 s d'écart), étiquette rouge du repère posée sur le cadre (planches non vignettes, dévoilée en clip-path 0,3 s), légende écrite en SplitText chars plafonnée à 0,3 s au bureau, en fondu 0,2 s au téléphone ; ligne « Repère » seulement sur les vignettes. Couverture : titre (sans coins) puis planche Pl. 04 dans l'entrée ; ailleurs au défilement (`ScrollTrigger.batch`, top 72 %, 0,18 s entre planches visibles ensemble). Page vierge « à vous » : cadre seul.
  - Survols (dans `@media (hover: hover)`, mêmes états au `:focus-visible`) : planche, le trait passe de 1,5 à 3 px, les coins grandissent et la photo se resserre (scale 1,07) sur la zone cadrée (origine = centre du cadre ; pas en reduced motion) ; CTA, un repère à quatre poignées se resserre autour du bouton (::before/::after, scale 1,12 → 1), le bouton plein passe au rouge, le bouton filet rougit ; nav et liens en ligne, soulignement rouge tracé de gauche à droite par-dessus le filet ; index, souligné.
  - Index : album courant (page) ou en lecture (accueil, classe `is-actif`) marqué d'un filet rouge en marge et de numéros pleins (actif aussi en reduced motion).
  - Transition entre pages : depuis une planche, son repère s'agrandit jusqu'à devenir le cadre de la fenêtre (0,55 s, power3.inOut) ; sinon un repère se trace autour de la fenêtre ; une feuille papier recouvre, puis se retire (≈ 0,6 s + 0,4 s). Pas de chargeur (un relevé ne fait pas attendre). Pas de mouvement au repos (un relevé ne bouge pas).
  - Reduced motion : tout peint d'emblée (états « avant tracé » posés en CSS sous `html.motion` seulement), transition en fondu 0,2 s.

## Wireframes
```
ACCUEIL (planche 00)                         390 px
| nom            Albums Le patron [Devis] |  | nom / nav [Devis]   |
| Pl. 00     |  +----------------------+  |  | Pl. 00              |
| ENTREPRISE |  |  photo  [cadre]      |  |  | ENTREPRISE DEPASSE  |
| DEPASSE    |  |                      |  |  | [Devis] [téléphone] |
| [Devis][tel]  +----------------------+  |  | > Planches          |
| index albums  Pl. 04 légende, repère    |  | photo + cadre       |

SUITE (marge | contenu)                      ALBUM
| tel        | -- Neuf ---- Voir l'album | | marge | Pl. 01 à 08, titre          |
| bureau     |  planche (alternée g/d)   | | index | planche, planche, ...        |
| index      |  planche haute + légende  | |       | [ page vierge : à vous ]     |
|            |  à droite                 | |       | album suivant                |

SECTIONS: Le patron (phrase + 3 colonnes) / Services (tableau à filets) / Devis (formulaire mono) / Pied + KYW
404: page vierge « Pl. — : planche manquante. »
```

## Test de généricité
Chaque planche désigne un élément réel d'un chantier du client (50 cadres posés à la main) ; un modèle générique ferait une galerie sans légende. Pour un autre client, il faut ses photos et un cadre par photo.
