# Révision 1 · Le Méchoui (legacy) · F2 seulement
Corrigés 5 / refusés 0 / impossibles 0 (F3 : 3 traités, F3-3 laissé volontairement, F3-4 hors maquette). Build OK (`mechoui-rev1-build3`).

| id | décision | changé | preuve |
|---|---|---|---|
| F2-1 | corrige | `components/Pied.astro` : `<footer>` remplacé par `<section class="pied" aria-label="Coordonnées du restaurant">` (leçon : un `<div>` ferait apparaître `region`) | axe (landmark-no-duplicate-contentinfo, region, landmark-unique) : 0 violation sur 5 pages × 1440/390 ; `footer` = 1 par page |
| F2-2 | corrige | `layouts/Base.astro` : JSON-LD `Restaurant` sur l'accueil seulement (nom, url, tél., adresse, geo, servesCuisine « Marocaine », pas d'openingHours) | 1 `ld+json` sur l'accueil, 0 ailleurs, JSON parsé sans erreur |
| F2-3 | corrige | `Base.astro` : og:title/description/type/locale fr_BE/url + `twitter:card` summary ; pas d'og:image (photo de remplacement) | grep `dist/` : présents sur accueil et contact |
| F2-4 | corrige (option bandeau) | `pages/index.astro` : titre « Marocain, 100 % halal… » et phrase Takeaway supprimés ; `page.css` : photo en bandeau pleine largeur 12:5 (16:10 sous 40 rem), légende « à remplacer » conservée. Hypothèse : pas de recherche de photo libre (pas de source vérifiable hors réseau) | grep « Commande et livraison » = 0 ; capture ciblée : bandeau 1312×547 à 1440, 358×224 à 390 ; sloplint REFLEX 77 résolu |
| F2-5 | corrige | `page.css` : `.pied a, .lien, .faits a { display:inline-block; min-height:24px; padding-block: var(--space-2xs) }` | `getBoundingClientRect` : 0 lien visible < 24 px (accueil, contact, avis ; 1440 et 390), scrollWidth = fenêtre |
| F3-1 | corrige | `contact.astro` : lead « Commandez en ligne ou appelez-nous. » | lecture source |
| F3-2 | corrige | `site.ts` + `avis.astro` : « 752 avis de clients Takeaway.com ayant commandé » | grep source |
| F3-3 / F3-4 | non traité | choix client / donnée client | ; |

Sloplint (modern-minimal, accueil) : 0 REFLEX ; reste `FAIL 34` faux positif du mode `--url` seul (`overflow-x: clip` présent sur html, body dans base.css et page.css). DESIGN.md inchangé (le bandeau reste dans le concept).
