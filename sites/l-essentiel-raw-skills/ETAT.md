# ETAT · l-essentiel-raw-skills · fin de phase 3 (01/01/2027)

## Fait
- DIRECTION.md : audit (observations / hypothèses), 3 directions sur objets réels, choix motivé : **la signature en laiton sur le panneau noir de l'enseigne** (`photos/01-facade-enseigne.jpg`), brique de la tannerie en matière.
- DESIGN.md : principes, palette mesurée sur les photos, deux voix (Cormorant Garamond 500 / Jost 400–600, 48,7 Ko woff2), 5 composants (Panneau, Paraphe, Brique, Signature, Fleche), table photo → emplacement, R1–R22 en Do's/Don'ts, « Outils raw-skills » (O2, O5, O7, O8, O11 retenus). `npx @google/design.md lint` : 0 erreur, 1 avertissement (pas de couleur nommée `primary`).
- PLAN-SECTIONS.md : 5 pages, motifs par section.
- Pages statiques : accueil, carte, maison (histoire, espaces, chambres d'hôtes), infos (horaires en grille, fermetures, plan SVG, numéro en grand une seule fois), 404. Données dans `src/data/site.ts`, tirées de donnees.json.
- R14 : l'état d'ouverture est calculé à la date de build (`etat()` dans site.ts). Au build du 01/01/2027 : « Fermeture annuelle jusqu'au 5 janvier 2027. Réouverture le mercredi 6 janvier. » Le jour courant n'est surligné que hors fermeture.
- Logo réel recoloré en laiton (`src/assets/logo-or.png`), OG 1200×630 par page (PIL), favicon svg/ico, apple-touch-icon.
- Build OK (`scripts/q.sh l-essentiel-raw-skills-build node scripts/build-site.mjs sites/l-essentiel-raw-skills`), `verifier-livraison.mjs` : OK R19 (og, canonical, JSON-LD, 404, polices ≤ 60 Ko, images AVIF/WebP, glyphes R21, mention unique).

## Fait en phase 2
- **R10 mouvement** (`src/styles/mouvement.css` + script en bas de `Base.astro`, aucune dépendance) :
  - `html.motion` posée dans `<head>` seulement si `prefers-reduced-motion: no-preference` et IntersectionObserver ; sans JS ou en mouvement réduit, aucun état caché (mesuré : 0 élément masqué, `motion` absente en `reduce`).
  - entrée : photo de tête qui se pose (scale 1,07 → 1, transform seul, LCP peint), joint laiton tracé puis fondu, paraphe du h1 écrit par `clip-path`, colonne droite du héros accueil en cascade (300/400/500 ms).
  - défilement (une fois) : panneaux hors tête (salle accueil, menus…) : photo dévoilée depuis le joint + joint laiton ; paraphes séparateurs écrits ; bandeaux de la carte, photos des espaces et des chambres dévoilés.
  - signature : le laiton prend la lumière, lueur radiale qui suit le pointeur sur chaque panneau noir (rAF, variables écrites sur le panneau seul), paraphe et distinctions avivés ; pointeur fin seulement.
  - transition de page : `@view-transition { navigation: auto }`, `view-transition-name: titre` sur le h1, groupe 560 ms, ancien titre fondu en 150 ms, nouveau après 260 ms (capture à 300 ms : titre lisible, aucune superposition), en-tête figé (`entete`).
  - survols : tous les liens du site changent au moins 2 propriétés (mesuré sur les 5 pages, 0 écart ; lien courant de la nav compris, logo d'en-tête ajouté) ; pied KYW intact.
- **R17 / R3 infos** : la page infos n'avait aucune photo en tête ; ajout de `05-salle-arche` dans la plaque gauche (colonne droite en bureau, le h1 la chevauche sur fond panneau comme sur « La maison » ; bandeau 2/1 en mobile). À 390×844 : h1 451, photo 289, bouton de la plaque 829 (< 844).
- Mobile 390×844 : logo, photo et CTA d'en-tête dans le premier écran sur toutes les pages ; CTA du héros accueil à 776. Pas de CTA collant (restaurant à table, pas de commande).
- R22 : `scrollWidth` = largeur à 390, 768, 1280 et 390 → 800 → 390 sur les 5 pages (seul écart trouvé et corrigé : image en `scale` avant révélation qui élargissait l'accueil → `overflow: clip` sur la plaque).
- Build OK, `verifier-livraison.mjs` : OK R19.

## Fait en phase 3
- QA navigateur, corrections, `CONTROLE.md` (R1–R22) et `RAPPORT.md` écrits ; build et `verifier-livraison.mjs` OK.
- Héros accueil : panneau en une colonne à droite (bureau) pour laisser l'enseigne lisible.

## Reste (optionnel)
- OG à recomposer en Cormorant ; reconstruire après la réouverture du 6 janvier ; relancer audit.mjs à la revue.

## Décisions et hypothèses
- 5 pages ; les chambres d'hôtes vont dans « La maison » (pas de page propre : contenu court).
- Photos de plats (2018) jamais nommées comme plats de la carte d'hiver : alt neutres. Photos 14, 15, 17, 19, 20 écartées.
- Menu Plaisir : composition non affichée (donnée mal formée dans donnees.json) ; seuls « 4 services » et les accords.
- Note Google 4,8 non affichée (nombre d'avis discordant) ; distinctions : Michelin 2026 et Gault&Millau 16,5/20 (2024).
- Mention « Maquette KYW… » : écrite par `@kyw/footer` seul (prop `note` par défaut).
- Aucun commit de `pnpm-lock.yaml` ; `agents/` non modifié ; leçon proposée dans `data/usage/raw-skills-3/lecons-proposees/l-essentiel.md`.

## Publication (agent « publication », phase test)
- Variante raw-skills publiée (REVUE-3 PUBLIABLE) : build OK, index régénéré (135 restaurants), commit et push sur `claude/laughing-wozniak-vxc1fo`.
- Vérification locale (serveur propre, port 4620, arrêté) : footer KYW présent, lien dans l'index présent.
- Variantes non publiables : aucune. Pas de push sur « publication », pas de déploiement.
- Hors périmètre non commité : `pnpm-lock.yaml`, `dist/portfolio/cdm.json`, `scripts/l-essentiel-rev-check.mjs` (non suivi).
