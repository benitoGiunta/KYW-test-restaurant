# d08 « Du cliché au trait » (entreprise générale v3)

## Concept Card
Une vraie réalisation (annexe bardée de bois, terminée) à côté des six services ; la photo devient son trait et trois
parties (volume, bardage et toit plat, terrasse) reviennent en photo avec le service et ses lignes. Verbe : décalquer.
Étalon : belgradearbor (netteté du passage, finesse du trait ; ni crème, ni 3D, ni plan coté).

## Système
Palette #F7F7F5 / #151515 (seul accent) / #5C5C58 / #E6E6E1 / #1C1C1B. Titres IBM Plex Mono 500-600 (Google Fonts),
texte IBM Plex Sans 400-500 (un fichier variable). Grille 12 colonnes (ouverture 4 / 8), radius 0, trait 1,25 px.
Mouvement : code M2 (GSAP chargé à la demande par `data-motion`).

## Mouvement (phase 2)
- Repos (correction de diversité, planche des heros tour 1, 26/12) : le cadre est coupé net à `--coupe` = 51 % (le
  pilier d'angle) ; photo à gauche, schéma à traits réguliers à droite (voile 0,9 + trait, cadre au trait de 1,25 px),
  filet vertical noir à la coupe. Le héros se lit « schéma » dès la vignette, sans JS ni défilement.
- Signature (`data-motion="trait"` sur l'ouverture, genre `trait` de `motion/gsap.ts`) : à ≥ 1200 × 640 px, la section
  part du défilement 0 et s'épingle 120 vh sous l'en-tête ; 0-8 % repos ; 8-72 % la coupe glisse de 51 % à 0 et le
  trait gagne tout le cadre ; à 86 % la zone Volume revient en photo et son panneau s'ouvre ; en remontant, retour
  au repos. Scène centrée dans l'écran (min-height 100svh −
  en-tête), elle tient jusqu'à 1280 × 720. Décision : seuil 1200 px et non 900 (cahier) : entre 900 et 1199 le panneau
  passe sous le dessin ou couvre le repère du bardage, R4 (déclencheur et visuel ensemble) l'emporte.
- Épaisseur : le script mesure le dessin (`--k` = 1805 / largeur) et passe le trait en unités du dessin
  (`vector-effect: none`, 1,25 px × k), pour que `pathLength="1"` et le pointillé `1 2` donnent la vraie longueur.
- Sous 1200 px (et écran bas) : bouton « Voir le trait » qui joue le même passage en 0,9 s (la coupe glisse à 0,
  repères posés à 0,95 s) ; « Revoir la photo » ramène la coupe au pilier. Échap revient au repos.
- Mouvement réduit : photo témoin (lazy, chargée seulement dans ce cas) et trait côte à côte, zone Volume active,
  panneau dessous, aucun bouton ni animation.
- Liste des services : survol ou focus d'un service qui a sa partie sur l'annexe ouvre sa zone (vue trait seulement).
- Entrées : `monte` sur la rangée des réalisations et la liste des garanties ; jamais sur le formulaire (contrôle
  d'envoi) ni sur l'ouverture (LCP). Survols : boutons inversés encre/fond, repère agrandi, bascule remplie.
  Aucun mouvement au repos (décision : le trait est l'unique mouvement de la page).

## Wireframes
    Accueil     [h1 sur une ligne]                         Service   [fil, h1, résumé, CTA | trait ou photo encadrée]
                [sous-titre ........ CTA | CTA]                      [pour quels travaux : liste]
                [services 4 col | photo/trait 8 col]                 [Deroule][chantiers][questions][appel sombre]
                [réalisations : rangée, gris]                Index   [h1][filtre][grille 3x3, titre + service][CTA]
                [inscription et capacités, sombre]           Fiche   [h1, service][photo][projet][photos][service]
                [devis : coordonnées 4 | formulaire 8]       Contact [coordonnées 5 | formulaire 7]
                                                             404     [cadre au trait vide, 2 liens]

## Généricité
Le trait (src/data/trait-annexe.ts) et les zones sont propres à l'annexe du client : autre photo, autre fichier.

## Consignes du cahier
h1 et sous-titre exacts (la consigne l'emporte sur la liste des clichés : WARN cliche-metier assumé) ; trait vectoriel
à segments droits, sans cote ; trois zones, partie revue par un trou dans le voile ; aucun compte de métiers, aucune
étiquette sur le trait (repères « + » nommés seulement en aria-label) ; catégories Construire / Rénover / Aménager ;
noms seuls au premier écran ; accent noir ; aucun trait au survol des vignettes ; photos floues jamais en grand
(src/data/choix.ts) ; « depuis 2010 » seulement, aucun délai ni visite promis.

## Règles v3
| Règle | Où |
| --- | --- |
| R1 | Services.astro à l'écran 1 de l'accueil, noms en h2, 6 liens ; /services/ ; « Services » dans la navigation |
| R2 | 1 image, h1 ≤ 36 px plus grand texte, h1 + h2, 1 CTA plein + 1 secondaire |
| R3 | signature à l'ouverture ; échos : cadres au trait, photos coupées net, noir seul, mono |
| R4 | ClicheTrait : zone -> photo + service + lignes ; cartouche sur le dessin ≥ 1200 px, dessous sinon ; prouvé à 1440×900, 1366×768, 1280×720 (scrub 0/50/100 %) |
| R5 | Deroule.astro sur les pages service, CTA sur « Échange » ; Sequence.astro sur fiche : à faire (2b) |
| R6 | services/[id], realisations/[slug] |
| R7 | RangeeRealisations (6 titres, 5 services) ; grille sur l'index |
| R8 | blanc, gris #E6E6E1, sombre, blanc |
| R9 | téléphone en nowrap, adresse groupée |
| R10 | vitrine : neuf, rénovation, intérieur, extérieur, extension, garage |
| R11 | aucune légende ni annotation |
