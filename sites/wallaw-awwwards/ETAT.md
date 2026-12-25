# Wallaw awwwards : état après la phase 3 (24/12/2026)

## Fait
- QA : captures 390 et 1440 des pages Cabinet, Honoraires, Rendez-vous, Mentions, 404 ; premier écran à 8 largeurs ; formulaire sans JS ; audit 0 FAIL ; contrôle métier 0 ALERTE ; build vert.
- Corrections : titre des Mentions, adresse à 320x568, légende du formulaire, marge de la 404, survol de la marque.
- RAPPORT.md écrit (auto-notation 7,2), DESIGN.md complété.

## Reste
- Relecture indépendante ; axe, clavier et survols sur les 4 pages intérieures ; Lighthouse.
- `pnpm index` non lancé (`dist/index.html` partagé) : à faire à la publication. Aucun push.

## Pièges
- Une capture pleine page après défilement montre le lien d'évitement au milieu : artefact.
- Chromium : utiliser `launch()` de `.claude/skills/awwwards/scripts/browser.mjs`.
