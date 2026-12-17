# Révision 1 · Le Myconos legacy (17/12/2026)
Révision ciblée : F0 (aucun), F1, F2. Build final : `scripts/q.sh revision-build pnpm build:site` OK (6 pages).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1-01 | corrigé | JSON-LD `Restaurant` (adresse, tél., `servesCuisine`, geo du dossier, 14 `OpeningHoursSpecification` calculées depuis `horaires`, sans note) : `src/layouts/Base.astro` | `grep -c ld+json` = 1 sur les 5 pages du dist |
| R1-02 | corrigé | pied du site en `<section aria-label>` (`Footer.astro`), avis en `<figure>/<figcaption>` (`index.astro`, `page.css`) | axe complet 0 violation sur 6 pages × 1440 et 390 ; 1 seul `<footer>` par page |
| R1-03 | corrigé | « Plats à emporter. » ; ligne « Photos : site d’origine » retirée du pied ; provenance notée dans `RAPPORT.md` | grep « vitrine » et « Photos : site » = 0 |
| R1-04 | corrigé | `carte.json` : l’orge, l’avoine, « coque : », « mollusques : », « etc.) » | grep dans le dist |
| R1-05 | corrigé | page Presse : chapo + 3 citations de Takis + lien vers l’article d’origine, signature « Samuel Husquin » (`presse.astro`, `page.css`) | build, axe 0 |
| R1-06 | corrigé | `og:image` (+ taille), `canonical` absolu (`Base.astro`) ; `og:locale`, titre, description déjà présents | grep : og:image = 1, canonical = 1 par page |
| R1-07 | corrigé | encre, encre-2 et muted passés du brun au bleu marine (hue 255, `tokens.css`) : bandeau avis, pied, hero, titres ; rouge réservé au CTA | capture hero 1440, axe 0 `color-contrast` |
| R1-08 | corrigé partiellement | dès 70 rem, la photo du hero occupe la moitié droite (max 1000 px) sur fond marine : 800 px natifs n’y sont plus étirés au-delà de ~1,25× à 1440 ; photo plus grande à demander au client (non disponible) | capture hero 1440 : image nette |
| R1-09 | corrigé partiellement | page Plan : photo de la ruelle piétonne + légende sous l’adresse (`plan.astro`) ; carte statique non produite (pas de source) ; page et menu conservés | capture plan 1440 |
| R1-10 | refusé | composant `packages/kyw-footer` hors périmètre, défaut non reproduit (axe 0 `color-contrast`, 12 cas) | axe |

Corrigés 8 + 2 partiels · refusés 1 · impossibles 0. F3 non traités (hors consigne). 0 erreur console, `scrollWidth` = largeur à 1440 et 390. Hypothèse : pas de sloplint relancé (révision ciblée). Publiable : oui.
