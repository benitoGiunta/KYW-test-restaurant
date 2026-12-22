# Révision 2 : entreprise-generale-d09-agrandir-a-la-main

Entrée : `JURY-2.md` (note critique 7,55 ; aucune F0 ni F1, sept F2, quatre F3). 22/12/2026.
Build : `scripts/q.sh d09r2-build3 node scripts/build-site.mjs gabarits/entreprise-generale-d09-agrandir-a-la-main` → OK, 6 pages.
Vérifications : captures ciblées Playwright (serveur local port 4641, arrêté), scripts `scratchpad/d09r2/cap.mjs` et
`cap2.mjs`, journaux `.logs/d09r2-cap*.log`, planches `scratchpad/d09r2/p1.png`, `p2.png`.

| # | Correction | Statut | Ce qui a été fait | Preuve |
|---|---|---|---|---|
| 1 | F2 design, liste terrasse étirée | fait | `.travaux` : `align-content: start` (la grille de la liste remplissait la hauteur de la colonne). | Écarts entre puces 34/33/33 px (étaient ~90) ; `home-terrasse-liste.png`. |
| 2 | F2 design, bandeau photo flou | fait | Deux causes : `sizes` par défaut à 50vw (le navigateur prenait la variante 800 px pour un bandeau de 1440 px) et photo source la moins nette (terrasse-02, variance de contours 663). Bandeau : `sizes="100vw"` et photo terrasse-01 (1443, même chantier client) ; terrasse-02 passe en vignette. Grande photo garage : `sizes` 60vw. | `currentSrc` = `terrasse-01.webp` 1600 px pour 1440 affichés ; `v2-terrasse.png` net. |
| 3 | F2 design, grilles orphelines (réalisations) | fait | `.planche` suit le nombre de photos (`:has`) : 3 = une grande sur 4 colonnes et 2 rangées + deux empilées ; 4 = deux moitiés × 2 ; 1 = pleine largeur ; mobile : 3 = une pleine + deux moitiés, 4 = 2 × 2. | Bureau : lignes 1330/439 (grande + pile) pour 3, 1330/1330 pour 4, 1330/1317 pour 5 ; mobile 358/350, 350/350 : plus aucune photo seule. |
| 4 | F2 créativité/design, maison seule (devis, entreprise) | fait | Devis : sans choix, la maquette montre les quatre volumes posés ; un volume choisi reste seul contre la maison (légende vivante). Entreprise : maison complète aux quatre volumes (avec `aria-label`), 28 rem × 26 rem au plus. Mobile : dessins limités à 40svh. | `devis0` 4 volumes posés ; après choix « garage » : `['garage']` ; mobile 390 × 844 : 338 px de haut (40 %) sur entreprise et devis. |
| 5 | F2 usabilité, loader à chaque page | fait | Le loader ne jouait déjà qu'une fois par session (sessionStorage), mais aussi à l'arrivée directe sur une page intérieure (cas des captures). Il ne joue plus qu'à l'arrivée sur l'accueil (`data-accueil` sur `<html>`, classe `deja-vu` sinon). | /realisations/ ouverte directement : `#loader` display none, prête en 243 ms (contre ~1,6 s) ; accueil : 1451 ms (inchangé, choisi). |
| 6 | F2 design/contenu, cartes équipe vides | fait | Cartes grises de 10 rem supprimées : une ligne par personne sous un filet béton ; le rôle n'est affiché que s'il dit plus que le nom (« Ouvriers », « Apprenti » masqués). | `entreprise-equipe.png`. |
| 7 | F2 usabilité, formulaire devis d'un seul tenant | fait | Page devis : trois étapes (1. Vos travaux, 2. Lieu et budget, 3. Vos coordonnées), boutons Retour / Suivant, contrôle des champs requis avant de passer (`reportValidity`), focus sur le premier champ, état annoncé (`aria-live`). Sans JS : tout reste visible. Accueil : version courte inchangée. | Étape 1 bloquée sans message (focus sur `message`), puis « Étape 2 sur 3 », « Étape 3 sur 3 », envoi visible seulement à l'étape 3 ; même état après navigation par le routeur ; 0 erreur console ; 0 débordement. |
| 8 | F3 design, carport qui chevauche | non fait | Changer l'emprise du carport touche le plateau, les zones d'accroche et le hit-test : pas une correction d'une ligne. | — |
| 9 | F3 contenu, durées de méthode | fait | Durée par étape (marquée `exemple`) et réception provisoire puis définitive distinguées. | `v2-methode.png`. |
| 10 | F3 technique, poids /realisations/, robots.txt | non fait | Photos déjà en `loading="lazy"` avec srcset ; `robots.txt` existe (Disallow, maquette noindex) : déclarer le sitemap n'a pas de sens tant que tout est fermé. | — |
| 11 | F3 contenu, phrases répétées | non fait | Plus d'une ligne (sous-titres partagés entre plateau et sections). | — |

Système respecté : couleurs de volume, Bungee/Figtree, radius et motion inchangés ; aucun effet ajouté.
