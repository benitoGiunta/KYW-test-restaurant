# Jury 1 : entreprise-generale-d10-deux-etats (Deux états), passe 1

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : aucun outil Agent dans cette session (leçon commune),
le critique n'a donc pas pu être un sous-agent neuf ; la notation suit le critic brief de
`.claude/skills/jury/references/quality-bar.md` sur les seules preuves (captures et mesures), sans lecture du code
source ni des jurys précédents. 7 types de page, le 22/12/2026, serveur `dist/` port 4519 (PID 28922, arrêté).

Preuves : `.shots-entreprise-generale-d10-deux-etats-jury1/` (QA-jury1 : `home/`, `gabarits-item/` = `/realisations/`,
`404/` brute de serve.mjs) + captures ciblées de ce jury : `fiche/` (shoot.mjs complet de
`/realisations/maison-brique-baie-cintree/`), `cs-devis/`, `cs-services/`, `cs-entreprise/`, `cs-404b/` (vraie
`404.html`), `cs-realisations-maison-brique-baie-cintree/`, planche étalon `etalon-planche.png`.

**L'idée, lue par le critique :** chaque chantier est montré en deux photos du même album, l'une large et l'autre
étroite, qui échangent leurs largeurs au défilement sous un titre fixe ; le site entier parle d'« états » (loader en
deux blocs, « Votre état actuel » au devis, 404 « Premier état : une page. Second état : rien. »).

**Note critique pondérée : 6,8** (0,4 × 6,8 + 0,3 × 6,5 + 0,2 × 7,0 + 0,1 × 6,8 = 6,75, échelle stricte)
**Estimation jury : environ 7,9** (critique + 1,1, décalage mesuré sur deux Sites of the Day, `calibration.md`)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus). Seuil du run (`seuil_jury` 8, sur la note
critique) : **non atteint**.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,8 | `home/d-01-hero` : titre 80 px sur toute la largeur, paire 9/12 + 3/12 à bords nets, légendes en capitales espacées : l'image tient seule. `home/d-02` : bascule 3/12 + 9/12 franche. Mais `home/d-03` et `fiche/d-03` : en paire épinglée, le titre retombe à ~48 px dans une colonne de 5/12 vide sur 600 px (rien entre titre et liens) ; `cs-services` : 6 blocs identiques texte à gauche / photo à droite, sans la paire ; `cs-devis` et `home/d-07` : champ fichier natif « Choose Files / No file chosen » en anglais, non dessiné. Grotesque légère sûre, palette pierre/encre cohérente mais anonyme. Photos de téléphone (images vidéo floues agrandies à 1020 px en `home/d-01`). |
| Usabilité (30 %) | 6,5 | Nav claire et identique partout, « Devis » noir en en-tête sur chaque page, filtres en `gabarits-item/d-01`, 60 fps mobile (`mobile.scrollFps` 60), LCP mobile 1,25 à 1,8 s, CLS 0, aucun débordement, cibles ≥ 24 px. Mais **loader à chaque chargement** : `mobile.loaderMs` 5 780 (accueil), 4 884 (réalisations), 6 883 (fiche) ; `desktop.loaderMs` 2 555 à 2 707 (`d-00-firstpaint` : deux blocs et le nom, rien d'autre). Sur téléphone, la paire devient une pile de photos pleine largeur (`home/m-01`, `fiche/m-01`) : la mécanique disparaît. |
| Créativité (20 %) | 7,0 | Une idée propre au sujet (avant/après sans curseur gadget, par la seule composition) portée sur accueil, réalisations, fiche, loader, devis (« Votre état actuel ») et 404 (`cs-404b` : deux cadres « Premier état : une page. / Second état : rien. »). Absente des services et de l'entreprise (`cs-services`, `cs-entreprise` : listes à filets), et du téléphone. |
| Contenu (10 %) | 6,8 | Copy sobre et vraie (« Chaque photo est nommée par ce qu'elle montre. », « Poussez l'une pour regarder l'autre. »), légendes descriptives par photo (`fiche/m-03` à `m-05`), BCE, accès à la profession, zone, équipe réelle (`cs-entreprise`). Fiches sans récit (une phrase marquée « texte d'exemple », aucun fait de chantier : données nulles au dossier), « Paire à confirmer par le client. Titre et texte d'exemple. » répété 3 fois par page (audit WARN). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | un `h1` par page (`desktop.h1`), titres uniques (« Réalisations \| Entreprise Depasse »), vraie 404 (`cs-404b`) ; WARN robots/sitemap = faux positif sous `base` (les deux existent dans `dist/`). |
| Animations/Transitions | 7 | volet continu entre pages (`home/d-90-transition-a..c`), soulignés animés au survol ; `noHoverChange` limité au logo et au lien courant ; pas de mouvement au repos (`idleMotion` false) ; le loader long pèse. |
| Accessibilité | 8 | lien d'évitement en premier (`keyboard.stops[0]` « Aller au contenu », `k-01`), 0 violation axe sérieuse sur accueil, réalisations et fiche, focus visible partout, `reduced.hiddenText` 0, rien ne bouge en mouvement réduit. Le lien d'évitement focalisé recouvre le nom de l'entreprise (`home/k-01`). |
| WPO | 6 | LCP mobile 1 300 / 1 812 / 1 248 ms, CLS 0, JS 6 Ko gz, page la plus lourde 1,1 Mo ; mais loader mobile 4,9 à 6,9 s (au-delà de 2,6 s). |
| Responsive | 7 | aucun débordement, aucune petite cible sur les pages du site, en-tête mobile composé (`m-01`) ; la paire est empilée, non recomposée pour la main. |
| Markup/Méta | 7 | audit 0 FAIL ; titres et descriptions présents ; alt descriptifs (légendes = sujets). |

## Lecture étalon

Planche : `.shots-entreprise-generale-d10-deux-etats-jury1/etalon-planche.png` (gauche `home/d-01-hero`, milieu
`fiche/d-03-scroll`, droite `data/portfolio-entreprise-generale/captures/zzdp/desktop-frame-5.png`, zzdp.nl, 7,7).

À égaler : « deux temps d'un même lieu mis en relation par la composition seule, cadres nets, écart de taille franc
entre les deux images, titre fixe qui tient la page ».

- Composition : **tenu** sur les frames de paire. Écart 9/3 franc, cadres nets, gouttière fine, légendes alignées sur
  le bord bas des images (`home/d-01`, `fiche/d-03`). zzdp insère un cadre dans une photo plein écran et superpose deux
  époques ; d10 juxtapose, ce qui est plus lisible pour un chantier.
- Typographie : **en dessous**. zzdp pose une grotesque étendue monumentale en capitales au centre de l'image ; d10 a
  un titre de 80 px en graisse légère, qui tient la page en `d-01` mais se réduit à ~48 px dans une colonne vide en
  paire épinglée (`home/d-03`) : le « titre fixe qui tient la page » n'y est pas.
- Soin du détail : **proche**. Filets, légendes, marques « exemple » discrètes ; mais images de téléphone floues en
  grand format, champ fichier natif anglais, lien d'évitement qui chevauche le nom.

**Verdict étalon : `proche`** (mécanique et cadrage au niveau, intensité typographique et qualité d'image en dessous).

## Lecture métier

- **Parcours principal V5 (réalisations puis contact)** : « Réalisations » est dans l'en-tête de chaque page
  (accueil, services, entreprise, devis, fiche, 404), soit à 1 clic ; chaque paire porte « Voir la fiche » et « Un état
  comparable chez vous ? », la fiche finit sur « Envoyer des photos » (`fiche/m-06`). **Trouvable en 3 s : non sur
  téléphone** (rien n'est visible avant 4,9 à 6,9 s de loader), limite sur bureau (2,6 à 2,7 s).
- **V2 (devis)** : bouton « Devis » noir sur chaque page ; page devis avec appel direct, photos jointes, type,
  commune, surface, budget, échéance, message (`cs-devis`). Pas de délai de réponse ni de visite gratuite : nulls au
  dossier, absence correcte. Formulaire d'un seul tenant (la fiche métier suggère des étapes : non bloquant).
- **Contenus obligatoires** : services (6 avec « inclus », `cs-services`) oui ; réalisations (7 albums, 3 paires,
  filtres par type ; pas de filtre commune ni de faits de chantier, tous nuls au dossier) oui ; méthode (5 étapes,
  `home/d-06`) oui ; demande de devis oui ; zone d'intervention (`cs-entreprise`, FAQ devis) oui ; garanties et
  conformité (BCE, accès à la profession ; aucune décennale affirmée, non prouvée) oui.
- **Données d'exemple marquées** : oui là où elles s'affichent : « Paire à confirmer par le client. Titre et texte
  d'exemple. » sous chaque paire, badges « exemple » sur 2 étapes de méthode et sur la TVA 6 %, « texte d'exemple » et
  « titre d'exemple » sur les fiches, mention de pied de page sur chaque page. Aucune invention non marquée relevée
  (« présent chaque jour sur le chantier », « 25 ans », « fondée en 2010 », équipe : présents dans `client/donnees.json`).

## Corrections, les plus rentables d'abord

1. **F1 · usabilite** : loader à chaque chargement, 4,9 à 6,9 s sur téléphone limité (`mobile.loaderMs` accueil 5 780,
   réalisations 4 884, fiche 6 883), 2,6 à 2,7 s sur bureau ; il masque l'en-tête et casse le test des 3 s. Le jouer une
   fois par session (sessionStorage), le terminer en 1 s au plus, ne jamais attendre le chargement des images pour le
   lever ; aucun loader sur les pages internes.
2. **F2 · design** : paires épinglées (`home/d-03`, `fiche/d-03`) : titre réduit à ~48 px dans une colonne de 5/12
   vide sur ~600 px. Garder le titre à l'échelle du hero (clamp 64 à 96 px) et fixe pendant la bascule, ou le passer
   au-dessus de la paire pleine largeur comme en `d-01` ; remonter légende et liens sous le titre.
3. **F2 · creativite** : téléphone : la paire est une pile de deux photos pleine largeur (`home/m-01`, `fiche/m-01`),
   la signature disparaît. À 390 px, garder les deux images côte à côte (8/12 + 4/12) qui basculent au défilement ou au
   balayage horizontal, légendes sous chacune.
4. **F2 · design** : services (`cs-services`) : 6 blocs identiques texte gauche / photo droite, sans paire ni rythme.
   Donner à chaque service deux photos de son album en paire 9/3 (alternance du côté large), ou au moins varier les
   largeurs.
5. **F2 · usabilite** : champ fichier natif « Choose Files / No file chosen » en anglais sur le devis et l'accueil
   (`cs-devis`, `home/d-07`). Bouton dessiné en français (« Choisir des photos ») et nom des fichiers choisis en
   dessous.
6. **F3 · design** : images vidéo floues agrandies en grand format (`home/d-01` « Coffrage de l'arche » à 1 020 px).
   Mettre en grand la photo la plus nette de chaque paire, ou plafonner la largeur à la résolution source.
7. **F3 · contenu** : « Paire à confirmer par le client. Titre et texte d'exemple. » répété 3 fois par page (audit
   WARN) ; une seule mention en tête de liste, puis un badge court « exemple » par paire.
8. **F3 · design** : le lien d'évitement focalisé recouvre le nom « Entreprise Depasse » (`home/k-01`) : le poser sous
   l'en-tête ou masquer le nom pendant le focus.
9. **F3 · usabilite** : nom de l'entreprise et lien de page courant sans réponse au survol (`hover.noHoverChange`) ;
   leur donner le même souligné animé que les autres liens.

## Mesures

LCP mobile 1 300 / 1 812 / 1 248 ms (accueil, réalisations, fiche), CLS 0 partout ; loader mobile 5 780 / 4 884 /
6 883 ms, bureau 2 707 / 2 555 / 2 589 ms ; FPS 60 ; 0 violation axe sérieuse sur les pages du site (la violation
de contraste de `404/` concerne la réponse brute de serve.mjs, pas `404.html`) ; aucun débordement ;
`noHoverChange` : logo, lien courant, filtre « Tout » actif ; `colorOnly` vide ; pas de mouvement au repos ; audit
0 FAIL, 6 WARN (répétitions, robots/sitemap faux positifs). Non noté : le ressenti du mouvement (scrub de la bascule)
que des images fixes ne montrent pas.

## Verdict

**A_REVISER** : note critique 6,8 < seuil 8 ; 1 F1 (loader). Étalon `proche`, 0 F0.
