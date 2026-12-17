**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 4 routes conservées (`/`, `/menu/`, `/about/`, `/contact/`) + 404
- **Before** · Floor 226 FAIL · Reflex 46 · verre blanc sur photo floutée, rouge unique, capitales espacées ; la carte avec prix, les horaires et la devise restent
- **Keeps** · 4 routes, `tel:` fixe et mobile, `mailto:`, Facebook, Instagram, Google Maps, politique de confidentialité et mentions légales (liens vers le site d'origine, textes non repris), les 68 plats et leurs prix, les 6 champs et le consentement du formulaire, le texte de À propos, la devise, le logo
- **Files** · create : `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/**`, `public/photos/**` · edit : aucun fichier hors de ce dossier · delete : none
- **Shape** · Index-First (accueil, carte) avec Letter (à propos) · genre editorial · job: book, action dans le hero et dans la barre de réservation collante
- **Theme** · Vellum, dealt 1/3, seed `restaurant-namur-italian-pizzeria-7223·6033fde7·2026-12-17·r0`, colourway **oxblood, reversed** (fond lie-de-vin, encre parchemin, pigment or). Matière : l'original est rouge sur crème, avec des serifs gras ; Vellum garde le serif de caractère (gothique allégé), la chaleur du rouge en fond (jamais en pigment, règle du thème) et une seule pointe d'or. Écartés : Ink (grotesque noir et vert-bleu, froid pour une table familiale), Atelier (calcaire et ardoise, trop galerie).
- **Chrome** · nav : masthead aligné à l'arête (marque, quatre liens, « Commander » en tel) sous un double filet ; échange nommé : le tirage proposait une barre « search-led », sans objet pour 4 pages. Footer : mast (le nom en Grenze Gotisch géant, quatre colonnes, `data-credits`).
- **Hero** · Index (tiré au sort) : le titre à gauche sur cinq colonnes, l'index de la carte à droite sur six, chaque ligne un chapitre avec nombre de plats et « dès » prix. 7 colonnes de pages intérieures : titre + une phrase.
- **Signature** · la carte comme index sur le premier écran, numérotée en or.
- **Sections** · Hero (index) · Pâte et four (statement + tirage) · À la carte (6 plats en Rows) · Avis (3 en trois colonnes) · Venez nous voir (horaires Schedule, adresse, réservation, tirage) · Pied. Barre de réservation collante en bas de `main`.
- **Material** · real : carte, prix, horaires, adresse, deux téléphones, avis du site, histoire du site · pictures : 8 photographies du client (300 px, agrandies à 720 px, tirages à 440 px), logo · absent : histoire datée, nom du chef, desserts et boissons, nombre d'avis, note Google
- **Comp** · 2 construites sans clé, c1 retenue (`comp.md`)
- **Sweep** · phase 3

## Approche conservée

- **Macrostructure** : 13 Index-First, empreinte `court en tête de page | liste de rangées | filets doubles puis simples | les liens sont les boutons | un tirage par section | aucun reveal`. La carte de 68 plats et le visiteur qui feuillette (comme l'original, onglets) la justifient ; à propos passe en Letter (colonne de titres, texte long).
- **Posture** : mêmes routes ; hero Index (la carte ouvre) ; calme, sans scroll story ; la réservation reste dans la nav (Commander), le hero et une barre collante.
- **Dérogations** : avertissement « sans JavaScript » retiré (le site statique s'affiche entièrement) ; bandeau cookies retiré (aucun traceur sur la maquette) ; vidéo « Signature Treviglio » non reprise (fichier absent du dossier) ; galerie de 8 images ramenée à 5 tirages (limite d'un tiers de photos, 83) ; carte Leaflet remplacée par le lien Itinéraire ; lien Waze non repris (pas d'adresse du lien dans le HTML sauvegardé) ; envoi du formulaire : `data-endpoint=""` (70).
- **Test miroir** : une autre pizzeria du lot aurait un hero photo plein cadre et un bouton « Réserver ». Ici le premier écran est un index typographique de la carte sur fond lie-de-vin, choisi parce que les photos du client (300 px) interdisent le plein cadre ; la combinaison ne se retrouve pas ailleurs.

## Tokens (lus dans `src/styles/tokens.css`)

Ground `--color-paper` oklch(27% 0.09 20), bandes `--color-paper-2` 23 % et `--color-paper-3` 19 %, encre `--color-ink` oklch(94% 0.02 80), muted 76 %, filet `--color-rule` 44 %, pigment `--color-accent` or oklch(84% 0.11 85) (primaire, chiffres d'index, focus). Polices : Grenze Gotisch 600 (h1, h2, marque, ≥ 30 px), Grenze 400 (statement, sous-titres italiens), Hanken Grotesk 400/500/600 (tout ce qui se lit). Rayon 2 px, aucune ombre. Échelle d'espacement et de texte du scaffold ; conteneur 1440 px, gouttière 64, 24, 16 px.

## Composants

- **Carte** : Rows (titre en Hanken 600 à gauche, description en muted, prix à droite `tabular-nums`), sous un double filet, filets simples entre lignes, survol en `--color-accent-soft` ; nom et prix visibles à 375 px ; second nom italien en Grenze (« Insalate », « Antipasti ») ; pas de pastilles d'ingrédients (capitales espacées de l'original, doublon de la description). Index de chapitres en liens-boutons à plat.
- **Horaires** : Schedule en `<dl>` avec `<time>`, lundi en `--color-muted` jamais barré, dits une seule fois par page (Visit) et à la fin ; pas d'icône horloge ; jour courant : phase 2.
- **Pied** : mast, nom en gothique à l'échelle `--text-display`, adresse, deux téléphones, e-mail, pages, réseaux, mentions externes, `data-credits`, puis `KywFooter` ; jamais « Tous droits réservés » ni newsletter.
- **Photo** : `<figure>` avec `<div data-slot data-alt>`, `width`/`height`, `sizes`, lazy sauf hero (aucune photo dans le hero), légende = un fait tiré de `photos/index.json`, filtre chaud du thème.
- **Réservation** : barre collante en bas de `main` (texte + Réserver + Appeler) ; formulaire sur `/contact/` avec `data-endpoint=""`.

## Sur-utilisation (Hallmark)

- [x] 1. `hallmark audit` lancé · preuve : `AUDIT.md`, `.hallmark/before.txt` (226 FAIL, 46 REFLEX)
- [x] 2. Floor lu en entier · preuve : `.claude/skills/hallmark/SKILL.md`
- [x] 3. Redesign lu (§ Depth, § Before, § After) · preuve : `redesign.md`
- [x] 4. Macrostructure et posture nommées · preuve : § Approche conservée
- [x] 5. `deal` (3 thèmes) · `draw` · `scaffold` · preuve : `src/styles/tokens.css`, `base.css`, `.logs/legacy-deal.log`, `legacy-draw.log`
- [x] 6. Stamp en première ligne et waivers au format à trois champs · preuve : `src/styles/page.css:1`
- [x] 7. Comp avant build, 2 comps, choix écrit · preuve : `comp.md`, `.hallmark/comps/c1.html`, `c2.html`
- [x] 8. Aucune étiquette en capitales espacées, aucun eyebrow, aucun tiret cadratin · preuve : `grep` du dossier `src/` (0 occurrence), sloplint 0 FAIL
- [x] 9. Sloplint `--render` sur les 4 pages · preuve : `.logs/legacy-lint.log` (0 FAIL, REFLEX 44c/59/77/79 waivés)
- [x] 10. Données réelles uniquement ; avis repris mot pour mot, listés à vérifier · preuve : `src/data/site.ts`
- [ ] 11. Les trois questions de reproduction (comp.md) · phase 2
- [ ] 12. Revue du hero, motion, nav mobile, formulaire (états), QA navigateur · phases 2 et 3
