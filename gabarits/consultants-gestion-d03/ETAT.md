# État · consultants-gestion-d03 « Jusqu'au bouclage »

## Fait (phase 1, 2026-12-24)
- Copie du socle, `fiche.json` motion M2, police Instrument Sans (`public/fonts/instrument-sans.woff2`), `DESIGN.md`.
- 15 pages réécrites : accueil, /expertises, 8 fiches, /etudes-de-cas, /cabinet, /contact, /proposition, 404.
- Build OK (`dist/gabarits/consultants-gestion-d03/`) ; contrôle : 0 FAIL, 9 WARN `page-pauvre` (fiches peu
  documentées surtout : matière non publiée, pas de remplissage). Pas commité.
- h1 = plus grand texte à 1440 (64 px) et 390 (32 px) ; bouton du premier écran visible à 1440×900 (bas 874),
  390×844 (826), 1280×720 (699) ; anneau 460 px à 1440, 300 px à 390.

## Fait (phase 2, 2026-12-24)
- Signature : anneau de l'accueil rempli au scrub (≥ 768, scène collante, course 120 vh mesurée par le contrôle),
  remplissage d'entrée à 390 + mini-anneaux des neuf jalons (arc courant rempli à l'entrée). États 0/25/50/75/100 %
  vérifiés à 1440, 1024, 768 (planche des épinglages) ; 390 sondé (pas d'épinglage, aucune erreur de page).
- `Anneau.astro` : contour + bande (`--r`, `@property`) ; prop `courant`. `lib/anneau.ts` : `median`, `EPAISSEUR`.
- Survols (bouton, lien, carte d'anneau) et décision « pas de mouvement au repos » écrites dans `DESIGN.md`.
- Contrôle accueil : 0 FAIL, 0 WARN ; contrôle complet (15 pages) : 0 FAIL, 9 WARN page-pauvre (inchangés depuis la phase 1). Build OK. Pas commité.

## Fait (phase 2b, pages intérieures, 2026-12-24)
- Variante de signature « boucle » (`Anneau` prop `motion="boucle"`, genre `boucle` de `motion/gsap.ts`, d03.css) :
  l'anneau des pages intérieures se remplit arc après arc à l'entrée (0,12 s d'écart) sur /expertises/[id], /cabinet,
  /etudes-de-cas (neuf anneaux), /contact ; mouvement réduit et sans JS : anneau plein (sondé : 0 → 1 par arc, reduce = 1).
- `Anneau` prop `seul` (un seul arc plein) : fiches évaluation, montage, conseil reçoivent « Un arc dans les autres
  anneaux » (mini-anneau de cession/acquisition/levée/transmission, arc du jalon correspondant, jalons cités tels quels) ;
  sens inverse sur les fiches à déroulé : le jalon mène à la fiche ponctuelle (« voir … »).
- Fiches : questions à préparer propres à chaque expertise (fini la liste commune) ; « Cas racontés » avec secteur,
  année et première phrase du contexte ; « Le cabinet a écrit sur le sujet » (ressources de donnees.json : cession,
  acquisition, évaluation, montage).
- /cabinet : texte de « Premier contact » (champ `texte` du chargeur, pas `description`), phrase du bouclage,
  `equipe_intro.texte`, première phrase du parcours publié sous chaque portrait (`Portrait` prop `parcours`), équipe en
  deux colonnes sous 600 px. /etudes-de-cas : sommaire des neuf cas + registre. /proposition : phrase sur la suite
  (méthode, sans délai). 404 : lien vers l'action principale et vers expertises, cas, cabinet.
- Anneau des pages intérieures borné à 15rem sous 900 px (centre en `--t-m`) : premier bloc distinct de l'accueil.
- Premier bloc (px) 1440 / 390 : accueil 1980 (scène + piste) / 780 ; /expertises 478 / 481 ; cession 596 / 577 ;
  évaluation 608 / 698 ; /etudes-de-cas 465 / 453 ; /cabinet 596 / 684 ; /contact 1440 / 1816 (formulaire) ;
  /proposition 2025 / 2434 (formulaire) ; 404 735 / 757.
- Mots visibles (controle) : /cabinet 558, /contact 215, /expertises 376, cession 711, acquisition 404, levée 375,
  évaluation 312, montage 275, conseil 261, transmission familiale 232, reporting 215, /etudes-de-cas 1557,
  /proposition 219, 404 50, accueil 200.
- Contrôle complet : 0 FAIL, 4 WARN page-pauvre (montage, conseil, transmission familiale, reporting : fiches peu
  documentées que le cahier garde courtes, sans remplissage). Formulaire V2 : arcs remplis à la saisie (0 → 1 vérifié).
  Build OK. Pas commité.

## Reste
- Fiches reporting (215 mots) et transmission familiale (232) : aucune matière publiée de plus ; ne pas remplir.
- QA (phase 3) : captures à 768 et 1024 des pages intérieures, `apercu.png`, `FICHE.md`, `RAPPORT.md`.
  /contact et /etudes-de-cas à revoir à l'oeil après la dernière retouche CSS.
- Capture pleine page de l'accueil : la piste d'épinglage apparaît comme 120 vh de vermillon vide sous le premier
  écran (artefact de la capture d'un `sticky`, pas visible en défilement réel) ; le dire au critique si relevé.

## Pièges
- Méthode : le chargeur range la description d'étape dans `site.methode[].texte` (jamais `description`).
- Le filet de 3 s de M2 pose `.est-visible` sur tout `[data-motion]` : un anneau « boucle » bas de page est déjà plein
  quand on y arrive après 3 s ; voulu (pas de vide).
- Vermillon : sur l'aplat, seuls h1, numéros d'arcs et boutons ; le texte courant reste sur blanc.
- Bouton fixe (`BoutonFixe.astro`) : absent de contact, proposition, 404 ; masqué tant que la bande du premier
  écran ou le pied est visible ; garder en-tête + bouton ≤ 15 % de la hauteur à 390.
- Portraits : toujours par `components/Portrait.astro` (borne `largeur_max`), jamais `Personne.astro`.
- Paragraphes « Avant de commencer » des fiches : écrits dans `expertises/[id].astro`, sans fait ni chiffre.
- Signature : la piste n'existe que sous `.est-pistee` (posée par le moteur ≥ 768) ; sans elle, pas de vide.
  L'état vide de l'anneau ne se pose que sous `html.motion … :not(.est-visible)` ; le filet de 3 s du socle le ferme.
- Un arc piloté reçoit `--r` en ligne (écrase `.est-plein`) ; `est-plein` sert seulement à la couleur du numéro.

## Fait (phase 3, QA, essai 1, étape build, 2026-12-24)
- capture-gabarit (15 pages, 0 erreur), controle-gabarit : 0 FAIL, 4 WARN page-pauvre (`qa/controle-build.json`).
- En-tête 1024 à 1279 px resserré (`d03.css`), rebuild, contrôle relancé. `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits.
  Serveur 5484 arrêté. Pas commité.

## Fait (révision 1, 2026-12-24)
- `JURY-1.md`, `REVISION-1.md` ; 25 corrections : 22 faites, 2 en partie (cas non repliés, atouts gardés sur 4 fiches sans cas), 1 non faite (pages pauvres).
- Nouveau : `Anneau` props `libelles`, `libelleCourant`, `demi`, `seul` en liste ; `lib/anneau.ts` `milieux`, `cheminLibelle` ;
  moteur : genre `lecture` (anneau collant + `[data-etape]`), accueil < 768 fermé au défilement, départ à f = 1.
- Build OK ; contrôle 0 FAIL, 8 WARN (`qa/controle-revision.json`). `apercu.png` recopié. Serveur 5484 arrêté. Pas commité.

## Pièges (révision 1)
- Textes SVG (numéros 11 u, libellés 9 u) : rester ≥ 12 px → anneau ≥ 218 px avec numéros ; libellés masqués sous 900 px.
- Colonne collante sous 900 px = FAIL chevauchement-texte : `lecture__anneau` n'est collant qu'à partir de 900 px.

## Fait (révision 2, 2026-12-25)
- `JURY-2.md`, `REVISION-2.md` ; 23 corrections : 22 faites, 1 en partie (#15 : livrables et exemples non publiés, non inventés).
- Accueil : libellés courbes retirés partout ; liste des jalons fusionnée en légende Préparation | anneau | Action (≥ 1100,
  `[data-legende]`, allumée par le moteur) ; téléphone : anneau fermé à l'arrivée (2,7 s) ; anneau ≤ 100svh − 490px.
- Fiches sans déroulé : pictogramme + « Ce que couvre la mission » ; cas : fiche type/client/secteur ; portraits 200 px.
- Contrôle 0 FAIL, 7 WARN (`qa/controle-revision.json`). `apercu.png` recopié. Serveur 5484 arrêté. Pas commité.

## Pièges (révision 2)
- Puce de légende allumée sur l'aplat : pas de transition de fond (le contrôle mesure le contraste en plein fondu).

## Fait (révision finale, revue de collection, 2026-12-25)
- `REVISION-collection.md` ; 3 corrections faites : F0 méta-discours (note 1 de l'accueil, registre « Opérations 2026 »,
  titres « Opérations 2026 : <expertise> ») ; F1 déroulé mobile (section `.deroule` < 1100 : neuf jalons nommés, mini-anneau
  par ligne, arc courant rempli à l'entrée) ; F1 études de cas (titre = opération, fiche secteur/rôle/année, rôle réduit
  à son fait, issue = `resultat`, contexte replié).
- Build OK ; contrôle 0 FAIL, 7 WARN (`qa/controle-revision.json`). `apercu.png` inchangé. Serveur 5484 arrêté. Pas commité.

## Pièges (révision finale)
- Titres d'opération des cas : table `OPERATION` dans `etudes-de-cas/index.astro`, écrite depuis les textes publiés ; un
  nouveau cas sans entrée retombe sur `r.titre`. Rôle = `transactions[].role` rapproché par titre normalisé.

## Fait (révision finale 2, 2026-12-25)
- `JURY-final2.md`, `REVISION-final2.md` ; 24 corrections : 21 faites, 3 en partie (#14 difficulté `null`, #16 pas de filtre, #19 livrables non publiés).
- `lib/cas.ts` partagé ; accueil < 768 rempli au scrub (sans épinglage) ; légende Préparation à droite ; fiches : un seul anneau, bande « même famille ».
- Build OK ; contrôle 0 FAIL, 8 WARN (`qa/controle-revision.json`). Serveur 5484 arrêté. Pas commité.

## Fait (révision finale 3, 2026-12-25)
- `JURY-final3.md`, `REVISION-final3.md` ; 22 corrections : 19 faites, 1 en partie (#17), 2 non faites (#12 données absentes, #19).
- Nouveau : fiches à déroulé en une grille `lecture--tete` (tête, anneau collant à côté du titre, chemin) ; anneaux
  `anneau--parts` (préparation pleine, action au trait, remplie au survol/focus) ; accueil < 768 rempli à l'arrivée ;
  filtre par opération sur /etudes-de-cas (radios + `:has`, règles générées) ; « Le premier échange » = matière faq.
- Build OK ; contrôle 0 FAIL, 9 WARN (`qa/controle-revision.json`) ; preuves `qa/etats/`. Serveur 5484 arrêté. Pas commité.
