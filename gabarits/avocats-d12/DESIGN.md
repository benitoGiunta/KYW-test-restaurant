# Table du premier rendez-vous (avocats d12)

## Concept Card
- Idée : un premier rendez-vous rate souvent parce qu'il manque une pièce. La prise de rendez-vous devient un rangement.
- Métaphore : la table de l'accueil vue du dessus, farde ouverte au centre.
- Verbe de mouvement : rassembler. Émotion : arriver préparé, donc moins inquiet.
- Signature : la farde à remplir. 5 à 7 documents vierges (SVG) selon la situation, cochables (et glissables en phase 2),
  compteur mono, bouton « Demander un rendez-vous » actif dès le premier écran, qui emporte la liste.
- Étalon : eliott-markus (frame 5), grappe d'objets inclinés sur fond calme, une seule action ; ici en clair et utile.
- Moment mémorable (phase 2) : glisser un document dans la farde, le compteur avance, la farde se ferme au formulaire.

## Système
| Rôle | Valeur |
|---|---|
| table (fond) | `#FAFAF7` |
| gris bureau | `#E6E6E1` |
| encre | `#111111` |
| vert tampon (action, coche, farde) | `#1A7A4F` (blanc dessus 5,4:1) |
| rose post-it (notes « à confirmer ») | `#F7B7C5` (encre dessus) |
| texte doux | `#4F4F4A` (≥ 4,5:1 sur les deux fonds) |

- Titres et étiquettes : IBM Plex Mono 400/600, +0.02em. Texte : IBM Plex Sans 400/500. Source : Google Fonts, auto-hébergées.
- Grille : 12 colonnes ; table plein écran (ratio 16:10, hauteur ≤ viewport) ; cartes 3/3/3/3.
- Radius : 4 px documents, 12 px farde et cartes, 999 px boutons.
- Ombres : deux couches douces sous les documents ; grain léger sur le papier.
- Motion (phase 2) : les documents tombent en stagger ; au repos ceux non rangés bougent de 1 degré ; glisser avec
  inertie, Flip à la fermeture. Reduced motion : documents droits, fondu.

## Wireframes

Accueil, 1440 :
```
[Cabinet]            Situations  Matières  Équipe  Honoraires  Contact   [Demander un rendez-vous]
+--------------------------------------------------------------------------------------+
| H1 Préparez votre premier rendez-vous      [Accident][Roulage][Bail][Constr.][Fam.][Créance]
|                                                                                      |
|   (doc)  \(doc)        +-------- FARDE --------+            +-- badge ------+        |
|     (doc)/             |  intercalaire         |   (doc)    | photo  Mme L. |        |
|                (doc)   |  ✓ pièces rangées     |            | tél.          |        |
|                        +-----------------------+            +---------------+        |
|  2 documents rangés            [Demander un rendez-vous]                             |
+--------------------------------------------------------------------------------------+
Demande (formulaire court, documents repris) | Premier rendez-vous (3 cartes) | Qui vous reçoit (badges)
Honoraires (liste mono) | Matières (renvoi) | Pied cabinet + KYW
```
390 :
```
H1
[Accident][Roulage][Bail]…  (défilement à crans)
[doc ☐][doc ☐]   cartes-documents à cocher, 2 colonnes
[FARDE : 2 documents]
=== barre basse fixe : (photo 64) [ Demander un rendez-vous (2) ] ===
```
Situation `/situations/<id>/` : même table, situation fixée, puis ce que le cabinet traite, questions, avocats.
Matières : 9 blocs ; chacun porte ses pièces cochables (bande de table) et ses questions.
Équipe : badges sur la table (2 assistantes, 5 avocats), publications, parcours.
Honoraires : « reçu » en liste mono posé sur la table, bande de pièces (police protection juridique).
Rendez-vous : farde à gauche (pièces cochées), formulaire à droite.
Contact : coordonnées en fiches, juridictions. Mentions : texte. 404 : table vide, « Aucune pièce ici ».

## Test de généricité
Sans le nom du cabinet il reste la liste des pièces utiles par situation et l'assistante qui les reçoit. Le gabarit sert
tout cabinet qui fournit sa liste (`tables` dans `site.ts`). Clichés évités : livres reliés, maxime latine, accroches
de confiance interchangeables.
