# Gabarit d03 « Journée allumée » (installation électrique, client Dyvelec)

## Concept Card
- Idée : l'électricité se remarque quand elle sert. Une journée de 7h00 à 23h00 sert de sommaire aux services, lieu par lieu.
- Métaphore : des lieux éclairés par le client, vus dans l'ordre d'une journée. « Lieux », jamais les pièces d'une même maison.
- Signature : frise épinglée (S6) et règle horaire ; la couleur de l'heure porte sur le fond et la règle seulement. Les photos
  gardent leurs couleurs réelles (ni voile ni filtre).
- Émotion : la familiarité d'une journée ordinaire bien éclairée. Verbe : dérouler.
- Capture repère : fond pêche, règle fine en bas avec « 7h00 » actif, ruban LED de la cuisine en grand, phrase serif.
- Étalon : ditiswatt (frame-3) : couleur continue jour vers nuit, un sujet net par étape. Acron : index latéral. Halcyon : fiche technique en mono.

## Système
- Palette : aube #F6DCC6, jour #F7F6F1, soir #D9774A, nuit #121722, encre #1C1A18, veilleuse #FFC877. La combinaison crème,
  serif et terre cuite est un réflexe d'IA connu : elle est assumée ici parce qu'elle vient des photos du client (ruban
  chaud, brique, crépuscule) et ne sert que de fond à l'heure.
- Typo : Newsreader 400 (titres, phrases) et italique 600 (l'heure dans la phrase), tracking -0.01em ; Geist Mono 400
  (heures, légendes, fiches), 0.04em. Google Fonts, auto-hébergées (public/fonts).
- Grille : 12 colonnes, photo 7, texte 4 ; repères verticaux col 1 et col 9. Radius 0 sur les photos, 2 px sur les repères.
- Motion (phase 2) : fond et règle suivent `--heure` au scrub ; fondu de l'aube ; repère actif ±1 px ; forfaits en cascade ;
  avis par ligne ; accordéon ; reduced motion : six sections empilées, fonds fixes.
- Imagerie : cadrage éditorial (I2). Ruban WC recadré sur le ruban, miroir recadré sans personne, cuisine en chantier hors frise.
- Grain SVG 4 % la nuit seulement (sous les photos : fond du panneau ou `::before` de la vue, jamais par-dessus).
- Motion réalisée (phase 2) : UNE valeur f (0 à 5) pilote fond (--vive), encre (--encre-vive, choisie par contraste avec le
  fond courant), piste (--avance), grain (--grain) et la veilleuse de la règle (motion/frise.ts, motion/regle.ts). ≥ 1024 :
  vue collante en CSS sous html.motion (pas de pin), piste horizontale, frise ≈ 480vh, horloge mono « 14h20 » à gauche de
  la règle. < 1024 : frise verticale, f lu d'après la position des panneaux, règle collante en haut avec curseur.
  Mouvement au repos : la veilleuse respire de 1 px (CSS). Pages intérieures : la veilleuse glisse de 7h à l'heure de la page.
  Gestes « dérouler » : soulignement qui repart de la gauche, bouton rempli de veilleuse de gauche à droite, nav soulignée
  de terre cuite, rideau de transition horizontal, accordéon qui se déroule (::details-content). Index latéral retiré
  (doublon de la règle).

## Wireframes
```
Accueil, heure (desktop)                         Mobile 390
+--------------------------------------------+   +------------------+
| Dyvelec   Services Réal. Tarifs ...  Devis |   | Dyvelec   Devis =|
| [ photo 7 col ............ ]  7h00, la     |   | 7 10 14 18 21 23 |  collante
| [ ........................ ]  cuisine      |   | [ photo 4:5    ] |
| [ ........................ ]  s'allume.    |   | 7h00, la cuisine |
|  légende mono                 service +CTA |   | service, CTA     |
| |·|·|·[7h]·|·[10h]··[14h]···[18h]··[21h]·  |   +------------------+
+--------------------------------------------+
Forfaits : 4 cartes mi-photo mi-aplat. Avis : citation seule. Garanties : bloc fileté 2 colonnes.
Questions : accordéon. Devis : formulaire 8 champs + visite en secondaire. Pied entreprise + pied KYW.
Page intérieure : bandeau (fond de l'heure) titre col 1-6, photo col 7-12, règle horaire dessous avec l'heure de la page.
```
Heures des pages (heuresPages, site.ts) : Contact et Conformité 7h, Services et Tarifs 10h, Réalisations et Garanties 14h, Zone et
Devis 18h, FAQ 21h, 404 « ?h ». Les fiches de réalisation portent l’heure de leur lieu (convention narrative).

## Test de généricité
Sans le nom : six lieux réels éclairés par ce client, classés par heure, et ses forfaits. Aucun autre électricien n'a ces photos.

## Données illustratives (marquées à l'écran)
Heure attribuée à chaque photo (convention) ; teinte et puissance des luminaires non communiquées ; certifications à confirmer.
