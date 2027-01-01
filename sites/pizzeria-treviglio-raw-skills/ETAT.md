# ETAT — pizzeria-treviglio, variante raw-skills (fin de phase 2 sur 3, 01/01/2027)

## Fait
- Direction (`DIRECTION.md`) : audit observations / hypothèses, 3 directions (bouche du four, serviette rouge, ruban du logo — éliminée), choix motivé. Objet directeur : l'arc en briques du four à bois, `15-pizza-sortie-du-four.jpg` (+ `14`).
- Système (`DESIGN.md`) : front matter design.md **lint 0 erreur**, export CSS → `src/styles/tokens.css` (`@theme` converti en `:root`). Palette du lieu avec fichiers, deux voix (Alfa Slab One / Figtree, 41 Ko woff2 préchargés), composants Voûte, Sole, Rang de briques, Lueur, Pelle, table photo → emplacement, R1–R22 en Do's and Don'ts, « Outils raw-skills » (O2, O7, O8 sans statut, O10, O11 réduit, O12 retenus).
- Plan (`PLAN-SECTIONS.md`) : motifs par page, formes exclusives (accueil : pizzas sur la sole ; carte : familles repliables + index collant ; four : séquence de 4 gestes en voûtes ; infos : plan stylisé en voûte).
- Pages statiques : `/`, `/carte/`, `/four/`, `/infos/`, `404`. Données : `src/site.ts` lit `src/donnees.json` (copie de data/). 68 plats, 68 prix retrouvés sur la carte (script). Numéro en très grand une seule fois (infos, `.numero`). Pied restaurant en `<section>` au-dessus de `KywFooter`.
- Livraison : favicon (48 px du site), apple-touch (logo sur farine), 4 cartes OG 1200×630 composées (`og.mjs`), JSON-LD Restaurant avec horaires, canonical, noindex, mention KYW unique.
- Build OK ; `verifier-livraison.mjs` : **OK R19** (après élagage).

## Fait en phase 2
- Mouvement R10 dans `src/styles/mouvement.css` (importé par `Base.astro`) + script inline de la signature dans `Base.astro`. Détail dans DESIGN.md, section « Mouvement (R10) ».
  - Entrée « le four s'allume », révélations au défilement en CSS scroll-driven (briques posées, arcs qui montent, disques enfournés), lueur qui suit le pointeur, transition de page cross-document (`@view-transition`) avec la voûte de tête partagée (`voute-tete`) et le titre (`titre-tete`).
  - Vérifié par captures ciblées (four → infos à 120/240/360/520 ms) : fondu de sortie puis entrée, aucune superposition illisible ; 0 erreur console ; lueur mesurée `--lx 89 % / --ly 18 %` au pointeur.
  - Reduced motion : 0 animation (`document.getAnimations()`).
- Survols : tous les liens à ≥ 2 propriétés (liens : décalage + épaisseur + couleur ; logo : rotation + saturation sur l'img ; bouton : rayon + fond + lift) ; seul le pied KYW reste intact (voulu).
- États : `:active` des boutons, bouton d'en-tête en contour (le seul CTA plein de chaque écran est dans la page), familles de carte à hauteur animée.
- Corrigé : débordement horizontal de la carte à 390 px (`scrollWidth` 898 → 390 ; grille `1fr` → `minmax(0, 1fr)`).
- Mesures 390×844 : accueil h1 274–405 px, CTA bas 485 px, voûte 80–338 px (R17 tenu) ; barre de pages fixe 803–844 sur chaque page ; `scrollWidth` = 390 partout. 1440 : h1 accueil 120 px ; h1 intérieurs en 176–213 px (R18).
- Build + élagage + `verifier-livraison.mjs` : OK R19.

## Chaîne de build (dans cet ordre)
1. `scripts/q.sh pizzeria-treviglio-raw-skills-build node scripts/build-site.mjs sites/pizzeria-treviglio-raw-skills`
2. `scripts/q.sh ptr-elaguer bash scripts/elaguer-dist.sh dist/pizzeria-treviglio/raw-skills` (Astro copie les originaux JPG/PNG dans `_astro/` ; sans cet élagage, R19 échoue sur « images non AVIF/WebP »)
3. `scripts/q.sh ptr-verif node sites/pizzeria-treviglio-raw-skills/verifier-livraison.mjs dist/pizzeria-treviglio/raw-skills`
OG : `node og.mjs` depuis le dossier du site si les titres changent.

## Reste (phases 2 et 3)
- Phase 1 sans capture ; phase 2 : captures ciblées seulement (accueil 1440/390, intérieures 390, transition). Revoir en phase 3  la scène d'accueil à 1440×900 (h1 en surimpression sur la voûte via `margin-right: min(-22vw, -120px)` ; vide éventuel en haut de colonne gauche, R3) et à 390×844 (voûte + h1 remonté de 64 px + CTA dans l'écran, R17).
- Vérifier le rendu du composant Voûte (anneau de claveaux en `repeating-conic-gradient`, sole sous l'arc par `::after`) et du Rang de briques (`.rang-haut::before`, couleur par `--fond-rang`) : les sections `.cite`, `.paire` mettent `--fond-rang` farine, l'appel brique ; contrôler que chaque crénelage prend la couleur de SA section.
- Barre de pages mobile fixe en bas : présente (803–844 px) ; vérifier en pleine page qu'elle ne masque pas le pied KYW (body `padding-bottom: 60px`).
- Piège : ne jamais mettre `view-transition-name` sur `.entete` en mobile (la barre fixe y est imbriquée ; barre absente d’une capture 390 avant cette précaution, cause non isolée) ; révélations scroll-driven : vérifier en phase 3 que les captures pleine page montrent l'état final (sinon ajouter une classe de capture).
- Hauteur mobile de la carte < 6 000 px (pizzas ouvertes, descriptions masquées sous 860 px, autres familles repliées) — à mesurer.
- Phase 3 : contrôle section C de regles.md, CONTROLE.md (R1–R22), relecture R20, R22 (390/768/1280).
- Skills du socle D : Refero, design.md, web-typography, Emil Kowalski téléchargées dans `~/.claude/skills/` (perdues à la fin du conteneur) ; Modern Web Guidance non interrogée en phase 1.

## Décisions et hypothèses
- Pas de photo plein cadre à 1440 : toutes les sources ≤ 1280 px, donc affichage ≤ 853 px (R5) ; le héros est une voûte de 800 px sur fond braise en appareil de briques.
- h1 de l'accueil « Pizzas au feu de bois à Flawinne » (quoi + où) ; le nom est porté par le logo réel (09) dans l'en-tête.
- Aucun statut ouvert/fermé (pas de jours fériés ni de fermetures connus, R14). Horaires en tableau sur infos seulement, une ligne ailleurs.
- Avis : textes de `extraits_avis` présentés comme « Avis d'un client », sans plateforme (origine inconnue) ; note Restaurant Guru/Facebook non reprise (marquée « à confirmer » dans donnees.json).
- Réservation : CTA principal `tel:` (081 57 07 90) ; le formulaire du site actuel est signalé comme lien externe (infos et pied).
- Familles renommées en italien (Pizzas, Insalate, Antipasti, Primi piatti, Secondi, Contorni) avec le libellé français en sous-titre. Le champ `ingredients` de donnees.json n'est pas affiché (il contient des restes de rubrique, ex. « Salades - Insalate » dans la pizza Treviglio).
- Vignettes 300 px (01, 02, 03, 06, 08, 05) limitées à 200 px, en arc ; aucun plat nommé d'après une photo (alt = `sujet` de index.json). 04, 07, 20, 10 écartées.
- Boissons et desserts absents des données : « Prix affichés sur place » une seule fois (fin de carte).
