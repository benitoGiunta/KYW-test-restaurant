# Révision finale d04 (revue de collection, 26/12/2026)

Entrée : section « d04 » de `data/portfolio-entreprise-generale-v3/REVUE-COLLECTION.md` (F0 technique, F1 design,
F1 usabilité) et défauts communs 2 (chevauchement d'un titre coupé) et 3 (fiche sans photo de tête). Port 6366.
Mesures : `entreprise-generale-v3-d04-mesure-avant.log` et `-apres2.log` dans `.logs/` (script Playwright maison,
mouvement normal et réduit, 1440×900, 1366×768, 1280×720, 1024×768, 390×844).

## Arbitrages

- F1 « photo au premier écran » contre le plafond des photos (`plafond()` : `largeur_max`, 360 px si floue) : aucune
  photo de ces deux chantiers ne tient la tête pleine largeur (transformation-03 : 500 px ; toutes les vues des combles
  floues). On garde l'intention (une photo dans le premier écran) sans agrandir : vignette bornée à son plafond
  (`--lmax`) à côté de la plaque bois du titre. Une photo floue reste à 360 px au plus, comme le veut la règle du gabarit.
- R « aucun texte plus grand que le h1 » : la plaque partage la largeur avec la vignette, le h1 est mesuré dans la
  plaque (`7.6cqi`) ; sous 600 px, lettres à 100 % d'extension (au lieu de 125 %) pour rester au-dessus des titres de
  section (`--t-xl`) sans couper « TRANSFORMATION ». Le lien de service de tête passe à 18 px sous 600 px.
- Chaque photo une fois : la vignette sort de la galerie de la fiche ; sa légende (sujet d'actifs) passe sous la
  vignette, le nombre de mots ne baisse pas.

## Corrections

| Niveau | Correction | État | Preuve |
|---|---|---|---|
| F0 technique | Fiche `batiment-en-pierre` à 1440 : « Rénovation et transformations » sur deux lignes qui se chevauchaient | **Fait** | Cause : `.tete__service a { line-height: 24px }` (inline-block) sur un texte de 34,6 px. Interligne 1,15 (39,7 px à 1440). Avant : capture `batiment-en-pierre-1440-avant.png` (deux lignes superposées). Après : le lien tient sur une ligne à côté de la nouvelle tête, interligne 1,15 à toutes les tailles (1440 → 360), 0 chevauchement. |
| F1 design | Fiches `batiment-en-pierre` et `combles-amenages` sans photo au premier écran | **Fait** | Nouvelle tête « vitrine » (`[slug].astro`, `FICHES[…].vignette` dans `pages.ts`) : plaque bois + titre en lettres d'enseigne, vignette transformation-03 (parement et pignon vitré, vue la plus finie) et renovation-03 (fenêtre de toit et poutre, `phase: fini`). Avant : 0 image au premier écran (1440, 1366, 1280, 1024, 390). Après : 500×396 @142 / 360×396 @142 à 1440 ; 500×317 @140 à 1280 ; 357×268 @306 / @247 à 390 ; largeur affichée ≤ plafond partout (500 / 360). h1 dans la plaque à toutes les tailles (marge 34 à 283 px), h1 > plus grand autre texte de la page (48,3 contre 40 à 1440 ; 28,9 contre 25,6 à 360). Mots : 190 → 190 et 151 → 183. |
| F1 usabilité | 2 services sur 6 au premier écran à 1440, 1366, 1280 | **Fait** | Façade réduite (`clamp(17rem, 100svh − en-tête − 18rem, 34rem)`) et trois familles en trois colonnes dès 1024 px (`base.css`, nom au-dessus du résumé). Avant : 2/6 à 1440 (y 741-1 229), 1366 (608-1 090), 1280 (559-1 031), 1024. Après : **6/6 noms et 6/6 résumés** à 1440 (y 688-868), 1366 (555-732), 1280 (506-680), 1024×768 (550-737), en mouvement normal et réduit. 390 inchangé (liste empilée, dernier nom à y 1 371 < 2 écrans). La plaque « DEPASSE » reste entière sur la façade (captures 1440, 1366). |

`apercu.png` recopié (haut d'accueil changé). 0 débordement horizontal mesuré (scrollWidth = largeur à toutes les tailles).

## Contrôle

Rebuild `scripts/build-site.mjs`, élagage, `controle-gabarit` (`qa/controle-revision.json`) : **0 FAIL**, 22 WARN
(inchangés : page-pauvre 15, cliche-metier 6 « devis gratuit » fait de `methode`, phrases-copiees-accueil 1 texte du
`Formulaire.astro` du socle), 140 s.
