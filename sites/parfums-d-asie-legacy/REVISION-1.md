# Révision 1 · Parfums d'Asie legacy

Rebuild OK (`pnpm build:site`), serveur de mesure port 4783 (PID 28392, arrêté). Corrigés : 8 (F1-1, F2-1 à F2-7). Refusés : 0. Impossibles : 0. F0 : aucun. F3 non traités (hors périmètre ciblé).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | `page.css` : 3 photos 3:4 en rangée (colonnes 1-4, 5-8, 9-12), photo 4 centrée (colonnes 4-9, 4:3) sous elles ; décalage vertical supprimé | mesure 1440 : 3 figures à y 224, hauteur 588, photo 4 à y 844, section 1466 px sans vide ; 1024 et 390 propres ; capture `salle.png` |
| F2-1 | corrige | `Interactions.astro`, `Reservation.astro` : soumission valide ouvre un `mailto:` pré-rempli vers l'e-mail du dossier ; message « rien n'envoyé depuis cette page (maquette), appelez le 081 73 88 22 » conservé | formulaire rempli : message affiché, `location.href` mailto déclenché |
| F2-2 | corrige | `Reservation.astro` : placeholder tel « Pour vous rappeler », message sans « 12 », ligne « Pour un groupe, appelez-nous. » ; le `<select>` 1 à 12 est gardé (hypothèse : simple liste de saisie, sans règle annoncée) | grep dist |
| F2-3 | corrige | `Pied.astro` : `<footer>` remplacé par `<section aria-label="Coordonnées">` ; `kyw-footer` intact | axe : 0 violation à 1440 et 390 ; 1 seul `<footer>` |
| F2-4 | corrige (option légendes) | `Salle.astro`, `Reservation.astro` : textes sans couleurs (banquettes sombres, plafond lumineux ; pas de bleu, orange, fuchsia) ; filtre N&B gardé pour respecter DESIGN.md | grep dist : plus de « fuchsia/orange/bleu » dans les légendes de salle |
| F2-5 | corrige | `alt=""` sur les 5 images dont la légende décrit la photo | grep dist |
| F2-6 | corrige | `Specialites.astro` : plat réel pour vapeur (n° 22, 6,40 €) et thaï (n° 09A, 7,30 €) tiré de `carte.json` ; titre de ligne = lien « …, voir à la carte » (visually-hidden) ; liens « La carte » répétés supprimés (2 restent : navigation) | lecture des 4 lignes à 3 largeurs |
| F2-7 | corrige | `page.css` : `dd` en grille 2 colonnes égales, `padding-inline` identique sur toutes les lignes (`is-now` ne décale plus) | x des heures unique (338/576 à 1440, 257/415 à 1024), x des jours unique (76) |

scrollWidth = fenêtre à 1440, 1024, 390. sloplint relancé (voir journal `.logs/`). DESIGN.md inchangé.
Publiable : oui (reste F3 à la discrétion de la passe suivante).
