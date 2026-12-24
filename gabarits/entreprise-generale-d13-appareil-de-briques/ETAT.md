# ETAT · gabarit entreprise-generale-d13-appareil-de-briques

## Phase 1 (structure et contenu) : faite
- `DESIGN.md`, socle copié et renommé, polices auto-hébergées (Bodoni Moda, Instrument Sans).
- 30 photos du client : `public/photos/` (≤ 1600 px) et `public/photos/m/` (720 px, mur). `og.jpg`, `favicon.svg`.
- Données : `src/data/site.ts` (dossier client + bloc « Le mur » : légendes, points focaux, matières, composition).
- Pages : accueil (mur, matières, services, entreprise, devis), réalisations (mur filtrable, `?matiere=` et `?type=`),
  7 fiches, matières, entreprise, devis (`?type=<id service>`), 404. 13 pages.
- Appareil : `src/lib/appareil.ts` (rangs alternés, demi-briques, remplissage ; un seul DOM, classes `only-d`/`only-m`).
- Build OK (`dist/gabarits/entreprise-generale-d13-appareil-de-briques/`, 4,8 Mo). Contrôle statique : liens sous
  `base` et existants, noindex, mention KYW, un h1 par page, pas de tiret cadratin. Rien vu en navigateur.
- Non commité.

## Phase 2 (signature et mouvement) : faite
- `src/motion/mur.ts` : **le mur qui se monte**, rangs de bas en haut (≈ 1,2 s), chaque pièce (brique, demi, vide)
  couverte par son `::after` de mortier (`--mortier` 1 → 0) et posée de 14 px plus haut. Le hero (nom h1 + 3 photos
  eager) est peint dès le premier rendu sous le mortier : ni `opacity: 0` ni `clip-path`. Couverture initiale en CSS
  (`html.motion:not(.mur-libre) .mur:not(.posee) > *`), filet `mur-libre` à 4 s dans le script inline de `Base.astro`.
  Rangs lus par `offsetTop` (bureau et mobile, demi-briques comprises) ; rangs sous la ligne de flottaison posés au
  défilement (ScrollTrigger). Premier chargement : attend polices et photos eager (≤ 1,2 s) ; navigation : 0,2 s
  après l'init, pendant que le rideau se lève.
- Survol / focus : la brique sort (-4 px, ombre), ses voisines de rang s'écartent (classes `ecarte-g/d`, `translate`
  de 0,75 joint). Repos (accueil) : une brique photo visible sort et rentre toutes les 10 s (pas si survol ni onglet caché).
- `src/motion/transition.ts` : rideau de mortier (monte 0,7 s, se lève 0,85 s) ; **Flip brique → fiche** : le clone
  de la brique reste au-dessus du mortier dans `#curtain` puis s'ouvre sur l'image de même `data-photo` de la fiche
  (`Photo.astro` porte `data-photo`) ; si la cible est sous 85 % de l'écran, le clone s'efface.
- Filtre des réalisations : le mortier foncé coule sur les briques écartées (GSAP sur `--mortier`, décalage 25 ms),
  se retire des gardées ; si aucune gardée n'est à l'écran, le mur défile jusqu'à la première (au clic seulement).
- `src/motion/sections.ts` : fondu décalé (échantillons, services, garanties, étapes `.lignes`, bandes de matière,
  flancs du devis), seulement sous la ligne de flottaison.
- **Loader supprimé** (`Loader.astro` retiré) : le premier moment est le montage ; plus de compteur.
- Retiré (« un accessoire ») : le zoom de photo au survol. Nom du hero agrandi (`clamp(1.6rem, 5cqw, 4.5rem)`),
  mesuré sans débordement à 1440, 1280, 1024, 820, 390.
- Reduced motion : mur posé d'emblée (`posee`), pas d'écartement ni de repos, contour encre au survol et au focus,
  transition en fondu (moteur), filtre sans animation.
- Vérifié en capture ciblée (port 4524) : montage 1440 et 390, survol, Flip vers fiche, filtre, navigation client et
  retour arrière (mur posé), 404, 0 erreur console, 0 débordement à 390. Build OK. Non commité.

## Phase 3 (QA) : faite
- Voir `RAPPORT.md`, `FICHE.md`, `apercu.png`. Build OK. Non commité.

## Écarts au cahier et pièges
- Mobile : la légende est au pied de la brique (dedans), pas sous elle, pour garder le mur.
- Ajouts hors cahier sur Entreprise : méthode (étapes 1, 3, 5 marquées exemple), engagements, zone.
- Titres et textes des réalisations : marqués « exemple » à l'écran. TVA 6 % : marquée exemple.
- Pas de JSX dans le frontmatter Astro (renvoyer des chaînes et mapper dans le gabarit).
- Portraits (dont transformation-03) hors des murs ; transformation-03 sert seulement d'échantillon « Pierre » recadré.

## Révision 1 (jury 1) : faite, 22/12/2026
- Voir `REVISION-1.md` : F1 et les 8 F2 faites, F3 10 à 12 faites, F3 13 (vignettes) et 14 (404 de collection) non faites.
- Accueil entièrement en mur : second `Mur` (`texte`) pour matières, services et entreprise ; deux boutisses doubles
  de plus dans le hero ; étiquettes à 14 px.
- Fiche : mur au grand module (`plein = 3`), titre dans une brique, photo maîtresse double ; données d'exemple
  (`fichesExemple`) ; filtre Commune (exemple) sur Réalisations.
- `appareil.ts` : paramètre `plein`, `doubleM`, linteau mobile. `Mur.astro` : genres `carte` et `matiere`, photo
  `lien: false`. Textures de matière sur les demi-briques et les remplissages. `Echantillons.astro` supprimé.
- Devis : bouton de fichiers en français et liste, ligne de délai (exemple), flanc du haut masqué sous 1024 px.
- Build OK. Non commité.
- Piège : dans un mur à rangs `auto` (`mur--texte`), une `<img>` en flux gonfle le rang à sa hauteur intrinsèque ;
  les images des briques sont en `position: absolute`.

## Révision 2 (jury 2) : faite, 22/12/2026
- Voir `REVISION-2.md` : F1 1 et 2 faites ; F2 3 (en partie : survol franc, abouts plus voilés, pas de module strict), 4 à 8 faites ; F3 9 déjà présent, 10 et 11 faites, 12 et 13 non faites.
- Entreprise et Matières sont maintenant des murs (`Mur texte`) ; la fiche se prolonge en mur jusqu'au devis et au chantier suivant.
- Le devis a des flancs porteurs et un formulaire en 5 étapes, avec une progression en briques.
- Build OK. Non commité.

## Révision finale (revue de collection) : faite, 22/12/2026
- Voir `REVISION-collection.md` : les 3 corrections du § 7 faites (briques maîtresses, aplats de mortier, usages par
  matière et engagements avec la phrase du client) ; défaut commun 1 fait (ouverture sur `neuf-03`), 2 fait dans le
  gabarit seulement (`donnees.json` partagé laissé à la clôture), 4 contrôlé (0 fichier manquant).
- `appareil.ts` : brique haute (`haute`, genre `maitresse`) ; `data-haute` → `grid-row: span 2`.
- Piège : une brique haute plus étroite que le rang n'est haute qu'en tête d'un rang plein (sinon le rang décalé
  suivant n'a plus de demi-brique d'about) ; pas de linteau dans le rang qui s'appuie contre elle.
- Piège : Bodoni à `line-height` < 0,9 : le jambage (p, q) passe sous le texte suivant ; `padding-bottom: 0.14em`.
- Build OK. Non commité.
