# Revue awwwards · SVS Avocats · passe 2

Verdict : **PUBLIABLE** (F0 : 0 · F1 : 0 · F2 : 0 · F3 : 7)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le trait rouge du logo mène de la matière à l'avocat qui la pratique.

Scores /10 :
- Design 8 : typographie nette, palette tirée du logo, image de partage propre ; la coupe droite au bas du grand trait reste.
- Usabilité 8 : adresse, téléphone et deux actions au premier écran de 320×700 à 390×844 (bas de l'adresse 476 à 547 px) ; rideau visible de 61 à 461 ms.
- Créativité 7 : le schéma matières / avocats est propre au cabinet et lisible ; le reste des pages est sobre.
- Contenu 8 : voix du cabinet, accords corrects, faits conformes à `donnees.json`, aucune invention trouvée.
- Technique 9 : axe 0 violation sur 6 pages × 4 largeurs (1440, 768, 390, 320), 0 erreur, 0 débordement, 21 liens internes sans mort, LCP 840 à 880 ms et CLS 0 (CPU ×4, réseau lent).

## Corrections de REVISION-1 : toutes vérifiées

| id | constat |
|---|---|
| F1-1 | « à l'annuaire » et « Vérifier à la source » disparus ; seul le lien « Annuaire AVOCATS.BE » des Mentions reste |
| F1-2 | « Aucune matière déclarée » absent du texte des 6 pages |
| F1-3 | « Avocate » pour Me Caruso et Me Willems, « Avocat » pour Me Versailles |
| F1-4 | adresse cliquable dans le hero, trait de 72 px de haut sur mobile |
| F1-5 | mailto relu : « Zoé D’Hôte », « Congé & préavis ? 100 % #1 » intacts, aussi après navigation interne |
| F2-1 | `og.png` lue : titre et trait séparés, police du site |
| F2-2 | fils #5f6a71 1,5 px ; repos : « travail » en framboise ; survol « famille » et « étrangers » : fil et nom de l'avocat colorés (1440, 1024, motion réduite) |
| F2-3 | « Trouvez l'avocat selon la matière. », « Page introuvable. » |
| F2-4 | rideau masqué à 461 ms ; motion réduite : une seule image à 29 ms |
| F2-5 | avocats.be/deontologie et /aide-juridique : 200, titres concordants |
| F2-6 | « Bureau d'aide juridique (BAJ) de Namur », « gratuite ou partiellement gratuite selon les revenus » |
| F2-7 | « Avocats » à côté du sigle à 320, 360 et 390 px |

Contrôles : grep du § 9 (seules occurrences : « Spécialiste » prouvé par `donnees.json`, `%` de CSS et d'URL) ; mise en garde du formulaire ; Mentions (BCE, TVA, barreau, Ordre) ; `noindex`, `lang="fr"`, mention et logo KYW sur les 6 pages ; sans JavaScript ; menu mobile (ouverture, Échap, retour du focus, navigation) ; lien d'évitement au premier Tab.

## Findings (F3, finition, non bloquants)

Chemins relatifs à `sites/avocats-svs-awwwards/`. Les F3 de la passe 1 étaient hors périmètre de la révision.

- **F3-1** Lien d'évitement masqué : bas à +0,39 px à 1440 (filet en haut à gauche), `src/styles/engine.css:35-40`. Correction : `translateY(calc(-100% - var(--gutter) - 1rem))`.
- **F3-2** Le grand trait du hero finit par une coupe droite (`src/pages/index.astro:27-37`, capture accueil 1440). Effiler l'extrémité comme sur `og.png`.
- **F3-3** Accueil mobile : « Le cabinet / Rue Saint-Jacques 32 » et « Palais de Justice de Namur » en 14 px (corps demandé ≥ 17 px).
- **F3-4** Cibles sous 44 px (toutes ≥ 24 px) : « Appelez le cabinet » 25 px, « 081 22 33 26 » de Rendez-vous 41 px à 390, liens des Mentions 25 px.
- **F3-5** Formulaire : « Nom » et « Objet » sont `required` sans signe visible (`src/pages/rendez-vous.astro:37-42`).
- **F3-6** Accueil, « À 500 m » : paragraphe et bouton décalés à droite, vide à gauche sur bureau.
- **F3-7** Sans JavaScript, le bouton du formulaire garde l'envoi natif `text/plain`, qui abîme les accents (constaté en passe 1 ; l'adresse e-mail reste cliquable).

## Notes (hors findings)

- La « 404 » des captures préparées est la page racine des restaurants servie par `serve.mjs`. La 404 du site (`/avocats-svs/awwwards/404.html`) est correcte et `vercel.json` la route.
- Hypothèse : l'aide juridique (§ 6) vient de l'annuaire AVOCATS.BE (déclaration des avocats), acceptée comme en passe 1.
- Les changements de la révision (source et `dist/`) ne sont pas encore commités.

## Ce qui est bien (à ne pas casser)

1. Le schéma matières → avocat, avec survol et focus, et sa liste « matière + nom » sur mobile.
2. Aucun contenu inventé ; formulaire sans envoi avec la mise en garde exacte.
3. Socle : téléphone partout, contraste, clavier, motion réduite, pages rapides sans saut.
