# Révision 1 · Heger Association awwwards

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | deux accroches retirées des situations (`src/data/site.ts`) | 0 occurrence dans `dist/` |
| F0-2 | corrigé | consigne d'urgence supprimée (`rendez-vous.astro`) | 0 occurrence dans `dist/` |
| F1-1 | corrigé | « héritage » (Famille, A) et « factures impayées » (Obligations, A) ajoutées, phrases de `site-actuel/textes/` | présentes dans `dist/`, 22 cases |
| F1-2 | corrigé | relevé collant dès la première case (`site.css`), matières reprises dans l'objet du formulaire par sessionStorage, rien n'est envoyé (`constat.ts`, texte de `index.astro` ajusté) | 360/390/1440 : relevé à l'écran (181/181/115 px), objet pré-rempli, 0 focus masqué sur 24 tabulations, 0 débordement |
| F1-3 | corrigé | dessin de case retiré de Matières (`matieres.astro`, `site.css`) | 0 `.case` sur `matieres/` |
| F1-4 | corrigé | détention préventive réunie en une case (`site.ts`) | « Voir les 22 cases » dans `dist/` |
| F2-1 | corrigé | refus RC professionnelle passé en colonne A (`site.ts`) | build |
| F2-2 | corrigé | taux au niveau d'un intertitre (`.taux`) | 41,6 px à 1440, 25,6 px à 390 |
| F2-3 | corrigé | repassage du stylo limité à deux passages par page (`constat.ts`) | lecture du code (compteur `passages`), non chronométré |
| F2-4 | corrigé | carrés de l'index remplacés par une flèche (`site.css`) | capture 1440 |
| F2-5 | corrigé | case cochée marquée par un fond papier, soulignement retiré (`site.css`) | captures 390 et 1440 |

Hors périmètre : F3 non traités, sauf F3-2 (« Appeler le cabinet au 081 23 08 13 »). `data/avocats/avocats-heger/donnees.json` (l. 278 et 297) contient toujours les deux accroches de F0-1 : à corriger côté recherche.
