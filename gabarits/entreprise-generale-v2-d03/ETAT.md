# ETAT d03 « Index des réalisations »

## Fait (phase 1 : structure et contenu)
- Socle copié, motion M1, police Hanken Grotesk variable (un seul fichier), DESIGN.md (concept, système, wireframes, consignes).
- 21 pages : accueil (titre, index des 9 lignes avec la 02 ouverte et annexe-02 en tête, « 10 · Votre projet », services,
  méthode, invite), réalisations (filtre en lignes), 9 fiches (une ligne par photo), 6 services, devis, entreprise, zone, 404.
- Composants : Chantiers (signature), Ligne, Rang, Tete, Invite, Ouvrir (comportement : une seule ligne ouverte, Échap,
  filtre, « Ouvrir une réalisation » ouvre la suivante, flèches de bande) ; textes et aides dans src/data/voix.ts.
- Ouverture 0fr -> 1fr en 320 ms ; tranches fermées = mêmes éléments que la bande.
- Build : scripts/q.sh <nom> node scripts/build-site.mjs gabarits/entreprise-generale-v2-d03 (chemin relatif, depuis la racine).
- Contrôle après dernière modification :
  entreprise-generale-v2-d03 : 21 pages, 0 FAIL, 40 WARN, 129 s
  WARN : page-pauvre 17, cliche-metier 10, phrases-copiees-accueil 10, meta-description-longueur 1, canonical-404 1, image-surdimensionnee 1

## Fait (phase 2 : signature, états, mouvement)
- FLIP tranches -> bande et lignes qui s'écartent (Ouvrir.astro), ligne cliquée immobile (mesuré : top 387 -> 387
  à 1440, 480 -> 480 à 390), aucun débordement horizontal pendant le vol, fermeture Échap animée à l'inverse.
- Jauge de bande (Chantiers.astro + Ouvrir.astro), barre native masquée sous .js ; filtre des réalisations en FLIP.
- États par rôle et entrées M1 : voir DESIGN.md « Mouvement ». Bloc CSS « Phase 2 » en fin de styles/base.css.
- Vérifié : survol 05 gap 8 px, bouton outline-offset 4 px, filtre 9 -> 2 lignes, 0 erreur JS, mi-course nette à 390.
- Contrôle après dernière modification :
  entreprise-generale-v2-d03 : 21 pages, 0 FAIL, 40 WARN, 128 s (mêmes WARN qu'en phase 1).

## Fait (phase 2b : pages intérieures, 24/12/2026)
- Entreprise : index des faits (8 lignes) ; la ligne ouverte déroule un énoncé en grand (fait__enonce) ; équipe et
  engagements en sous-index lettré (a, b, c…), capacités enregistrées découpées en sous-index sur deux colonnes
  (10 capacités) ; méthode retirée (copie de l'accueil), Personne.astro retiré.
- Correction : le chargeur range `garanties` dans `site.certifications` ; `site.garanties` était vide, donc lignes BCE
  et capacités absentes de /entreprise/ et section « Capacité enregistrée » jamais affichée sur les services
  (voix.ts capacitesDe + entreprise.astro corrigés).
- Zone : index court des 4 zones (« Le siège est ici » sur la première), le siège devient la ligne 05 (adresse,
  téléphone, horaires dans la colonne des mentions) ; services sans résumé, avec « N réalisations au registre ».
- Devis : chaque champ est une ligne fermée (champ souligné, aide repliée) qui s'ouvre au focus (papier, aide déroulée,
  champ encadré, textarea 48 px -> 10 rem, trait lichen) ; ligne remplie = trait encre (data-rempli, script de page) ;
  en erreur ou sans JS : ouverte. Marge = mini-index de contacts (téléphone, e-mail, bureau, horaires), collante en bureau.
- Service : mention d'en-tête « N postes compris · N réalisations au registre », « N photos » sur les inclus ouvrants,
  méthode retirée, invite propre au service. Fiche : services liés avec leurs inclus au lieu du résumé.
- Hauteur du premier bloc (1440 / 390) : accueil 241 / 307 ; devis 267 / 217 ; entreprise 267 / 189 ; zone 267 / 245 ;
  réalisations 267 / 253 ; fiche 274 / 277 ; service 274 / 230 ; 404 231 / 175. 0 erreur JS.
- Mots visibles (controle-gabarit) : entreprise 105, zone 149, fiches 137 à 176, services 111 à 181 ; devis,
  réalisations et 404 sans WARN.
- Contrôle après dernière modification :
  entreprise-generale-v2-d03 : 21 pages, 0 FAIL, 25 WARN, 129 s
  WARN : page-pauvre 17, cliche-metier 3, phrases-copiees-accueil 2 (devis : méthode demandée au cahier ; fiche
  annexe-brique-foncee : ligne ouverte de l'accueil), meta-description-longueur 1, canonical-404 1, image-surdimensionnee 1

## Fait (révision de diversité, planche des heros tour 1, 24/12/2026)
- Paire d03 / d08 : ligne ouverte de l'accueil menée par annexe-04, gros œuvre annexe-07 / -06 en fin de bande
  (`OUVERTURE.fin` dans voix.ts, `photosDe(r, tete, fin)`), bande à 310 px dès 900 px : 3 vues de l'annexe montée à
  1440, 2 à 390, aucun gros œuvre au premier écran (28 px d'annexe-07 au bord à 1536).
- Olive 69° visible : `--c-accent` #5C6721 (numéros, boutons, jauge), `--c-filet` #AAB27A (filets de l'index),
  filet lichen sous la ligne ouverte. Cahier (directions.json) et matrice relancée : 0 FAIL, 1 WARN (déjà présent).
- Détail et preuves : REVISION-heros.md, qa/revision-heros/.
- Contrôle après dernière modification :
  entreprise-generale-v2-d03 : 21 pages, 0 FAIL, 25 WARN, 174 s (mêmes WARN qu'en phase 2b)

## Reste
- Phase 3 : captures complètes, contrôle, apercu.png, FICHE.md, RAPPORT.md.
- page-pauvre attendu (lignes fermées non comptées, cahier : ne rien gonfler) ; entreprise 105 mots visibles au
  chargement (cible 360 en lignes ouvertes successives).

## Pièges
- Une ligne fermée a son panneau en visibility:hidden : son texte ne compte pas dans « page-pauvre ».
- Les règles fermées sont sous .js (sans JavaScript tout est ouvert).
- WARN attendus : page-pauvre (cahier : ne rien gonfler), cliche-metier (« devis gratuit » vient de methode[] des données),
  phrases-copiees-accueil (méthode et résumés de services, données).
- Accueil mobile proche du plafond de 900 Ko : ne pas augmenter les largeurs de la bande (Chantiers.astro).
- FLIP : pas de will-change sur les images qui volent (couche rastérisée à la petite échelle, image floue à
  mi-course) ; la piste passe en overflow visible pendant le vol (.flip), la liste en overflow-x clip.
- `.bouton` porte un outline transparent (cadre de survol) : le focus est redéclaré après (`.bouton:focus-visible`).
- Données : `garanties` de donnees.json arrive dans `site.certifications` (charger.ts) ; ne pas lire `site.garanties`.
- Devis : les règles fermées sont sous `.js .devis .champ:not(:focus-within, :has([aria-invalid='true']))`.

## Phase 3 (QA, étape build) : faite le 24/12/2026
Captures complètes, contrôle 0 FAIL / 25 WARN, apercu.png, FICHE.md, RAPPORT.md. Rien à reprendre.

## Phase 3 (QA, étape heros, essai 1/2) : faite le 24/12/2026
Build, captures complètes (840 vues, 0 erreur), contrôle 0 FAIL / 25 WARN (`qa/controle-heros.json`), apercu.png,
FICHE.md, RAPPORT.md à jour. Rien à reprendre.

## Révision jury 1 (24/12/2026) : faite
Détail et preuves : REVISION-1.md (verdict : JURY-1.md). Ligne ouverte = terrasses et allées (01, terrasse-03 en tête),
vignette unique par ligne fermée, mosaïque grande vue + paires, fiches en galerie, entreprise recomposée, services
(planche 4:3, postes simples, « Un métier reconnu »), devis (message en tête, champs encadrés), 404 sans canonical.
Matrice : d03 → terrasse-03 (0 FAIL). Contrôle : 0 FAIL, 31 WARN (`qa/controle-revision.json`).
Piège : en mouvement réduit à 390, la ligne qui se ferme perd encore ~224 px ~90 ms après le clic : recaler le
défilement après coup (Ouvrir.astro, `recaler`). apercu.png non recopié (le haut de l'accueil a changé : à refaire par
l'agent captures).
