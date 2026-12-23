# État d03 « Barème en disques »

## Phase 1 (structure et contenu) : faite
- `DESIGN.md` (concept, système, wireframes, test de généricité).
- 22 pages construites (`dist/gabarits/avocats-d03/`) : accueil, honoraires, matières + 9 fiches, avocats + 5 fiches, dossier, contact, mentions, 404. Build vérifié : noindex et pied de page KYW sur les 22 pages. Aucun contrôle navigateur fait.
- Signature : `components/Pesee.astro` (accueil, honoraires), mini pesée dans `components/Phrase.astro` (fin de chaque page) et dans `dossier.astro` ; mécanique de disques sur les autres pages : `components/Disques.astro`. Logique de repérage : `motion/setup.ts`. Bornes lues dans les libellés publiés : `lib/bareme.ts`.
- Polices auto-hébergées (Newsreader, Hanken Grotesk), portraits WebP gris (640 et 1200), favicon et og.jpg en disques. Pas de préchargeur.

## Phase 2 (signature, art direction, mouvement) : faite
- Entrées (`motion/setup.ts`) : pesée du premier écran posée dès le premier rendu, disques 0,6 → 1 (échelle seule, jamais d'opacité), décalés de 0,08 s, expo.out ; rangées `.rang`, mini pesées et disque vide de la 404 à l'entrée dans l'écran (ScrollTrigger once).
- Saisie : le disque repéré passe devant, se tasse (0,93 → 1) et son taux monte en grand ; l'anneau se resserre (CSS `scale` 0,9 → 1). Pas de Flip : rien ne change de place, seul l'ordre d'empilement change. Le montant s'écrit « 18 000 » en quittant le champ (fr-BE). Mobile : le taux repéré s'affiche en pastille dans le champ collant (`[data-repere]`), le champ se cale sous l'en-tête mesuré (`--h-collant`), le pied de la pesée passe dessus (jamais de texte recouvert, vérifié à 390).
- États par rôle (un seul geste) : disques = anneau qui cerne (pesée, matières) ou double cerne (portraits) ; boutons et pastille = disque qui s'étend depuis le centre (`::before`), pression 0,97 ; nav = trait minium qui se dessine. Survols sous `@media (hover: hover)`, mêmes états au `:focus-visible`. Token `--e-out` (expo.out).
- Reduced motion : aucune animation JS, transitions à 0,01 ms (engine.css) ; états visibles (anneau, taux, disque devant). Vérifié 1440/1280/390.
- Premier écran : `--dmax` min(30vw, 50svh), marge haute min(10vw, 15svh), taux agrandi min(9vw, 12svh), note sur 2 lignes : le bouton « Demander le calcul » tient dans 1280×720 (bas à 713 px) et 1440×900 (822 px). Libellé du 1er disque réduit quand le 2e est repéré (plus rogné).
- Lien d'évitement : ne dépassait plus sous l'en-tête (translate corrigé dans `engine.css`).
- Contrôles ciblés : accueil 1440/1280/390 au repos, à mi-saisie, saisi, reduced motion ; survols matières, avocats, bouton, pastille ; portraits à encoche (accueil, fiche) corrects ; 0 erreur console. Étalon kuemmerlein frame-1 : même registre (aplats francs, serif, béton) ; le nôtre est plus dense (cinq disques) par décision du cahier.
- Décision : aucun mouvement au repos hormis le curseur de la phrase (une balance immobile).

## Révision 1 (23/12/2026) : faite
- Corrections 1 à 11 de `JURY-1.md` appliquées et vérifiées : voir `REVISION-1.md`. Pesée pré-remplie à 18 000, dernier disque qui sort à droite, honoraires avec ouverture propre (disques des façons de compter), `.col` corrigé (formulaire et fiches alignés sur la marge), focus par `outline` sur les disques-liens, contenus premier rendez-vous / provision / indemnité / aide juridique / RC / litiges (marqués `exemple` si non sourcés), « collaboratrice », Mercredi « bureau fermé au public ».
- Scripts de vérification : `scratchpad/rev-av-d03/` (port 4531).

## Reste
Phase 3 faite (QA, apercu.png, FICHE.md, RAPPORT.md). Rien ne reste hors rôle clôture (commit, pnpm-lock.yaml, galerie).

## Pièges et choix
- Écart au cahier : plus grand disque à min(30vw, 54svh) et non 32vw/58svh (lisibilité sous chevauchement) ; au repos le plus petit est devant.
- Étapes et documents du rendez-vous sont illustratifs (badge « exemple »). Coût du premier rendez-vous, forfaits chiffrés, assurance RC : absents, donc non affichés. Aucun total ni méthode de calcul, nulle part.
- Les mémos (titres et liens) ne sont pas repris (socle). Me Colot et Me Pierard : pas de portrait, initiales.
- `pnpm-lock.yaml` a changé avec l'ajout du paquet (non commité ; rôle clôture).
- `.logs/build.log` est partagé entre agents : utiliser `scripts/q.sh d03-build …`.
- Scratchpad partagé avec les autres gabarits : scripts de capture phase 2 dans `scratchpad/d03p2/` (cap.mjs, hov.mjs, por.mjs, pied.mjs ; port 4504).
