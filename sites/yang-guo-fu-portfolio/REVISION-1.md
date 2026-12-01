# Révision 1 · yang-guo-fu · portfolio (passe 1, révision ciblée F0/F1/F2)

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 horaires jeudi hors écran | corrigé | `src/styles/base.css` : `repeat(4, minmax(0,1fr))`, 2 colonnes sous 1280 px, `container-type` sur la carte et heures en `min(var(--t-xl), 8.2cqi)` sans retour à la ligne | Playwright à 1024/1280/1440/1536/1920, accueil et `/venir/` : 0 carte hors fenêtre, 0 texte plus large que sa carte ; capture `/venir/` 1280 : jeudi entier |
| F1-2 4e étape coupée | corrigé | `base.css` : `minmax(0,1fr)`, 2 colonnes sous 1600 px, titre `min(var(--t-l), 7.4cqi)` | mesure `right` de chaque `li` (accueil, `/carte/`) aux 5 largeurs : 0 débordement |
| F1-3 prix « ,49 € » | corrigé | `src/motion/drivers.ts` : tween des caractères placée à 0,3 (au lieu de la fin), durée 0,5, stagger 0,04 | `innerText` = « 3,49 € » à 5 positions de scroll à 1440 et 390 px ; opacités 1 dès 25 % de la scène (0,49 / 0,21 à 5 %, animation en cours) |
| F2-1 contraste sous-titre pile | corrigé | `base.css` : `.empile__liste small` en crème sur vert #187a42 | calcul WCAG : 4,65:1 (était 4,29) |
| F2-2 contraste crème sur vert | corrigé | `src/styles/tokens.css` : `--vert` #1f8a4c vers #187a42 | calcul WCAG crème sur vert : 4,65:1 (était 3,78) ; .zh et .lead concernés |
| F2-3 aria-prohibited-attr | corrigé | `src/engine/reveal.ts` et `drivers.ts` : SplitText `aria: 'none'` | 0 élément `[data-split][aria-label]` ni `[data-empile-prix][aria-label]` dans le DOM chargé |
| F2-4 double contentinfo | corrigé | `src/components/Footer.astro` : `<footer>` en `<section aria-label>` | 1 seul `footer`/contentinfo par page (celui de kyw-footer) |
| F2-5 loader mobile | corrigé partiellement | `src/engine/loader.ts` : sous 768 px MIN 0,4 s, MAX 1,4 s, sortie en fondu 0,25 s | `is-loaded` à 1,19 s sans limitation réseau/CPU ; la mesure CDP x4 + 1,6 Mbit/s n'a pas été relancée : le gain mobile reste à confirmer en revue |
| F2-6 « végé » | corrigé | `src/data/site.ts` : badge `vegan` (type et 2 bouillons) | grep `végé` dans `src` : 0 |

Hypothèse : le vert est assombri partout (token) pour garder dents, loader et aplats cohérents ; DESIGN.md non modifié (même palette, teinte plus profonde). Non traités (hors liste) : F3-1 à F3-4. Axe complet non relancé (hors périmètre) : contrastes vérifiés par calcul. Rebuild : `scripts/q.sh revision-build pnpm build:site` OK.
