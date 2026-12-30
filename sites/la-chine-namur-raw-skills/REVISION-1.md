# Révision 1 · La Chine · raw-skills

Portée : F0, F1, F2 de REVUE-1.md (F3 non traités). 13 corrigés, 0 refusé, 0 impossible.
Preuves : Playwright ciblé à 1440 et 390 px (0 erreur JS, scrollWidth = largeur, axe sur la carte à 390 px : 0 violation).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `œ` normalisé, « crevettes » renvoie aux scampis, placeholder (motion.js, carte.astro) | boeuf = bœuf = 11 plats ; crevettes = 17 |
| F1-2 | corrigé | `scroll-margin-top` sous 60 rem (site.css) | 390 px : titre à 182 px, index jusqu'à 132 px (index et ancre directe) |
| F1-3 | corrigé | photo du nid attribuée au n° 93 (carte.astro) | sélection : n° 93, 25,00 € |
| F1-4 | corrigé | `piquant: true` sur 14 plats (donnees.json, d'après la carte du site client), marque « ● Piquant » et légende (carte.astro, site.css) | 14 marques dans la liste, 7 dans les menus |
| F2-1 | corrigé | saisie numérique = numéro exact (motion.js) | « 1 », « 7 », « 74 » = 1 plat |
| F2-2 | corrigé | un clic sur l'index vide le filtre (motion.js) | « canard » puis Potages : champ vide, volet ouvert |
| F2-3 | corrigé | « Ven. et sam. jusqu'à 23 h 30 » dans le disque, plages insécables (infos.astro) | captures du disque 1440 et 390 |
| F2-4 | corrigé | description réduite au complément (data.js) | n° 75 « Servi avec ses crêpes. », n° 86 « Servis dans un demi-ananas. », n° 93 sans doublon |
| F2-5 | corrigé | 8 choix du Ti Pan et marques ● (Ti Pan, anniversaire) dans donnees.json | site-actuel/pages/carte/texte.txt |
| F2-6 | corrigé | en-tête : dragon seul (assets/photos/14-logo-dragon.png, Base.astro) | 48 × 48 px, captures |
| F2-7 | corrigé | « la famille Chen » (data.js) | 0 « Famille Chen » dans dist/ |
| F2-8 | corrigé | `tabindex="0"` sur les deux listes défilantes, nom accessible (carte.astro) | axe 390 px : 0 violation |
| F2-9 | corrigé | grenouilles (n° 30) et dim sum (n° 24) cités et liés sur l'accueil (index.astro) | captures 1440 et 390 |

Note : `donnees.json` est partagé avec les autres variantes de ce restaurant ; elles prendront le menu Ti Pan complet et les « ● » des menus à leur prochain build.
