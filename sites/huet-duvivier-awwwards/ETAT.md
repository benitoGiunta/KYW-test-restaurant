# ETAT huet-duvivier-awwwards (construction-3, phase 3 sur 3)

## Fait (phase 1)
- DESIGN.md (concept « Le fil »), contenu (src/data/site.ts), 7 pages, engine copié de stubla (sans GL), polices, og.jpg, favicon, pied KYW à 17 px, scroll-padding avec l'en-tête collant (à partir de 74rem). donnees.json complété : langue « Français » (annuaire).

## Fait (phase 2)
- Signature : le fil des trois maillons se trace au défilement (`--fil` scrubé, src/motion/fil.ts) ; état statique = fil complet.
- Hero : fil lilas sous le nom, tendu à l'intro (`--h`), nœud de repos qui parcourt le fil puis s'arrête avant 5 s, suit le pointeur.
- Transition : panneau robe de gauche à droite mené par un fil lilas (setup.ts, 0,5 s / 0,55 s).
- Révélations `data-split` / `data-reveal` / `data-intro` sur toutes les pages ; h1 de l'accueil peint d'emblée ; minuterie de secours 4 s (Base.astro).
- Menu mobile `<dialog>` (src/motion/menu.ts) : en-tête mobile 160 px à 320, 120 px à 390 ; sans JS la navigation reste en ligne.
- Trois traitements de survol (site.css « Micro-interactions »), `:focus-visible` identiques, `:active`, survol du lien KYW.
- `::selection` lilas, favicon avec fil en marches, favicon-32.png, apple-touch-icon.png.
- Mesures (scripts du scratchpad, port 5356) : 7 pages × 320 et 390 sans débordement ni texte caché après défilement ; menu (focus, Échap, retour du focus, aria-expanded) ; repos qui s'arrête à 1440 et 1280 ; ancres depuis une autre page (haut de la cible à 87 px bureau, 16 px à 390), ancre locale, retour arrière (position gardée), rechargement sur ancre ; mouvement réduit (ni motion, ni Lenis, 0 texte caché) ; 6 survols changent à 1440 et 1280.
- Contrôle métier : liens avocats.be 200, 0 police tierce, protection des données présente, pied KYW ≥ 17 px. ALERTE « préférentiel » jugée conforme : fiche de Me Duvivier, terme de son annuaire (`matieres_preferentielles_annuaire`).
- Build vert.

## Fait (phase 3)
- QA des 7 pages (390 et 1440 ; 320 et 900 sur un lot), 3 corrections, audit 0 FAIL, contrôle métier, build vert. Voir RAPPORT.md.

## Reste
- Jury (deux passes) non exécuté.
- `pnpm index` à la publication.

## Décisions
- Pas de formulaire (le cabinet n'en a pas) : liens tel: et mailto: avec mise en garde de confidentialité.
- Permanence téléphonique non publiée comme horaires d'ouverture dans le JSON-LD.
- Comptes bancaires, avis Google et citation non repris.
- « Matières préférentielles » : fiche de Me Duvivier seulement, mots de l'annuaire.
- Les cinq domaines pour les deux avocates : présentation de l'accueil ; responsabilité médicale de Me Huet d'après la méta description du site (a_verifier).
- « Collaboratrice » gardé (site à jour, même adresse) alors que l'annuaire donne un cabinet à son nom (a_verifier).
- Barreau : « Barreau de Namur-Dinant » (annuaire) ; « barreau de Namur » pour le fait daté de 1998.
- Pas de loader, pas de GL, pas de curseur suiveur, pas d'épinglage (personne pressée, sobriété).
- Menu : `<dialog>` natif (focus piégé et Échap natifs) ; au Tab après le dernier lien, Chromium passe une fois par la barre du navigateur (comportement natif, pas une fuite vers la page).
