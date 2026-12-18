# Révision 1 · Lunch Garden portfolio (réponse à REVUE-1.md)
Hypothèses : aucun F0 ; F3 non traités (hors périmètre ciblé). Vérité = donnees.json (jours de fête : 24 et 31/12 8h30-15h30, 25/12 fermé, 01/01 11h-20h).

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 | corrigé | `Marquee.astro` (table `data-fetes` jour-mois), `src/motion/setup.ts` (fête prioritaire sur le jour de semaine, aussi dans la recherche du prochain service) | `page.clock`, Europe/Brussels : 25/12 12:00 « Fermé, prochain service samedi 08:30 » ; 24/12 16:00 « Fermé… samedi » ; 31/12 15:00 « Ouvert jusqu'à 15:30 » ; 01/01 10:00 « Fermé, ouverture à 11:00 » ; 23/12 « Ouvert jusqu'à 21:30 » |
| F2-1 | corrigé | `site.ts` (histoire : « dimanches compris (horaires réduits ou fermeture certains jours de fête, voir plus bas) »), bandeau « Ouvert tous les jours, de 8h30 à 21h30 » | grep dist : plus de « jours fériés compris » |
| F2-2 | corrigé | `site.ts` : phrase « Depuis, le principe… » supprimée ; « (source : Wikipédia, à confirmer) » ajouté aux dates 1966/1993 | grep dist |
| F2-3 | corrigé | `index.astro` : étoiles retirées des avis d'exemple (étiquette « Exemple d'avis » gardée) | 0 `.carte-avis__etoiles` mesuré |
| F2-4 | corrigé | `site.ts` : gloses « Dinsdag Deal (le deal du mardi) », « Voordeelmenu (formule menu) », « Kids Avonden (soirées kids) », « Pannenkoeken (crêpes) », « Verwenontbijt (petit-déjeuner gourmand) avec bulles » | build OK |
| F2-5 | corrigé (partiel) | `base.css` mobile : padding et corps réduits ; « Venir » non ajouté à la pilule (bouton d'en-tête conservé) | 390 et 360 px : scrollWidth nav = clientWidth (324), dernier lien à droite 353/338 px, scrollWidth page = fenêtre |
| F2-6 | corrigé | `Marquee.astro` : `role="status"` + aria-label | role mesuré ; axe complet non relancé |
| F2-7 | corrigé | image hero accueil : variante 800 px (`equipe-accueil-800.webp`, 42 Ko) + `srcset`/`sizes` ; le loader est déjà masqué en mobile, la cause était l'image LCP de 101 Ko | CDP CPU ×4 + 4G, 2 passes : LCP 2744/2752 ms → 1544/1516 ms |

Compte : 8 corrigés, 0 refusé, 0 impossible. DESIGN.md inchangé. Build via scripts/q.sh : OK (7 pages).
