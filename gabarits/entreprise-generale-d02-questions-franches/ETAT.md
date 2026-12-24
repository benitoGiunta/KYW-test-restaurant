# ETAT · d02-questions-franches

## Fait (phase 1 : structure et contenu, 22/12/2026)
- Gabarit copié du socle, `DESIGN.md` (Concept Card, quatre heures, wireframes), polices auto-hébergées
  (Newsreader 300 / 400 italique, Public Sans), `tokens.css` et `base.css`.
- Pages : `/` (colonne sticky + 6 réponses, 2 bandes, services, 19:00), `/questions/`, `/services/`, `/realisations/`
  (ancre par fiche), `/devis/`, 404. Page `a-propos` retirée (contenu repris dans services). Loader retiré.
- Refrain statique : script dans `pages/index.astro` (texte changé au milieu de l'écran, `html[data-heure]`).
  Sans JS et sous 900 px : titres visibles au-dessus des réponses, fond par section.
- Build OK (`scripts/q.sh build node scripts/build-site.mjs …`). Aucune capture navigateur faite.

## Fait (phase 2 : signature, art direction, mouvement, 22/12/2026)
- Refrain qui roule (`src/motion/refrain.ts`, `rouler()` / `entrer()`) : fentes `.roule` (grille d'une case,
  overflow clip) pour `[data-refrain-debut]` et `[data-refrain-fin]` ; l'ancien texte sort par le haut, le nouveau
  monte (sens inverse en remontant), 0,6 s power3.inOut ; le début ne roule que s'il change, la fin suit à 0,08 s.
  Roulement de bloc, pas SplitText par lignes (les masques de ligne à interligne 1 coupaient les jambages).
- Survol ou focus d'un lien de l'index (hero et colonne) : la question visée roule aussitôt ; sortie : retour à la
  courante. Chargement : début et fin montent une fois. Mobile (< 900 px) : chaque fin de question monte en entrant.
- Lumière : `--ground` / `--ink` / `--muted` déclarés en `@property` (tokens.css), interpolés 0,9 s sur `html.motion` ;
  vers ou depuis le soir, `html[data-bascule]` : fond 0,4 s, encre basculée à mi-course (0 s, délai 0,2 s).
- Accroche du hero ramenée à `--t-l` sur desktop JS : la question est la seule grande phrase (planche avec dwell).
- États par rôle (verbe « monter du bas ») : `.btn` aplat qui monte + `:active` 0,97 ; `.link` trait au repos puis
  bande qui monte ; nav, `.tel`, index de colonne : trait qui se dessine (courant marqué) ; index du hero : trait +
  numéro qui monte ; `.duo` : couleur qui revient + scale 1,03. Hovers sous `@media (hover: hover)`, tous en
  `:focus-visible`. Reveals : photos des bandes `clip`, textes des bandes et services `fade`, « On en parle ? » `up`.
- `motion/setup.ts` vidé (pas de loader) ; `og.jpg` régénéré depuis le hero (`og.mjs`, 1200x630).
- Décision : aucun mouvement au repos (cahier : la question se lit) ; la vie passe par le refrain et les hovers.
- Vérifié (capture ciblée, port 4502) : roulement au survol, au focus clavier et au défilement ; colonne fixe sans
  débordement à 1440, 1280x720, 1024, 900 ; 390 sans débordement horizontal ; reduced motion : texte changé sans
  roulement (un seul enfant) ; 0 erreur console. Build OK.

## Fait (phase 3 : QA, 22/12/2026)
- Corrections et contrôle ciblé (voir RAPPORT.md), build OK, `FICHE.md`, `RAPPORT.md`, `apercu.png`. Terminé.

## Fait (révision 1, 22/12/2026, voir REVISION-1.md)
- 12 corrections de JURY-1 traitées (2 F1, 6 F2, 4 F3). `PageQuestion.astro` porte la colonne fixe sur /questions
  (qui roule), /devis, /services (deux blocs), /realisations. Méthode de chantier = 7e temps du refrain (`suite`).
- Photos : noirs relevés, bords blancs rognés (transformation-01/02/03), variantes `-800.webp` + srcset.
- Devis en 3 `fieldset`, bouton fichier en français. Bandes de l'accueil dans la colonne des réponses.
- Build OK, `apercu.png` reprise du nouveau héros. Captures : `.shots-entreprise-generale-d02-questions-franches-revision1/`.

## Fait (révision 2, 22/12/2026, voir REVISION-2.md)
- 10 corrections de JURY-2 sur 11 (5 F2, 5 F3 ; F3 poids /realisations non fait). Question épinglée en
  `--t-question-colonne`, index du héros en Public Sans ; filtre SVG `#leve-noirs` (Base.astro) pour les photos ;
  équipe en une carte ; en-tête mobile à une ligne collée (nav au-dessus, top négatif) ; repère `.repere` mobile.
- Build OK. Captures : `.shots-entreprise-generale-d02-questions-franches-revision2/`.

## Pièges
- Grille de l'accueil : chaque enfant de `.conversation` porte `--r` (ligne), la colonne s'étend sur 9 lignes ;
  ajouter un bloc impose de mettre à jour `span 10` dans `base.css` (10 lignes depuis la méthode).
- `.h-*` définit fond et encres ; sur desktop avec JS les réponses héritent de `html[data-heure]` (ne pas leur
  remettre de fond).
- Données marquées « à valider » : questions prix, durée, permis (`aValider`), TVA, titres et textes des
  réalisations. Aucun prix, aucune durée, « visite gratuite » non affirmée (seul le devis l'est au dossier).
- Une fente `.roule` contient UN enfant au repos ; `rouler()` en ajoute un second le temps du roulement : ne pas lire
  `textContent` de la fente, lire `lastElementChild`.
- Les sections `.h-*` fixent leurs couleurs sans transition ; seule la valeur héritée de `html[data-heure]`
  s'interpole (en-tête, réponses, bandes sur desktop JS).
- Une photo ajoutée de plus de 900 px de large doit avoir sa variante `<nom>-800.webp` (srcset de `Photo.astro`).
- /questions : la colonne est un écho `aria-hidden` ; le vrai h1 est en `sr-only` dans la colonne de droite.
- Mobile : `--header-h` vaut 3.5rem sous 900 px (base.css, bloc « Téléphone ») ; l'en-tête colle à `top` négatif
  (hauteur de la nav). Ne pas remettre de bloc `.nav { order: … }` ailleurs.
- `.duo img` utilise `filter: url(#leve-noirs)` : le SVG est dans `Base.astro`, à garder sur toute page à photos.
- Le repère mobile (`[data-repere]`, script de `index.astro`) lit `data-debut` / `data-fin` des `.reponse[data-id]`.
