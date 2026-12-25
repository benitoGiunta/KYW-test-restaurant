# Révision 2 · Cabinet d’avocats STUBLA · portfolio (25/12/2026)

Traite `REVUE-2.md` : F0 aucun, F1 deux, F2 aucun. 2 corrigés, 0 refusé, 0 impossible.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 définition de l’urgence | corrigé | « notamment les prestations après 19 heures, le week-end ou nécessitant une disponibilité immédiate » (`src/pages/honoraires.astro`) | comparé à `conditions-genarales.txt` § 6.3 ; phrase lue dans `dist/` |
| F1-2 provisions abrégées | corrigé | débours « si l’avocat en fait l’avance » ; demandes quand les sommes sont « épuisées ou viennent à épuisement » (`src/pages/honoraires.astro`, `data/avocats/stubla/donnees.json` `honoraires.provision`, source § 6.7, 25/12/2026) | comparé à § 6.7 ; phrase lue dans `dist/` ; capture 390 |

Vérifications : build vert (19 pages) ; contrôle métier relancé, seule ALERTE « préférentiel », déjà jugée justifiée en
revue ; `/honoraires/` à 320, 390 et 1440 : 0 débordement, 0 erreur de page. Image OG inchangée (aucun texte du premier
écran modifié). Les F3 sont hors liste.

À savoir : le build a repris une modification non commitée de `packages/kyw-footer/kyw-footer.css` (autre session : corps
du pied porté à 1,0625rem). Rendu inchangé, le site surchargeait déjà cette taille. Le paquet n’a pas été touché.

Site jugé publiable.
