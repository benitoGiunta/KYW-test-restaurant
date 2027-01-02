# ETAT · le-darville-raw-skills · fin de phase 3 (02/01/2027)

## Fait
- Direction (`DIRECTION.md`) : audit observations / hypothèses, 3 directions sur objets réels (vague bleue de la salle, façade brique + vigne, voile rouge), choix motivé : **la vague bleue du mur de la salle** (`photos/03-salle-bleue.jpg`).
- Système (`DESIGN.md`, lint `@google/design.md` : 0 erreur, 0 avertissement ; export `css-vars` dans `src/styles/tokens.css`) : palette relevée sur les photos, deux voix (Fraunces italique 600 / Instrument Sans), composants Bandeau-vague, Lambris, Fenêtre-ondulée, Ligne d'eau, Tracé du domaine ; R1–R22 en Do's/Don'ts ; « Outils raw-skills » (O2, O3, O7, O10, O11 retenus).
- `PLAN-SECTIONS.md` : sections et motifs par page.
- Pages statiques : accueil, carte, maison, infos (« Venir »), 404 ; en-tête collant avec monogramme réel ; pied restaurant + `@kyw/footer`.
- Données : `src/data.js` tiré de donnees.json (prix fr-BE, insécables). Bon Plan de fêtes : deux états selon la date de build (build de janvier 2027 → « Bon Plan », sans prix ni composition).
- Build OK : `scripts/q.sh le-darville-raw-skills-build node scripts/build-site.mjs sites/le-darville-raw-skills` → `dist/le-darville/raw-skills/` (6,6 Mo). `verifier-livraison.mjs` : OK R19 (og 1200×630 composées, favicon, apple-touch-icon, canonical, JSON-LD, 404, polices 52 Ko, aucune image JPEG/PNG hors og/kyw).

## Fait en phase 2
- Mouvement R10 (détail dans DESIGN.md, « Mouvement ») : `src/styles/mouvement.css` + `src/scripts/mouvement.js` (importés par `Base.astro`).
  - entrée de la scène d'accueil (photo, marée, h1, chapeau, actions) et entrée courte des pages intérieures ;
  - révélation au défilement : Bandeau-vague qui monte (scroll-driven `view()`), Ligne d'eau tracée, Tracé du domaine dessiné ;
  - signature : la vague de la scène suit la souris (rAF arrêtée dès la cible atteinte, pas de boucle infinie) ;
  - transition de page native `@view-transition`, h1 partagé (`titre`, 560 ms), en-tête fixe ; `html.vt` via `pagereveal` coupe l'entrée.
  - survols à 2 propriétés et plus : 71 liens mesurés (en-tête, contenu, pied restaurant), 0 faible ; pied KYW intact.
- États : focus clavier = même vague que le survol ; appui bouton `scale .97` ; `aria-current` en vague (en-tête, nav de carte).
- Carte : nav des rubriques qui suit la lecture (`aria-current="location"`), `top` corrigé au pixel (4,2 rem / 6,25 rem mobile : mesuré 67 = 67, 100 = 100), fondu à droite en mobile (indice de défilement).
- Mesures (Playwright, `mesure-phase2.mjs`, `mesure-vt.mjs` : serveur `python3 -m http.server 4391 --directory dist`) : aucun débordement horizontal (5 pages, 1440 et 390) ; accueil 390×844 : h1 501–615, CTA bas à 788 (< 844) ; accueil 1440×900 : CTA bas à 847 ; h1 intérieurs à 163–184 px (R18) ; VT active au clic, coupée en reduced motion ; aucune erreur console.
- Apostrophes typographiques (’) dans le texte des pages.
- Build OK, `verifier-livraison.mjs` OK (polices 51,9 Ko).

## Fait en phase 3 (QA)
- Contrôle R1–R22 (`CONTROLE.md`) et `RAPPORT.md` écrits.
- Corrigé : espaces manquantes (carte), plan de Venir, h1 de La maison, textes sous 15 px, `sizes` mobile de la façade et de la terrasse, doublon des jours sur l'accueil, légende de terrasse.
- Build final OK, `verifier-livraison.mjs` OK, axe 0 violation.

## Reste (facultatif, pour la revue)
- R2 : formes photo/texte sur La maison. R5 : façade et terrasse à 1,42 à 1440.

## Décisions et hypothèses
- Faits absents omis : heures exactes (tableau « service / fermé »), note Google, Gault&Millau, Instagram, congés (dossier seulement), parking.
- Photos : aucune photo ne nomme un plat (alt neutres d'après `index.json`) ; 17 (selfie 827 px) et portrait du chef écartés.
- « Tendance de saison » gardé à 73 € (la mention « jusqu'au 20/12/2026 » est lue comme propre à l'actualité du menu, pas au prix) : à revoir si la revue l'estime daté.
- Michelin et L'Avenir en simples liens externes, sans distinction affirmée.
- Bouton d'en-tête au trait pour garder une seule action pleine par écran.
- Dépôt hors git dans cet environnement : aucun commit fait.
- CTA collant mobile non ajouté : le D'Arville est un restaurant de réservation, pas de commande.
- Transition de page sans ClientRouter (navigation native MPA) : Chrome/Edge seulement ; ailleurs, navigation normale.

## Publication (02/01/2027, agent publication, phase test)
- Variante raw-skills publiée (REVUE-2 PUBLIABLE) : build OK, index régénéré (ligne « Raw skills » présente), commit 5de76d0fb poussé sur claude/laughing-wozniak-vxc1fo.
- Vérification locale (serve :4620) : footer KYW présent, lien index OK ; serveur arrêté (PID noté).
- Reste : rien pour raw-skills. Hors périmètre : une 2e entrée « /le-d-arville/ » dans dist/index.html (ancien slug) à contrôler.
- Piège : pull --rebase sur dist/index.html et dist/suivi/index.html → conflit généré ; résoudre en reprenant la version amont puis relancer scripts/index.mjs.
