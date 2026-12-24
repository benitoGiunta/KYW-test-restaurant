# d10 « Trajet du kilowatt »

## Concept Card
- Idée : on ne voit pas comment panneaux, batterie, borne et délestage s'enchaînent. Un objet manipulable le montre ; chaque appareil ouvre un service réel.
- Métaphore : la maquette d'architecte sur la table, avec une lampe qu'on déplace pour faire tourner le soleil.
- Signature : axonométrie au trait d'une maison en pierre et ardoise (SVG, `lib/axo.ts`), soleil sur un arc (aube, matin, midi, soir, nuit), flux par énergie, pastilles d'appareils.
- Verbe de mouvement : orienter. Émotion : comprendre en jouant.
- Étalon : climanovaquebec (`wheel-2.png`) : flux lisibles reliant des appareils. À égaler au trait, sans rendu 3D ni ciel bleu. span : ligne ouverte liée à l'écran (fiches). zonneplan : étiquettes reliées à la maison.

## Système
- Palette : ground #FAFAF7, ink #1B1D1F, trait #5E646A, solaire #F0A21A (graphisme et aplat de bouton avec texte encre, jamais du texte), batterie #227650, réseau #8A97A3 (graphisme seul). Ardoise #E4E6E7 et panneaux #3A4148 dans le dessin.
- Typo : Familjen Grotesk (Google, auto-hébergée) 400, 500, 700 ; titres -0.02em ; étiquettes +0.03em.
- Grille : 12 colonnes, maquette 8 + panneau 4 à l'accueil ; pages intérieures 5 (texte) + 7 (maquette). Radius 8 px, pastilles rondes. Trait 1,5 px non mis à l'échelle. Aucune texture.
- Motion (phase 2) : tracé de la maison en 1 s ; particules sur canvas le long des `path[data-flux]` (300, 250 en mobile) ; GSAP Draggable du soleil avec 5 crans ; fiche 250 ms ; photos en léger glissement horizontal. Reduced motion : traits fixes colorés (état actuel du SVG).

## Mouvement réalisé (phase 2)
Soleil glissé au pointeur (pas de Draggable : suivi du point de l'arc le plus proche, crans à l'état le plus proche) ; boutons et flèches pour le clavier et le mobile. Particules : 3 points dégressifs par particule, vitesse 64 (20 en délestage), écart 24 (52). Au repos : rayons qui tournent (48 s) et halo du soleil tant que personne n'a joué. Retiré à la dernière passe : lever de soleil au chargement (saut au premier rendu).

## Wireframes
Accueil
```
[Dyvelec  nav ................ téléphone  [Devis]]
[        arc ---- soleil ----          | H1            ]
[   (pv)    maison axonométrique       | intro         ]
[ (tableau) (batterie)         (borne) | [Devis][Appel]]
[ [Aube|Matin|Midi|Soir|Nuit] texte    | fiche appareil]
[ photo panneaux toit plat, large                      ]
[ borne sur poteau        | bornes parking             ]
[ 1 audit | 2 pose | 3 formation + délestage           ]
[ garanties, RGIE         | zone 13 communes, avis     ]
[ tous les services (liens) ] [ 6 questions ] [ devis ]
```
Pages intérieures (toutes) : `[H1, texte, actions | maquette réglée sur l'appareil et l'heure]` puis sections propres à la page.
390 px : titre, maquette 100 %, pastilles en liste sous le dessin, 5 boutons d'état, fiche plein écran, téléphone en barre basse.

## Heure et appareil par page
accueil midi ; photovoltaïque midi/pv ; batteries soir/batterie ; bornes soir/borne ; conformité matin/tableau ; réalisations midi ; questions soir/borne ; garanties matin/tableau ; zone aube ; contact matin ; services matin/tableau ; devis midi ; 404 nuit.

## Test de généricité
Sans le nom restent les services énergie réels (photovoltaïque, batteries, bornes et leur méthode), les 6 questions, les 13 communes et les photos de chantier. La maquette est déclarée illustrative et ne porte aucun chiffre.
