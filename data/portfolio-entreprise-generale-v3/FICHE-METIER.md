# Fiche métier · Entreprises générales (résidentiel)

Construction, rénovation et extension de maisons, province de Namur. Source machine : `fiche-metier.json`.
Contexte : 57 prospects des propositions de lot 4 et 5 (dépôt de prospection), presque tous à Namur. Leurs sites
actuels sont courts (150 à 600 mots). Les associations momentanées et intercommunales (SSM Dherte, De Graeve, BEP)
sont des structures B2B ou publiques, hors segment résidentiel.

## Cadre belge qui façonne le site

- TVA 6 % pour rénover un logement de plus de 10 ans (21 % en neuf) : le devis sépare les postes.
- Depuis le 1er octobre 2026, la Wallonie ne verse plus de primes par équipement. Elle finance le projet entier par
  des prêts (Rénopack, SWCS) : l'entreprise qui aide à monter le dossier se distingue.
- L'assurance décennale est obligatoire pour le logement (loi Peeters, en vigueur depuis le 1er juillet 2018).
  L'accès à la profession est réglementé. PEB, audit logement, permis (extension), souvent un architecte côté client.
- Fédération : Embuild Wallonie. Salons : Batibouw, Bois & Habitat (Namur), Batimoi (Marche).

## Segments (gamme · part locale estimée)

| id | Segment | Gamme | Part | Ce que le client cherche |
| --- | --- | --- | --- | --- |
| reno-globale | Rénovation lourde, coordination de tous les corps de métier | G2 | 30 % | Un interlocuteur, devis poste par poste, planning tenu, maisons comparables |
| extension | Extensions, agrandissements, surélévations (maçonnerie ou bois) | G2 | 15 % | Avant/après proches de sa maison, permis, prix au m², chantier en site occupé |
| neuf-sur-plan | Neuf sur plan d'architecte (gros œuvre fermé ou complet) | G2 | 18 % | Solidité, équipe en propre, références d'architectes, assurances |
| cle-sur-porte | Maisons clé sur porte à prix fixe | G3 | 8 % | Modèles « à partir de », maison témoin, prix et délai garantis |
| patrimoine-haut-de-gamme | Villas d'architecte, fermettes, pierre du pays | G1 | 7 % | Détail d'exécution, discrétion, photos éditoriales, savoir-faire patrimonial |
| renov-energetique | Enveloppe : toiture, isolation, façade, châssis, PAC | G2 | 10 % | Gain PEB chiffré, financement expliqué, un devis pour un bouquet |
| artisan-tous-travaux | Petite entreprise de rénovation intérieure (1 à 5 personnes) | G3 | 12 % | Patron joignable, réactivité, photos réelles, avis vérifiables |

## Parcours de conversion

- **Essentiels** : `V2` demander un devis (formulaire qualifiant, photos ou plans joints, délai de réponse, visite
  technique) et `V5` parcourir des réalisations puis contacter (fiches projet filtrables par type et par commune).
- Secondaires : `V1` rendez-vous (clé sur porte, haut de gamme), `V6` bureau, showroom ou maison témoin, `V3` appel
  (petite entreprise, toiture), `V7` portes ouvertes ou candidature. `V4` sans objet.

## Contenus d'un gabarit

Obligatoires : services par type de travaux, réalisations (commune, année, surface, durée, architecte, budget en
fourchette, avant/après), méthode de chantier en 5 à 7 étapes, demande de devis, zone d'intervention, garanties
(décennale, BCE, TVA). Facultatifs : aides et fiscalité, équipe, partenaires, avis, chantiers en cours, recrutement, FAQ.
Modèle `site.ts` : `entreprise`, `zone`, `services`, `realisations`, `methode`, `garanties`, `equipe`,
`partenaires`, `avis`, `aides`, `faq`, `chantiers_en_cours`, `recrutement`, `devis`. Tout champ non prouvé passe à null.

## Clichés à éviter

1. Stock en ouverture : casque blanc sur plan, poignée de main, ouvrier au pouce levé.
2. « Votre partenaire de confiance pour tous vos travaux », « Du gros œuvre à la finition ».
3. Compteurs animés « 25 ans · 500 chantiers · 100 % satisfaits ».
4. Jaune chantier et noir, bleu marine et orange, hachures de signalisation.
5. Six cartes à icônes identiques (truelle, marteau, maison).
6. Vignettes carrées sans lieu ni date, lightbox de 40 photos de téléphone.
7. Curseur avant/après sans explication.
8. Carrousel plein écran, bouton orange « Devis gratuit » dans chaque bloc.
9. Thème WordPress construction : barre téléphone et horaires, pied de page en 4 colonnes.
10. Plans bleus en filigrane, rendus 3D trop lisses.

## Plan de collecte (cible 140, indépendants 20 % au plus)

- **A · Primés** : Awwwards (union c, Haven Constructions, Parostec, BCG Building Design…), CSSDA, FWA, Godly,
  SiteInspire, One Page Love, Land-book, Lapa Ninja, Mindsparkle, Webby.
- **B · Haut de gamme** : Master Builders (AU, NZ), FMB (UK), Best of Houzz, ArchiPro, crédits d'entreprise sur
  Dezeen, ArchDaily, Divisare et Architectenweb, exposants de Batibouw, membres d'Embuild.
- **C · Secteurs voisins** : architectes et architectes d'intérieur, fabricants (Reynaers, Schüco, Velux,
  Vandersanden, pierre bleue), maisons bois et préfabriquées (Huf Haus, Baufritz), ébénistes et cuisinistes premium,
  promoteurs soignés, design-build de jardins.
- **D · Indépendants** : petites entreprises créditées par la presse d'architecture, profils Houzz et ArchiPro avec site
  propre, Instagram. Filtre strict : identité propre, photos réelles, un composant à retenir.
- Mots-clés : entreprise générale, rénovation · builder, design and build, renovation · aannemer, bouwbedrijf,
  renovatie · Bauunternehmen, Generalunternehmer, Holzbau.

## Pièges

Plateformes de leads (Bobex, Trustup, Werkspot, Habitissimo, Bsearch, 1307). Listes d'agences (Colorlib, Comrade,
Webcitz) : à prendre comme pointeurs, pas comme sources. Modèles Wix et ThemeForest. Franchises à gabarit unique.
Majors du BTP (BESIX, Wust, SHER). Remodelers américains à chat de leads. Agences immobilières. Sites en construction.
