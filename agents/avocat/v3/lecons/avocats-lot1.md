# Leçons retenues du lot 1 avocats (campagne avocats-1, 23-24/12/2026)

Tirées de `data/usage/avocats-1/lecons-proposees/*.md` (15 cabinets, ~330 lignes), des amendements de
`dev-resume.json` et des revues de correction (`data/review/<slug>/<variante>.json`). Seules les leçons générales et
vérifiées sur au moins deux cabinets (ou à fort impact) sont gardées ; le nombre de cabinets concernés est entre
parenthèses. Elles priment sur les leçons plus anciennes des autres fichiers. Règles de métier : `deontologie.md` (v2).

## Outillage (tous les rôles)

- Journaux : `scripts/q.sh <slug>-<variante>-<étape>` ; un nom générique (`build`, `corr-build`, `yp-build`) est écrasé
  par l'agent frère d'une autre variante, qui lit alors la sortie d'un autre site (6). Même règle pour les scripts
  temporaires, fichiers PID et dossiers de captures du scratchpad (partagé).
- Ports : celui de ta ligne Outillage (dérivé du slug et de la variante). Un port fixe (4400, 4321, 4503, 4620) était
  tenu par un autre agent : le serveur meurt en EADDRINUSE et la mesure passe sur le site voisin sans erreur (4).
  Vérifier la ligne « serving … » du journal et `kill -0 <PID>` avant de mesurer.
- Hook : refuse `cat`/`sed -n`/`head`/`tail` > 80 lignes (6) → outil Read ; refuse `curl`, `npx`, `planche.py`,
  `theme.mjs`, `capture.mjs` hors `q.sh` même dans un heredoc ou une boucle ; un refus annule toute la commande, éditions
  comprises (relire le fichier avant de re-mesurer) (5) ; un script multi-lignes s'écrit avec Write puis
  `scripts/q.sh <nom> bash <script>`. `npx` après `;` ou `&&` dans un `bash -c` est refusé : un appel q.sh par mesure.
- `serve.mjs` n'a pas d'option `--help` (lance un serveur sur « --help ») ; `--port 0` prend un port libre et l'écrit
  dans sa ligne « serving ». `shoot.mjs` peut dépasser 120 s par page : timeout 300 s.
- Playwright : un clic sur un lien `tel:` fait échouer les clics suivants de la page (ouvrir une page neuve) ; mesurer
  le focus ~700 ms après Tab (transition) ; un `pointerleave` de conteneur n'est pas reçu en saut direct.

## Git (arbre partagé par 3 variantes et jusqu'à 3 cabinets)

- Jamais `stash`, `pull`, `rebase`, `--autostash`, `checkout`, `reset`, `restore` : au lot 1, 11 publications sur 15 ont
  buté sur un rebase ou un autostash (fichiers non commités des autres, conflits sur `dist/index.html`, `data/suivi.html`,
  `.hallmark/log.json`), un stash est resté en plan et l'index principal a gardé des conflits UU d'une autre session.
- Commit par chemins explicites (`git add <chemins> && git commit -m … -- <chemins>`) ; jamais `dist/<slug>/` entier
  (un réviseur a embarqué la variante d'un agent frère en cours de révision) ni `ls -d data/usage/*/lecons-proposees`
  (fichiers des autres cabinets). Push seulement en avance rapide ; sinon la session mère synchronise (arbre séparé).
- Une copie de site client peut contenir un jeton (Mapbox) : le secret scanning bloque le push ; le masquer à la
  recherche.

## Recherche

- Partir du site du cabinet, pas de la base KYN : la personne de la base peut être absente du site, ou n'être qu'une
  collaboratrice ; l'adresse de la base peut être périmée (BCE, unité d'établissement) (6).
- Annuaire : `https://avocats.be/trouver-une-avocate?name=<nom>&bar=NAM` (curl via q.sh) ; `/fr/lawyer-search` et
  `/fr/trouver-un-avocat` répondent 404.
- Matières d'un avocat = celles qu'il pratique (fiche, page des matières), pas sa formation ; situations = liste de la
  page de la matière, pas les encarts répétés en pied de page (2). Annotations dans un champ `note`, jamais dans un champ
  affiché (2). Lire les PDF de conditions générales (honoraires complets, majorations, assureur) (3).

## Construction (toutes variantes)

- Contrôle métier après chaque build (`controle-metier.sh`) : il voit ce que le grep § 9 ne voit pas (lien du code en
  404, polices Google, notes de travail, montants hors contexte, placeholders fictifs, titres en question).
- Vérifier l'accueil ET les pages intérieures : l'agent captures n'en photographie qu'une partie (3) ; la 404 du crawl
  est celle de la racine de `dist/` (8 cabinets l'ont prise pour celle du site).
- Premier écran à 320, 360, 390, 1024x700, 1280x720, 1366x768 : un hero qui tient à 1440x900 passe sous l'en-tête
  plus bas (3) ; nav `flex-wrap` à 150-200 px de haut en mobile sans débordement détecté (2).
- `og.png` / `og.jpg` sont des captures figées : à refaire après tout changement de texte du premier écran, composées au
  navigateur avec les polices du site (glyphe « à » manquant sinon) (5).
- Typographie française sous Astro : `compressHTML` aplatit un U+00A0 collé à une expression (`&nbsp;`) ; un `\u00a0`
  écrit hors expression s'affiche tel quel (`grep -rl 'u00a0' dist/`) ; SplitText coupe sur l'insécable (« : » en début
  de ligne, 5 cabinets) : `<span class="nw">`.
- Liens de prose : jamais `inline-block` ni `min-height: 44px` (ligne coupée, interlignes écartés) ; cible 44 px pour
  les liens seuls sur leur ligne (3).
- Un `<a>` dans un `<template>` Astro sort en liens vides (2) : bloc `hidden` cloné ou `set:html`.

## Variantes

- **Portfolio** : pièges des gabarits avocats listés dans `variante-portfolio.md` § Pièges (d06 : 5 cabinets, d13 : 4).
- **Awwwards** : ancres + ClientRouter (5), SVG `pathLength` + `non-scaling-stroke` (7), état de repos sans fin (5),
  SplitText et insécables (5) : `variante-awwwards/phase-2.md` (v2). `engine.css` de la skill : `svg { max-width: 100% }`
  annule un SVG à `width: 200%` ; lien d'évitement visible si la surcharge perd en spécificité (`a.skip-link`) ;
  `text-decoration: none` retire le retour de survol des liens de texte. Jury : auto-notation (pas d'outil Agent).
- **Legacy** : polices auto-hébergées (Google Fonts restées sur 4 sites), sloplint `--render` par `--url` sur chaque
  route dès la phase 2 et jamais sur `dist/` (faux FAIL dans 13 cabinets), formulaire sans message « pas encore relié »
  ni placeholder d'exemple (7 et 8 sites), pied du cabinet en `<section aria-label>` (3) ; un waiver sloplint doit
  reprendre un mot de la page ; le gate 19 (tiret) n'accepte aucun waiver : écrire la graphie du cabinet au trait
  d'union ; `theme.mjs draw --job book` propose des blocs de restaurant (carte, créneaux) : les refuser.

## Revue et révision

- Contrôles croisés dès la passe 1 : couples avocat ↔ matière par script (4), tarifs contre la source entière (7),
  Mentions contre le § 7 (4), liens externes testés (15).
- Une révision vérifie son bloc au bureau ET au téléphone, à 320 px pour un tableau ; tranche les findings
  contradictoires avant de coder ; refait l'OG ; compare `git status` de `src/` au `dist/` commité.
- Une ALERTE se juge sur le rendu : un panneau animé capturé en pleine bascule, un tracé capturé moins de 4 s après la
  molette ou une section scrubbée capturée après retour en haut ne sont pas des défauts (4).

## Correction (identifier-rectifier-site-avocat)

- Ce que la correction a encore dû rattraper au lot 1 (119 problèmes, 31 bloquants) : notes de travail et
  « maquette » (11 cabinets), lien du code de déontologie (8), tarif hors de ses conditions ou prime de réussite
  présentée seule (3 cabinets, 5 sites), images de banque (1 cabinet, 3 sites), valeurs fictives de formulaire (4), conditions juridiques perdues (3), titre en question à une
  victime (1). Le contrôle métier les cherche dès l'identification.
- Faux positifs du scan brouillon : « par exemple » (texte juridique : écrire « notamment »), « démo » dans
  « démontrer » / « démocratie », « Administrations provisoires » (matière de droit belge).
