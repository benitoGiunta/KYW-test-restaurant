# Enveloppe tracée (d12-maison-thermique)

## Concept Card
```
Idea:        Cochez ce que vous voulez isoler : la coupe de la maison le cerne et votre demande de devis se compose.
Metaphor:    le trait rouge que l'architecte passe sur la coupe, au bureau, pendant que le client montre du doigt.
Signature:   « fermer l'enveloppe » : 4 cases, un tracé par couche (SVG, stroke-dashoffset, 0,6 s), aucun scroll, aucun canvas.
Emotion:     montrer du doigt, voir sa demande prendre forme.
Motion verb: envelopper
Screenshot:  coupe au trait à gauche, « Toiture plate » et « Murs et bardage » cochées, toit plat et murs cernés d'un contour minium fermé, « Continuer avec 2 postes ».
```
Segments : rénovation énergétique, rénovation globale. Gamme G2. Parcours V2 (devis), puis V1 et V3 (téléphone).
Étalon : palaraiffeisen (tracé franc sur fond uni, typo technique sobre). Restorex : un chantier présenté par ce qui est traité.

## Système
- Palette : ground #FBF4F1, surface #F4DDD5, ink #2E0B06, muted #7A3A2E, trait minium #E0301E, blanc sur minium.
  Le minium (4,2:1 sur le fond) ne porte jamais de petit texte : traits, pastilles (blanc dessus, 4,6:1), boutons pleins.
- Typo (auto-hébergées, Google Fonts, variables) : Familjen Grotesk 400/600 (titres, cartes, texte), Azeret Mono
  (numéros de poste, téléphone, étiquettes courtes). Titres -0,01em.
- Grille : 12 colonnes (ouverture : coupe 1-7, titre et cases 8-12, dans le flux) ; pages intérieures 8 colonnes.
- Radius 2 px partout. Filets à 20 % d'encre. Aucune texture, aucun dégradé, aucun halo, aucun sticky hors en-tête
  et colonne gauche du devis (bureau, révision 2).
- Motion (phase 2, verbe « envelopper », une courbe `trait` = cubic-bezier(0.6,0,0.2,1), CustomEase dans `motion/setup.ts`) :
  le trait suit la couche (GSAP, `motion/trace.ts` : un crayon parcourt les tronçons au prorata de leur longueur, 0,6 s ;
  effacement rétracté 0,3 s ; interruptible). Le bouton « Envoyer » se compose : un quart de trait minium par poste,
  à quatre il monte et allume le bouton ; l'intérieur de la maison se teinte (enveloppe fermée). Cibles d'action
  (boutons, cases, « Ajouter ») : le trait les entoure au survol et au focus. Nav : trait tiré sous le mot.
  Transition de page : feuille de papier bordée de minium, de gauche à droite (0,55 / 0,6 s). Entrées : pastilles
  posées avec l'intro, titres de poste en lignes, aplat repère des vignettes tiré au scroll. Rien au repos
  (décision : un outil qu'on manipule ne bouge que quand on le touche). Pas de loader, pas de curseur suiveur.
  Reduced motion : états posés d'un coup, aucune transition, contenu complet.
- La coupe : maison à deux pentes (combles) et annexe à toit plat ; l'enveloppe des quatre couches se referme exactement.

## Wireframes
```
Accueil (desktop)
| Entreprise Depasse        Les postes  TVA  Réalisations  0479…  [Devis (n)] |
|  ______/\______                 |  Que voulez-vous isoler ?                |
| |   coupe au trait (1-7)  |___  |  chapô                                   |
| |                              ||  [01 Toiture plate           ☐]          |
| |______________________________||  [02 Murs et bardage         ☐]          |
|  ①②③④ pastilles sur la coupe    |  [03 Sols] [04 Combles]  compte, bouton  |
| [photo annexe 1-7]                |  01 Toiture plate, inclus, [Ajouter]    |
| 02 Murs, inclus, [Ajouter] (1-4)  |  [photo façade] [photo angle, décalée]  |
| [coupe repère sols]  03 Sols      | [coupe repère combles]  04 Combles      |
| fond surface : TVA à taux réduit (exemple), lien SPF, lien démarches        |
| Votre demande de devis, coordonnées (1-5) | formulaire (7-12)               |
| pied entreprise + pied KYW                                                  |

Mobile 390 : titre, chapô, coupe pleine largeur, 4 cases de 56 px, bouton ; postes empilés.
/postes/            titre ; par poste : [coupe repère 1-4][texte, inclus, Ajouter 5-8] ; rappel devis
/tva-et-demarches/  titre ; [h2 1-3][texte + lien officiel 4-8] x 3 ; devis
/realisations/      titre ; [photo 1-5][titre, postes visibles, coupe repère 6-8] x 3 ; devis
/devis/             bloc devis (h1) ; « Après votre demande » ; questions fréquentes
404                 « Rien à isoler ici, pas même une page. » + coupe sans trait
```

## Test de généricité
La coupe ne trace que les couches que l'entreprise pose, au choix du visiteur, et ce choix devient la demande de devis.
Un modèle générique montrerait une maison thermographique ou une galerie.

## Données
Tout le contenu est dans `src/data/site.ts` (`postes`, `realisations[].postes`, `aides`). Aucun gain, aucune classe PEB,
aucun montant. Photos (révision 1) : les 7 réalisations de donnees.json (4 photos au plus chacune, logo vert et cadre blanc retirés
par recadrage), sanitaire-04 (sols) et sanitaire-06 (combles). Les 5 autres services sont listés sous l'ouverture
(« Et aussi », numérotés 05 à 09, lien vers /devis/?travaux=<id> qui préremplit le type de travaux).
Tracé (révision 1) : contour fermé décalé de 7 unités hors de chaque élément ; trait 3,6 (bureau), 6 (< 64rem),
8 (vignettes) ; aplat repère = la forme de l'élément, tiré en scaleX.
Exemples marqués : TVA, primes, permis, légendes des réalisations, trois étapes de la méthode.

## Révision 2
- Aperçu du trait : au survol (ou focus) d'une case ou d'une pastille non choisie, la couche est cernée en pointillé
  minium (`.apercu`, 9/7, tiré en 0,6 s) ; une pastille cliquée coche sa case. Rien au repos, pas de démonstration.
- Devis en trois pas (postes et travaux ; lieu, surface, budget ; coordonnées et pièces) : la progression est un trait
  minium sous trois repères (`.parcours`, `--pas`). Sans JS, formulaire d'un tenant. Petite coupe du choix dans la
  colonne gauche (`.devis__coupe`), garanties en bande de trois sous le formulaire. Délai de réponse marqué d'exemple.
- /postes/ : coupe en gros plan sur la couche (`<Coupe cadre=…>`, viewBox par poste, traits affinés `.coupe--cadre`).
- Étiquettes de poste (numéro mono + nom, `.etiquette`) : réalisations et démarches TVA (avec petite coupe repère).
- Photos : srcset 480/800/1200 (`public/photos/v/`, `src/data/variantes.ts`), première photo de /realisations/ prioritaire.

## Révision finale (revue de collection)
- Ouverture : aplat minium plein écran (jetons redéfinis par `.aplat` : fond #E0301E, trait clair #FBF4F1, crayon encre
  #2E0B06), question sur une ligne, coupe centrée en grand, pastilles cliquables sur le dessin (`.marque`), compte et
  devis en pied. Plus de colonne de cases. Remplace la grille « coupe 1-7, cases 8-12 » des wireframes.
- Quatre postes : un seul contour (`enveloppe`) remplace les quatre.
- Pages intérieures : tête sur l'aplat avec la petite coupe et son enveloppe ; mini-coupes en trait minium (`fixe=`).
