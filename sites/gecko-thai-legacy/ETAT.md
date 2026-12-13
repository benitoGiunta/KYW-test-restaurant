# ETAT · gecko-thai-legacy · fin de la phase 1 (construction-1)

## Fait
- Audit (AUDIT.md), approche, deal/draw/scaffold/stamp (Werkstatt, orange de marque), comp c1/c2 (comp.md), DESIGN.md (Picks, approche, composants, checklist).
- Contenu : `src/data/site.ts`, `carte.ts` (repris du dossier, mêmes données que la variante portfolio ; rien d'inventé, pas d'avis, pas de réseaux).
- 9 pages statiques : accueil, namur, grez-doiceau, carte-namur, carte-grez-doiceau, galerie, contact, traiteur, 404. KywFooter, noindex et mention présents sur chaque page (grep).
- Build `pnpm build:site` OK ; sloplint src --render --url : 0 FAIL.

## Reste (phases 2 et 3)
- Nav mobile (popover), états des huit contrôles, jour courant dans les horaires (étape de surface), un reveal CSS, formulaire (états, erreurs).
- REFLEX 44c et 79 (hero 1440 x 900) : le hero touche le pli en capture mais le linter mesure 690 px ; à revérifier au navigateur.
- QA navigateur 375 / 768 / 1440, `jury`/sweep, RAPPORT.md, entrée de `.hallmark/log.json` (`theme.mjs log`), reviews du hero.
- Photos de salle ou façade : absentes chez le client, aucun placeholder posé.

## Décisions et hypothèses
- Macrostructure Index first conservée ; draw (FAQ, Stage, nav search-led) échangé.
- Photos en couleur (écart au thème mono) ; accent-2 = orange des logos.
- Orange = Namur, bleu = Grez-Doiceau, jaune = traiteur.
- Adresse principale Grez-Doiceau dans les données du dossier, mais les deux établissements ont le même poids.
- Lien « Se connecter » abandonné ; formulaire de contact sans envoi.
- Polices Jost et Karla par Google Fonts (lien), pas d'auto-hébergement.
