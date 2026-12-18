# Révision 1 · Le D'Arville · awwwards
Révision ciblée (F0, F1, F2). 0 F0 dans la revue.

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 | corrige | `site.css` : sous 900 px, `.equipe li` en une colonne ; `Julien Bouillé` retiré (voir F2-2) | mesure à 390 px : spans 332 px (nom et rôle lisibles) ; 768 et 360 non remesurés, une colonne s'applique sous 900 px |
| F1-2 | corrige | `site.css` : `.fig picture { display: block; height: 100% }`, `img` en block | mesure `.fig` contre `img` (écart > 1,5 px) sur accueil et histoire, 1440 et 390 px : 0 écart. Carte non remesurée (même CSS) |
| F1-3 | corrige | `reservation.astro` : « Par téléphone : » | grep `dist` : 0 « du jeudi au dimanche » |
| F2-1 | corrige | `Photo.astro` qualité 55 (70 pour le hero) ; `index.astro` murs de terrasse en largeurs 480/800 | image 800 px de l'étang : 88 Ko WebP (118 Ko AVIF) contre 452-523 Ko ; le `src` de repli (367 Ko) n'est pas chargé par les navigateurs modernes (srcset). LCP non remesuré |
| F2-2 | corrige | `site.ts` : Julien Bouillé retiré de l'équipe (source secondaire non confirmée) | grep `dist` histoire : 0 « Julien » |
| F2-3 | refuse | Le dossier donne ces dates ; le chapô de la carte porte déjà « carte relevée en décembre 2026 ». Aucune date ajoutée | à mettre à jour après le 20/12 |

Hypothèse : retirer Julien Bouillé plutôt que garder « Chef pâtissier » sans mention, la source étant secondaire.
Rebuild : `scripts/q.sh` build OK (5 pages). F3 non traités (hors périmètre).
