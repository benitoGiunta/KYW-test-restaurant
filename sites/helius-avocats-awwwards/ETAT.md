# ETAT, variante awwwards Helius Avocats (phase 3 terminée)

## Fait (phase 1)
- Concept « L'ombre portée », pages accueil, matieres, cabinet, honoraires, rendez-vous, mentions, 404 ; contenu dans src/data/site.ts ; pied KYW à 17 px ; scroll-padding-top = --header-h.

## Fait (phase 2)
- Pilote src/motion/ombre.ts (heure du soleil -> --sx, --sy, --a sur les porteurs visibles), intro de page, Cadran signature (astre sur l'arc, survol et focus), matières pilotées au défilement, pointeur, repos 5 s puis arrêt.
- Transition de page « l'ombre passe » (clip-path incliné, 0,7 + 0,75 s) ; menu en dialog plein écran (ouverture en cercle, Tab bouclé, Échap, focus rendu).
- Révélations : h2 en lignes, listes sans lien ; moteur corrigé v3 : opacité seule (plus d'autoAlpha), jeu au focusin, secours `sans-moteur` à 3 s, aria none hors titres, masque de ligne élargi (.16em) ; enter() : retour arrière sans saut à l'ancre, saut à l'ancre refait après initPage.
- Hovers sous (hover: hover) + :focus-visible + :active ; lien du pied KYW souligné au survol ; favicon-32.png et apple-touch-icon.png.
- #main en overflow-x: clip (ombres décalées : débordement 16 px à 320 avant correction).
- Mesures (.logs/helius-avocats-awwwards-mesure-{a,b,c}.log, port 5101) : ancres depuis une autre page, sommaire, retour arrière (scrollY 1800 retrouvé), rechargement, à 1440 et 390 : OK ; scrollWidth = largeur à 320, 360, 390 sur 7 pages pendant le repos ; réduit : 0 caché, pas de Lenis ; 41 Tab sans défilement : 0 bloc caché avant le focus.
- Build OK ; contrôle métier : 0 ALERTE (§9 « expert » = « frais d'expert » des débours, phrase du cabinet).

## Fait (phase 3)
- QA : bouton « Prendre rendez-vous » des honoraires réparé ; pages restantes capturées ; audit 0 FAIL ; contrôle métier 0 ALERTE ; RAPPORT.md.

## Reste
- Revue indépendante (jury non lancé) ; `pnpm index` et publication hors de cette passe.

## Décisions
- Pas de loader ni de GL. Honoraires : registre non révélé (contenu principal, LCP).
- Le soleil garde son heure d'une page à l'autre (module persistant) : l'intro tourne de 0,16 heure jusqu'à elle.
- Phrase « vient de faire l'objet d'une réforme » non reprise (périmée) ; « Expertise » et durées non reprises ; « Barreau de Namur-Dinant » (annuaire, à vérifier) ; donnees.json non modifié.
- Scripts de mesure : .logs/helius-avocats-awwwards-mesure.{sh,mjs}, vues.mjs (non commités).
