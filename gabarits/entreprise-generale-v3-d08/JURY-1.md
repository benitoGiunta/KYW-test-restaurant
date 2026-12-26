# JURY-1 · entreprise-generale-v3-d08 (verdict calculé par le workflow, recopié tel quel)

- Verdict : **A_REVISER**
- Motifs : note stricte 6.35 < 7.2 ; 5 F0/F1 (dont 2 des règles v3) ; 8 F2 design/usabilité > 2
- Note stricte : 6.35 — design 6, usabilité 7, créativité 6.5, contenu 5.5
- Lecture 5 s : que fait « Entreprise générale à Malonne (lu dans le titre principal) » ; services « Construction neuve et gros œuvre ; extensions et annexes ; rénovation et transformations ; toiture, isolation et façade ; aménagements intérieurs ; aménagements extérieurs » ; contact « Téléphone 0479 25 26 16 et bouton « Demander un devis » dans l'en-tête, repris sous le titre » ; effort : aucun
- Grille : services_visibles ok, hierarchie ok, interaction_utile defaut, pages_structurees defaut, finition_pro defaut, segment_equilibre ok
- Étalon : en dessous (gabarit design 7 / créativité 7 ; étalon 8 / 8) ; signature image fixe : tenue

## Corrections (ordre du verdict)
| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | design | /services/ : tout est sur le même fond, du titre au pied (Construire, Rénover, Aménager, déroulé, appel) ; le bouton final est seul dans une bande vide (R8 : alterner les plans de fond et rattacher l'appel à une section). |
| 2 | F2 | design | Photos affichées à 1440 bien au-delà de largeur_max : transformation-03 à 1278 px (max 500), garage-piscine-04 à 1259 (max 600), sanitaire-08 à 1278 (max 700), renovation-02 et renovation-05, floues, à 414 (max 200). Plafonner la largeur ou choisir une autre photo ; revoir la petite photo de tête des combles, seule à côté d'un grand vide. |
| 3 | F2 | usabilite | Accueil au clavier : Tab passe de la liste des services au formulaire. « Précédent », « Suivant » et les réalisations restent en visibility:hidden tant qu'on n'a pas défilé, et les trois repères « + » ne sont pas atteints depuis le haut de page. |
| 4 | F2 | contenu | Suite de chantier des fiches : les légendes décrivent l'image ou un détail technique (« Piquets d'implantation », « Bétonnière et tas de sable », « film de protection », « Deux ouvriers sur les fondations »). C'est contraire à la consigne R11. |
| 5 | F2 | contenu | Fiche maison-brique-baie-cintree : « Le chantier, dans l'ordre » enchaîne trois façades au même stade (porte, arrière, pignon) comme une progression. Réserver la suite aux vraies phases et mettre les autres vues en galerie. |
| 6 | F2 | contenu | 16 WARN page-pauvre : fiches de 142 à 244 mots (cahier : 220 à 350), pages services de 115 à 238 (cahier : 250 à 380), index des réalisations à 135. Compléter avec les seules données disponibles. |
| 7 | F3 | design | La zone terrasse rallumée (dalles claires) se distingue mal du trait, à l'accueil et sur /services/exterieur/. |
| 8 | F3 | design | Premier écran : « Demander un devis » en bouton plein deux fois (en-tête et héros). |
| 9 | F3 | contenu | Fiche annexe-brique-foncee : deux étapes titrées « Gros œuvre d'annexe ». Plusieurs fiches ont un bloc « Les travaux réalisés » réduit à un lien. La phrase « Le chantier touche aussi … » est mécanique. |
| 10 | F3 | contenu | Étape Devis : « chiffrage poste par poste » est plus précis que la donnée (« devis gratuit, clair et détaillé »). Le bloc BCE et capacités de l'accueil est très administratif. |
| 11 | F1 | contenu | planche-realisations-salle-de-bain-sous-toiture et planche-realisations-garage-et-piscine (-normal-pleine) : « Le projet » tient en une ligne (135 à 250 mots par page). Écrire pour chaque chantier la demande, la contrainte, ce qui a été fait et le résultat, avec commune, durée et année (marqués illustratifs). |
| 12 | F1 | usabilite | planche-accueil-normal-epingles : 120 vh épinglés qui retirent la photo avant d'offrir quoi que ce soit ; à l'arrivée, l'image moitié photo moitié trait ressemble à une image mal chargée. Supprimer ou réduire fortement l'épinglage, montrer la photo entière avec les repères dès le chargement et ouvrir le trait au survol ou au clic. |
| 13 | F2 | technique | interaction-zones-1366x768 : en fin d'épinglage, le H1 est coupé sous l'en-tête fixe. Caler la section sur la hauteur disponible à 768 px. |
| 14 | F2 | design | interaction-zones-1440x900 et -1366x768 : le panneau couvre le haut du dessin (étage, toiture). Le placer sous ou à côté de l'image. |
| 15 | F2 | creativite | interaction-zones-1440x900 : repères « + » muets, 3 services sur 6 ; le panneau n'apprend par exemple que « Annexes, Garages ». Nommer les repères, relier les six services (intérieur, rénovation, gros œuvre) et montrer pour chacun un fait ou un chantier. |
| 16 | F2 | design | planche-services-extensions-normal-pleine : le visuel de tête est le dessin partiel et non un ouvrage réel. Mettre la photo du chantier fini. |
| 17 | F2 | contenu | planche-services-extensions-normal-pleine et planche-services-interieur-normal-pleine : « Échange / Devis / Chantier », « Bon à savoir » et « Quels travaux réalisez-vous ? » répétés partout ; « Annexes et garages. » puis « Annexes », « Garages ». Donner à chaque service un contenu propre (étapes, points d'attention, délais, permis). |
| 18 | F2 | contenu | planche-accueil-normal-pleine : la section de confiance est un pavé BCE, TVA, ONSS et « capacités entrepreneuriales ». Parler d'Eric Depasse présent chaque jour sur le chantier, du devis poste par poste et de la zone ; reléguer les numéros au pied de page. |
| 19 | F2 | design | planche-realisations-normal-pleine et planche-services-normal-pleine : combles très sombres, bâtiment en pierre et rénovation encore sous filet, recadrages peu lisibles. Corriger l'exposition, choisir des vues finies et traiter les cadrages un à un. |
| 20 | F2 | design | planche-services-normal-pleine et planche-404-normal : listes en paragraphes nus, filets de 1 px et boîtes filaires, rendu de maquette fil de fer. Donner du relief (groupes sur fonds alternés, vraies listes, schéma des étapes, images plus grandes). |
| 21 | F2 | contenu | interaction-filtre-1440x900 : aucun filtre ni chantier « Toiture, isolation et façade ». Ajouter ou rattacher une réalisation et reprendre l'ordre de la liste des services. |
| 22 | F2 | contenu | interaction-suite-chantier-1440x900 : le titre dit « Deux ouvriers sur les fondations » alors que le recadrage n'en montre qu'un ; les légendes décrivent la photo (« Bétonnière et tas de sable »). Corriger le cadrage et dire ce que chaque étape décide ou permet. |
| 23 | F2 | usabilite | planche-contact-normal-pleine : « Préparer l'e-mail de ma demande » impose un second envoi depuis une messagerie. Envoyer depuis le site (envoi simulé pour la maquette). |
| 24 | F2 | design | planche-accueil-normal-pleine, colonnes 390 et 360 : aucune image au premier écran, la photo n'arrive qu'après les six services. Placer une photo sous le titre ou compacter la liste. |
| 25 | F3 | usabilite | interaction-mobile-390 : le bouton « Voir le trait » est obscur. Écrire par exemple « Voir les parties du chantier ». |
| 26 | F3 | design | planche-404-normal, rangée 390 : le groupe « Aménager » s'aligne autrement que les deux autres. Aligner les trois groupes de la même façon. |
| 27 | F3 | design | interaction-filtre-1440x900 : un filtre seul passe à la seconde ligne. Faire tenir les filtres sur une ligne. |
| 28 | F1 | design | R6 pages intérieures sans structure (sections distinctes, intertitres, service en grand) (CRITIQUE.md) |
| 29 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md) |
| 30 | F2 | creativite | R4 interaction sans bénéfice ou mal placée (CRITIQUE.md) |

Preuves : `jury/p1/PREUVES.md`, carte du critique : `jury/p1/CRITIQUE.md`.
