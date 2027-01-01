# ETAT · le-royal-raw-skills · fin de phase 3 (01/01/2027)

## Fait
- DIRECTION.md : audit (observations / hypothèses), 3 directions sur objets réels (couronne 10, carte imprimée 03, ardoise 04), choix motivé : **la couronne crénelée**.
- DESIGN.md : principes, palette du lieu (brique de la couronne, crème du logo, noir des parasols, pierre du Théâtre), deux voix (Instrument Serif / Figtree, 40,2 Ko woff2 auto-hébergés), 5 composants R1 (Crenelage, MasqueCouronne, FriseCouronnes, RepereCouronne, Sceau), table photo → emplacement, R1–R22 en Do's/Don'ts, « Outils raw-skills » (O2, O5, O6, O7, O9, O12 retenus).
- PLAN-SECTIONS.md : motifs par page, formes exclusives (scène, ardoise, grille vin du patron, sceau, plan stylisé).
- Code : Astro statique, `src/data.js` importe `data/restaurants/le-royal/donnees.json` (prix fr-BE, horaires en phrase, libellés de famille sans note de méthode). Pages : `/`, `/carte/` (64 lignes, 13 familles en `<details>`, index collant, filtre JS progressif, sélection illustrée, grille vin du patron), `/la-place/`, `/infos/` (numéro en très grand, seule apparition), `404`.
- Photos converties en WebP dans `src/assets/photos/` (sinon Astro émet les JPG/PNG d'origine dans `_astro/` et R19 échoue). OG 1200×630 composées (PIL), favicon SVG/ICO, apple-touch-icon.
- Build : `scripts/q.sh le-royal-raw-skills-build node scripts/build-site.mjs sites/le-royal-raw-skills` OK ; `verifier-livraison.mjs` : OK R19 (5 pages).

## Fait en phase 2 (mouvement, interactions, états, mobile)
- Skills Emil Kowalski téléchargées (`emilkowalski/skills` @ 3ee2f06, dans `~/.claude/skills/`) : emil-design-eng (courbes `--ease-out` 0.23,1,0.32,1 et `--ease-in-out` 0.77,0,0.175,1, jamais `scale(0)`, appui `scale(0.97)`), choreograph (délais qui rétrécissent, une entrée par conteneur).
- `src/styles/mouvement.css` + `src/scripts/mouvement.js` (importés par Base.astro ; classe `.mv` posée par un script inline du head seulement si `prefers-reduced-motion: no-preference`).
  - **Séquence d'entrée** (CSS, ~900 ms) : photo du héros qui remonte (inset), couronnes de la frise qui se lèvent une à une, h1, puis chapeau/note/actions. Non rejouée après une transition de page (`pagereveal` → `html.arrivee-vt`).
  - **Révélation liée à l'objet** (IntersectionObserver, une fois) : les dents de chaque Crenelage se lèvent (scaleY 0,2 → 1) ; le bord de chaque MasqueCouronne passe de plat à couronné ; les pointes des cartes du vin du patron se lèvent en décalé.
  - **Interaction signature** (carte) : une couronne unique glisse dans l'index vers la famille lue (scrollspy, `aria-current="location"`) et au survol/focus, avec un saut ; index horizontal mobile recentré sans défiler la page. Écart mesuré 0 px (390 et 1440).
  - **Transition de page à élément partagé** : `@view-transition { navigation: auto }`, `view-transition-name: titre-page` sur le h1, en-tête figé ; groupe 480 ms, ancien titre effacé en 200 ms, nouveau à 220 ms, nouvelle page à 360 ms (aucune superposition, images vérifiées au ralenti ×0,1).
  - **Survols** : liens `.lien` = épaisseur + décalage du soulignement + couleur ; logo = translation/rotation + luminosité ; boutons = crénelage (clip-path) + fond + appui ; titres de famille = translation + couronne ; sélection de la carte = bord couronné plus haut + contraste. Mesure : 19 liens, aucun sous 2 propriétés (hors lien d'évitement, focus seul).
- **États** : filtre de la carte avec message vide (`role="status"`, guillemets à espace insécable), famille ouverte soulignée, focus-visible inchangé.
- **R16 / R17 mobile** : barre d'action « Réserver une table » fixe sous 640 px (après le pied KYW dans le DOM, `padding-bottom` du body) ; elle et le bouton d'en-tête s'effacent tant qu'un autre bouton de la page est à l'écran → une seule action par écran (mesuré 390/768/1440, 5 pages). Héros mobile : texte remonté de 1,6 rem seulement (la frise ne couvre plus l'ardoise) ; à 390×844 h1 381–472 px, image et CTA dans le premier écran.
- Corrections : chapeau de la carte (« belge. Accompagnements »), ouverture infos centrée (h1 à 287 px du haut à 1440), 404 en pleine hauteur (une seule action à l'écran).
- Reduced motion : pas de `.mv`, h1 opacité 1, aucune animation (mesuré). Glyphes Unicode d'icônes dans dist : 0. Aucune erreur console.
- Build `scripts/q.sh le-royal-raw-skills-build node scripts/build-site.mjs sites/le-royal-raw-skills` OK ; `verifier-livraison.mjs` OK R19 (5 pages, polices 40,2 Ko).

## Fait en phase 3 (QA)
- Contrôle R1 à R22 et relecture R20 : voir CONTROLE.md ; placeholders : RAPPORT.md.
- Corrections appliquées, rebuild et `verifier-livraison.mjs` OK.

## Reste
- Rien de bloquant. Non passés : Refero, web-typography, test sur appareil réel.

## Pièges
- Lancer `verifier-livraison.mjs` depuis la racine du dépôt (chemins relatifs à `dist/`).
- Le serveur de mesure : `.claude/skills/awwwards/scripts/serve.mjs dist --port <n>`, tuer par son PID.

## Décisions / hypothèses
- Menu des fêtes patronales non affiché (dates inconnues, probablement périmé, R14). Ardoise des moules du mardi et du jeudi à 20 € : texte littéral de l'ardoise (photo 04), sans conditions.
- Desserts affichés « Desserts du moment » ; familles « (extraits) » suivies de « Sélection ; la liste complète est présentée à table. »
- Unique avis cité (négatif) non utilisé ; note Google 4,0 / 577 avis en clair dans le premier écran (O5).
- Horaires identiques 7 j/7 → une phrase (R15) ; JSON-LD avec openingHours issus de donnees.json.
- Vin du patron sorti de la liste de familles et présenté une seule fois en grille (R15, O6).
- Lien itinéraire Google Maps construit depuis `geo` de donnees.json.

## Publication (agent publication, test de phase)
- Variante raw-skills : REVUE-3 PUBLIABLE (F0/F1/F2 : 0). Build de contrôle OK (noindex, pied KYW).
- Index régénéré (dist/index.html : lien /le-royal/raw-skills/ présent). Vérification locale OK (port 4620, serveur arrêté).
- Poussé sur la branche de travail, pas sur « publication » : la mise en ligne reste à faire par la session de correction (scripts/publier.sh).
- Non publié : aucune variante.
