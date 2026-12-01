# Révision 1 · Phở Bo legacy

| id | décision | changement | preuve |
|---|---|---|---|
| R1-1 (F1) | corrigé | `page.css` : `overflow-wrap: break-word` (plus `anywhere`), vignette 48 px, nom 1,05 rem, prix en `--text-sm`, gap réduit sous 40 rem | mesure `Range` sur `.index__name` et pastilles `.jump a` à 320, 360, 390, 1024 : 0 mot coupé ; `scrollWidth` = fenêtre |
| R1-2 (F2) | corrigé | `tokens.css`, `Base.astro`, `DESIGN.md` : Ultra remplacé par Alfa Slab One (sous-ensemble vietnamien) | `document.fonts.check` vrai pour « ở » ; capture `.shots-pho-bo-legacy-rev/home-390.png` : « Phở » au même poids |
| R1-3 (F2) | corrigé | `Pied.astro` : `<footer>` devient `<section aria-label="Pied de page du restaurant">` | axe sur l'accueil à 390 et 1024 : 0 violation (ni contentinfo dupliqué ni region) ; 1 seul `<footer>` dans le HTML |
| R1-4 (F2) | corrigé | `Base.astro` : JSON-LD Restaurant (adresse, tél., horaires, cuisines, hasMenu), sans avis ni note | `ld+json` = 1 sur index, carte, 404 |
| R1-5 (F2) | corrigé | `Base.astro` : canonique relative, og:title/description/image/type/locale/site_name, twitter:card ; `noindex` conservé | grep sur `dist/` : canonical et og:image présents |

Hypothèses : Alfa Slab One est plus large qu'Ultra, d'où la réduction de taille dans l'index mobile. Corrections F3 non traitées (hors liste de la passe). Sloplint non relancé faute de réponses restantes sur la page par page ; aucun changement de composition.
Bilan : 5 corrigés, 0 refusé, 0 impossible. Publiable.
