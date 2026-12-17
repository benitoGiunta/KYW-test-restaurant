# Révision 1 · casa-mia-vedrin · legacy
Passe ciblée : F2 seulement (aucun F0/F1). F3 non traités (hors périmètre ; F3-6 inhérent à une carte de 150 lignes). Build OK.

| id | décision | changement | preuve |
|---|---|---|---|
| F2-1 CLS | corrigé | Polices Sofia Sans Extra Condensed 200/400 et Barlow 300/400 en woff2 locales (`public/fonts/`, copiées de brasserie-francois-legacy, mêmes graisses), `@font-face` `font-display:swap` + préchargement, repli `size-adjust` ("Sofia repli", "Barlow repli") ; Google Fonts retiré (`Base.astro`, `tokens.css`) | CLS mesuré 0 à 1440 et 390 (PerformanceObserver, sans throttling : la mesure 4G lente n'a pas été refaite) ; 0 occurrence `googleapis` dans dist |
| F2-2 contentinfo | corrigé | `<footer class="foot">` devenu `<section class="foot" aria-label="Coordonnées et liens">` (`Footer.astro`) ; paquet kyw-footer intact | axe 0 violation sur index et 404.html à 1440 et 390 ; 1 seul `<footer>` |
| F2-3 h4 | corrigé | 150 plats en `<p class="row__nom">` (`Carte.astro`, `page.css`) ; `h4` gardé pour les 7 sous-groupes | axe sans `heading-order` ; 150 `.row__nom`, 7 h4 |

Sloplint (atmospheric, URL) : 1 FAIL, 2 REFLEX inchangés (inhérents à la carte). scrollWidth = largeur de fenêtre aux deux tailles. DESIGN.md inchangé.
