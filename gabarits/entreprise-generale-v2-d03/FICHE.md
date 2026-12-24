# d03 « Index des réalisations »

## Pour qui
- Profil : entreprise générale qui veut d'abord montrer l'étendue de ses chantiers, du neuf aux salles de bain, à des
  prospects qui comparent.
- Segments du cahier : `reno-globale`, `extension`, `neuf-sur-plan`, `artisan-tous-travaux`.
- Condition : une réalisation = un titre, un type et plusieurs photos ; sous 4 ou 5 réalisations, l'index perd sa force.
- Parcours : accueil (index des réalisations) → une ligne s'ouvre sur sa bande de photos → fiche → « Décrire mon
  projet » (devis) ou appel. Devis et téléphone sont à un clic depuis chaque page.

## Sections et pages (21 pages)
- Accueil : titre et « Ouvrir une réalisation », index des 9 chantiers (la 02 ouverte : vues de l'annexe montée en tête,
  gros œuvre en fin de bande, `OUVERTURE` dans `voix.ts`), ligne « 10 · Votre projet », services, méthode, invite.
- Réalisations (filtre par type), 9 fiches (une ligne par photo, travaux liés, ligne suivante), 6 services,
  entreprise (index des faits), zone (index des zones et siège), devis (un champ par ligne), 404.

## Composants propres
`Chantiers.astro` (signature), `Ligne.astro`, `Rang.astro`, `Tete.astro`, `Invite.astro`, `Ouvrir.astro` (une ligne
ouverte à la fois, Échap, filtre, flèches, FLIP en Web Animations). Textes dans `src/data/voix.ts`. Mouvement M1,
sans moteur ; sans JavaScript, toutes les lignes sont ouvertes.

## Données consommées
`entreprise` (nom, téléphone, e-mail, adresse, horaires de bureau, BCE), `services[]` (nom, résumé, inclus),
`realisations[]` (titre, type, texte, photos et sujets), `zone.communes`, `devis.champs`, `methode[]`,
`garanties[]` (lues dans `site.certifications`), `engagements[]`.

## Champs `null` qui masquent un bloc
Sur les réalisations : commune, année, durée, fourchette de budget, architecte, contrainte, segment (aucune mention,
aucune case vide ; la ligne ne montre que le type et le nombre de photos). Sur la zone : rayon en km et siège
géographique (pas de carte). Réseaux sociaux : aucun lien. Champ `en_propre` des services : aucune mention.

## Numéros
Les numéros 01 à 10 et les compteurs « N photos », « N réalisations au registre », « N postes compris »,
« N engagements », « N capacités » sont des numéros d'ordre ou des décomptes calculés sur les données.

## Structures prêtes
Commune, année, durée et budget renseignés trouveraient place dans la colonne des mentions des lignes (à brancher :
ils ne sont pas affichés aujourd'hui). Un type de chantier nouveau ajoute son entrée au filtre.

## Limites
- Les photos de chantiers en cours dominent ; les légendes longues des fiches viennent d'`actifs.json`.
- Entreprise : 105 mots visibles au chargement, le reste se lit en ouvrant les lignes.
