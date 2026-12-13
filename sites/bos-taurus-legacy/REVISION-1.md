# Révision legacy · Bos Taurus · passe 1

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `page.css` : `.kilo__puits { container-type: inline-size }`, `.kilo__chiffre { font-size: clamp(2rem, 16cqi, 9rem) }`, règle mobile en `vw` supprimée | texte visible (nœud texte seul) contre bord intérieur du puits : 390 327/350, 768 669/720, 1024 481/509, 1280 619/659, 1440 705/752, 1920 945/992 : 0 débordement |
| F2-1 | corrigé | `Nav.astro` : `aria-label` retiré du bouton Menu | `aria-label` null dans le DOM à 390 px ; axe-core complet à 390 px : 0 violation |
| F2-2 | corrigé | `site.ts` (`note` sur le groupe « Plats »), `index.astro`, `page.css` (`.groupe__note`) | `grep -c crudités dist/.../index.html` = 1 ; phrase issue de `carte-1.txt` |
| F2-3 | corrigé | `page.css` : `body[data-page="404"]` en flex colonne, `main` flex 1 | `404.html` : bas du pied de page = hauteur de fenêtre à 1440x900 (900/900) et 1920x1080 (1080/1080) |
| F3-1 | corrigé (bonus) | `Base.astro` : `txt()` produit des espaces insécables | grep `u00a0h` dans le script |
| F3-2 | corrigé (bonus) | `site.ts` : « maturé » | grep |
| F3-3, F3-4 | non traités (hors liste F0-F2) | | |

Hypothèse : correction du chiffre par `cqi` plutôt que `vw` (leçon de débordements). Sloplint et QA complète non relancés (révision ciblée). Pas de changement de DESIGN.md.
Piège : un `Range` sur tout le `<p>` inclut les spans visually-hidden et fausse la mesure (faux « DEBORDE ») ; mesurer le nœud texte visible seul.
