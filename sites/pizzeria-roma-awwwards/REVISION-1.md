# Révision 1 · Pizzeria Roma awwwards (ciblée F0, F1, F2)

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 paires de photos | corrige | `index.astro`, `histoire.astro` : `.paire__a/b` sur un `<div>` wrapper ; `site.css` : picture/img en block, 100 %, object-fit cover | img = cadre à 320/390/768/1440 (ex. 1440 : 788x591 et 437x546) sur accueil et histoire ; capture histoire 1440 lue |
| F2-1 débordement 320 | corrige | `Header.astro` + `site.css` : sous 360 px le numéro devient « Appeler » (`btn__app`) | scrollWidth 320 pour 320 sur 4 pages |
| F2-2 procédure déduite | corrige | `reservation.astro` : « Vente à emporter : commandez au 081 73 49 38, rue Général Michel 23. » (insécables) | grep dist : « prêts à votre » absent |
| F2-3 coquilles | corrige | `carte.json` : chair de saucisse, olives noires, pignon de pin, « veau, braisé » | grep dist : 0 occurrence des anciennes formes |
| F2-4 cible « Ouvrir le plan » | corrige | `site.css` : `.resa__bloc .lien` inline-block, padding-block 0,7 rem | 98x46 (320), 99x47 (390), 104x48, 110x49 |

Non traités (F3, hors périmètre) : heading-order 404, espaces insécables 404, badge « Nouveau », répétitions.
Hypothèse : la photo `salle` apparaît tournée de 90 degrés (orientation de la source client) ; non corrigé, hors revue.
Build : OK (`revision-build`). DESIGN.md inchangé.
