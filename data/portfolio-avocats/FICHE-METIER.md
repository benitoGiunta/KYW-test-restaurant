# Fiche métier · Avocats (cabinets indépendants et associés)

Droit des particuliers et des entreprises, barreau de Namur. Source machine : `fiche-metier.json`. Client de référence :
aucun fixé (`client: null`) ; à choisir parmi les prospects des propositions 15, 16 et 17 du dépôt de prospection
(62 fiches, 39 sites distincts hors asbl). Cabinets de 1 à 10 avocats, sites WordPress ou faits main, médiane ~500 mots,
17 sites sur 39 avec formulaire, 4 avec rendez-vous en ligne. Plusieurs avocats partagent le site de leur cabinet.

## Cadre belge qui façonne le site

- Publicité permise mais encadrée (Code de déontologie d'AVOCATS.BE, ch. 5) : objective, vérifiable, non comparative,
  rien qui identifie la clientèle (pas de logos ni de dossiers nommés). Pas de promesse de résultat.
- « Activités préférentielles » selon la nomenclature AVOCATS.BE ; le titre « spécialiste » est réservé aux avocats
  reconnus par l'Ordre (2 matières au plus) : jamais sans preuve.
- Honoraires libres, information préalable sur le mode de calcul, pacte de quota litis interdit (pas de « no win no
  fee »), TVA 21 % depuis 2014 sauf aide juridique de deuxième ligne. Indemnité de procédure à expliquer.
- Aide juridique : première ligne gratuite ; deuxième ligne (pro deo) via le BAJ de Namur sous conditions de revenus.
  Protection juridique : libre choix de l'avocat. Secret professionnel : avertir sur le formulaire.

## Segments (gamme · part locale estimée)

| id | Segment | Gamme | Part | Ce que le client cherche |
| --- | --- | --- | --- | --- |
| famille | Divorce, garde, pensions, filiation, médiation familiale | G2 | 25 % | Écoute sans jugement, étapes et délais, coût, voie amiable, rendez-vous rapide |
| penal-roulage | Roulage, tribunal de police, Salduz, correctionnel, victimes | G2 | 12 % | Joindre un avocat tout de suite, ce qu'on risque, quoi faire avant l'audience |
| dommage-corporel | Accidents, erreur médicale, indemnisation, assurances | G2 | 10 % | Le dossier vaut-il d'être mené, qui paie (assurance), étapes de l'expertise |
| patrimoine-immobilier | Bail, copropriété, construction, successions, droit rural | G2 | 16 % | Compétence précise, explications écrites, forfait prévisible, lien avec le notaire |
| entreprise-pme | Contrats, sociétés, recouvrement, travail, insolvabilité | G1 | 17 % | Comprendre leur activité, réponses écrites rapides, convention lisible, NL/EN |
| public-urbanisme | Urbanisme, environnement, marchés publics, Conseil d'État | G1 | 7 % | Expertise prouvée par publications, réactivité sur les délais de recours |
| proximite-generaliste | Petits litiges, consommation, social, étrangers, pro deo | G3 | 13 % | Droit à l'aide juridique ?, premier contact simple, langage clair, accès PMR |

## Parcours de conversion

- **Essentiels** : `V1` prendre rendez-vous (formulaire court ou agenda, cabinet ou visio, durée et coût du premier
  rendez-vous, documents à apporter) et `V2` exposer sa situation / estimation d'honoraires (formulaire qualifiant :
  particulier ou entreprise, matière, date d'audience, partie adverse, protection juridique ; honoraires expliqués).
- Secondaires : `V3` appel immédiat (essentiel pour le pénal : permanence, arrestation), `V6` venir au cabinet (Palais
  de justice, parking, PMR), `V5` adapté au secret (publications, jurisprudence commentée, jamais de clients nommés),
  `V7` lettre juridique ou séminaire (PME). `V4` sans objet.

## Contenus d'un gabarit

Obligatoires : matières avec situations concrètes et FAQ, fiches avocats (inscription, matières, langues, titres
prouvés), honoraires et frais, déroulé du premier rendez-vous, contact et accès, mentions déontologiques (barreau, BCE,
RC professionnelle, règles AVOCATS.BE). Facultatifs : le cabinet, guides par situation, publications, protection
juridique, aide juridique, recrutement, avis (note Google publique seulement).

Modèle de données (`site.ts`) : `cabinet`, `avocats[]`, `matieres[]` (situations, faq, avocats), `honoraires`
(méthode, premier_rdv, forfaits, tva, indemnité, protection, aide), `rendez_vous` (modes, étapes, champs du formulaire),
`publications[]`, `acces`, `mentions`, `avis`. Tout champ non prouvé est `null` ou marqué illustratif.

## Clichés à éviter

1. Balance, marteau de juge (absent des tribunaux belges), Thémis, colonnes de palais en ouverture.
2. Mur de livres reliés flouté, poignée de main en costume, stylo plume sur un contrat.
3. Bleu marine et or (ou bordeaux et or) avec serif classique en capitales espacées.
4. « Votre partenaire juridique de confiance », « L'excellence du droit », citation latine en exergue.
5. Grille d'icônes de matières (maison, menottes, cœur brisé) aux textes identiques ; portraits bras croisés sur gris.
6. Chiffres invérifiables (« 98 % de dossiers gagnés »), chat « Parlez à un avocat maintenant ».

## Plan de collecte (cible 140, indépendants ≤ 20 %)

- **A · Primés** : Awwwards (Grette et Smith Site of the Day, Cahn-Wilson, BCR Law, Firma, Ario), CSSDA, FWA, Godly,
  SiteInspire, Land-book, Lapa Ninja, Mindsparkle, Webby, WebAward « Best Legal Website », Lawyerist Best Law Firm Websites.
- **B · Haut de gamme** : Liedekerke, Eubelius, Stibbe, Lydian, Strelia, Daldewolf ; De Brauw, Houthoff, Lenz &
  Staehelin, Wiersholm, Kromann Reumert ; Mishcon de Reya, Kingsley Napley, Farrer & Co, Vardags ; Legal 500 et Chambers.
- **C · Secteurs voisins** : notaires, médiateurs et thérapeutes libéraux, experts-comptables, banques privées, cliniques
  privées, legaltech (outils d'abord), éditeurs juridiques et facultés de droit.
- **D · Indépendants** : annuaires AVOCATS.BE et OVB, barreaux voisins, SAV, NOvA, Law Society, crédits d'agences ;
  filtre strict (identité propre, photos réelles, un composant retenable : honoraires, guide, rendez-vous, fiche avocat).
- Mots-clés : fr cabinet d'avocats, avocat ; en law firm, solicitors, boutique law firm ; nl advocatenkantoor ;
  de Kanzlei, Rechtsanwalt.

## Pièges

Justifit, Avvo, FindLaw, Pages d'Or (annuaires) ; grands cabinets à gabarit mondial (au plus 1) ; sites américains de
dommage corporel (« no win no fee », contraire à la déontologie belge) ; listes d'agences (Clio, Colorlib, Wix, SeedProd) ;
thèmes « Lawyer » vendus ; asbl hors métier dans les lots (FormaProjet, UCM, FJA, Droits quotidiens) ; sources datées
(honoraires « hors TVA » avant 2014, anciens seuils d'aide juridique).
