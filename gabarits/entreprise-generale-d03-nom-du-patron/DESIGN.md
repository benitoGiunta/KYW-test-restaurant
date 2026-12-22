# d03 · Nom du patron (entreprise générale)

## Concept Card
- Idea: une petite entreprise, c'est une personne identifiable : le site la montre comme le cartouche d'un plan.
- Metaphor: le cartouche d'une feuille de chantier (qui, quoi, où, numéro, signature).
- Signature: déplier la feuille depuis le cartouche fixe (View Transitions + panneaux clip-path, 0,6 s ; 2 panneaux 0,4 s en mobile). Phase 2.
- Emotion: savoir à qui on a affaire avant d'appeler.
- Motion verb: déplier.
- Screenshot: feuille ardoise encadrée, cartouche à filets craie, « Depasse » en 800, le numéro 0479 25 26 16 immobile dans sa grande case.

## Système
- Palette: ardoise #1C1F22 (fond), schiste #2A2E33 (surfaces, survol), craie #E9E6DF (encre, 11:1 sur schiste), muted #A3A7AD (5,65:1), brique #D88068 (liens, focus, bouton Devis : texte ardoise 5,7:1).
- Typo: Cabinet Grotesk 800 (nom, titres, numéro ; -0.045em) ; General Sans 400/500 (texte, cartouche ; +0.01em). Fontshare, auto-hébergées dans public/fonts/.
- Grille: cadre de feuille à 16 px (8 px mobile), cartouche en grille de 6 colonnes, filets 1 px craie ; cases inégales selon l'importance. Libellés en petites capitales, valeurs en grand.
- Radius 0. Aucune texture, aucune ombre.
- Motion language: ouverture par panneaux (power3.inOut, 0,6 s), jamais au défilement, aucun compteur. Reduced motion : affichage direct.
- Motion (phase 2, réalisé) : rideau = feuille pliée en 4 panneaux (2 sous 900 px) posée dans le cadre, SOUS la voie basse (z 45) : navigation et cartouche réduit restent visibles. Replier (leave) : panneaux fermés de gauche à droite vers le cartouche, puis l'intitulé « n · Feuille » (lu dans la navigation). Déplier (enter) : panneaux rouverts de droite à gauche depuis le cartouche, focus sur le h1. 0,6 s desktop, 0,4 s mobile, power3.inOut. Sur l'accueil desktop le cartouche réduit est forcé visible pendant le pliage (`html.depli`), puis s'efface en fondu.
- Rôles d'interaction (2 traitements, verbe « déplier ») : actions (Devis, bouton, lignes de services) = aplat craie qui se déplie depuis la gauche + flèche qui avance de 6 px ; cases liens et feuilles de navigation = filet brique de 2 px qui se déplie sur le bord haut (le pli), photo à 1,035 dans son cadre. Hover sous `@media (hover: hover)`, mêmes états au `:focus-visible` et `:active`.
- Mouvement au repos : aucun, par décision (le numéro est immobile, le cartouche est un document). Entrées : fondus `data-reveal="fade"` hors cartouche ; aucune intro sur le cartouche (LCP).
- Retiré à la dernière passe : le pré-titre visible « Entreprise » au-dessus du nom (doublon de l'étiquette, gardé en sr-only dans le h1).
- Éléments fixes : une voie réservée en bas (76 px desktop, 64 px mobile) : à gauche les feuilles (navigation), à droite le cartouche réduit (persistant). Rien ne recouvre le texte.

## Feuilles
1 Accueil · 2 Services · 3 Chantiers (index + fiche) · 4 Le patron · 5 Devis et contact · 0 (404).

## Wireframes
Accueil, feuille 1 (1440)
```
+------------------------------------------+---------------+
| ENTREPRISE            Depasse            | CHANTIER [ph] |
+---------------------------+--------------+---------------+
| TÉLÉPHONE  0479 25 26 16                 | DEVIS GRATUIT |
+--------------+-----------+---------------+---------------+
| RESPONSABLE  | BCE       | ACCÈS PROF.   | ZONE          |
+--------------+-----------+---------------+---------------+
```
Puis : Le patron (case large + vignette) · Ce que je fais (tableau à filets, une ligne par service) · Chantiers (4 cases photo à légende) · Engagements (5 cases de texte).
Mobile 390 : une colonne, téléphone d'abord (96 px min), puis nom, Devis, vignette, responsable, BCE, accès, zone ; barre basse « Feuilles | Appeler | Devis ».

Services (feuille 2) : en-tête de feuille, une case par métier (liste « inclus », vignette, lien devis), méthode en 5 lignes à filets (étapes d'exemple marquées), aide TVA marquée exemple.
Chantiers (feuille 3) : index en cases inégales (7 chantiers) ; fiche : cartouche de chantier + planches photo « en cours / après ».
Le patron (feuille 4) : case nom en grand, équipe en tableau, engagements, inscriptions vérifiables, zone et horaires.
Devis (feuille 5) : case téléphone pleine largeur, formulaire à cases, coordonnées, questions fréquentes.
404 (feuille 0) : cartouche vide sauf la case téléphone.

## Test de généricité
Un modèle générique ferait un hero photo plein écran + trois cartes de services. Ici l'objet d'ouverture est un cartouche ne contenant que des faits prouvés (BCE, accès à la profession, responsable) : impossible sans le dossier. Changé après le test : la photo est réduite à une vignette cadrée ; aucune barre haute « téléphone et horaires » ; aucun nom bord à bord au-dessus d'une bande photo.
