---
name: Le Servais raw-skills
colors:
  creme: "#f6f1e9"
  granito: "#e4ded5"
  nuit: "#0f2d30"
  turquoise: "#156a72"
  turquoise-clair: "#7fc3c8"
  encre: "#1c2626"
  rouille: "#a8431a"
typography:
  affiche: { fontFamily: "Big Shoulders Display", fontWeight: 800 }
  lecture: { fontFamily: "Newsreader", fontWeight: 400 }
---
# DESIGN.md · Le Servais (raw-skills)

## Implementation principles
- Typographie : voix d'affiche Big Shoulders Display 800 (reprend la grotesque condensée capitale de l'enseigne du site actuel) ; voix de lecture Newsreader 400 et italique (chaleur de brasserie, contraste net). 5 niveaux (--t1 à --t5), texte courant 19 px, jamais sous 16 px.
- Couleur : palette de la vaisselle. Crème d'émail (03), turquoise du filet et du logo (06, assombri en #156a72 pour AA), nuit turquoise (ombre du logo), granito (03). Rouille (sauce, bois du comptoir 01) seulement en grain de granito et dans le cadran. Accent unique : turquoise.
- Espacement : gouttière clamp(1,25 rem, 4vw, 3,5 rem), sections 4 à 8 rem.
- Image : photos réelles seulement, dans le bord d'assiette (cercle) ou l'arche de façade ; une photo héros par page, jamais la même.
- Hiérarchie : h1 en affiche turquoise, étiquette en capitales espacées, prix en affiche turquoise plus petit que le nom.

## Composants de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| Bord d'assiette | disque crème cerclé du double filet turquoise ; masque d'image ou fond de titre | accueil (scène), carte (ouverture + sélection), lieu (ouverture, producteurs), infos (cadran, plan), 404 |
| Lettrage en arc | SVG textPath, capitales espacées qui suivent le bord | toutes les pages d'ouverture, posé sur le bord d'une assiette (accueil et 404 : dans le creux ; carte, lieu, venir : autour, classe `.lettree`) |
| Double filet | deux traits turquoise 3 px + 1,5 px, en séparateur et en haut de chaque rubrique | accueil, carte, lieu, infos, pied |
| Granito | fond de points gris, rouille, blancs, turquoise | accueil (scène, appel), lieu (producteurs) |
| Bord de section courbe | le bord de l'assiette vu de profil, haut des bandes nuit | accueil, lieu, infos |

## Photos (R5 à R7)
| Photo | Qualité | Largeur max affichée | Emplacement |
|---|---|---|---|
| 01-bar-comptoir (2400) | 5 | 1600 | héros accueil (fond perdu pleine largeur), vignette cocktails carte |
| 03-plat-spaghetti (1067) | 4 | 711 | héros carte (assiette), sélection bolo |
| 02-terrasse-facade (1158) | 4 | 772 | accueil section terrasse (arche), héros lieu |
| 04-petit-dejeuner (1066) | 4 | 710 | carte sélection, lieu producteurs |
| 05-salle-veranda | 2 | : | écartée : probable photo de stock Wix |
| 06-logo-picto (500) | 3 | 44 | en-tête, favicon |
Ratios : 1:1 (assiette), 4:5 (arche), plein cadre (scène). Traitement commun : aucun filet autour des photos, ombre portée d'assiette.
Infos n'a pas de photo : stratégie R7 « système typographique + composants de l'objet » (cadran et plan en assiette).

## Do's and Don'ts (R1 à R22)
- R1 Do : bord d'assiette, lettrage en arc, double filet sur chaque page. Don't : palette seule.
- R2 : ouverture propre par page (scène photo + assiette sur l'accueil, ouverture assiette sur les pages intérieures) ; formes exclusives : frise de journée (accueil), rubriques repliables (carte), formules en assiettes (lieu), cadran 24 h (infos).
- R3 : scène de l'accueil pleine hauteur, assiette en chevauchement sur la photo.
- R4 : h1 accueil à 16,5 cqi de son assiette, lignes insécables, 75 % du filet intérieur à toutes les largeurs.
- R5-R7 : table ci-dessus ; pas de pictos en formes primitives.
- R8 : deux voix ; un seul effet > 100 px par page (h1 accueil) ; prix plus petit que le nom.
- R9 : fonds crème, granito, nuit ; accent turquoise ; matière granito.
- R10 (phase 2, `src/styles/motion.css` + `src/scripts/motion.js`, courbes Emil Kowalski --ease-out / --ease-in-out) :
  entrée (accueil) : la photo se règle (scale 1,07 → 1), l'assiette se pose (translate + rotate -16° + scale, transform seul : h1 LCP peint au premier rendu), les deux filets se referment, le lettrage court sur l'arc ;
  révélation : le double filet se trace (scaleX), les assiettes de la carte et du lieu se posent en tournant, les formules en assiettes arrivent en rang (60 ms), la frise de la journée se trace, les plages du cadran 24 h se tracent (pathLength 1) ;
  interaction signature « tourner l'assiette » : le lettrage en arc suit le pointeur le long du bord (±32°, rAF qui s'arrête à l'arrivée) ; au tactile, il tourne avec le défilement ;
  transition de page (view transitions entre documents, 560 ms) : l'assiette de tête (`view-transition-name: assiette` ; cadran sur Venir) passe d'une page à l'autre en tournant, le titre s'efface avant que le nouveau n'apparaisse, l'en-tête reste fixe ;
  survols : 2 propriétés au moins sur tous les liens (boutons : rayon + padding + couleurs, :active scale .97 ; nav : couleur + translate + filet ; marque : logo qui tourne + écart ; liens externes : épaisseur + décalage du soulignement + couleur ; flèches qui avancent).
  Tout est sous `html.motion` (script inline, seulement sans reduced motion) ; `@view-transition` seulement en no-preference ; aucune boucle infinie.
- R11 : 217 lignes, donc rubriques repliables (details), filtre Cuisine/Bar par index, sélection illustrée en tête, index collant en mobile.
- R12 : tous les prix de donnees.json sur leur ligne ; « Prix sur place » seulement si prix absent.
- R13 : accueil nomme Boulet(s) liégeois, Croquettes à la Houppe, Spycroc, Pancakes Servais avec prix.
- R14 : aucun statut « ouvert » ; aucune mention de méthode.
- R15 : horaires en phrase (jours identiques sauf fermeture) ; détail sur Venir, pied en une ligne.
- R16 : un bouton plein turquoise par écran (le « Réserver » de l'en-tête est au contour depuis la phase 2) ; numéro en grand une seule fois (Venir) ; en-tête sticky avec logo réel ; liens externes signalés.
- R17 : héros mobile recomposé (photo 46 svh, assiette en chevauchement, CTA centré).
- R18 : h1 intérieurs dans les 500 premiers px.
- R19 : verifier-livraison.mjs (OK).
- R20 : relecture visuelle en phase 3.
- R21 : flèches en SVG (Fleche.astro), aucun glyphe.
- R22 : object-position explicite sur chaque photo ; pas de largeur JS.

## Outils raw-skills
- Retenu O2 Héros photo à fond perdu : 01 fait 2400 px, la meilleure photo.
- Retenu O7 Plats signatures en affiche : 4 spécialités nommées dans donnees.json.
- Retenu O8 Horaires en image : cadran 24 h en assiette, sans statut (R14).
- Retenu O6 Grille des tarifs : 4 formules groupes à prix fixes (lieu).
- Retenu O12 Index de carte enrichi : 21 rubriques en deux familles.
- Écarté O1 : le nom tient dans l'assiette, pas bord à bord.
- Écarté O3 : aucune vue assez spectaculaire hors 01, déjà en héros.
- Écarté O4 : pas 3 chiffres réels sûrs (note TripAdvisor sur 1 avis).
- Écarté O5 : note publique trop faible en nombre d'avis.
- Écarté O9 : direction d'objet plutôt qu'éditoriale.
- Écarté O10 : remplacé par l'ouverture en assiette.
- Écarté O11 : seuls comptoir et terrasse sont photographiés (véranda douteuse).

## Révision 1
Surtitres retirés (accueil, lieu, venir) : le titre suffit. Les actions du héros ont un fond uni (crème) sur la photo.
