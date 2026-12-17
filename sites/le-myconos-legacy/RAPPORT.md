# RAPPORT QA · le-myconos legacy (construction 3, 17/12/2026)

## QA
- Build : `scripts/q.sh build pnpm build:site sites/le-myconos-legacy` passe (6 pages) ; `pnpm index` passe.
- Six HTML de `dist/le-myconos/legacy/` : noindex présent, `kyw-signature` présent, 0 tiret cadratin.
- QA-build (agent captures) : 0 erreur console, 0 requête en échec, 0 débordement horizontal, 0 violation axe sur accueil et carte, audit 0 FAIL.
- Faux positif écarté : contraste du pied KYW sur la « 404 » (#6b787d, 4,36:1). Cette couleur n'existe ni dans `packages/kyw-footer` (note en #55646a) ni dans `dist/` : la capture visait la 404 du serveur de test, pas celle du site.
- Corrigé : cibles tactiles du numéro de téléphone dans le texte (118x22, 101x20) : `display: inline-block; padding-block: .2em` dans `page.css`. Vérifié par capture ciblée de `/menu/` à 1440 (rendu propre, interligne intact).
- Non refait (sobriété, lenteur de shoot.mjs en sandbox) : sloplint `--render` complet, finish review par sous-agent (pas d'outil Agent), jury. Preuves de la phase 2 (1280 et 375, menu popover, reduced-motion) conservées.
- Pages `les-allergenes`, `plan`, `presse` non capturées par l'agent captures ; l'audit les a parcourues (0 FAIL).
- WARN restants : fonts 376 KB sur `/plan/` ; CLS menu 0,064 desktop (sous le seuil 0,1).

## Placeholders et matériel
- Photo de façade 800 px : floue à 1920, demander un fichier plus grand au client (slot hero).
- Fermetures de fin d'année : texte à retirer après le 1er janvier 2027.
- Données illustratives : couvertes par la mention « Maquette KYW » du pied.
- Entrée finale du journal `.hallmark/log.json` non réécrite (mode figé, journal partagé non touché) ; nav `banner` inscrite en phase 2.
- Photos des pages : site d’origine du restaurant (mention retirée du pied de page le 17/12, R1-03).
