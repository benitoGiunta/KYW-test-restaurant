# ETAT · avocats-svs · legacy · phase 1/3 (construction-1), 23/12/2026

## Fait
- AUDIT.md, DESIGN.md, comp.md (2 comps), before sloplint, deal/draw/scaffold (--brand), entrée `.hallmark/log.json`.
- Pages statiques : accueil (hero, matières, avocats, honoraires et aide juridique, contact), mentions, 404. Build OK : `dist/avocats-svs/legacy/`.
- Pied KYW et noindex sur les 3 pages.

## Reste
- Phase 2 : nav mobile et bouton (états), reveal éventuel du trait, revues hero et finition, `sloplint --render`, captures 390 / 1280×800 (44b non vérifié en navigateur).
- Phase 3 : QA, RAPPORT.md, DESIGN.md § Sur-utilisation, og.jpg (absent), contraste et cibles mesurés.
- sloplint statique : 1 FAIL 50 restant (h2 « Règles professionnelles » de mentions, probable faux positif : overflow-wrap déjà posé, à vérifier au rendu à 390 px), 0 REFLEX (NOTE 58 : phrase d'accroche de 14 mots ; WARN 49 : `.btn` porte déjà nowrap).
- Hors de ce site : `pnpm-lock.yaml` modifié par l'installation (à commiter par l'orchestrateur), `pnpm index` non lancé.

## Décisions et hypothèses
- Marque du cabinet conservée (logo, gris, carmin, Lato) ; Figtree ajoutée pour les titres.
- Second numéro « 0841 / 22 26 42 » retiré (préfixe erroné, non confirmé).
- Matières et titre de spécialiste (Me Versailles seul) : annuaire AVOCATS.BE. « Avocate » pour Aurélie Caruso et Manon Willems : hypothèse d'après le prénom.
- Textes par matière : information générale belge, sans engagement du cabinet.
- Honoraires : paragraphe général (déontologie § 5) ; aucun montant, aucun horaire, aucun formulaire.
- Lien carte OpenStreetMap ajouté (recherche d'adresse).
- RGPD : texte minimal (responsable : le cabinet ; pas de formulaire ni de cookies ; Autorité de protection des données).
