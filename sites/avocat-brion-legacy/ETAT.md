# ETAT · avocat-brion-legacy · phase 3/3 terminée (2026-12-24)

## Fait
- Phases 1 et 2 : AUDIT.md, DESIGN.md, comp.md, 10 pages, menu mobile, formulaire, registre.
- Phase 3 : sloplint sur 9 routes (0 FAIL, 0 REFLEX, gate 77 levée), corrections (h2 déontologie, fiches mobiles), RAPPORT.md, checklist, build et `pnpm index`.

## Reste
- Rien pour la construction. preflight.json, compare.html et jury non produits (voir RAPPORT.md).

## Pièges
- `page.css` est chargé par `<style is:global>@import` dans `Base.astro` (sloplint ne suit pas l'import JS).
- Servir `dist/` : `node .claude/skills/jury/scripts/serve.mjs dist --port <libre>`.
- Hero review faite en auto-notation (`self`), pas d'outil Agent.

## Décisions et hypothèses
- Adresse : BCE (Chaussée de Charleroi 63/002), l'ancienne du site n'est pas affichée. À confirmer auprès du cabinet (hors site).
- « Spécialiste / Spécialités » retirés (titre non prouvé) : « domaines de prédilection », « Compétences ».
- Aucun horaire, honoraire, aide juridique, portrait, avis : non publiés ou écartés.
- Déontologie : extraits du texte du site ; lien PDF 2018 périmé remplacé par avocats.be.
- Phrase famille du client gardée mot pour mot (« Juges aux affaires familiales », terme français : à signaler au cabinet). « leur besoin spécifiques » corrigé.
- Licence de la photo de la Meuse inconnue : à vérifier avant mise en ligne réelle.
