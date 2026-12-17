# Révision 1 · Sushi World Namur · awwwards
Corrigés 12 · refusés 1 · impossibles 0. Publiable : oui (à confirmer par la revue suivante).

| id | décision | changement | preuve |
|---|---|---|---|
| T-faux-1 roll coupé en huit | corrige | `index.astro` : « 8 pièces par roll, dès 5,00 € » (maki concombre 8 pièces à 5,00 € dans donnees.json, cohérent avec la catégorie), texte « rolls classiques en huit, Amazing Rolls en douze », noms réels | grep dist |
| T-faux-2 phrase tronquée | corrige | `histoire.astro` : « du soja à 0,80 € au Menu 5 Party à 124,90 € » | grep dist |
| T-invente terrasse/salle | corrige | `index.astro` : « Installez-vous rue de la Monnaie, ou emportez… » | grep : plus de « terrasse » dans le texte (reste l'alt de la photo, visible sur l'image) |
| e-mail d'enseigne | corrige | `reservation.astro` : « Écrire à l'enseigne » | grep dist |
| texte de service | corrige | phrase retirée (`reservation.astro`) | grep dist |
| aria-prohibited-attr | corrige | `engine/reveal.ts` : `aria: 'none'` pour les `<p>` | axe : 0 violation, 10 pages |
| contentinfo dupliqué | corrige | `Footer.astro` : `<section aria-label>` | axe : 0 violation (region incluse) |
| rail focusable | corrige | `index.astro` : tabindex 0, role region, aria-label | axe 390 px : 0 |
| cible logo 176x15 | corrige | `site.css` sous 40 rem : min-height 44 px | mesure : 176x44 |
| mot de pied coupé | corrige | `site.css` : 11,2vw sous 40 rem | scrollWidth = clientWidth (358) |
| histoire : tuiles et double CTA | corrige | tuile 286 et premier bloc CTA retirés, 2 tuiles, mention « pas de ce restaurant » | build, axe |
| 404 message | corrige | « Page introuvable. … hors du rayon de 15 km de livraison » + marges mobile (F3) | build |
| hover « Tout voir » | refuse | `.lien:hover` épaissit déjà le soulignement (3 px, `site.css:218`) ; changement mesuré par le QA = couleur seule car `hover` non émulé sur tactile | lecture CSS |

Phrase répétée « Croquez la vie… » : conservée (accroche d'enseigne, tolérée par la revue). Vérifs : 5 pages x 1440 et 390 px, axe hors contraste : 0, débordement 0.
