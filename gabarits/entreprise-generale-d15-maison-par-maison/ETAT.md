# État du gabarit d15-maison-par-maison

## Fait (phase 1, structure et contenu)
- `DESIGN.md` (concept, système, wireframes, décisions). Polices Boska 400/400i/700 et Synonym 400/500.
- Données : `src/data/site.ts` (export `magazine`, `numeros` : titre, recadrage 4:5, chapeau, article, photos,
  services ; l'ordre donne le N°). Teinte par photo calculée dans `astro.config.mjs` (`__TEINTES__`, dépendance sharp).
- Pages : accueil (à la une), `numeros/`, `numeros/<slug>/` x 7, `services/`, `entreprise/`, `contact/`
  (`?demande=&projet=`), 404 « Numéro épuisé ».
- Composants : `Couverture`, `Triptyque`, `Rencontrer`. `transformation-01/02/03` recadrées (marges, filigrane).
- Build OK ; liens internes, noindex et mention KYW vérifiés sur le HTML. Aucune capture ni QA navigateur.

## Fait (phase 2, signature et mouvement)
- Page tournée : View Transitions natives, `src/styles/tournee.css`. `<html transition:animate="none">` reçoit d'Astro
  un nom de transition propre au layout, sans animation : `html[data-astro-transition-scope] { view-transition-name: root }`
  le rend à `root`. `motion/setup.ts` neutralise le rideau du moteur (`setTransition(rien, rien)`, second argument
  ajouté dans `engine/transition.ts` pour la variante reduced) et pose `html[data-sens]` (« tournee » si la source du
  clic est dans `[data-page-tournee]` et que le sens n'est pas `back`, sinon « fondu ») en before-preparation et
  after-swap. Tournée (≥ 768 px, motion) : ancienne page -8 % et 0,55 d'opacité sur fond encre, nouvelle depuis le bord
  droit avec une ombre, 0,9 s. Ailleurs : fondu court (0,18 s / 0,32 s). Reduced motion : Astro coupe toute animation
  de VT (`animation: none !important`) : fondu 0,14 s / 0,2 s repris en `!important` (le cahier demande un fondu).
- `[data-page-tournee]` sur toute la grille « Numéro suivant » (bouton « Tourner la page » et couverture).
- Fondus doux (`data-reveal="fade"`) : grande photo et vignettes du triptyque, fiche, couverture suivante, rangées de
  couvertures (décalage 0,06 s). Rien sur le titre ni la photo de la une (LCP). Rien au repos.
- États : bande +8 px au survol par `scaleY(1.34)` (plus de transition de hauteur), `:active` sur couverture, bouton
  (1 px), liens ; focus des couvertures décalé de 6 px ; durées coupées en reduced motion.
- Planche koto : les deux vignettes du triptyque tiennent désormais la hauteur de la grande photo (≥ 768 px). Bande de
  `annexe-04` forcée en brique foncée (`couverture.teinte`, nouveau champ optionnel dans `site.ts`).
- Retire un accessoire : `#curtain`, `#cursor` et `#gl` supprimés de `Base.astro` (inutilisés).
- Vérifié (Playwright, port 4528) : tournée 0,9 s à 1440 (bouton et couverture), fondu à 390, fondu 0,2 s en reduced,
  fondu une -> article, scrollY 0 à l'arrivée, 0 erreur console, pas de débordement (1440, 1280, 390). Build OK.

## Fait (phase 3, QA)
- LCP mobile accueil et services sous 2,5 s (variantes `neuf-01-une.webp`, `neuf-05-m.webp`) ; phrases sur le patron
  passées dans `magazine` (`site.ts`) ; audit 0 FAIL, axe 0, console propre ; `apercu.png`, `FICHE.md`, `RAPPORT.md`.

## Fait (révision 1, corrections de JURY-1.md)
- Feuilleter : photo et titre de la couverture cliquée suivis jusqu'à l'ouverture de l'article (`motion/setup.ts`
  nomme `feuille-photo` / `feuille-titre` au clic puis sur `[data-arrivee]` après le swap ; `tournee.css`). Zones :
  `a.couverture`, `[data-feuilleter]` (une de l'accueil), `[data-page-tournee]`. Rien en reduced motion.
- Bande sous les photos supprimée ; teinte en pastille `.couverture__teinte` dans la légende.
- Survols : filet tracé (nav, logo), flèche des boutons, photo +4 %, carte N° 08, sommaire de rubrique.
- Services (tête + « Dans cette rubrique », rythme alterné), Contact (double page N° 08 + formulaire), L'entreprise
  (ouverture `annexe-06`, triptyque `neuf-02`). Nav « Réalisations ». Hero accueil en flex ≥ 1024 px.
- Détail et preuves : `REVISION-1.md`. Build OK.

## Fait (révision 2, corrections de JURY-2.md)
- Accueil en couverture : nom de la revue sur toute la largeur (`.plaque`, `--plaque`), ligne de numéro entre filets,
  titre en regard de la photo 4:5 tenue dans la fenêtre ; marque « exemple » sur titre et chapeau.
- `Couverture revue` (archive et rangée de l'accueil) : papier 4:5, nom de la revue + grand numéro, titre au pied ;
  N° 08 en couverture vide tiretée. Survol : filet tracé sous le titre (`.trait`), numéro en encre.
- Étalonnage commun `--etalonnage` (tokens) ; triptyque dans 72rem ≥ 1024 px ; photos au-delà de trois en `.planches`.
- Article : « Autres numéros » supprimé, lien « Tous les numéros » dans la fiche, ligne « Ce que montrent les photos ».
- Non fait : F3 transition étendue aux autres liens (voir `REVISION-2.md`). Build OK.

## Fait (révision finale, REVUE-COLLECTION § 7 et § 9)
- Une en couverture de revue (`.couv`) : sommaire à gauche, photo 4:5 à 52 % au centre, numéro / titre / appel à
  droite ; une = N° 01, couverture `neuf-07` (variante `neuf-07-une.webp`). Rangée 4 × 2 avec N° 08 vide
  (`CouvertureVide`), légendes sur une ligne. Contact : coordonnées sous filet, étiquetées, téléphone en Synonym.
- Détail et preuves : `REVISION-collection.md`. Build OK, 0 erreur console, débordement 0.

## Reste
Clôture (commit, galerie) : pas de commit dans ce rôle.

## Pièges
- `base.css` : la règle générale `.rangee … { nowrap }` est écrite après le bloc mobile de `.couv` ; à spécificité
  égale elle l'emporte, d'où `.rangee li …` dans ce bloc < 768 px.
- `scripts/build-site.mjs` lance astro depuis la racine : ne pas résoudre de chemin avec `process.cwd()`.
- Photos petites (800 à 900 px) : `garage-piscine-04`, `sanitaire-04/08` ; ne pas les agrandir en grande photo.
- `sanitaire-06` écartée partout (photographe visible dans le miroir) : ne pas la réintroduire.
- Jamais deux éléments du même `view-transition-name` sur une page (la VT échoue) : les noms `feuille-*` sont posés
  au clic et retirés à l'arrivée, ne pas les mettre en CSS statique.
- Ne pas remettre `transition:name` ni retirer la règle `view-transition-name: root` : sans elle, la page change sans animation.
- `.une--couverture .une__photo` fixe la largeur : toute règle mobile sur `.une__photo` doit reprendre ce sélecteur.
- Ne rien mettre de lié dans `[data-page-tournee]` qui ne mène pas au numéro suivant (le clic y nomme la photo).
- Les tests de VT lisent `getComputedStyle(html, '::view-transition-new(root)').animationName` pendant la transition.
