# REVISION-1 — toque-chez-vous · awwwards

Aucun F0. Hypothèse : « F2 » = F2-1 à F2-5.

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `src/pages/reservation.astro` : `salle.name` retiré de la ligne Adresse | grep `dist/reservation` : 0 occurrence de « La Salle sur Demande<br » |
| F1-2 | corrigé | `src/pages/index.astro` : `tabindex="0" role="region" aria-label` sur `.wall__strip` ; focus visible (`base.css`) | mesure 390 px : tabIndex 0, role region, scrollWidth page 390 |
| F2-1 | corrigé | `src/layouts/Base.astro` : « La salle de Spontin accueille jusqu’à 40 personnes. » | grep `dist/index.html` |
| F2-2 | corrigé | `src/data/donnees.json` l.88 et l.111 : renvoi PDF retiré (l.111 finit sur « et d’autres plats selon le devis ») | grep `dist/carte` : 0 « suite dans le PDF » |
| F2-3 | corrigé | `Base.astro` : `<footer class="foot">` devient `<section aria-label="Coordonnées">` (leçon : pas de `div`, sinon axe `region`) | 1 seul `<footer>` (KYW) mesuré |
| F2-4 | corrigé | `em` retiré des h1/h2 de histoire, carte, reservation, 404 et du h2 d’accueil ; gardé dans le h1 d’accueil | grep h1 carte : « Les menus » |
| F2-5 | corrigé | `base.css` : texte courant histoire 18 px (mesuré à 1440), sections parcours/valeurs resserrées | mesure `getComputedStyle` = 18px |

Non vérifié : capture visuelle de /histoire/ (mesure chiffrée seulement), axe complet (revue suivante).
Corrigés 7 · refusés 0 · impossibles 0. DESIGN.md inchangé.
