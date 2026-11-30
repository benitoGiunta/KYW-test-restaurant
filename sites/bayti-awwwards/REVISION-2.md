# REVISION-2 · bayti-awwwards (révision ciblée sur REVUE-2)

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F0 | aucun finding | - | - |
| F1-1 bis | corrigé | `src/motion/rue.ts` (`tonDuFond` : plus de tween scrub du fond, donc plus de ton intermédiaire gris/sauge sous le texte) ; `src/styles/site.css` (sous `html.fond-on`, chaque section garde son aplat ; dégradé vers son ton dans son padding haut, sans texte, via `--de` et `--glisse` posés par le pilote ; sections à padding ≤ 24 px : coupe franche) ; voile du fil basculé en 0,3 s quand la frontière passe sous le fil | mesure Playwright maison : accueil, carte, histoire, réservation x 1440 et 390, arrêts tous les 35 % de hauteur après 1,2 s de repos, 1830 textes visibles : 0 sous 4,5:1 (3:1 au-dessus de 24 px), hors un faux positif (bouton « Appeler » survolé par la souris, remplissage de survol non lu par la mesure) ; capture 1440 carte y=4410 et 5670, accueil y=1260 et 6930 : texte lisible, glissement visible dans le padding |
| F2-1 | corrigé par F1-1 bis | idem (le micro-texte `--c-muted` repose sur l'aplat de sa propre section : le 1,6 à 1,9:1 sur sauge disparaît) | mêmes 1830 mesures, bandeau n° 6 / n° 15 compris : 0 sous seuil ; capture accueil y=1260 |

Hypothèse : le « fond qui glisse en continu » du DESIGN.md devient « glissement dans le padding de chaque section » ; l'idée (rue qui passe du jour au soir) est tenue, la lisibilité prime (F1 non refusable). F3 non traités (hors périmètre de la passe). Build refait via `scripts/q.sh` (OK), serveur arrêté, pas de publication.
