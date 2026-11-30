**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** : full, contenu et wiring gardés, système et composition neufs.
- **Before** : 110 FAIL, 24 REFLEX, 6 WARN (`.hallmark/before.txt`).
- **Keeps** : 5 routes (/, /loco, /la-carte, /business-lunch-event, /contact), liens Facebook et Instagram, tel, mail, hero photo pleine largeur, ton, 15 recettes et 3 niveaux de prix. `dropped` : /actu (vide), vidéo du hero, bandeau cookies Wix.
- **Files** : `src/styles/{tokens,base,page}.css`, `src/components/*`, `src/pages/*`, `src/data/*`.
- **Shape** : Catalogue (carte sur plusieurs pages). Macrostructure d'origine : multipage Wix, hero photo, carte lisible en trois colonnes de prix.
- **Theme** : Halftone, dealt 1/3, seed `restaurant-namur-sandwich-salad-1e16·6df7516c·2026-11-30·r0`. Écartés : Hum (papier grainé jaune, trop enfantin pour un lunch de bureau), Werkstatt (primaires bleu et jaune en doublon des tuiles du logo, la carte en capitales Jost contredit F9). Choisi : le crème et le vermillon prolongent la page crème et l'orange du O ; l'encre brun-noir remplace les noirs purs.
- **Chrome** : nav masthead (swap du « search-led bar » du draw : rien à chercher sur un site de 5 pages), pied colophon.
- **Hero** : Poster (draw b85aab), swap : le draw demandait « les prochains créneaux en boutons », inventé, remplacé par un appel téléphonique.
- **Signature** : les quatre tuiles L-O-C-O du client en bande pleine largeur sous le hero.
- **Sections (accueil)** : hero, bande de lettres, aventure, carte en Index, suggestions, business (encre + trame), horaires et adresse, colophon.
- **Material** : photographies du client, 12 + 4 tuiles, bibliothèque 0 (aucune photo de plat fini : à fournir).
- **Comp** : 2 comps, c1 choisi (`comp.md`).
- **Sweep** : phase 3.

# Tokens

Source : `src/styles/tokens.css` (Halftone : papier crème `--color-paper`, encre `--color-ink`, vermillon `--color-accent`, trame `--halftone-size` 12 px). Display Ultra, corps Chivo.

# Approche

Macrostructure : multipage, hero photographique, carte comme page. Posture : calme, aucune chorégraphie de scroll (phase 2 : un seul reveal). Dérogations : carrousel absent ; `vh` en `dvh` ; pas de formulaire ; gabarit hero, texte, cartes : séquence gardée, composition neuve (`waive 8`). Test miroir : un voisin avec ce même site aurait un hero photo et trois cartes ; ici la carte est un Index de prix en Ultra et la signature est le logo en bandeau.

# Composants

- **Carte** : Rows (nom col. 1 à 5, composition col. 6 à 12), trois prix wrap, sandwich, salade en tête de niveau dans un puits (F6 `tabular-nums`). Pas de Switcher midi/soir : le restaurant ne sert que le midi.
- **Horaires** : Schedule en `<dl>`, samedi et dimanche en `--color-muted` non barrés, jour courant par fond `--color-paper-2`, dits en fin d'accueil et au pied.
- **Pied** : colophon à quatre colonnes (adresse, horaires, téléphone et réseaux, liens), crédit photo, sans « tous droits réservés », puis `KywFooter`.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, `srcset`, hero `fetchpriority="high"`, autres lazy, légende factuelle.

# Sur-utilisation

- [x] 1. Aucun dash cadratin ni point médian en prose · preuve : script Python sur `src/`
- [x] 2. Pied KYW sur toutes les routes · preuve : grep `kyw-signature` sur 6 pages
- [x] 3. Noindex et mention sur toutes les routes · preuve : grep des 6 `index.html`
- [x] 4. Tokens seuls, pas de littéral couleur ou police · preuve : sloplint src, 0 FAIL 48
- [ ] 5. REFLEX 59 (bandes abouties) et 26b : `waive` écrits mais refusés par sloplint, motifs dans `page.css`
- [ ] 6. Hero au-dessus du pli à 1280 x 800 : à vérifier en phase 3
