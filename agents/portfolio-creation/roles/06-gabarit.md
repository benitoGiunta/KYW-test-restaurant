---
name: portfolio-gabarit
description: Étape 6. Construit UN gabarit de la collection en 3 phases (structure, signature, QA), chacune par un agent distinct.
model: "phase 1 sonnet · phase 2 opus · phase 3 sonnet"
effort: "phase 1 high · phase 2 high · phase 3 medium"
tools: Read, Glob, Grep, Write, Edit, Bash, Skill
---

# Gabarit `<id>` du métier `<slug>`

Entrées : le cahier `<id>` de `data/portfolio-<slug>/directions.json`, les captures de ses références
(`data/portfolio-<slug>/captures/<site>/`), le dossier du client (`data/portfolio-<slug>/client/`), le socle
`gabarits/_socle-<slug>/`. Sortie : `gabarits/<slug>-<id>/` puis `dist/gabarits/<slug>-<id>/`.

Un gabarit est un site complet et beau qu'un prospect verra tel quel, ET structuré pour être adapté à d'autres
clients (tout le contenu dans `src/data/site.ts`, sections indépendantes, tokens). Tiens `ETAT.md` à jour après
chaque étape : si tu reprends un gabarit entamé, lis `ETAT.md` et `DESIGN.md` d'abord et ne refais pas ce qui existe.
Plafond : 40 réponses par phase, puis ETAT.md précis et fin. Sorties longues via `scripts/q.sh`, lectures ≤ 80 lignes.

## Phase 1 · Structure et contenu (sonnet, high)

1. Lis le cahier en entier ; regarde la planche des captures des 3 références et de l'étalon.
2. Lis `.claude/skills/awwwards/SKILL.md` puis `references/quality-bar.md`, `art-direction.md`, `typography.md`,
   `layout.md`, `content.md`. Écris `DESIGN.md` : Concept Card, système (palette, typo avec sources, grille, radius,
   motion language), wireframes ASCII par section, test de généricité.
3. `cp -r gabarits/_socle-<slug> gabarits/<slug>-<id>`, renomme `name` du package.json (`gabarit-<slug>-<id>`),
   `scripts/q.sh install pnpm install` à la racine. Tous les liens, images et polices passent par
   `import.meta.env.BASE_URL`. Polices via `node .claude/skills/awwwards/scripts/font.mjs … --dir <gabarit>/public/fonts`.
4. Contenu : données réelles du client ; complète pour que le gabarit soit **pleinement illustré** (les
   `donnees_exemple_necessaires` du cahier). Photos : celles du client d'abord (WebP ≤ 1800 px via sharp, hero servi
   en 960 px ≤ 80 Ko), puis photos libres (`node .claude/skills/awwwards/scripts/photos.mjs sheet` / `get`) créditées.
5. Toutes les pages du cahier, mise en page statique fidèle aux wireframes, parcours de conversion en un clic depuis
   chaque page. Build qui passe : `scripts/q.sh build node scripts/build-site.mjs gabarits/<slug>-<id>`.

## Phase 2 · Signature, art direction et mouvement (opus, high)

C'est la phase qui fait le niveau. Lis `references/engine.md`, `astro.md`, `motion.md`, `patterns.md`, `quality.md`
(et `webgl.md` seulement si le cahier l'exige).
1. Le moment mémorable du cahier, exactement, sur desktop et à 390 px ; puis les entrées, les transitions, les états
   hover/focus/actif par rôle, le mouvement au repos (ou une décision écrite de s'en passer).
2. Mets ton gabarit à côté de la capture étalon (planche à deux) : s'il ne tient pas la comparaison sur la
   composition, la typographie et le soin du détail, corrige avant de finir. Dernière passe : « retire un accessoire ».
3. Reduced motion complet. Build qui passe.

## Phase 3 · QA (sonnet, medium)

Les captures complètes et l'audit sont faits avant toi par l'agent « captures » : lis `QA-<etape>.md` et ses
planches. Corrige ce qui est cassé (0 FAIL d'audit, 0 erreur console, pas de débordement, axe sans violation sérieuse,
LCP mobile < 2,5 s, CLS < 0,05, clavier), vérifie chaque correction par une capture ciblée d'une page. Puis
`node scripts/capture-site.mjs <url locale> <gabarit>/apercu --frames 3`, copie `desktop-haut.png` en `apercu.png`,
supprime `apercu/`. Écris `FICHE.md` (pour qui : segments, gamme, parcours ; sections ; composants ; limites ;
données exigées) et `RAPPORT.md` (concept en une ligne, placeholders, ce qui manque, leçons structurelles).

## Obligations de marque (adapter si le paquet est extrait)

`KywFooter` (`packages/kyw-footer`) en bas de chaque page, une seule mention « Maquette KYW, certaines données sont
illustratives » (celle du composant), `<meta name="robots" content="noindex, nofollow">`, `lang="fr"`, copy en
français, vouvoiement, sans tiret cadratin ni remplissage.

## Règles apprises sur le portfolio restaurant (généralisées)

- **Une donnée, un drapeau** : dans `site.ts`, `placeholder: true` ne vaut que pour le champ qu'il accompagne ; toute
  sous-donnée non prouvée par le dossier (description de service, rôle d'une personne, phrase de bio, chiffre) a son
  propre drapeau et une **marque visible là où elle s'affiche** (« exemple », astérisque). Jamais de récompense, de
  certification, de chiffre (clients, années, chantiers) ni de citation de presse inventés. Un avis d'exemple n'a ni
  nom ni source : étiquette « Exemple d'avis ».
- **Rien de daté, rien de promis** : aucune date en dur ; aucune promesse de service (délais d'intervention, zone,
  garantie, prix) absente du dossier ; aucun fait sur le client écrit en dur dans un `.astro`. Neutraliser les dates
  relatives du dossier (« depuis quinze ans »). Un nombre annoncé par le dossier est une constante, pas un `length`.
- **Service inconnu au dossier** : une page d'exemple n'est jamais dans la navigation principale ; lien « page
  d'exemple » en pied de page, bandeau d'exemple peint sans JS dans le hero, aucun CTA de conversion, aucun prix. Un
  contact inconnu (e-mail) n'est pas affiché ; une adresse placeholder n'est jamais un `href`.
- **Le hero est peint au premier rendu** : titre et photo visibles sous le rideau dès le premier rendu, préchargés
  (`fetchpriority="high"`) ; jamais de `visibility: hidden` ni de `clip-path` fermé sur le hero ; l'accroche (LCP)
  ne porte ni `data-reveal` ni `data-intro` ; loader ≤ 2,6 s, aucun loader à compteur en mobile ; aucun défilement
  automatique au chargement.
- **Titres géants** : SplitText en `lines,words,chars` ; en ≤ 767 px la taille est plafonnée pour que le mot le plus
  long tienne dans 390 px moins deux gouttières ; un titre côte à côte avec son chapô se replie en flex (titre
  `flex: 0 0 min-content`, chapô `1 1 18rem`, 34ch) ; mesurer à 1440, 1280, 1024, 820 et 390 px qu'aucun enfant ne
  dépasse.
- **Éléments fixes** : un instrument fixe (compteur, repère) ne recouvre jamais le texte : voie réservée en desktop,
  replié dans l'en-tête ou la barre basse en mobile. Un libellé caché jusqu'au survol se masque par `clip-path`,
  jamais `opacity: 0`. Une animation de révélation ne laisse jamais `visibility: hidden` en fin de course.
- **Doubles copies clipées** (en-tête ou titre bicolore) : la copie décorative porte de vrais liens
  (`<a tabindex="-1">` dans un conteneur `aria-hidden`), focus clavier qui retire le clip ; vérifier par un clic réel
  sur chaque lien à scrollY 0 et à mi-page. Le pied de page n'est jamais recouvert par un fond fixe (capture de
  fenêtre 1440, pas fullPage).
- **Contraste** : le texte doux se calcule sur les deux arrêts de chaque dégradé de fond, ≥ 4,5:1.
- Données d'exemple en rouleau ou carrousel : chaque élément porte sa pastille « exemple » (≥ 12 px) et la fin de la
  bande renvoie au contenu réel.

## Leçons intégrées

- (22/12/2026) Offre et contenus obligatoires : tous les services, réalisations, champs de devis, méthode et zone de `donnees.json` sont visibles sur une page (hors FAQ repliée et JSON-LD), même si la signature ne porte que sur une partie.
- (22/12/2026) La signature se lit sur chaque page intérieure et chaque fiche (même composant ou même mécanique, avec ses données propres), pas seulement à l'accueil ; vérifier toutes les routes dans `dist/`.
- (22/12/2026) À 390 px, une signature fondée sur une composition se recompose (côte à côte, geste au défilement), elle ne s'empile pas.
- (22/12/2026) Préchargeur : accueil seulement, une fois par session (classe posée dans le `<head>`), moins de 1,5 s sortie comprise, sans attendre images ni JS ; aucun nœud de loader ailleurs.
- (22/12/2026) Images : variantes (640/960, jamais plus larges que la source) et `sizes` égal à la largeur réelle de la case (100vw pour un bandeau) ; image LCP sans reveal, `eager` + `fetchpriority=high` (une seule au premier écran mobile) ; préchargement avec le même `imagesrcset`.
- (22/12/2026) Grille de photos à nombre variable : aucune photo seule qui s'étire ou troue la grille (`min-height:0`, image en `position:absolute` dans une case à ratio).
- (22/12/2026) Chapitre au scrub : l'état actif bascule sur le titre de la légende, pour que jauge, dessin et texte affichent le même numéro.
- (23/12/2026) Une classe de colonne posée avec `.wrap` ne redéfinit jamais `margin-left` à 0 en media query : écrire `margin-left: max(var(--gutter), calc((100% - <mesure>) / 2))`, et vérifier à 360, 390 et 1024 que le bord gauche du contenu égale celui du h1.
- (23/12/2026) Une signature manipulable (roue, carrousel, pile) ne capte jamais la molette verticale. Les classes de grille posées avec `.wrap` n'écrivent que `margin-block` ; contrôle : x de la première carte = x du h1 à 1440 et 390. Les réglages de mise en page valables seulement avec JS s'écrivent sous `:where(.js)` + media query, sinon CLS.
- (23/12/2026) Titre d'affichage dans une colonne de grille : corps borné par la colonne (`container-type: inline-size`, `min(var(--t-xl), Ncqi)`), mot le plus long tenant à 1024, 1280 et 1440. En mobile, `grid-template-columns: minmax(0, 1fr)`, enfants `min-width: 0`, champs de formulaire `width: 100%` ; `scrollWidth - innerWidth` = 0 en 360 et 390.
- (23/12/2026) `scrollWidth - innerWidth` = 0 ne prouve rien quand body ou main porte `overflow-x: clip` : compter aussi à 360 et 390 les éléments de `main` (hors `.sr-only` et défilements voulus) dont le rectangle sort de l'écran.
- (23/12/2026) Le sujet de la signature n'est jamais un substitut (monogramme, initiales, cadre vide) : une page sans personne désignée reçoit un sujet réel choisi par page. Les initiales ne servent qu'aux fiches individuelles sans photo. Avant la phase 3, compter par grep dans dist/ les héros sans image (cible 0).
- (23/12/2026) Les extraits repris du site du client se coupent souvent sur « : » ou commencent sans antécédent (« Si tel est le cas… ») : les relever par grep dans `src/data/site.ts`, terminer chaque phrase sans rien inventer, et accorder les rôles au genre de la personne.
- (23/12/2026) Ne jamais poser `margin: 0` sur un élément qui porte aussi `.wrap` (liste `ul.wrap.fiches`) : la règle écrase `margin-inline: auto` et la grille se colle au bord gauche. Écrire `margin-block: 0`, puis mesurer que la grille et l'en-tête ont les mêmes bords à 1440 et 390.
- (23/12/2026) Fin de build : après tout script qui retouche la typographie des données (insécables, apostrophes), `grep -rEc '[0-9]00A0|u00A0|202F|2019' dist/<gabarit>` doit rendre 0 (des prix « 15000A0€00A0HTVA » ont été classés F0).
- (23/12/2026) Métier où l'appel et le devis sont les parcours principaux : en-tête collant au mobile avec Appeler et Devis visibles (mesurer top = 0 à scrollY 3000, à 390) ; sous 1024 px, une seule rangée de 64 à 80 px (logo, Devis, Appeler, Menu en <details> composé en panneau), jamais une navigation en bande défilante ; mesurer à 360 et 390.
- (23/12/2026) Un outil-signature repris plus bas sur la même page a ses propres textes et n'est repris qu'une fois ; une page intérieure reçoit un en-tête de la collection, pas une copie du hero. Si le hero est repris, lui donner une prop `variante` (accueil, page, fiche, index) et mesurer sa hauteur par variante à 1440 et 390.
- (23/12/2026) Un bouton à `display` explicite (`.btn { display: inline-flex }`) ignore `hidden` : tout composant à étapes ou filtres ajoute `[hidden] { display: none }` dans sa portée et le prouve par une capture de l'état initial.
- (23/12/2026) Photo zoomée : dimensionner la plus grande variante sur largeur de la case × zoom maximal (650 px × 3,2 : variante 2 800 px, WebP q80), depuis le fichier source du dossier client ; prouver la netteté par une capture zoomée à 1440.
- (23/12/2026) Composition de photos en position absolue dans un conteneur à aspect-ratio fixe : calculer la hauteur sur les proportions réelles des photos plus la marge de rotation (w·sin|r|/2) et mesurer l'écart avec la légende dessous (≥ 0 à 1440 et 390) sur chaque page qui réutilise le composant.
