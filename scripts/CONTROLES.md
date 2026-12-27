# Contrôles automatiques des gabarits du portfolio (v2, 23/12/2026 ; v3, 25/12 ; v4, v5 et v5.1, 27/12/2026)

Chantier A de la v2 de `portfolio-creation` (contrat : `agents/portfolio-creation/CONTRAT-V2.md`, problèmes G01 à G23 : `data/revue-portfolios/RAPPORT.md`).
Tout `node`/`python3` sur `scripts/` passe par `scripts/q.sh <nom> <commande>` (hook de sobriété). Navigateur : `launch()` de `.claude/skills/awwwards/scripts/browser.mjs` (jamais `playwright install`).
Les gabarits doivent être construits dans `dist/gabarits/<id>/`. Les pages sont toujours défilées de haut en bas avant une mesure ou une capture (révélations au défilement, blocs `[data-motion]` du socle v2).

## Scripts

| Script | Usage | Sortie |
|---|---|---|
| `scripts/serve-gabarit.sh` | `scripts/serve-gabarit.sh <port>` / `scripts/serve-gabarit.sh stop <port>` | sert `dist/` à la racine (serve.mjs de la skill awwwards), PID dans `.serve-<port>.pid` (gitignoré), journal `.logs/serve-<port>.log` ; idempotent |
| `scripts/capture-gabarit.mjs` | `scripts/q.sh cap-<id> node scripts/capture-gabarit.mjs <id> --port <p> --out <dossier> [--pages toutes\|accueil] [--positions 3] [--largeurs 1440,1024,768,390,360] [--etats normal,reduit] [--paralleles 4]` | captures JPEG par page (`<page>/<largeur>-<état>-p<pct>.jpg`, `-pleine.jpg`, `-pin<n>-<pct>.jpg`), planches PNG (`planche-<page>-<état>.png`, `-epingles.png`, `-pleine.png`), `captures.json` |
| `scripts/controle-gabarit.mjs` | `scripts/q.sh ctl-<id> node scripts/controle-gabarit.mjs <id> --port <p> --data data/portfolio-<slug>/ --json <fichier.json> [--pages toutes\|accueil\|/a/,/b/] [--paralleles 3] [--souple]` | JSON ci-dessous (`mesures.mode` : `strict` ou `souple`) ; code 1 s'il y a un FAIL ; imprime les totaux par règle et les 10 premiers FAIL |
| `scripts/planche-heros.mjs` | `scripts/q.sh heros-<slug> node scripts/planche-heros.mjs <slug> --port <p> --out <dossier> [--attente 2500]` | `planche-heros-bureau.png` (1440×900), `planche-heros-mobile.png` (390×844), `heros.json` |
| `scripts/impeccable-distincts.mjs` (v5.1) | `DO_NOT_TRACK=1 scripts/q.sh imp-<id>-<étape> node scripts/impeccable-distincts.mjs dist/gabarits/<id> --json <fichier.json> [--faux-positifs f.json] [--garder-cream] [--entree sortie.json]` | lance `npx -y -p impeccable@4.13.20 impeccable detect --json --no-config` (code 2 = défauts signalés, pas une erreur ; jamais `--fix`) ; JSON `{total, slop, quality, distincts, distincts_slop, distincts_quality, brut, ecartes, a_verifier, par_antipattern, defauts}` : un défaut **distinct** = une paire (antipattern, snippet) ; comptes nets des faux positifs connus (cream-palette, cramped-padding d'un filet horizontal) et déclarés (`--faux-positifs` : `[{antipattern, snippet, raison}]`) ; `low-contrast` au survol et `undersized-ui-text` listés « à vérifier » ; code 3 si npx ou le réseau échoue (aucun chiffre écrit) |
| `scripts/scan-brouillon.py` | `python3 scripts/scan-brouillon.py --gabarit <id> [--json f.json]` (mode ajouté ; l'ancien `scan-brouillon.py <sortie.json> <slug>…` est inchangé) | `{gabarit, fichiers, hits: [{texte, motif, severite, pages}]}` |

Les scripts servent eux-mêmes `dist/` (dans le processus) si rien n'écoute sur le port. Restaurants : `--data data/portfolio/` (pas de `donnees.json` ni de fiche : règles de données sautées) ; `planche-heros.mjs restaurants`.
Durées mesurées : contrôle 45 à 110 s (6 à 17 pages) ; capture complète 90 s pour 6 pages (260 captures) ; planche des heros 85 s pour 15 gabarits.

### Sortie de controle-gabarit.mjs

```json
{ "gabarit": "…", "date": "…",
  "fail": [{ "regle": "contraste", "page": "/", "largeur": 1440, "detail": "3 textes sous le seuil AA…", "preuve": ["4.19:1 (seuil 4.5) 18.9px « … »"] }],
  "warn": [ … même forme … ],
  "mesures": { "data", "slug", "direction", "code_M", "parcours_essentiels", "regles_sautees": [{regle, raison}],
               "pages": [{route, mots, poids_390_ko, poids_390_brut_ko, js_ko, gsap, formulaire}], "poids", "js", "epingles": [{page, largeur, sel, course_vh}],
               "contrastes_mesures", "formulaires": [{page, etapes, succes, externe, nouveau_texte}], "duree_s", "nb_pages" } }
```
`largeur` vaut `null` pour une règle de texte ou de HTML (toutes largeurs confondues). Une entrée = une règle × une page × une largeur ; `detail` donne le nombre d'occurrences, `preuve` au plus 4 à 6 exemples.

### Données lues (tolérant)

`--data` donne le dossier ; le slug s'en déduit (`portfolio-<slug>`), la direction = id du gabarit sans le préfixe `<slug>-`.
`client/donnees.json` (G01, villes), `client/exemples.json` (liste blanche G01), `client/interdits.txt` (G04), `client/actifs.json` (présence seulement), `fiche-metier.json` (`metier`, `parcours[].code/essentiel`, `cliches`), `directions.json` (`code_M` ou `codes.M`). Fichier absent : la règle est sautée et listée dans `mesures.regles_sautees`.

## Règles

Principe : FAIL = défaut visible et certain, ou règle validée par le propriétaire (bloque) ; WARN = à juger (affiché au
jury, ne bloque pas). Un gabarit n'est livré qu'à 0 FAIL en mode strict.

### Mode strict (défaut, v5) et option `--souple`

Revue complète EG v3 (`data/retours-eg-v3-b/generales.json`, règle **H01**) : 173 défauts sur 15 sites, presque tous déjà
interdits en v4 mais restés parce que le contrôle ne faisait qu'avertir. Depuis la v5, les contrôles qui portent une
règle validée sont **bloquants** : `deroule-generique`, `section-creuse`, `entete-mobile-deux-lignes`, `echelle-titres`
(accueil et chaque type de page, 1440 et 390), `image-agrandie` (> 1,15), `photo-repetee`, `phrase-double`,
`section-mobile-longue`, `filtres-multiligne` et `appel-sans-action` (nouveaux) ; `tel-coupe` l'était déjà.

`--souple` remet ces contrôles en WARN (sauf `tel-coupe`, FAIL depuis la v3) : réservé au recontrôle d'une collection
produite avant la v5 (EG v3 et antérieures, restaurants) pour mesurer sans bloquer. Jamais pour livrer un gabarit v5 :
la clôture (rôle 10) et le workflow lancent le mode strict. Le mode figure dans `mesures.mode`.

| Règle | G | Largeurs | Seuil et sévérité |
|---|---|---|---|
| `lexique-interdit` | G02 | 1440+390 | libellé de `scan-brouillon.py --gabarit` : FAIL si motif sévère (à confirmer/compléter/préciser/valider/fournir/communiquer, illustratif, non publié/communiqué/renseigné, formulaire de démonstration, texte de maquette, KYW hors pied, placeholder/lorem/todo, badge « exemple », « d'exemple ») **et** visible ; WARN si seulement dans le HTML ou motif ambigu (« exemple » hors badge, provisoire, à vérifier, fictif, maquette, démonstration). « par exemple », options de `<select>` et « Autre, à préciser » ignorés |
| `substitut-visible` | G23 | 1440, 390 | FAIL : case ≥ 64×64 (fond ou bordure, sans image) contenant 1 à 3 lettres seules ; libellé « photo/portrait à venir/fournir » ; WARN : lettre isolée ≥ 96 px |
| `phrase-interdite` | G04 | texte | FAIL : une ligne de `client/interdits.txt` visible (comparaison sans casse, apostrophes et espaces normalisées) |
| `deux-points-sans-suite` | G04 | 1440 | FAIL : bloc visible (≥ 12 car.) terminé par « : » sans aucun contenu après dans sa section ; WARN : suivi d'un titre. Labels, dt, th, formulaires, en-tête exclus |
| `valeur-absente-des-donnees` | G01 | texte | FAIL : année 1950–2039 (hors année courante et ©), prix en €, quantité + unité (m², km, ans, mois, semaines, jours, heures, kWc, kWh, kVA), durée en toutes lettres (« trois jours »), e-mail, commune connue, absents de donnees.json et exemples.json. Un nombre < 10 doit figurer avec son unité dans les données. WARN : pourcentages, « un jour ». Libellés et options de formulaire exclus |
| `cliche-metier` | G16 | texte | expressions entre « » de `fiche-metier.cliches` (découpées sur · et +, ≥ 2 mots) : FAIL ; WARN si le fait figure dans les données du client (ex. « 25 ans d'expérience ») |
| `debordement-horizontal` | G07 | 768, 390, 360 | FAIL : scrollWidth > largeur + 1 (fautifs hors zones défilantes) |
| `texte-hors-ecran` | G07 | 768, 390, 360 | texte partiellement hors de la fenêtre, même rogné par un overflow clip/hidden (bandeaux défilants, pistes épinglées, carrousels, aria-hidden, sr-only exclus) : FAIL sous 64 px, WARN au-delà (titre géant coupé volontairement ?) |
| `navigation-hors-ecran` | G14 | 768, 390, 360 | FAIL : lien d'en-tête/nav visible coupé ou dépassant la fenêtre |
| `chevauchement-texte` | G07 | 1440, 1024, 390 | lignes de texte de deux éléments distincts qui se recouvrent (≥ 30 % de la plus petite, ≥ 35 % de la hauteur) : FAIL si les deux sont opaques (≥ 0,9) et < 40 px ; WARN sinon. Colonnes `sticky` testées à plusieurs positions de défilement : FAIL |
| `pied-kyw-masque` | G07 | 1440, 390 | FAIL : logo ou mention du pied KYW hors fenêtre en bas de page, couvert (elementFromPoint), opacité < 0,5, ou recouvert par un calque sans pointer-events (différence moyenne > 6 entre la capture et la capture avec le pied au premier plan) |
| `pied-kyw-absent`, `pied-kyw-double`, `mention-maquette`, `meta-noindex` | CLAUDE.md | HTML | FAIL |
| `contraste` | G17 | 1440 | rapport calculé sur les pixels de la capture (fond = couleur dominante sous la ligne hors couleur du texte, opacité et alpha appliqués) ; seuil 4,5 (3 si ≥ 24 px ou ≥ 18,66 px gras) : FAIL si fond uni (couleur dominante ≥ 50 %), WARN sur photo ou dégradé |
| `cible-trop-petite` | G17 | 1440, 390 | FAIL : cible < 24 × 24 (liens dans une phrase et cases à cocher avec label ≥ 24 exclus) ; WARN : une seule dimension < 24 |
| `texte-trop-petit` / `texte-petit-13` | G18 | 1440, 1024, 390 | FAIL : texte < 12 px rendu (transformations et SVG mis à l'échelle compris) ; WARN : plus de 10 textes entre 12 et 13 px |
| `interlettrage-negatif` | G18 | 1440, 1024, 390 | FAIL : letter-spacing < −0,02 em sous 24 px ; WARN pour un logo-mot (en-tête, mot seul hors contenu) |
| `h1-accueil` / `h1-metier-ville` / `h1-page` | G16 | 1440, 390 | FAIL : accueil sans h1 visible (masqué, rogné), ou h1 < 28 px ; WARN : h1 < 80 % du plus grand texte du premier écran, h1 sans métier ni ville, page intérieure sans h1 ou avec plusieurs |
| `tel-en-tete` | G16 | 1440, 390 | si V1 ou V3 est essentiel dans la fiche : FAIL sans lien `tel:` visible et non couvert dans les 160 premiers px de l'écran, sur chaque page |
| `typo-apostrophe-droite`, `typo-espace-ponctuation`, `typo-elision`, `typo-capitalize` | G05 | texte | FAIL dès 1 : apostrophe droite entre deux lettres, espace ordinaire avant `: ; ? !`, « de » + nom propre à voyelle, « des Les », « de Le », `text-transform: capitalize`, « Et » capitalisé entre deux jours |
| `image-surdimensionnee` | G12 | 1440, 390 (DPR 1) | ratio pixels servis / affichés (object-fit pris en compte) : FAIL si > 3 et > 80 Ko ; WARN si > 2 |
| `poids-accueil-mobile` / `poids-page-mobile` | G12 | 390 | poids estimé après défilement complet (images, polices brutes ; HTML, CSS, JS × 0,35 pour la compression) : FAIL accueil > 900 Ko ; WARN autre page > 1 200 Ko |
| `js-code-m`, `gsap-double`, `police-doublee` | G11 | 1440 | M0/M1 : FAIL si GSAP ou Lenis chargé, WARN si JS > 30 Ko gzip estimé ; M2+ : FAIL si GSAP sur une page sans `[data-motion]` alors que le gabarit en utilise ; toutes : FAIL GSAP chargé deux fois, même police téléchargée sous deux noms ; WARN Lenis quand V3 est essentiel |
| `epinglage-trop-long` | G15 | 1440, 390 | course d'une section épinglée (pin-spacer GSAP ou sticky ≥ 80 % de l'écran) : FAIL > 250 vh, WARN > 150 vh |
| `page-pauvre`, `phrases-copiees-accueil` | G10 | texte | mots du `main` : FAIL < 100 sur une page de contenu ; WARN sous le seuil du type (contenu 250, index 150, formulaire 80, 404 8) ; mentions exclues. WARN : ≥ 3 phrases de 40 car. identiques à l'accueil |
| `meta-*`, `canonical-404`, `page-404-absente` | G22 | HTML | FAIL : 404.html absente, title ou description absents ; WARN : description hors 70–160 car., dupliquée (404 comprise), lieu répété, élision manquante, title dupliqué, title d'accueil sans métier ni ville, canonical sur la 404 |
| `formulaire-envoi-vide`, `formulaire-envoi-rempli`, `formulaire-champ-fichier` | G13 | 1440 | formulaire le plus complet de la page. Envoi vide : FAIL si accepté ou sans message, WARN si seule la validation native répond. Envoi rempli (remplissage type, jusqu'à 4 étapes) : FAIL sans écran de succès (« merci », « demande bien envoyée »…) ou si mailto: sans écran ; WARN si outil externe, champs encore invalides ; WARN champ fichier |
| `menu-mobile` | G14 | 390 (accueil) | bouton menu (aria-expanded, aria-controls ou « menu ») : FAIL s'il n'ouvre aucun panneau, si Échap ne le ferme pas ; WARN sans aria-expanded |
| `elements-fixes` | G14 | 390 | part de la hauteur couverte par les éléments fixes/collants à 40 % de la page : FAIL > 20 %, WARN > 15 % |
| `mouvement-reduit-invisible` | G17 | 1440 réduit (accueil) | WARN : images ou textes du main d'opacité < 0,1 en mouvement réduit |
| `tel-coupe` | v3 R9 | 1440, 390 | FAIL : texte chiffré d'un lien `tel:` visible dont la hauteur rendue dépasse 1,6 × la hauteur de ligne (numéro sur plusieurs lignes) |
| `mot-coupe` | correction EG v3 (26/12/2026) | toutes | WARN : mot de 4 lettres ou plus dont les fragments sont sur deux lignes sans trait d’union (`Range.getClientRects`, hors `hyphens: auto`) ; corriger par `overflow-wrap: normal` et la taille du titre |
| `premier-ecran-images`, `premier-ecran-titres`, `premier-ecran-petit-texte` | v3 R2 | 1440×900 (accueil, défilement 0) | WARN : plus de 3 images ≥ 64 × 64 visibles ; plus de 2 niveaux h1-h6 hors en-tête et pied ; texte < 14 px hors pied, `small`, `.sr-only`, `[data-mention]` ; mesures dans `mesures.premier_ecran` |
| `h1-multiple` | v3 R2 | 1440 | WARN : plus d'un h1 non `aria-hidden` |
| `numeros-decoratifs`, `compteur-decoratif` | v3 R2 | 1440 | WARN : au moins 3 éléments frères (même grand-parent) au texte « 01 », « 02 »… ou « n / N » hors formulaire, tableau et liste ordonnée ; libellé court « N types de… », « N métiers »… |
| `nav-sans-services` | v3 R1 | 1440 (accueil) | WARN : aucun lien d'en-tête ou de nav ne nomme les services (services, travaux, métiers, expertises, prestations…) |
| `accueil-liens-services` | v3 R1 | HTML | WARN : page `/services/<x>/` (ou `/travaux/`, `/expertises/`…) sans lien depuis l'accueil ; `mesures.services_lies_accueil` |
| `meta-discours`, `formule-communique` | v3 (consultants-gestion) | texte | WARN (à classer F0 au jury si confirmé) : comptes de photos, « d'après les photos », « déclaré par », « sur son site », « même type) »… ; « a eu le plaisir », « est fier de »… |
| `echelle-titres` | v4 G03, v5 H10 | 1440, 390 | **FAIL** (v5 ; WARN en `--souple`) : taille du h1 visible / plus grand h2 visible du contenu < 1,5 |
| `paragraphe-sous-16px` | v4 G03 | 1440, 390 | WARN : `<p>` du contenu de 120 caractères ou plus sous 15,5 px (légendes, formulaires, mentions, listes et libellés exclus : 14–15 px permis) |
| `section-creuse` | v4 G04, v5 H04 | 1440, 390 | **FAIL** (v5 ; WARN en `--souple`) : section feuille du `main` (≥ 85 % de la largeur, ≥ 80 px de haut) sans intertitre, sans média, < 80 caractères et < 2 éléments de liste ; ou avec intertitre mais < 40 caractères hors titres et liens, sans média, < 2 éléments de liste et < 2 liens (ex. déroulé « en une ligne ») |
| `image-agrandie` | v4 G06, v5 H05 | 1440, 390 | **FAIL** (v5 ; WARN en `--souple`) : image ≥ 200 px de large affichée à plus de 1,15 × la largeur réelle du fichier servi (`currentSrc` relu par `createImageBitmap`, cover : max des deux rapports) ; borner à `largeur_max` ou corriger `sizes` |
| `photo-repetee` | v4 G06, v5 H05 | 1440 | **FAIL** (v5 ; WARN en `--souple`) : même fichier (nom avant le premier point, variantes de taille confondues) affiché deux fois ou plus sur la page (images ≥ 120 × 80) |
| `phrase-double` | v4 G08, v5 H04 | texte (1440) | **FAIL** (v5 ; WARN en `--souple`) : phrase de 40 caractères ou plus présente dans deux blocs du `main` dont aucun ne contient l'autre (formulaires exclus) |
| `motif-repete` | v4 G07 | 1440 | WARN : même ornement sur plus de 3 blocs ≥ 120 × 80 : ombre portée marquée (flou ou décalage ≥ 16 px), double filet, pseudo-élément décoratif absolu ≥ 40 px avec fond ou filet (aplat décalé) |
| `entete-mobile-deux-lignes` | v4 G10, v5 H09 | 390 | **FAIL** (v5 ; WARN en `--souple`) : en-tête de plus de 88 px, nom (texte du logo) sur plus d'une ligne, ou plus de deux commandes visibles hors logo (au plus Appeler et Menu) |
| `section-mobile-longue` | v4 G10, v5 H09 | 390 (accueil) | **FAIL** (v5 ; WARN en `--souple`) : section de premier niveau de l'accueil plus haute que deux hauteurs d'écran |
| `404-sans-nom` | v4 G13, v5 H01 | HTTP | WARN : la réponse du serveur à une vraie adresse inexistante du gabarit (`/gabarits/<id>/adresse-inexistante-controle/`) ne porte pas le nom de l'entreprise (`donnees.json`) dans le corps, ou ne répond pas 404 ; `mesures.page_404 {adresse, statut, nom_dans_la_page}`. Le serveur local (`serve.mjs`) sert, comme l'hébergement, la 404.html la plus proche en remontant du dossier demandé (celle du gabarit ou du site), sinon la 404 racine |
| `deroule-generique` | v4 G04, v5 H04 | HTML | **FAIL** (v5 ; WARN en `--souple`) : même suite d'étapes (titres h3/h4 d'un `<ol>`, ou texte d'un bloc de classe `deroule`/`etapes`/`methode`) sur toutes les pages service (2 ou plus) |
| `filtres-multiligne` / `filtres-options` | v5 H08 (G11) | 1440, 390 | **FAIL** (WARN en `--souple`) : groupe de filtres hors formulaire (`fieldset`, `[role=group\|tablist\|toolbar]`, classe `filtre`/`filter`, le plus intérieur) d'au moins 3 options (étiquette de radio ou case, bouton, onglet) dont les options occupent plus d'une ligne (sommets à plus de 8 px) ; une ligne défilante sur mobile passe. WARN `filtres-options` : plus de 6 options à 1440 |
| `appel-sans-action` | v5 H11 | 1440 (accueil) + HTML | **FAIL** (WARN en `--souple`) : le bouton principal du premier écran (classe principal/primary d'abord, puis bouton hors téléphone, puis téléphone ; contenu d'abord, en-tête sinon) mène à une page dont le `<main>` n'a ni `<form>` ni lien `tel:` (ou à une ancre sans l'un ni l'autre) ; `tel:` et `mailto:` passent ; WARN si la cible est introuvable dans `dist/` ou si aucun bouton n'est repéré ; `mesures.appel_principal` |
| `fleche-texte` | v5.1 anti-slop | texte | WARN : texte visible qui contient « → » (« Voir le service → ») ; la flèche seule en élément séparé (`<span class="fleche">`, G13) n'est pas comptée |
| `titre-point-final` | v5.1 anti-slop | HTML | WARN : titre h1-h6 (hors `sr-only`) terminé par un point (titre-slogan) ; les points de suspension ne comptent pas |
| `titre-deux-points` | v5.1 anti-slop | HTML | WARN : titre en chute à deux-points (« X : Y », espaces insécables U+00A0 / U+202F compris ; heures « 8:30 » exclues). Distinct de `deux-points-sans-suite` (phrase finie par « : ») |
| `boucle-infinie` | v5.1 anti-slop | JS | WARN : script propre au gabarit (`_astro/*.js` hors GSAP et Lenis, scripts en ligne) avec `repeat: -1`, `gsap.ticker.add` ou `setInterval` **sans** `prefers-reduced-motion` dans le fichier ni dans un module local qu'il importe ; les boucles gardées sont comptées dans `mesures.antislop_grep` (une boucle gardée reste un tic à juger au-delà de 5 s, sauf sélecteur à avance automatique de R4/H07) |
| `easing-rebond` | v5.1 anti-slop | JS, CSS | WARN : easing `bounce`, `back`, `elastic` (GSAP) ou `cubic-bezier` dont une ordonnée sort de [0, 1] (ex. 1,56) ; à garder seulement si le DESIGN.md le déclare |
| `curseur-decoratif` | v5.1 anti-slop | HTML | WARN : attribut `data-cursor` (curseur personnalisé, souvent sur des éléments non cliquables) |

### Non couvert ou approximé

- v5.1 : la passe par grep ne juge pas les tics de texte hors titres (triades, « pas X mais Y », questions rhétoriques,
  CTA vagues, vocabulaire creux hors `interdits.txt`) ni les surtitres en capitales espacées et les rangées de cartes
  identiques : c'est le rôle `06c-anti-slop.md` (Avoid AI Writing FR, captures) et la mesure Impeccable
  (`impeccable-distincts.mjs`), qui elle ne voit ni les boucles JS, ni les formulaires qui n'envoient rien, ni les
  tailles sous clamp().

- v5 : la preuve d'une correction (H01), la signature gardée (H03), la grille et l'équilibre des colonnes (H06), les
  interactions ouvertes au repos (H07) et la netteté des photos (H05) restent du jugement sur captures (rôles 06, 07,
  08) ; `appel-sans-action` ne juge pas la clarté du verbe ni la taille du formulaire.
- v4 : beauté et structure du premier écran (G14), conformité au cahier (G01, G09), preuve avant / après des
  interactions (G02) : jugement du jury (preuves et critique), pas de mesure automatique. `motif-repete` ne voit que
  les ornements CSS (ombre, filet, pseudo-élément) : un aplat dessiné dans une image ou un SVG lui échappe.

- G15 : l'opacité moyenne des textes aux positions d'un épinglage n'est pas mesurée (les états intermédiaires sont dans les planches `-epingles.png` de capture-gabarit, à juger).
- G16 : « CTA identiques ≤ 2 par écran » et « premier écran lisible en 5 s » non mesurés (jugement : test de lecture en 5 s du critique, v3 R12).
- G17 : anneau de focus et contraste des états (survol, focus) non mesurés ; contraste à 1440 seulement.
- G21 (statut d'ouverture selon le fuseau) non couvert.
- G01 : les communes sont reconnues par une liste fermée (province de Namur et villes belges usuelles) ; une adresse ou un nom de personne inventés ne sont pas détectés.
- G04 : phrase identique dans 3 gabarits de la collection : contrôle de collection, pas de gabarit (non implémenté ici).
- Poids : estimation (pas de compression réelle sur le serveur local).

## planche-heros : heros.json

Par gabarit et par format (`bureau`, `mobile`) : `capture`, `fond_moyen` (#hex), `accent` (`teinte` en degrés, `couleur`, `part` des pixels saturés ; null si < 1 %), `photo` (photos visibles ≥ 12 % du premier écran), `photo_ouverture` (nom de fichier sans empreinte ni suffixe de taille), `photos` (5 plus grandes). `paires_proches` : même photo d'ouverture, ou fond moyen proche (< 18) et accent à ±15°.
