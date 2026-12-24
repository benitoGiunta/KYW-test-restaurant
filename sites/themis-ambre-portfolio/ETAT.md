# État, variante portfolio (3 phases sur 3 terminées)

## Fait
- Gabarit d06 copié et adapté : `src/data/site.ts`, 16 pages, mise en page statique, favicon, og.jpg, JSON-LD.
- `pnpm build:site sites/themis-ambre-portfolio` passe (`dist/themis-ambre/portfolio/`).
- Grep déontologie : seules occurrences sur /honoraires/ (pourcentages, TVA, « succès », « expert » des débours),
  texte des conditions générales du cabinet, gardé.

## Phase 2 sur 3 terminée (24/12/2026)
- Traits au stylo réparés (`src/motion/trait.ts`) : ils étaient tronqués, au repos comme animés (§, rideau).
- Transition : le nom de la feuille vient de l'adresse demandée (clics et précédent / suivant).
- Notes de marge écrites à leur entrée propre sous 900 px.
- Sommaire du § 1 au corps de texte (il sortait en grand corps), onglets sur les §§ 2 à 5.
- États : sommaire mobile (Échap, clic dehors), formulaire (erreurs liées, effacées à la saisie, statut après
  ouverture de la messagerie, repli `mailto:` sans JS), survol / focus des fiches avocats, liens de marge
  soulignés, lien d'évitement entièrement caché, impression.
- CSS mort du gabarit retiré ; plus de débordement à 320 px.
- Vérifié par script Playwright : clics d'en-tête 1440, rideau, ancres, 320 / 390 sur 11 pages (ni débordement
  ni cible < 43 px dans l'en-tête, les boutons et les champs), `?matiere=`, formulaire, reduced motion,
  aucune erreur console ni 404. Pied KYW vu sur /honoraires/.

## Phase 3 sur 3 terminée (QA, 24/12/2026)
- Toutes les pages types regardées, corrections mineures, build final qui passe, audit 0 FAIL. Voir `RAPPORT.md`.

## Reste
- `pnpm index`, commit et publication par la session de correction.

## Décisions et hypothèses
- Cabinet présenté : Themisambre (SRL) ; Coline Blanquart non citée (à trancher avant démarchage).
- Honoraires repris des conditions générales, y compris l'honoraire de résultat (complet ou rien).
- Twitter, LinkedIn, Facebook : URL du dossier, non vérifiées.
- Droits du portrait d'Isabelle Sohet à vérifier (nom de fichier de type presse).
