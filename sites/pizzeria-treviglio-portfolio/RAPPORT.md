# RAPPORT pizzeria-treviglio · portfolio (QA, 17/12/2026)

## QA
- Source : QA-build.md (shoot + audit par l'agent captures) : 0 erreur console, 0 requête en échec, axe 0 violation sur accueil et carte, 0 FAIL audit (15 WARN), LCP mobile ~1 s, CLS ~0, 0 débordement.
- Défaut relevé : contraste `.kyw-footer__note` sur la 404 (4,36:1). Corrigé par surcharge `#55616a` dans `src/styles/base.css` (le paquet kyw-footer porte déjà #55646a au build courant ; la capture datait d'avant). Rebuild OK.
- Planche mobile : section « Les signatures » semblait tronquée ; capture ciblée 390 px après rebuild : texte complet, aucun débordement (scrollWidth 390 ; seul l'image de la levée dépasse, voulu et masqué). Pas de correctif nécessaire.
- Faux positifs ignorés : skipLinkFirst, WARN sitemap, 404 brute de serve.
- Limite connue : levée en 1440 molle (source photo 300 px), non corrigeable sans nouvelles photos.

## Placeholders
Aucun élément marqué `placeholder: true` dans les données affichées ; le composant Fiche porte le drapeau « illustratif » si besoin (non utilisé). Avis affiché : citation d'un client issue du site actuel (source indiquée).

## Points ouverts
- `pnpm index` et `gabarits/UTILISATION.md` non faits (index partagé, gabarits interdits).
- Pas de leçon structurelle nouvelle.
