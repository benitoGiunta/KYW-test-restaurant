# ETAT · paermentier-avocate portfolio · construction, phase 3 sur 3 terminée

## Fait
- Phase 1 : gabarit avocats-d13 adapté (DESIGN.md), contenu dans `src/data/site.ts`, 12 pages, favicon, OG, grep déontologie § 9.
- Phase 2 (mouvement et états), build OK (`dist/paermentier-avocate/portfolio/`), vérifié par Playwright ciblé :
  - trivision à 7 affiches (molette, sommaire, flèches, Tab), rideau, entrée, reduced motion (7 affiches empilées, aucun texte caché) ;
  - tout lien `#a-XX` (en-tête « Matières », « Les matières », sommaire) vise son cran ; ancre directe `#a-04` OK ;
  - pastille d'appel : cachée en bureau quand un autre lien d'appel est à l'écran ; au téléphone la barre reste et le bouton d'appel identique est masqué ;
  - menu téléphone : fermeture au choix, à Échap, au toucher hors menu ; sommaire mobile qui suit l'affiche active ;
  - contraste des fiches avocates corrigé (encre os sur turquoise), fiches distinctes sur chapitre turquoise ;
  - CSS mort retiré ; 320 à 1100 px sans débordement ni en-tête sur deux lignes ; logo KYW visible en bas de page ; 0 erreur console.

## Phase 3 (QA)
- CLS police corrigé, titre raccourci, survol du nom ; RAPPORT.md écrit ; build final OK.

## Reste
- Revue (étape suivante du pipeline). Publication hors de cette passe.

## Pièges
- Lancer un serveur sur `dist/` (port propre) ; l'en-tête est absolu et part avec le défilement (voulu par le gabarit).
- Après un Tab qui change d'affiche, la bascule dure environ 1 s : attendre avant de capturer.

## Décisions et hypothèses
- Pas de formulaire ni d'e-mail (aucun publié) : conversion par téléphone.
- « Administrateur de biens » lu comme l'administration judiciaire des biens (juge de paix) : à confirmer avec le cabinet.
- Barreau non prouvé : « avocate » seul. Ni « spécialisée », ni « association », ni aide juridique présentée comme service.
- Présence d'Aline Comps à Malonne à vérifier (siège à Rhisnes, cité dans les mentions).
- Numéro affiché comme sur le site : 0476/53 46 94.
