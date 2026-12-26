# Révision finale (revue de collection) · entreprise-generale-v3-d13 « Une question à la fois » · 26/12/2026

Source : section « d13 » de `data/portfolio-entreprise-generale-v3/REVUE-COLLECTION.md` (6,70, en dessous), plus le défaut
commun n° 1 (le cahier fixe `photo_ouverture` et `chantier_ouverture`, et tout changement passe par la règle des
2 accueils au plus par chantier).

## Arbitrages

- **Photo de tête : le cahier ou le jury ?** Le cahier (`photo_ouverture: null`, « 0 image ») prévoit un héros sans
  photo. Le jury 1 (F1) a fait ajouter une photo à côté de la question, et la revue accepte les deux. On garde la photo,
  sur un chantier permis par la revue. Le héros sans photo aurait fait revenir le F1 du jury 1 (« premier écran
  sans chantier »). Le cahier est mis à jour pour coller au rendu (défaut commun n° 1) : `photo_ouverture: "exterieur-05"`,
  `chantier_ouverture: "abords-pierre-bleue"`, structure de l'ouverture réécrite. `matrice-diversite.py` : 0 FAIL,
  1 WARN, qui concerne d05.
- **Lequel des deux chantiers ?** Toutes les photos de `combles-amenages` sont `floue` dans `actifs.json` (renovation-01,
  02, 03, 05), ce qui contredit « une photo nette ». On prend `abords-pierre-bleue`. `exterieur-04` sert déjà la carte
  Extérieur des services, donc ce sera `exterieur-05` : pavage en pierre bleue devant une façade en moellons, fini,
  netteté 3640, largeur_max 1500. Ce chantier n'ouvre aucun autre accueil (`heros.json`).
- **« Une photo nette par métier » contre « chaque photo une fois sur l'accueil » (DESIGN.md).** Les seules vues
  nettes de toiture sont transformation-02, -03 et -08, et toutes sont déjà sur l'accueil (cartes de services et
  rangée). Pour Toiture, le survol reprend donc la photo de la longère (`transformation-08`), qui est aussi celle de la
  carte Rénovation, deux écrans plus bas. C'est la seule reprise. Elle ne vient qu'au survol et sort d'un
  `<template>`, hors du premier écran rendu.
- **Appel primaire contre la consigne du cahier « aucun bouton Commencer ma demande ».** On n'ajoute pas de bouton
  « Commencer ». Le bouton principal « Continuer » (ambre, `bouton--principal`) existait déjà pour les questions
  suivantes. Il est maintenant visible dès la première question : il fait suivre la réponse choisie, et sans réponse
  il affiche « Choisissez une réponse. ». Les sept réponses restent l'action, comme le veut le cahier. « Voir les
  services » reste le seul lien secondaire.

## Corrections

| # | Correction | Fait ? | Comment | Preuve |
| --- | --- | --- | --- | --- |
| 1 | F1 design/contenu (R10) : la photo de tête terrasse-03 est floue et délavée, et 5 réponses sur 7 la gardent au survol | Fait | `src/data/d13.ts` › `HEROS_ACCUEIL` : au repos `exterieur-05`. Au survol : Construction neuve `neuf-08`, Rénovation `transformation-04` (ouverture d'un mur porteur), Extensions `direct-2593` (annexe bardée, terrasse claire), Toiture `transformation-08` (longère, toiture neuve), Intérieur `direct-2592` (douche vitrée, vasque), Extérieur `terrasse-02`. « Autre chose » garde la vue de repos. Aucune photo floue. La terrasse n'est plus au repos, ni au mobile. | Mesure Playwright (`mesure.mjs`), avant : repos terrasse-03, survols `neuf-08, terrasse-03 ×4, terrasse-02, terrasse-03`. Après : repos exterieur-05, survols `neuf-08, transformation-04, direct-2593, transformation-08, direct-2592, terrasse-02, exterieur-05`, soit 7 vues distinctes, pareil à 1440, 1366×768, 1280×720, 390 et en mouvement réduit. Largeur peinte max(l, h × ratio) sous la largeur_max de chaque vue : 459 pour 700 (t-04, 2593, 2592), 611 à 613 pour 1200 (neuf-08), 719 à 721 pour 1200 (t-08), 734 à 736 pour 1500, 357 à 390. Planche avant/après : `<scratchpad>/entreprise-generale-v3-d13r/planche-apres.png`. |
| 2a | F1 usabilité (R2) : une barre de six segments s'affiche avant toute réponse | Fait | `Demande.astro` : attribut `data-commence` posé dès qu'une réponse est donnée ou qu'on passe la question 1. `d13.css` : `.demande:not([data-commence]) .demande__segments { visibility: hidden }`. La place reste réservée, donc rien ne saute quand la barre apparaît. Vaut aussi pour /contact/. | Au repos : `visibility: hidden` à toutes les tailles mesurées. Après un clic sur une réponse : `visible`, 2 segments pleins. Au clavier (flèche sur une réponse) : visible. Sur `/contact/?travaux=renovation` (ouverture à la question 2) : visible. |
| 2b | F1 usabilité (R2) : sept choix de même poids, sans appel primaire | Fait | Le bouton principal « Continuer » est visible dès la question 1, sous les réponses. Sans réponse, il affiche « Choisissez une réponse. » (validation `complet()` existante), et le message s'efface dès qu'on répond. Aux questions suivantes, le libellé redevient « Question suivante ». | Un seul `.bouton--principal` dans le premier écran : « Continuer », top/bas 608/657 à 1440×900, 601/649 à 1366×768, 590/639 à 1280×720, 695/742 à 390×844. Clic sans réponse : on reste à l'étape 0 avec le message. Flèche puis « Continuer » : étape 1, message effacé (`continuer.mjs`, accueil et /contact/). |

Défauts communs de la revue qui touchent d13 : le n° 1 est traité ici (cahier aligné, chantier ouvert par aucun autre
accueil). Les n° 2 (mots coupés), 3 (fiches au socle), 4 (formulaire mailto), 5 (Deroule) et 6 (pages pauvres) relèvent
du socle commun et de la session mère : non traités dans ce gabarit.

## Contrôle

- Rebuild : `scripts/build-site.mjs gabarits/entreprise-generale-v3-d13`, puis `elaguer-dist.sh`.
- `controle-gabarit` (`qa/controle-revision.json`) : **0 FAIL**, 16 WARN, comme avant la révision : page-pauvre 14,
  cliche-metier 1, phrases-copiees-accueil 1, déjà justifiés dans RAPPORT.md.
- Aucun débordement horizontal (scrollWidth = largeur de fenêtre à 1440, 1366, 1280, 390) et aucune erreur console.
- `apercu.png` recopié : le haut de l'accueil a changé.
