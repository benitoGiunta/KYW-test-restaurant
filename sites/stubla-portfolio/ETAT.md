# ETAT : stubla portfolio (phase 3 sur 3 terminée, 25/12/2026)

## Fait
- Phase 1 : gabarit avocats-d09 adapté (DESIGN.md), contenu dans `src/data/site.ts`, 18 pages et 404.
- Phase 2 (build vert, contrôles navigateur à 320, 390, 900, 1024, 1440) :
  - couture (clic, flèches, glisser, annonce), rideau à deux battants, couture et étiquette posées à l'arrivée ;
  - révélations en opacité seule (liens au clavier, focus qui révèle, secours si le module ne charge pas) ;
  - ancre après navigation (`/avocats/#id`), retour arrière à la même position, polices conservées à l'échange de page ;
  - menu fermé par Échap, clic dehors et sortie du focus ;
  - formulaire aux deux faces selon le public, repli affiché après préparation, sans envoi ;
  - filet soufre au survol des rangées, survol des boutons ;
  - listes sans retrait navigateur (la couture était décalée de 20 px et débordait de 36 px à 320) ;
  - mouvement réduit et sans JavaScript : tout visible, aucune animation en cours.
- og.jpg : photo du bureau, sans texte (en place).

## Phase 3 (QA)
- 16 pages restantes capturées à 1440 et 390, deux corrections CSS, build et contrôle métier relancés, RAPPORT.md écrit.

## Reste
- Rien pour la construction ; points ouverts dans RAPPORT.md (revue à suivre).

## Pièges
- La mesure de largeur signale les liens du menu fermé (`details`) : faux positif, `scrollWidth` égal à la fenêtre.
- Une capture d'élément haut dessine le lien d'évitement et l'en-tête collant au milieu : artefact.

## Décisions et hypothèses
- Routes `/patrimoine/` et `/entreprise/` ; classement des matières par porte = navigation.
- Barreau : « Barreau de Namur-Dinant » (annuaire), aussi pour l'Ordre aux Mentions.
- Non repris : « spécialisé », intérêt de 10 % l'an, TVA sur débours (à vérifier), recrutement (page non datée).
- Aide juridique : Me Urbain seule (annuaire).
- Contrôle métier : ALERTE « préférentiel » justifiée (terme de l'annuaire pour Me Stubla). Grep § 9 : « expert »
  (experts-comptables, expert-conseil, agrément mot pour mot), « succès » (honoraire de résultat en complément).
- `data/avocats/UTILISATION-gabarits.md` : ligne ajoutée, fichier partagé non commité.
