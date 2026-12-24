# Fiche · entreprise-generale-v2-d09 « Triptyque »

## Pour qui
Entreprise générale ou artisan polyvalent (intérieurs, extérieurs, annexes) qui veut un site sobre et soigné, montré
service par service avec ses propres photos. Segments démontrables avec le dossier : artisan tous travaux, extension.
Parcours : choisir entre « Construire ou agrandir » et « Rénover ou aménager », ouvrir le triptyque d'un service,
feuilleter les ouvrages, décrire son projet (formulaire) ou appeler. Mouvement : M2 (GSAP sans épinglage).

## Sections et pages (21)
- Accueil : ouverture (h1, triptyque des aménagements extérieurs entrouvert à 60°), deux voies, un triptyque par
  service, liste des réalisations, l'entreprise, la zone, appel au devis.
- Services (6) : titre et capacité BCE, triptyque propre à la page, contenu du service, ouvrages en photos.
- Réalisations : index filtrable par type (sans JS) et 9 fiches (triptyque ouvert, puis photo par photo).
- Entreprise (faits, équipe, engagements), zone (communes, siège, questions), devis (deux voies, formulaire, étapes),
  404 (triptyque fermé portant les deux voies).

## Composants
`Triptyque` (signature), `Voies`, `Figure`, `src/data/d09.ts` (choix des photos par page), `src/motion/triptyque.ts`,
`src/styles/d09.css`. Le reste vient du socle (en-tête, formulaire, pied KYW, photos).

## Données consommées
Entreprise (nom, forme, BCE, adresse, téléphone, e-mail, horaires, année de début), services (nom, résumé, inclus),
réalisations (titre, texte, type, photos avec sujet et phase), zone, équipe, engagements, méthode, FAQ, champs de devis,
capacités BCE (`site.certifications`).

## Champs `null` ou absents qui masquent un bloc
- Avis : aucun bloc d'avis. Partenaires, recrutement, chantiers en cours, réseaux : rien n'est affiché.
- Réalisations sans année, commune, surface, durée, budget, architecte ni contrainte : les fiches se composent avec
  le texte, le type et l'état des photos.
- Équipe sans portrait : lignes de texte. Méthode sans durées, devis sans délai de réponse.

## Structures prêtes pour un segment non démontrable
Une année, une commune ou des avis ajoutés aux données demandent un emplacement dans la fiche réalisation ou
l'accueil : ils ne sont pas prévus dans la mise en page actuelle.

## Adapter à un autre client
- Un triptyque complet demande trois photos par service (centre et deux volets) et les inclus pour les dos.
- Sans photos suffisantes, `src/data/d09.ts` doit être revu (choix des jeux par page).
- Le chapeau de la page Entreprise suppose un fondateur en tête de `equipe` (personne physique).

## Limites
- Formulaire de démonstration, aucun envoi réel.
- Petits formats (combles) affichés à leur largeur utile, donc plus petits que les autres.
- Sur les dos à 60°, le texte est vu de biais (compressé mais lisible).

## Exclusions de contrôle
Aucune exclusion de la règle « valeurs absentes des données ».
