# ETAT · paermentier-avocate portfolio · construction, phase 1 sur 3

## Fait
- Gabarit avocats-d13 adapté (DESIGN.md), contenu dans `src/data/site.ts`, 12 pages, build OK (`dist/paermentier-avocate/portfolio/`).
- Favicon, OG, grep déontologie § 9 (seules occurrences : `%20` de l'URL OpenStreetMap), aucun reste HEGER.

## Reste
- Phase 2, mouvement : vérifier panneau / trivision / pastille avec 7 affiches (`--n: 7`), rideau, entrée, reduced motion. L'affiche 00 a un `<address>` et l'entrée CSS.
- Phase 3, QA : shoot + audit, clics réels de l'en-tête, pied KYW visible, barre d'appel mobile (non vue sur la capture rapide 390 px), largeur de l'en-tête 768 à 1100 px, contraste de `.ton-char` / `.ton-noir`, liens `/#a-01` et `#a-00`.
- CSS mort hérité (`.equipe`, `.vitrine`, `.form`) à retirer ; `pastille.ts` à relire (le lien est désormais un `tel:`).
- RAPPORT.md, `pnpm index`.

## Décisions et hypothèses
- Pas de formulaire ni d'e-mail (aucun publié) : conversion par téléphone.
- « Administrateur de biens » lu comme l'administration judiciaire des biens (juge de paix) : à confirmer avec le cabinet.
- Barreau non prouvé : « avocate » seul. Ni « spécialisée », ni « association », ni aide juridique présentée comme service.
- Présence d'Aline Comps à Malonne à vérifier (siège à Rhisnes, cité dans les mentions).
- Numéro affiché comme sur le site : 0476/53 46 94.
