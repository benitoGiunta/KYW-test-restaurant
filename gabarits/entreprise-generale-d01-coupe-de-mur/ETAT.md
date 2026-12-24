# d01 « Coupe de mur » : ETAT

## Phase 1 (structure et contenu) : FAITE (22/12/2026)
- `DESIGN.md` (concept, système, wireframes, généricité). Paquet copié du socle `_socle-entreprise-generale`.
- Polices auto-hébergées (Gloock, Schibsted Grotesk) dans `public/fonts/`.
- Pages : accueil, `services`, `realisations` (index + 7 fiches), `entreprise`, `devis`, `404`.
- Données : `src/data/site.ts` (client Depasse + `couches`, `couchesParService`, `textes`). Épaisseurs des couches : exemple (`placeholder`, pastille visible). Photos : client uniquement (aucune photo libre, aucun crédit à ajouter) ; `og.jpg` tiré de neuf-01.
- Coupe : `components/Coupe.astro` (SVG, `<g data-couche="1..7">`, `.teinte` / `.motif` / `.trait`, modes `plein`, `trait`, `partiel`, `reperes`). Traits en `pathLength="1"`.
- Comportements de base : `motion/coupe.ts` (couche active, jauge cliquable, flèches, survol), `motion/devis.ts` (validation, un champ par écran sous 768 px, mailto), `motion/entete.ts` (sol de l'en-tête).
- Build : `scripts/q.sh d01-build node scripts/build-site.mjs gabarits/entreprise-generale-d01-coupe-de-mur` : OK (13 pages). Rien de commité.

## Phase 2 (signature, art direction, mouvement) : FAITE (22/12/2026)
- Signature (`motion/coupe.ts`) : chaque légende pose sa couche au scrub. ScrollTrigger sur la légende, desktop `top 85%` → `top 35%`, mobile `top 98%` → `top 62%`, scrub 0,6. Ordre : traits `pathLength` tirés (dashoffset), puis pointillés, teinte et hachures, repère. États initiaux posés en JS seulement : sans JS ou en mouvement réduit, la coupe est entière et teintée. Pas de pin : sticky CSS (desktop 100svh, mobile 45svh).
- Ouverture (`motion/ouverture.ts`) : dans l'intro, sol et semelle tracés en 0,9 s, puis couches 2 à 7 au trait (stagger). Curseur de coupe (`<Coupe curseur>` : ligne pointillée ardoise et point) qui apparaît puis pulse au repos, en pause hors écran (ScrollTrigger).
- Bascule terre → chaux : ScrollTrigger sur le chapitre (`top 92%` → `top 30%`), courbe power3.inOut. Écrit `--ground`, `--ink`, `--ink-doux`, `--filet` en style inline sur `.ouverture-sol`, `[data-chapitre]` et `.header` (retirés au cleanup). L'encre passe de chaux à encre quand la luminance du fond franchit l'équilibre (contraste minimal 3,9:1 sur un instant). Le texte doux prend l'encre pleine pendant le passage. `[data-chapitre]` a désormais son fond `var(--ground)`.
- Légendes : `data-split="lines"` sur la phrase, `data-reveal="up"` sur le chiffre, `data-reveal="clip"` (bas vers haut) sur la vignette.
- Loader : compteur en couches `0/7 → 7/7` (masqué en mobile), sortie du moteur gardée (clip qui découvre du bas vers le haut). Transition de page du moteur gardée (panneau de terre qui monte du bas : une couche posée) ; décision écrite dans `motion/setup.ts`.
- Hover par rôle (fin de `base.css`) : nav, trait ardoise tiré de gauche ; liens `.btn`, soulignement ardoise de 3 px tiré ; devis, anneau ardoise en transition ; métiers, glissement de 0,35em ; fiches, zoom 1,035 dans un cadre clipé ; jauge en transition. Mouvement réduit : transitions coupées, onde du curseur masquée.
- Corrigé : `.skip-link` visible en permanence sur bureau (défaut du socle) → `translateY(calc(-100% - var(--gutter) - 1rem))` dans `styles/engine.css`.
- Vérifié par captures ciblées (port 4500 ; 1440, 390, mouvement réduit) : tracé d'ouverture ; mi-bascule lisible (fond rgb(162 158 151) bureau, rgb(119 115 109) mobile, encre foncée) ; couches 1, 3 et 7 posées au bon moment ; coupe complète en mouvement réduit ; 0 erreur console ; skip-link hors écran. Planche à deux avec dwell.au : composition tenue (un seul objet, décalé à gauche). dwell l'emporte sur l'atmosphère photo, sans reprise nécessaire.
- Build OK (13 pages). Rien de commité.

## Phase 3 (QA) et pièges
- À regarder en QA : taille du titre du hero à 1440 (pourrait grandir) ; barre de devis mobile non vue sur les captures d'accueil ; colonne de dessin vide au début du chapitre tant que la légende 1 n'est pas montée (voulu : la couche 1 se pose au scrub) ; reporter le correctif `.skip-link` au socle.
- Aucune capture navigateur faite en phase 1 : vérifier hauteur d'en-tête mobile (`--entete: 6.5rem`) contre la coupe collée, barre de devis fixe contre le pied KYW (`body` a 4.5rem de marge basse), sélecteur `observe` de la couche active (rootMargin -65% / -30%) en mobile et desktop.
- `body::before` (grain) est au-dessus du contenu (z 2) ; `.chapitre__dessin` mobile est en z 3.
- Restent à écrire : `FICHE.md`, `RAPPORT.md`, `apercu.png`.
- À confirmer par le client : titres et textes des réalisations, paires avant/après, étapes 1, 3, 5 de la méthode, ligne TVA 6 %, épaisseurs, droits sur les photos.

## Phase 3 (QA) : FAITE (22/12/2026)
Corrections, build, audit (0 FAIL), FICHE.md, RAPPORT.md, apercu.png. Rien de commité. Reste : reporter le correctif .skip-link au socle.

## Révision 1 (JURY-1) : FAITE (22/12/2026)
10 corrections sur 11 faites (F1 préchargeur : accueil seul, une fois par session, ~1,35 s ; vignettes retirées des chapitres ; 10 photos sans filigrane ni cadre ; jauge calée sur le titre au milieu de l'écran ; repères de couches sur cartes, filtres, mini-coupe de fiche, coupe 0/7 au devis ; filtres réalisations ; budget + message au devis, plus de champ fichier ; en-tête mobile 61 px avec menu ; aria-label des devis par métier ; survols). Non fait : F3 n° 9 (Extensions/Aides maigres). Détail et preuves : `REVISION-1.md`. Build OK (13 pages). Rien de commité.
- Pièges : `.tete__texte`/`.tete__coupe` sont déclarés après le bloc mobile de `.grid12` : leur repli mobile est dans le second bloc `@media (max-width: 767px)` en fin de `base.css`. `apercu.png` est antérieur à la révision.

## Révision 2 (JURY-2) : FAITE (22/12/2026)
10 corrections sur 10 (F1 LCP : srcset 480/800/1200 + première carte sans reveal clip, fiche 1,4 s et réalisations 1,2 s en mobile ralenti ; Entreprise avec coupe, BCE en display et capacités à repères ; chapitres mobiles sans bandeau, jauge = repères 18/18 ; pas de préchargeur sous 768 px ; fiches avec faits et groupes Pendant/Terminé ; grande photo limitée à 8 colonnes ; devis collé ; barre « Appeler » sur /devis/ ; 404 et métiers mobiles). Détail : `REVISION-2.md`. Build OK (13 pages). Rien de commité.
- Pièges : un `data-reveal="clip"` autour d'une image LCP retarde le LCP jusqu'à la révélation (le srcset seul ne suffisait pas) ; variantes photos `x-<w>.webp` à régénérer si une photo change (script `d01rev2-variantes.py`, voir REVISION-2).
