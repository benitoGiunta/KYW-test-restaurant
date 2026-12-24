# DESIGN · Heger Association (legacy)

**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full (contenu et routes gardés, système et composition changés).
- Before : héros stock, cartes photo, carrousels, bleu-vert et jaune, Playfair.
- Keeps : multipage, six pôles, situations du cabinet, avocats, honoraires complets, contact, liens mémos et outils.
- Files : `src/styles/{tokens,base,page}.css`, `src/data/site.ts`, `src/pages/`.
- Shape : index-first. Theme : Ink (1/3, seed law-firm-namur-lawyers-c089·8427b6db·2026-12-24·r0). Écartés : Almanac (papier à 84 %, contraste plus faible pour un public stressé), Vellum (lettre gothique, cliché juridique).
- Chrome : barre de navigation avec téléphone ; pied « letter close » encre.
- Hero : Index (le Poster tiré est écarté : aucune photo de lieu honnête).
- Signature : le registre des situations en première personne, mots du cabinet.
- Sections : héros, situations, avocats, zone et honoraires, pied.
- Material : portraits du cabinet, photo de bureau (contact), logo.
- Comp : c1 (voir comp.md). Sweep : phase 3.

## Approche
Macrostructure index-first ; empreinte : Heading Epilogue 700 · Body Epilogue 400 · Divider filets (encre puis clairs) · Button rectangle 10 px · Image portrait carré désaturé · Reveal aucun (phase 2 : un seul au plus).
Posture : calme, statique ; routes `/`, `/matieres/` (+6), `/avocats/`, `/cabinet/`, `/honoraires/`, `/contact/`, `/mentions/`, 404.
Dérogations : carrousels → grille et listes (18) ; stock → aucun (83) ; formulaire → `mailto:`, `data-endpoint=""`, mise en garde (70).
Test miroir : le registre de situations en première personne dépend du contenu propre du cabinet.

## Format (depuis tokens.css)
- Couleurs : paper, paper-2, encre teintée 250, accent = bleu du logo client (#274d72, oklch 41 % 0.075 250), accent-soft.
- Polices : Epilogue (Google Fonts, 400/600/700). Corps 17 px, petit 15 px.
- Rayons 10 px (contrôles), 12 px (images), pastilles. Conteneur 1280 px.

## Composants
- Matières : rangs (nom colonnes 1 à 5, sous-matières à droite) ; accueil : registre.
- Avocats : grille de 5 (accueil), fiches en trois colonnes ; initiales pour Me Colot et Me Pierard ; portrait van Helleputte limité à 172 px.
- Honoraires : texte complet et table des tranches (déontologie § 2.7).
- Horaires : non publiés, section absente.

## Sur-utilisation
- [x] 1. Audit avec `--before` · preuve : `.hallmark/before.txt`, AUDIT.md
- [x] 2. Deal et draw avec `$LOG` · preuve : stamp de `src/styles/page.css` (draw 7b79d2)
- [x] 3. Scaffold Ink · preuve : `src/styles/tokens.css`
- [x] 4. Deux comps et choix · preuve : comp.md
- [ ] 5. sloplint `--render` sur les pages construites : phase 3 (passe source seule faite en phase 1).
