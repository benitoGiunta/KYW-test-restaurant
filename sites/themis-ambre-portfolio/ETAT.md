# État, variante portfolio (phase 1 sur 3 terminée)

## Fait
- Gabarit d06 copié et adapté : `src/data/site.ts`, 16 pages, mise en page statique, favicon, og.jpg, JSON-LD.
- `pnpm build:site sites/themis-ambre-portfolio` passe (`dist/themis-ambre/portfolio/`).
- Grep déontologie : seules occurrences sur /honoraires/ (pourcentages, TVA, « succès », « expert » des débours),
  texte des conditions générales du cabinet, gardé.

## Reste
- Phase 2 : mouvement. Le moteur d'annotations et la transition du gabarit sont déjà branchés ; les vérifier.
  Code possiblement mort dans base.css (.ex, .conditions, règles mémos).
- Phase 3 : QA navigateur (captures, audit, clics d'en-tête, pied KYW, 320/390 px, formulaire, `?matiere=`),
  RAPPORT.md. `pnpm index` puis publication par la session de correction.

## Décisions et hypothèses
- Cabinet présenté : Themisambre (SRL) ; Coline Blanquart non citée (à trancher avant démarchage).
- Honoraires repris des conditions générales, y compris l'honoraire de résultat (complet ou rien).
- Twitter, LinkedIn, Facebook : URL du dossier, non vérifiées.
- Droits du portrait d'Isabelle Sohet à vérifier (nom de fichier de type presse).
