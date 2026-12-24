# Fiche · entreprise-generale-v2-d15 « Ce qui ne se voit plus »

## Pour qui
Entreprise de gros œuvre et de construction neuve qui veut faire valoir le travail caché sous les finitions.
Segments démontrables : construction neuve sur plan, extension. Parcours principal V2 (demander un devis),
secondaire V5 (voir les réalisations). Gamme G2.

## Sections et pages (21)
- Accueil : premier écran en photo pleine (arche coffrée, « en façade », titre et bouton sur un voile de terre),
  maçonnerie en blocs, trait de sol, dalle et égouttage,
  fondations, fouilles et terrassement avec demande de devis ; puis gros œuvre, registre des neuf chantiers, méthode,
  contact.
- Réalisations (index en bandes et 9 fiches), 6 pages de service, Entreprise, Zone, Devis (une couche par groupe de
  champs), 404. Chaque type a sa variante de la coupe.

## Composants
`Jauge` (signature, scrub GSAP dans `motion/gsap.ts`, liens d'ancre en mouvement réduit), `Ouvrage`, `Sol`, `Tete`,
`Appel`, `CarteRealisation` ; socle : `EnTete` (avec « Appeler »), `Formulaire`, `Faq`, `FilAriane`, `Horaires`,
`Methode`, `Personne`, `Photo`, `PiedSite`. Choix des photos et des repères dans `src/data/coupe.ts`.

## Numéros d'ordre (exclusion « valeurs absentes des données »)
La jauge de l'index est numérotée 01 à 09, les bandes portent « Bande 01 », les fiches « Photo 01 sur 05 » et les
services « Poste 01 » : ce sont des rangs d'affichage comptés sur les listes des données (chantiers, photos, inclus),
pas des faits sur l'entreprise. Aucune cote ni profondeur chiffrée n'est affichée.

## Données consommées
Entreprise (nom, téléphone, e-mail, adresse, horaires, BCE, TVA, année de création), services (nom, résumé, inclus),
réalisations (titre, type, texte, photos et sujets), méthode, garanties (capacités et jalons), équipe, engagements,
FAQ, zone (communes), champs du devis.

## Champs `null` ou vides qui masquent un bloc
Avis, partenaires, aides, chantiers en cours, recrutement ; champs `null` des réalisations et de la zone. Aucun bloc
vide n'est affiché.

## Limites et adaptation
- La coupe demande des photos d'ouvrages enterrés (dalle, fondations, fouilles) : sans elles, remplacer les strates
  dans `src/data/coupe.ts` par les étapes réellement photographiées, sinon le concept ne tient pas.
- Photos petites (fondations 600 px au plus, intérieurs 600) : largeurs plafonnées par `actifs.json`.
- Premier écran : la photo est bornée à sa `largeur_max` (1200 px) ; au-delà de 1296 px de fenêtre, une bande de terre
  reste à gauche sous la jauge. Un client disposant d'une photo plus grande peut la laisser aller bord à bord.
- Structures prêtes pour un segment non démontrable : aucune section masquée en attente ; avis, budgets ou délais
  demanderaient un bloc à ajouter.
