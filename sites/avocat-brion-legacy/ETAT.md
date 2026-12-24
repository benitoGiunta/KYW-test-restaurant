# ETAT · avocat-brion-legacy · phase 2/3 terminée (2026-12-24)

## Fait
- Phase 1 : AUDIT.md, DESIGN.md, comp.md, 10 pages, `.hallmark/log.json`.
- Phase 2 : menu Popover sous 72rem (sans script), en-tête mobile avec téléphone et adresse, états des boutons, formulaire (`data-endpoint=""`, validation, « Rien n'a été envoyé », lien messagerie préparé ; sans script : `mailto:` d'origine), registre signature (tête datée, survol, restack mobile), rendez-vous en deux colonnes, titre du hero calé sur c1, reduced motion global.
- Vérifié : build OK ; sloplint src + rendu accueil 0 FAIL, 0 REFLEX, 4 WARN (49, faux positif : `nowrap` porté par `.btn`), 1 NOTE (58) ; 320 à 1920 sans débordement ; aucune erreur console ; grep déontologie vide ; noindex et mention sur 10/10.

## Reste
- Phase 3 : sloplint sur les autres routes, RAPPORT.md, preflight.json, captures complètes (agent « captures »), `pnpm index`.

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
