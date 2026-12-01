# Révision 1 · Chez Rouge awwwards (ciblée F1/F2)
| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 | corrigé | site.css : `.deux-champs` en `repeat(2, minmax(0,1fr))`, `min-width:0` sur champs | scrollWidth 320/360/390 = largeur ; right max des champs 304/344/374 |
| F2-1 | corrigé | Footer.astro : `<footer class="pied">` devenu `<section aria-label>` | 1 seul `<footer>` par page (mesuré) |
| F2-2 | corrigé | site.css : th du tableau 24 %, taille s, sous 700 px | débordement des th 0,0 à 390 px |
| F2-3 | corrigé | site.css : `.page-tete h1 { font-size: min(var(--t-mega), 26vw) }` | 768 px : h1 right 746 (fenêtre 768) |
| F2-4 | corrigé | reservation.astro : `target="_blank"` ajouté | grep `_blank` dans dist : 1 |
| F2-5 | corrigé | reservation.astro : « à Chez Rouge » | grep dist |
| F2-6 | corrigé | site.css : `.perdu h1` min(mega, 9,5vw) | 1440x900 : boutons bas à 709 px |
| F3-1 | corrigé | carte, histoire, index, reservation : ajouts non prouvés retirés | grep src |
| F3-2 | corrigé | Header.astro : `aria-label` « Chez Rouge, accueil » | source |
| F3-3, F3-4, F3-5 | non traités (finitions hors liste) | | |
Hypothèse : l'axe n'a pas été relancé ; la règle `region` est évitée par `<section aria-label>`.
