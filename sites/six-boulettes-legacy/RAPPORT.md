# 6Boulettes · variante legacy · 2026-12-01

## QA (phase 3, test)
- Source : QA-build.md (captures et audit de l'agent « captures ») ; corrections ciblées ici, build final OK (`dist/six-boulettes/legacy/`), `pnpm index` passé.
- Corrigé : titre de `/carte/` ramené de 75 à 55 caractères (WARN audit). Vérifié dans le HTML construit.
- Vérifié, pas un défaut : tuiles « Fish Bowl / Sea Bowl » vides sur la planche mobile = images lazy non chargées au moment de la capture ; contrôle ciblé à 375 px après défilement : 0 image cassée, les deux photos s'affichent.
- Faux positifs d'audit : robots.txt et sitemap existent dans le build (`dist/six-boulettes/legacy/robots.txt`, sitemap Astro) ; l'audit les cherche à la racine de `dist/`. « Skip link en premier : non » : le lien est le premier élément du body dans Base.astro ; mesure non retouchée.
- Non corrigé (hors périmètre, composant partagé `packages/kyw-footer`) : 404, contraste 4,36:1 (besoin 4,5:1) sur `.kyw-footer__note` et cible « la page d'accueil » 128x20 dans le pied. À traiter dans le composant commun.
- Non corrigé : phrase d'horaires répétée 5x sur l'accueil (WARN) ; polices .ttf (127 Ko au total, conversion woff2 facultative).
- noindex et `kyw-signature` présents sur les 3 pages.
- Non fait ici : sweep sloplint `--render`, finish review, journal `.hallmark/log.json` (budget test de 40 réponses, phase QA seulement).

## Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Crédit photos | pied de page | « site 6boulettes.be, rendu probablement retouché ou généré (à confirmer) » | confirmation du restaurateur |
| Formulaire de commande | absent | aucun (tel, SMS, WhatsApp) | rien, l'original n'en a pas |
| Mention illustrative | pied | « Maquette KYW, certaines données sont illustratives » | conservée |
