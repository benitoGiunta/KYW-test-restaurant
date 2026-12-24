# d14 · Place des Célestines (Closing, Namur)

## Concept Card
- Idée : les sept bureaux sur une ligne en schéma, Namur en tête ; la station active remplit un grand panneau (commune,
  rue, téléphone propre). Ni carte ni échelle.
- Verbe de mouvement : relier. Émotion : proximité institutionnelle. Métaphore : la ligne qui part de Namur.
- Étalon : bruunhjejle.dk/da (sobriété, repère en grand corps) ; inno-centre (repère en marge) ; munropartners
  (itinéraire par étapes nommées).

## Système
- Palette : papier #F3EEE3, encre #1C1C1A, vert-de-gris foncé #2F6F69 (panneau, boutons, texte blanc 5,9:1),
  vert-de-gris #3E8E86 (traits et points seulement), filet #CFC6B4, gris #5F5B52.
- Typo : Cabinet Grotesk (Fontshare, auto-hébergée) 400, 500, 800 ; titres 800, -0.02em. h1 = `--t-xxl`
  (32 px à 390, 86 px à 1440×900, borné en hauteur) ; commune du panneau = 0,86 × h1.
- Grille : enveloppe 80rem ; panneau sur 10 colonnes de 12 ; ligne sur 12. Rythme régulier, sections à filets.
- Rayon 0 ; stations rondes de 12 px. Pas d'ombre, pas de texture. Imagerie : schéma de ligne, portraits N&B 3:4.
- Motion (M2) : phase 1 statique (clic sur une station). Phase 2 : voir plus bas.

## Wireframes
```
ACCUEIL 1440                                   ACCUEIL 390
[Closing      liens   tel   Entretien]         [Closing Appeler Entretien Menu]
H1 sur deux lignes                             H1 32 px
chapô ...............     [Demander]           chapô / [Demander un entretien]
[###### PANNEAU 10/12 : Namur      ]           o [Namur   rue tél Choisir] (aplat)
[###### rue        tél     Choisir ]           o Marche  rue Choisir
 (o)----o----o----o----o----o----o             o Gosselies ...  (7 stations, verticales)
 sept communes                                 opérations (1 col.), familles, associés,
opérations (3 col. à filet + station)          affiliations, entretien
chiffre FUSACQ
deux familles | associés (3 portraits)
affiliations et partenaires | entretien

/expertises            tête ; 2 sections « ligne à stations » (4 stations chacune) ; atouts | proposition
/expertises/[id]       tête ; repère ; ligne Préparation-Action ; cas ; opérations du type ;
                       (sans déroulé : ligne des 5 temps) ; atouts ; suite
/etudes-de-cas         tête ; 9 cas dépliés en 3 colonnes à filet ; registre des 28 opérations (2 col.)
/cabinet               tête « fondé en 2009 » ; ligne à 5 stations ; appartenances | atouts ; 11 personnes (3 col.)
/contact               tête + appeler ; 7 petits panneaux sur la ligne ; formulaire V1 (bureau prérempli)
/proposition           tête + station du siège + avertissement ; à avoir en tête | formulaire V2
/404                   station isolée « Adresse inconnue » ; liens
```

## Test de généricité
Les sept communes, la place des Célestines, le registre et les cas sont ceux de Closing : sans ces bureaux, la
composition ne tient pas.

## Consignes de construction : comment elles sont tenues
1. h1 plus grand texte, « Transmission » + « Namur », tél en en-tête : h1 composé depuis l'adresse ; `appelerEnTete()`.
2. Portraits : `Portrait.astro` borne à `largeur_max` (200/300 px) ; accueil : les trois associés seulement ; alt élidé
   via `de()` dans `Personne.astro`.
3. Premier entretien : seul « sans engagement ». Aucun honoraire.
4. Labellisation : sur la fiche de Thierry Dehout seulement (/cabinet).
5. FUSACQ : libellé complet + « chiffre déclaré par le cabinet », une fois, sur l'accueil, sans compteur.
6-7. Opérations et cas tels qu'écrits (titre, opération, secteur, rôle si présent) ; aucune citation.
8. Atouts toujours précédés d'`atouts_intro`.
9. Méthode : cinq titres dans l'ordre sur /cabinet, phrases génériques (`data/voix.ts`).
10-11. Adresse au 19, SRL non contredite ; aucun métier hors transmission et finance.
12. V1 /contact (bureau facultatif en plus), V2 /proposition avec avertissement et mention de données.
13. Logo orange non utilisé (nom composé en Cabinet Grotesk).
14-15. Aucun cliché ; pas de numéro pour Marche, Gosselies, Kain (`data/bureaux.ts`).
16. Pas de page par cas. 17-19. Ordre des stations fixé dans `data/bureaux.ts`, ni carte ni date.
20-21. Panneau : tél des quatre bureaux à numéro propre. Signature : phase 2. 22. h1 distinct.
Critique : panneau #2F6F69, texte blanc, 42vh ; commune plus petite que le h1 ; fin de course sur Watermael (phase 2).
`pitch_galerie` (« Le cabinet depuis Namur et ses autres bureaux, parcourus station après station. ») : à reporter
dans directions.json et la galerie par qui les tient (non modifié ici).

## Phase 2 (à faire)
`components/LigneBureaux.astro` : épingler `.reseau` (≥ 900 px, ≤ 150 vh), tracer `.reseau__course` (pathLength 1),
appeler `montrer(i)` selon la progression (0 % Namur, 50 % Herstal, 100 % Watermael, où il reste), fondu du panneau,
retour à la ligne complète au repos ; 390 : tracé vertical par IntersectionObserver, sans épinglage. Reduced motion :
les fiches sous les stations restent visibles (déjà en place : elles ne se masquent que sous `html.motion`).
