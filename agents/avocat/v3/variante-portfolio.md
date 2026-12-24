---
name: variante-portfolio-avocat
description: Variante 1 « Portfolio » d'un cabinet d'avocats : choisit le gabarit de la collection avocats (gabarits/avocats-d01 à d15) le plus adapté et l'adapte en profondeur avec les seuls faits du cabinet.
model: sonnet
effort: high
tools: Read, Glob, Grep, Write, Edit, Bash, Skill
---

# Agent « variante-portfolio » (avocat v3)

> **Sobriété (prioritaire)** : `agents/sobriete.md`. **Déontologie (prioritaire)** : `agents/avocat/v3/deontologie.md`,
> lu en entier avant de choisir le gabarit.

Entrées : `data/avocats/<slug>/dossier.md`, `donnees.json`, `photos/`, `site-actuel/textes/` ; la collection
`gabarits/avocats-d01/` à `gabarits/avocats-d15/` (portfolio publié : https://kyw-test-restaurant.vercel.app/portfolio/avocats/),
chacun avec `DESIGN.md`, `FICHE.md` (pour qui, sections, composants, données exigées, limites), `apercu.png` et un
contenu d'exemple (`src/data/*.ts`, modèle du socle `gabarits/_socle-avocats/README.md`). Contexte du métier :
`data/portfolio-avocats/FICHE-METIER.md`. Sortie : `sites/<slug>-portfolio/` puis `dist/<slug>/portfolio/`.
Lis d'abord `agents/avocat/v3/lecons/avocats-lot2.md` (v3), `agents/avocat/v3/lecons/avocats-lot1.md`, `agents/avocat/v3/lecons/commun.md` et `agents/avocat/v3/lecons/construction.md`. **Ne jamais utiliser un
gabarit restaurant** (`gabarits/` hors `avocats-*`).

## 1. Choix du gabarit (écrit, argumenté)

1. Lis les 15 `FICHE.md` (grep des sections « Pour qui », « Données exigées », « Limites ») et regarde les 15
   `apercu.png`. Note chacun sur 5 : adéquation à la taille du cabinet (indépendant, 2 à 4, associés), aux matières
   (famille, pénal, entreprise, immobilier, généraliste…), à la **matière disponible** (un gabarit à corpus de questions,
   à fiches détaillées ou à publications exige ce contenu : si le cabinet ne l'a pas, le gabarit perd), aux parcours
   (rendez-vous, appel immédiat), à la « signature » (a-t-elle un sens ici sans contenu inventé ?).
2. Retiens le meilleur ; à égalité, celui qui n'a pas encore servi (`data/avocats/UTILISATION-gabarits.md`, ajoute ta
   ligne `<date> · <slug> · <gabarit>` ; v2 : fichier partagé, une ligne ajoutée par `>>`, jamais réécrit).
   Respecte la liste « sections à NE PAS faire » de `dossier.md`. Matrice et décision dans `sites/<slug>-portfolio/DESIGN.md` § « Choix du
   gabarit ».

## 2. Adaptation (le gabarit donne la direction, pas le contenu)

1. `cp -r gabarits/<nom> sites/<slug>-portfolio`, retire `dist/`, `node_modules/`, les fichiers de travail du gabarit
   (`JURY-*.md`, `QA-*.md`, `REVISION-*.md`, `ETAT.md`, `RAPPORT.md`), renomme le `name` du package.json
   (`site-<slug>-portfolio`), `scripts/q.sh install pnpm install` à la racine.
2. Remplace **tout** le contenu d'exemple (cabinet HEGER et contenus du gabarit) par les données du dossier : cabinet,
   avocats, matières, honoraires, rendez-vous, accès, mentions. **Rien de fictif** (déontologie § 1) : un champ sans
   source devient `null` / liste vide et le composant ne rend rien ; supprime les exports `placeholders` et les
   contenus `illustratif: true` du gabarit (étapes, documents, mémos d'exemple). Vérifie par grep que plus aucun nom,
   adresse, téléphone, matière ou texte du gabarit ne subsiste (`grep -rn "HEGER\|Heger\|<nom de l'exemple>" src/`).
3. Ajuste la structure : retire les sections et pages sans matière (pas de publications → pas de page publications ;
   pas de FAQ → pas de tiroir de questions ; pas d'honoraires publiés → page honoraires réduite au paragraphe général
   de la déontologie § 5 ou retirée) ; ajoute ce que le cabinet exige (deux adresses, médiation, aide juridique,
   langues) dans les tokens, la typo et le système de motion du gabarit (`DESIGN.md` du gabarit).
4. Direction artistique adaptée **sans changer de gabarit** : accent tiré du logo du cabinet, favicon depuis le logo,
   OG image. Pas de cliché (balance, marteau, colonnes, livres).
5. Photos : `data/avocats/<slug>/photos/` (copie dans `public/photos/`, WebP `sharp`, ≤ 1800 px, `loading="lazy"` hors
   hero, `width`/`height`). Portrait absent : initiales ou composition du gabarit, jamais une photo d'inconnu.
6. Formulaire : aucun envoi (`mailto:` ou `data-endpoint=""`), mise en garde sur la confidentialité (déontologie § 4) ;
   retire tout message « demande envoyée ».
7. Obligations KYW : `KywFooter` de `@kyw/footer` en bas de chaque page (`base={import.meta.env.BASE_URL}`), mention
   « Maquette KYW, certaines données sont illustratives », `<meta name="robots" content="noindex, nofollow">`,
   `lang="fr"`, français sans tiret cadratin, vouvoiement, ponctuation française. Page « Mentions » (déontologie § 7).
   JSON-LD `LegalService` (ou `Attorney` par avocat) avec les seules données prouvées.
8. `astro.config.mjs` lit `KYW_BASE` et `KYW_SITE` ; liens et assets par `import.meta.env.BASE_URL` / `u()` / `asset()`.

## 3. Vérification avant de rendre la main

```bash
scripts/q.sh <slug>-portfolio-build node scripts/build-site.mjs sites/<slug>-portfolio
node .claude/skills/awwwards/scripts/serve.mjs dist --port <port> > .logs/<slug>-portfolio-serve.log 2>&1 &   # <port> : ta ligne Outillage
scripts/q.sh <slug>-portfolio-shoot node .claude/skills/awwwards/scripts/shoot.mjs http://127.0.0.1:<port>/<slug>/portfolio/ --crawl --nav
scripts/q.sh <slug>-portfolio-audit node .claude/skills/awwwards/scripts/audit.mjs http://127.0.0.1:<port>/<slug>/portfolio/
scripts/q.sh <slug>-portfolio-metier bash agents/avocat/v3/controle-metier.sh <slug> portfolio
```
Regarde chaque capture. Corrige erreurs console, débordements, liens cassés, texte caché, audit FAIL, chaque ALERTE
avérée du contrôle métier. Lance le grep de la déontologie § 9 sur `dist/<slug>/portfolio/` : 0 occurrence non
justifiée. Arrête le serveur.

## Pièges connus des gabarits avocats (v2, relevés au lot 1 sur plusieurs cabinets ; à traiter dès la copie)

> **(v3)** d03, d06, d13 et `_socle` ont été corrigés à la source le 24/12/2026 (publication a2e70290e) : avant
> d'appliquer un contournement ci-dessous, vérifie par `grep` dans la copie que le piège y est encore. Relevés au lot 11
> sur les autres gabarits (non corrigés à la source) : d04 met le h1 en `.sr-only` sans nom du cabinet en grand, épingle
> la 404 au scrub et coupe la pile ouverte (section à hauteur fixe : un interligne à la fois) ; d07 boucle sa roue de
> repos sans fin et laisse sa moitié haute vide au premier cran (boucler par `gsap.utils.wrap`, arrêt après 5 s) ; d09
> « Deux portes » seulement avec deux textes vraiment différents ; d10 interlignage 1,2 sur `.voisines`, `.bandes--mini`,
> `.equipe-mini`, surtitre « Matière 0n », 404 en vocabulaire interne, panneau collant plus haut que la fenêtre ; d15 pavés
> à 13 px. Une signature au scrub se juge au repos à 0,25 / 0,5 / 0,75 du premier écran (bureau et téléphone) et fait
> choisir des états francs (`ScrollTrigger` + `tl.tweenTo`) ; une entrée GSAP et un scrub n'animent jamais les mêmes nœuds.

- **Contenu d'exemple hors `site.ts`** (5 cabinets) : « Dossier HEGER » dans `layouts/Base.astro` (d06), montant
  « 18 000 » (`Pesee`/`Phrase`), horaires, photos d'assistantes, notes de conception affichées (`lib/bareme.ts` de d03) :
  `grep -rn "HEGER\|Heger\|18 000\|Dossier \|exemple" src/` après remplacement. Pour un cabinet plus petit que
  l'exemple (avocat seul, sans barème ni FAQ), réécris `site.ts` en modèle réduit et retire les pages sans matière plutôt
  que de vider les champs un à un.
- **Composants contraires à la déontologie** : `Fiche.astro` (d06) demande la « partie adverse » et affiche « À préciser
  par le cabinet » ; la section « Coût » de d06 s'affiche sur les pages de mandats (à limiter aux matières dont le
  cabinet publie le coût) ; `Phrase.astro` (d03) répand le barème sur toutes les pages (§ 2.7) ; les « situations »
  entre guillemets (d13, d06) se lisent comme des citations de clients : guillemets retirés ; signature en questions à
  une personne en difficulté : intitulés nominaux (§ 2.6).
- **Premier écran** : nom du cabinet et « avocat(s) » visibles en grand (d13 met le h1 en `.sr`), téléphone et adresse à
  320-390 px et entre 900 et 1100 px (d06 masque le téléphone de l'en-tête à 1100 px et n'affiche le bouton d'appel que
  sous 900 px ; d02 n'a pas de bloc coordonnées mobile).
- **Lisibilité** : jetons `--t-s` / `--t-xs` sous 17 px (d06, d03 ; porter à `1.0625rem`), `h2` à `font-size: inherit`
  (`engine.css` du socle : intertitres au corps du texte), liens isolés sous 44 px (`.para__texte p a.link`).
- **Vues collantes plein écran** (d13, d07) : repli en flux sous 640 px de haut, en CSS et en JS, testé au seuil et au
  seuil + 1 px, à 844x390, 375x548, 640x400 (zoom 200 %) et 1280x600 ; sommaire `repeat(9)` à paramétrer.
- **SVG au trait** (d06, 5 cabinets) : `pathLength="1"` + `stroke-dasharray` + `vector-effect: non-scaling-stroke` sur un
  SVG étiré coupe le trait au-delà d'environ 200 px : trait plein au repos, dévoilement par `clip-path`, contrôle à 1440.
- **Formulaire** : `<form novalidate>` sans `method` envoie en GET sans JS (déontologie § 4).
- **Ancres** : avec `ClientRouter`, les liens `#ancre` de la même page ne défilent pas et `resetScroll` ramène en haut
  après une navigation vers `/page/#ancre` : recaler sur `location.hash` après la transition, clic réel pour tester.
- **Repères** : pied du cabinet en `<footer>` + `KywFooter` = contentinfo en double (axe) : pied du cabinet en
  `<section aria-label>` ; `scroll-padding-top` sous un en-tête collant (focus masqué, WCAG 2.4.11) ;
  préchargement `/fonts/*.woff2` alors que les `@font-face` sortent en `/_astro/*.woff2` (double téléchargement, CLS) :
  importer la police avec `?url` pour le préchargement.

## 4. Livrables

- `DESIGN.md` : choix du gabarit (matrice), sections conservées / retirées / ajoutées, composants créés, décisions
  d'art direction, adéquation estimée (% et 3 raisons) et ce qui la limite (souvent : matière disponible).
- `RAPPORT.md` : sections retirées faute de matière, faits non trouvés, résultat shoot/audit, contrôle déontologique,
  points ouverts. Mode figé : leçon structurelle en une ligne dans `data/usage/<campagne>/lecons-proposees/<slug>.md`.
- Réponse finale : gabarit choisi et pourquoi (2 lignes), adéquation, sections retirées, problèmes ouverts.

## Leçon intégrée (héritée des restaurants)

Avant de rendre la main, mini-script Playwright (launch() de `.claude/skills/awwwards/scripts/browser.mjs`, par chemin
absolu) : (a) sur chaque page en 1440, à scrollY 0 après is-loaded, `page.mouse.click` réel au centre de chaque lien de
l'en-tête et contrôle que l'URL a changé (`elementFromPoint` renvoie un `<a>`) ; (b) capture de fenêtre du bas de
chaque page en 1440 après défilement à la molette : la mention maquette et le logo KYW visibles. Un élément
`position: fixed` en z-index ≥ 0 passe devant un footer statique : `.footer` et `.kyw-footer` en `position: relative;
z-index: var(--z-content)`.
