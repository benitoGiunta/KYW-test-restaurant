# Révision finale (revue de collection) · d07-pierre-du-pays

Entrée : section « d07-pierre-du-pays » de `data/portfolio-entreprise-generale/REVUE-COLLECTION.md` (§ 7) et défauts
communs du § 9 qui concernent d07. Build final : `scripts/q.sh d07revf-build3 pnpm build:site gabarits/entreprise-generale-d07-pierre-du-pays`
(13 pages, exit 0). Vérification : script Playwright ciblé (scratchpad `d07revf.mjs`, `dist/` servi sur le port 4637,
serveur arrêté), journal `.logs/d07revf-shots.log` ; captures 1440×900 et 390×844 de l'accueil, fiche
`abords-pierre-bleue`, bloc engagements de /entreprise/.

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 design | L'accueil ouvrait sur `neuf-01`, comme d15 et d10 | **fait** | La bande des matières commence par « Pierre bleue » : façade `exterieur-03` (perron et marches, 1920×1200), alt « Perron et marches en pierre bleue devant une porte en bois » (d'après le `sujet` de `photos/index.json`), `position 50% 62%`. `neuf-01` reste la façade de l'entrée Brique (2e choix, chargée en `fetchpriority=low`). Mesure : `currentSrc` du calque actif = `exterieur-03-1920.webp` (1440) et `exterieur-03-960.webp` (390) ; préchargement LCP sur `exterieur-03`. Pour ne pas montrer deux fois les abords en pierre bleue sur l'accueil, le projet mis en avant passe à « Maison en brique à grande baie cintrée » avec `neuf-07` (pas `neuf-01`). `neuf-03` (ancienne façade pierre bleue) et `exterieur-05` ne sont plus servis en plein cadre (fichiers retirés de `public/photos/plein/`). |
| 2a | F2 design | Façades molles en 1440 | **fait** | Variantes 1920 générées (`exterieur-03`, `annexe-05` ; `neuf-01` n'existe qu'en 1600 à la source). `srcsetPlein()` dans `src/data/site.ts` ajoute 1920 w quand `largeur ≥ 1920` ; la façade d'accueil porte `sizes="(min-width: 1200px) 1920px, 100vw"` (`sizesFacade`), préchargement aligné (`imagesizes`). Mesure à 1440 : 1920 servie (avant : 1600). Poids : 130 Ko (1920) contre 106 Ko (1600). |
| 2b | F2 design | Jambages de « juge au détail. » sur le chapeau | **fait** | `.facade__titre h1 { padding-bottom: .16em }` et `h1 + p { margin-top: .5em }` (fin de `styles/base.css`). Mesure : bas de la dernière ligne du h1 à 600 px, chapeau à 615 px (1440) ; 544 / 555 px (390). Capture titre : plus de contact. Aucun débordement (`scrollWidth` = 1440 et 390). |
| 3 | F2 contenu | Fiches sans commune, année ni contrainte résolue | **fait** | `ficheExemple` reçoit `commune`, `annee`, `contrainte` (mêmes valeurs d'exemple que d06, pour la cohérence de collection). Fiche : lignes « Où, quand » et « Contrainte résolue », pastille « titre, descriptif, commune, année, contrainte et chiffres : données d'exemple ». Registre /realisations/ : « Construction neuve · Malonne, 2022 · Brique, Pierre bleue », pastille « titre, commune et année d'exemple ». |
| C2 | Défaut commun 2 | Contresens « Transparence du devis à la fin de chantier » | **fait (gabarit)** | `site.engagements` passe en `{ titre, texte }`, repris mot pour mot du site de l'entreprise (« La transparence » / « Des échanges clairs, du devis à la fin de chantier. », etc.) ; /entreprise/ affiche titre et phrase de preuve (règle aussi le F3 n° 6 du JURY-3 : colonne de droite vide). `grep "Transparence du devis"` sur `dist/` du gabarit : 0. `client/donnees.json` n'est **pas** modifié ici (fichier partagé, corrigé par la session mère ou la clôture). |
| F3 | F3 usabilité (JURY-3 n° 5) | « Type de travaux » prérempli | **fait** (une ligne) | `<option value="">Choisir</option>` en tête du `select` requis de /rendez-vous/. |
| C4 | Défaut commun 4 | Images sans variante mobile | sans objet | d07 n'est pas cité ; ses photos plein cadre ont déjà 960/1600 et ses photos de série passent par `Photo.astro`. |

Non traités (hors liste de la revue, F3 du JURY-3) : transition de page (n° 7), horaires répétés sur /rendez-vous/ (n° 8),
contraste du pied KYW (n° 9, paquet commun).

Au contrôle final de la session mère : refaire `p-desktop.jpg` et `p-mobile.jpg` ; d07 ouvre désormais sur le perron
en pierre bleue, et non plus sur `neuf-01`.
