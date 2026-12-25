# Anti-slop · Derenne & Associés (legacy), 24/12/2026

## Mesure Impeccable 4.13.20 (`dist/derenne-associes/legacy/`)
Avant : 0 signalement. Après : 0 signalement (slop 0, qualité 0, distincts 0).
Boucles : aucune (`gsap.ticker`, `repeat: -1`, `wrap(`, `setInterval`, `infinite`, `requestAnimationFrame` absents de `src/`) ; seule animation, l'entrée unique des filets du ledge.

## Textes réécrits (raccourcis ou mots de la source, aucun fait ajouté)
| fichier | avant (mot pour mot) | après |
|---|---|---|
| src/pages/index.astro | Accidents, responsabilité, assurances : un cabinet d’avocats à Namur, pour les particuliers et les entreprises. | Cabinet d’avocats à Namur en accidents, responsabilité et assurances, pour les particuliers et les entreprises. |
| src/data/site.ts (Assurances) | Sollicités tant pour le conseil que pour la gestion des litiges, nous accompagnons particuliers, entreprises et professionnels du secteur à chaque étape, de la souscription d’une assurance à la résolution d’un contentieux. | Sollicités tant pour le conseil que pour la gestion des litiges, nous accompagnons particuliers, entreprises et professionnels du secteur, de la souscription d’une assurance à la résolution d’un contentieux. |
| src/data/site.ts (Responsabilité) | Que vous soyez confronté à un accident, une erreur, une faute professionnelle ou à une situation de responsabilité sans faute, notre cabinet vous accompagne pour anticiper les risques et résoudre les litiges. | Notre cabinet vous accompagne en cas d’accident, d’erreur, de faute professionnelle ou de responsabilité sans faute, pour anticiper les risques et résoudre les litiges. |
| src/data/site.ts (Réparation du dommage) | Notre cabinet s’engage à défendre vos droits, à évaluer précisément votre dossier et à vous accompagner à chaque étape pour faire valoir vos intérêts. | Notre cabinet évalue votre dossier et vous accompagne pour faire valoir vos droits. |
| src/data/site.ts (Contrats) | Chez Derenne & Associés, nous conseillons et représentons particuliers, entrepreneurs et entreprises pour la gestion de tous leurs contrats et obligations légales. | Nous conseillons et représentons les particuliers, les entrepreneurs et les entreprises pour la gestion de leurs contrats et obligations légales. |
| src/data/site.ts (Circulation routière) | Notre équipe accompagne aussi bien les personnes mises en cause pour une infraction que les victimes d’accidents de la route, avec le souci constant de défendre vos droits et de limiter l’impact des procédures sur votre quotidien. | Notre équipe accompagne les personnes mises en cause pour une infraction et les victimes d’accidents de la route. |

Fichiers de `src/` touchés : `src/pages/index.astro`, `src/data/site.ts`. `donnees.json` inchangé. Aucun changement d'UI, de palette, de polices ni de mise en page ; `og.jpg` ne reprend pas le chapô modifié.

## Gardé
- Titre d'accueil, page Mission, honoraires : mots du cabinet (voix du client).
- « Avez-vous une protection juridique ? » : champ d'orientation neutre du formulaire, sans démarchage.

## Contrôles
- Contrôle métier après build : 2 ALERTE « préférentiel » (fiches Potelle et Vanhooland), textes non touchés, déjà justifiées dans ETAT.md. Aucune nouvelle.
- Captures 1440 et 390 (accueil, Réparation du dommage) : reconnaissable, aucun débordement (320 compris).
- Signalé à la correction : à 320 x 568, le bas des actions de l'accueil est à 598 px (identique avec l'ancien chapô, donc antérieur à cette passe).
