# De la parcelle aux clés (d05) : DESIGN

## Concept Card
```
Idea:        Voir comment une maison se fait, étape par étape, avec les photos de gros œuvre de l'entreprise.
Metaphor:    Le cordeau de craie que le maçon tend et fait claquer avant de poser.
Signature:   À chaque étape, une ligne de craie rouge de 3 px frappe toute la largeur en 0,15 s, vibre deux fois et se
             fige ; l'aplat change et les photos s'alignent dessus. (Phase 2 : ScrollTrigger, pin 40vh, scaleX expo.out,
             sinus amorti 0,3 s, grain feTurbulence statique, tween de --ground.)
Emotion:     Comprendre l'ordre d'un chantier et voir que l'entreprise l'a déjà fait.
Motion verb: claquer.
Screenshot:  Aplat béton, ligne rouge au tiers haut, « 03 Dalle » en slab au-dessus, deux photos alignées dessous.
```

## Système
- **Palette** : terre `#D9CBB4`, terre soutenue `#CFC0A7`, béton `#DAD9D3`, béton soutenu `#CBCBC4`, brique claire
  `#EACBB9`, brique `#E3B9A3`, vert jardin `#C5D3B4`, craie rouge `#A81E14` (≥ 4:1 sur chaque aplat), encre `#1E2421`,
  encre douce `#343B37`. Un aplat différent à chaque étape (deux nuances ajoutées pour que deux voisines diffèrent).
- **Typo** : Zilla Slab 500/700 (titres, -0.01em, interligne 0.95 à 1.1) ; Hanken Grotesk 400/600 (texte, légendes).
  Sources : Google Fonts, auto-hébergées dans `public/fonts/`.
- **Grille** : 12 colonnes, gouttière fluide ; numéro + titre d'étape en 1-6, texte en 8-12, photos sous la ligne à trois
  tailles (7, 4 et 3 colonnes), alignées par le haut contre le cordeau.
- **Forme** : radius 0 partout. Aucune ombre, aucune pastille, aucun trait vertical, aucune frise.
- **Motion** : « claquer » : expo.out 0,15 s puis amorti 0,3 s ; le reste en fondu court. Reduced motion : lignes
  déjà tracées, aplats sans transition. Textures : grain de craie sur la ligne seulement.

## Wireframes (1440)
```
Ouverture (aplat béton)
| Les étapes de nos                                  |
| chantiers                 [chapô] [Rendez-vous]    |
|====================== cordeau =====================|
| [ photo terrassement, pleine largeur        ]      |

Étape (x6, un écran, aplat propre)
| 03  Dalle (1-6)              texte + au dossier (8-12) |
|====================== cordeau =========================|
| [ photo 7 colonnes       ]  [ photo 3 col. ]           |
|   sujet · album                sujet · album           |
|   Votre terrain en est là ? [Rendez-vous]              |

Avant de commencer (aplat béton)
| 01 (géant)  | [Visite] [Devis gratuit] [Préparation]   |
|             | texte de l'onglet actif                  |

La maison à la baie cintrée (brique claire)
| [ façade neuf-01, 8 col.      ] [ détail neuf-08 4 col.] |

Rendez-vous (aplat vert)
|====================== cordeau =========================|
| titre + téléphone (1-5)      formulaire de visite (7-12)|

Pied de l'entreprise puis pied KYW
```
390 px : une colonne ; une photo par étape en 4:3, cordeau pleine largeur au-dessus ; onglets en accordéon.

## Pages
`/` accueil · `/les-etapes/` · `/realisations/` · `/services/` · `/rendez-vous/` (V1, V6) · `/devis/` (V2) · `404`.
La page « à propos » du socle est retirée : équipe et zone sont reprises dans `/services/`.

## Test de généricité
Un modèle générique mettrait une frise verticale à icônes et des durées. Ici : le geste du maçon, des photos de gros
œuvre du client avec leur album, pas d'icône, pas de durée. Changé après le test : pas de grand numéro en filigrane
dans les étapes (cliché des sites de processus), le numéro reste de la taille du titre, posé sur la ligne.

## Honnêteté
Titre « Les étapes de nos chantiers » (les photos viennent de plusieurs chantiers) ; album dans chaque légende ; textes
d'étape, visite, préparation et textes de réalisations marqués « exemple » ; jamais « maisons livrées » ni « clés
remises » ; aucune durée, aucun prix.

## Mouvement (phase 2)
- Signature : `src/motion/cordeau.ts` (voir ETAT.md). Fil tendu 1 px avant, craie 3 px après : l'état « avant
  cordeau » montre des photos légèrement de travers, que le claquage aligne.
- Transition de page : cordeau au milieu de l'écran, aplat qui se referme dessus (0,15 s + 0,6 s), relève 0,75 s.
- Hover/focus par rôle : nav = trait de craie qui claque ; bouton = enfoncé ; photo-lien = recadrage lent.
- Pas de loader : l'ouverture claque avec l'intro (0,2 s).
- Pas de mouvement au repos : la craie « se fige » par définition ; la vie vient du claquage et des survols.
- Reduced motion : pas de `html.sol`, pas de pin, lignes tracées, aplats par section, transition en fondu.
- Retiré à la dernière passe : poussière de craie au claquage, second trait sous les boutons.
