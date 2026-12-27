# Revue raw-skills · PhilFa · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 2 F2, 9 F3)

Lecture en une ligne de l'idée du site : la façade devient le site, avec des plaques olive posées de biais et le sceau de couverts du logo qui marque les spécialités.

## Scores /10
- Design : 7. Palette et plaques cohérentes sur les 4 pages (planches 390 et 1440) ; le plan d'accès reste pauvre (une rue et un sceau).
- Usabilité : 8. Les quatre liens d'en-tête sont entiers à 320, 360 et 390 px (dernier à 308, 348 et 378 px) ; bon cadeau de retour.
- Créativité : 7. Sceau, plaques de repères et plaque de titre partagée viennent du lieu.
- Contenu : 8. Chapeaux distincts, redites retirées ; un gibier sans sceau (F2-1).
- Technique : 9. 0 erreur, 0 débordement et 0 violation axe sur les 5 pages du site.

## Corrections de REVISION-1 vérifiées

| id | état | mesure |
|---|---|---|
| F1-1 | tenu | 5 pages à 320, 360, 390 px : liens dans la fenêtre ; index de la carte à 96 px pour un en-tête à 95,8 px |
| F1-2 | tenu | lien `/shopping/` sur infos (2) et dans le pied ; URL identique à `site-actuel/infos.json`, réponse 200 |
| F1-3 | tenu | sceau à 0 unité de l'axe de la rue, nom de rue non recouvert (8 largeurs de 320 à 768), « Plan schématique » visible |
| F1-4 | tenu | trois chapeaux différents sur accueil, carte, maison |
| F1-5 | tenu | 0 `lavenir` dans le HTML ; « Lire la fiche du guide » sous la plaque 2025, réponse 200 |
| F2-1 | tenu, avec le résidu annoncé | captures au ralenti : page en place vers 450 ms (F3-7) |
| F2-2 | tenu | « Repères », plaques sans corps, texte du bar conforme au champ `sujet` des photos 10 et 11, mots-clés retirés |
| F2-3 | en partie | croquettes au fromage marquées, sept lignes ; le marcassin reste sans sceau (F2-1) |

## Findings

### F2

**F2-1 · Le civet de marcassin n'a pas le sceau.** `src/data/site.ts:105-113` (liste `SIGNATURES`).
Preuve : la légende de la carte dit « Le sceau marque les spécialités de la maison, gibier en saison » ; `donnees.json` cite « Gibier de saison (biche, marcassin) » ; sur `/carte/`, « Civet de marcassin » est sans sceau, à côté du filet de biche qui l'a.
Correction : ajouter « Civet de marcassin, pomme aux airelles et gratin dauphinois » à `SIGNATURES` et passer le titre de l'accueil à « Huit assiettes » (ajouter le délai du 8e sceau), ou retirer « gibier en saison » de la légende.

**F2-2 · À 390 px, le sceau du premier écran recouvre la fin de « DEPUIS 2013 ».** Accueil, plaque de titre (défaut non relevé en passe 1).
Preuve : boîte du surtitre de 39 à 329 px, sceau de 298 à 368 px, avec chevauchement vertical de 15 px ; à l'image, le « 3 » passe sous le sceau. Aucun chevauchement horizontal à 320, 360 et 375 px (surtitre sur deux lignes) ni à 600 px et plus.
Correction : réserver au surtitre une marge à droite égale au débord du sceau, ou remonter le sceau ; contrôler à 390 et 412 px.

### F3

- **F3-1** Deux flèches « ↗ → » sur « Offrir un bon cadeau » (`infos.astro:58`, ajouté par la révision) et « Ouvrir l'itinéraire » (`:34`, antérieur) : `.lien-fleche::after` (`site.css:65`) s'ajoute au « ↗ » externe.
- **F3-2** (passe 1, non traité) Horaires du pied coupés dans la plage « 18 h 15 – / 21 h » à 320 et 390 px.
- **F3-3** (passe 1, non traité) Fin de l'accueil : « Avant de réserver, lisez la carte. » sans bouton de réservation (`index.astro:74`).
- **F3-4** (passe 1, non traité) Photo d'ouverture de la maison collée au bord droit à 320 et 390 px, marge à gauche seulement.
- **F3-5** (passe 1, non traité) Les lignes de la liste d'affiche de l'accueil ne sont pas cliquables.
- **F3-6** La 404 annonce « Les autres sont ici » et propose Accueil, La carte, Infos, sans La maison (`404.astro:18-20`).
- **F3-7** Transition : le fond olive de la plaque couvre encore brièvement le chapeau (vers la carte) et « Horaires » (vers infos), autour de 200 à 300 ms.
- **F3-8** Nom de rue du plan rendu à 8,9 px à 320 px et 10,1 px à 360 px (texte SVG mis à l'échelle).
- **F3-9** Prix du menu du moment sur la carte à 320 px : le séparateur « · » ouvre la deuxième ligne (`carte.astro:22`).

## Vérifié sans écart
- Build OK (`QA-revue2.md`), pages 200, ancres de la carte fonctionnelles.
- Accueil, carte, maison, infos et 404 du site à 320, 360, 390, 768, 1024 et 1440 px : 0 erreur console, 0 requête en échec, 0 débordement.
- Axe à 320, 390, 768 et 1440 px : 0 violation.
- Un `h1` par page, `noindex`, `lang="fr-BE"`, mention, logo KYW, JSON-LD présent.
- La violation `color-contrast` et la cible de 20 px du QA viennent de la 404 racine servie par `serve.mjs`, pas de la 404 du site. Le WARN « pas de sitemap » est faux (`dist/philfa/raw-skills/sitemap-index.xml`).

## Ce qui est bien
1. La liste d'affiche à sceaux, forte sans photo de plat inventée.
2. Le premier écran mobile : salle, nom, adresse, réservation et 12/20 visibles.
3. La page infos : horaires en une phrase, téléphone en grand, itinéraire et bon cadeau.

## Limites
CLS, LCP et FPS repris du QA (accueil et carte seulement), maison et infos non mesurées. Liens Instagram, Facebook et Google Maps non testés. Captures ciblées dans le scratchpad de session (`philfa-r2/`), non commitées.
