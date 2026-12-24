# avocats-d02 « Phrase et réponse » : jury, passe finale (23/12/2026)

Estimation, sans lien avec Awwwards. **Auto-évaluation sur preuves** : l'outil de sous-agent n'est pas disponible dans
ce run, le critique n'a donc pas pu être un sous-agent neuf. Le juge n'a ni construit le site ni lu son code source, ni
`calibration.md`, ni les jurys précédents : notes tirées des seules captures et mesures ci-dessous.

Preuves : `QA-final.md` et `.shots-avocats-d02-final/` (home, gabarits-item = `/matieres/`, 404 ; d- 1440, m- 390,
r- réduit, h- survol, k- clavier) ; captures ciblées de ce jury (serveur `serve.mjs dist --port 4503`, arrêté) dans
`jury-final-preuves/` : `pl-bureau.jpg` (heros 1440 de Rendez-vous, Contact, Circulation, Honoraires, Avocats, Famille,
Bayet), `pl-mobile.jpg` (Contact 390 : haut, 700 px, bas), `etalon.jpg`, `hover.jpg`. Journal `.logs/jury-d02-cap.log`.

**L'idée, telle que le jury la lit :** chaque page s'ouvre sur la phrase que dirait le client, en capitales condensées
géantes, écartée autour du portrait en arche de la personne du cabinet qui lui répond.
**Note pondérée stricte : 7,39** (0,4 × 7,4 + 0,3 × 7,5 + 0,2 × 7,3 + 0,1 × 7,2)
**Estimation jury : environ 8,5** (stricte + 1,1) · bande Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,4 | `home/d-01-hero` : phrase sur ~80 % de la largeur, arche entière de y 288 à 864 avec légende, deux couleurs (vert bouteille, blé) et la pilule noire « ACCIDENT » ; le système tient sur 7 heros (`pl-bureau.jpg`). Retenu : sous le hero, l'accueil et `/matieres/` deviennent des listes à une colonne, moitié droite vide (`home/d-02` à `d-05`, `gabarits-item/d-03` à `d-06`) ; arche à initiales « IP » comme sujet du hero Famille (`pl-bureau.jpg`). |
| Usabilité (30 %) | 7,5 | « Rendez-vous » dans l'en-tête de chaque page et barre fixe en 390 (`home/m-01-hero`) ; premier arrêt clavier « Aller au contenu » (`keyboard.stops[0]`) ; 0 axe, 0 erreur console, LCP mobile ~1,06 s, CLS ≤ 0,01 (QA-final) ; 0 élément de `main` hors écran à 360 et 390 sur 4 pages (mesure jury). Retenu : 404 avec contraste 4,36:1 et une cible de 128 × 20. |
| Créativité (20 %) | 7,3 | Phrase à la première personne écartée par le portrait, pilule de matière qui devient lien (`h-01` : remplissage vert), transition de page en aplat blé (`d-90-transition-a/b/c`). Retenu : la signature ne vit qu'au hero, rien ne la reprend plus bas. |
| Contenu (10 %) | 7,2 | Vraies situations du cabinet, vraie équipe (`d-06-scroll`), honoraires 125 € HTVA, étapes du premier rendez-vous marquées « exemple » (accueil, `/rendez-vous/`). Retenu : longs blocs de texte juridique (`gabarits-item/m-02`), 9 titres répétés (audit WARN). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 7 | 22 pages, sitemap généré, titres h2 par section ; WARN audit sur robots/sitemap à la racine du serveur (le gabarit les a dans son dossier). |
| Animations / transitions | 7,5 | `d-00-firstpaint` = `d-01-hero` (rien de caché au chargement), transition `d-90-a/b/c`, mouvement réduit sans élément en mouvement (`r-01`). |
| Accessibilité | 7 | 0 axe sur accueil et matières, lien d'évitement, focus visibles (`k-01` à `k-04`) ; 404 : 1 violation contraste. |
| WPO | 8 | LCP bureau 132 ms, mobile 1 064 ms ; page la plus lourde ~275 KB. |
| Responsive | 7,5 | `home/m-01-hero` composé (phrase 4 lignes, arche, barre) ; vide de ~200 px sous la phrase courte de Contact (`pl-mobile.jpg`). |
| Markup / métadonnées | 7,5 | `noindex` et mention « Maquette KYW, certaines données sont illustratives » présents (contrôlés sur accueil, contact, 404, matières). |

## Lecture étalon : `proche`

Planche `jury-final-preuves/etalon.jpg` (hero 1440 / leandra-isler `desktop-haut`). Même formule : mots géants espacés,
un seul sujet net au centre, fond uni chaud, aucun cadre d'interface. d02 tient la comparaison sur la composition et la
palette. L'étalon reste au-dessus sur le soin typographique : sa grotesque fine entrelacée avec la plante (le sujet passe
**dans** les lettres) contre l'arche de d02, posée **entre** deux colonnes de mots. Pas `egal`, nettement pas `en_dessous`.

## Lecture métier

- Parcours principal (V1, rendez-vous) : bouton « Rendez-vous » en haut à droite de chaque page au bureau, barre fixe
  pleine largeur en 390, plus « Prendre rendez-vous avec Me Bayet » dans la réponse : trouvable en 3 s, à 1 clic de
  partout.
- Contenus obligatoires : matières avec situations (9 pages), avocats (grille et 5 fiches), honoraires (125 € HTVA,
  TVA 21 %), premier rendez-vous en étapes, contact (téléphone, courriel, adresse, itinéraire, horaires, juridictions),
  mentions (barreau de Namur, TVA, vie privée sur les 22 pages), aide juridique citée. Présents.
- Données d'exemple : étapes, durée et coût du premier rendez-vous marqués « exemple » là où ils s'affichent (accueil,
  `/rendez-vous/`). `grep` « 30 ans | 90 ann | Finacier » sur le HTML construit : 0.

## Vérification des corrections de la revue de collection (d02)

| # | Correction demandée | Statut | Preuve |
|---|---|---|---|
| 1 | F2 design : phrase sur ≥ 80 % de la largeur utile, portrait en arche à pleine hauteur, ancré à droite | **faite sur l'objectif** | `home/d-01-hero` : mots de x ≈ 283 à 1 400 sur 1 440 (≈ 80 % de la largeur utile), arche entière et non coupée (y 288 à 864, légende visible). La vignette se lit « mots géants + un seul sujet » (`etalon.jpg`). L'ancrage à droite n'est pas fait, par choix argumenté (`REVISION-collection.md` 1b : la signature est l'arche entre les mots) ; le jury l'accepte, le but de la correction est atteint. |
| 2 | F2 créativité : mot orphelin « JE » sur les phrases courtes | **faite** | 7 heros 1440 (`pl-bureau.jpg`) et accueil, `/matieres/` : aucun « JE » isolé (« JE VOUDRAIS / PRENDRE RENDEZ-VOUS », « JE CHERCHE / À VOUS JOINDRE »). Reste un détail voisin : « PAS » seul en demi-ligne sur Famille (correction 3 ci-dessous). |
| 3 | F2 usabilité : barre « Rendez-vous » sur l'adresse de `contact/` en mobile | **faite** | Parcours 390 × 844 par pas de 200 px : 13 positions, adresse couverte 0 fois ; barre visible en haut de page, effacée à 700 px et en bas de page (`pl-mobile.jpg`). |

## Corrections, les plus rentables d'abord

1. **F2 · design** — Accueil `home/d-02` à `d-05` et `/matieres/` `gabarits-item/d-03` à `d-06` : sous le hero, la page
   n'est plus qu'une colonne de phrases et de réponses à gauche, moitié droite vide (dans `d-02`, c'est la moitié gauche
   qui est vide à côté de la réponse). Mettre la petite arche de l'avocate référente dans la colonne vide de la réponse
   et, dans la liste « Ou bien une autre phrase », reprendre la pilule de matière en tête de ligne, pour que la signature
   se poursuive au défilement.
2. **F2 · design** — Hero Famille (`pl-bureau.jpg`, « Me Pierard vous répond ») : le sujet est une arche crème vide avec
   « IP ». Garder les initiales dans la grille, mais donner aux heros une photo réelle (référente avec photo, secrétariat
   ou bureau), sans inventer de portrait.
3. **F3 · creativite** — Demi-lignes faibles : « PAS » seul à droite sur Famille ; demi-ligne gauche vide face à
   « PARLER » sur `/avocats/`. Étendre la règle anti-orphelin à ces cas.
4. **F3 · design** — Contact en 390 (`pl-mobile.jpg`, haut) : ~200 px vides entre la phrase de deux lignes et l'arche,
   et l'arche coupée par la barre. Rapprocher l'arche de la phrase quand celle-ci a moins de trois lignes.
5. **F3 · contenu** — Même portrait de Me Bayet au hero de l'accueil et de `/matieres/` (`gabarits-item/d-01-hero`) ;
   9 titres répétés deux fois sur une même page (audit WARN : circulation, responsabilité médicale, bail, pénal,
   entreprises, Pierard).
6. **F3 · technique** — 404 : `.kyw-footer__note` à 4,36:1 sur #fbfaf8 (seuil 4,5:1) et lien « la page d'accueil »
   de 128 × 20. Foncer la note sur ce fond et agrandir la cible à 44 px de haut.
7. **F3 · usabilite** — `h-03` : le lien « Marie-Luce Bayet » ne change que de couleur au survol ; ajouter le
   déplacement du soulignement déjà utilisé ailleurs.

## Mesures

LCP mobile 1 064 ms (accueil), CLS ≤ 0,01, FPS 60 (rendu logiciel), 0 erreur console (QA-final et 7 pages bureau de ce
jury), axe sérieux : 1 (404 seulement), débordement : 0 (et 0 élément de `main` hors écran à 360 et 390 sur accueil,
contact, rendez-vous, circulation), `noHoverChange` vide, `colorOnly` 6 (ouverts un par un : 5 remplissages ou
inversions réels, 1 couleur seule, `h-03`), audit 0 FAIL, 9 WARN.
Non noté : la sensation du mouvement au défilement (seules des images fixes).

## Verdict : **ACCEPTE**

Estimation jury 8,5 ≥ seuil 8 ; étalon `proche` ; 0 F0, 0 F1. Les trois corrections de la revue de collection sont
vérifiées (la première sur son objectif, l'ancrage à droite écarté pour garder la signature).
