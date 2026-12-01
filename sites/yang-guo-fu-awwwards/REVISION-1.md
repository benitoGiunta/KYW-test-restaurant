# Révision 1 · Yang Guo Fu awwwards (ciblée F0, F1, F2)

| id | décision | changement | vérification |
|---|---|---|---|
| F1-1 en-tête transparent | corrige | `site.css` `.entete` : fond plein `var(--c-bg)` + filet bas | capture `.shots-yang-guo-fu-awwwards-rev/prix-1440.png` : nav lisible au-dessus de la bande crème, texte non recouvert ; hauteur 83 px (1440) / 71 px (390) |
| F2-1 aria-prohibited-attr | corrige | `engine/reveal.ts` : `aria: 'none'` dans `SplitText.create` | axe : 0 violation sur 4 pages x 1440/390 |
| F2-2 deux contentinfo | corrige | `Pied.astro` : `<footer>` en `<section aria-label>` ; `kyw-footer` intact | 1 seul `<footer>` par page, axe 0 violation (pas de `region`) |
| F2-3 carrousel au clavier | corrige | `index.astro` : `tabindex="0"` + `aria-label` sur `.mur__grille`, focus visible (`site.css`) | axe à 390 px : 0 violation |
| F2-4 photos agrandies | corrige partiellement | `index.astro` : `sizes` réaliste (50vw) ; étapes 3 et 4 (sources 645 px) cadre limité à 560 px (`.geste__photo--petit`) | build OK ; non remesuré pixel par pixel, sources 645 px à leur limite |
| F2-5 glose non sourcée | corrige | `a-propos.astro` : « plat de rue chinois originaire du Sichuan » | grep dist : 0 « engourdissant » |
| F3-1 (bonus) | corrige | `index.astro` : « Paiement : Visa, Mastercard, ... » | grep dist |

Refusés : 0. Impossibles : 0. F3-2 à F3-4 non traités (hors périmètre). DESIGN.md inchangé (l'en-tête passe d'un dégradé à un aplat, même palette).
Hypothèse : F2-4 jugé résolu par la limitation d'échelle, sans régénérer les sources. Site estimé publiable.
