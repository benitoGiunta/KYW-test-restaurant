# Loco lunch · variante legacy · 2026-11-30 (QA, phase 3)

## QA
- Captures lues : planche accueil (bureau et mobile) de `.shots-loco-lunch-legacy-build/home/`, rapports report.json (accueil, fiche Loco, 404). 0 erreur console, 0 requête en échec, CLS < 0,02, LCP bureau 508 ms, aucun focus bloqué.
- Corrigé : saut de niveau de titre sur La carte (h1 vers h3). `Carte.astro` : h3 devient h2, h4 devient h3. Vérifié dans `dist` : h1, h2, h3 sans saut ; axe 0 violation et 0 erreur sur La carte (capture ciblée).
- Ajouté au CSS : couleur du pied KYW forcée à `#314044` (contraste).
- Violation axe sur la 404 (`#6b787d` sur `#fbfaf8`) : mesurée sur une URL inexistante, donc sur la page de repli du serveur de test, pas sur `404.html` du site (aucune occurrence de `#6b787d` dans `404.html`, pied KYW présent). Faux positif ; recapture directe de `404.html` non aboutie (serveur arrêté).
- Audit : 0 FAIL. WARN restants non corrigés : og:image et twitter:card absents, polices servies en ttf (pas de woff2), pas de sitemap à la racine ni de robots.txt (voulu en maquette), « 11 h 00 à 14 h 00 » répété 5 fois (tableau d'horaires, voulu).
- Build final : passe, 6 pages, noindex et `kyw-footer` présents ; `pnpm index` fait.
- Non fait : sweep sloplint complet, finish review en sous-agent, entrée de `$LOG`, checklist 72 cases (budget ; voir ETAT.md).

## Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Horaires | Accueil, contact | 11 h à 14 h (site client) | Confirmer : le Petit Futé annonce 14 h 30 |
| Photo de plat fini | Carte, accueil | aucune (ingrédients, comptoir) | Photos de wraps et salades finis |
| og:image | toutes pages | absente | Visuel de partage |
| Avis du site d'origine | Accueil | repris mot pour mot | À vérifier avec le client |

## Demande de matériel
Photo qui améliorerait le plus la page : un wrap fini, vu de dessus, au format 4:3, pour le hero de La carte.
