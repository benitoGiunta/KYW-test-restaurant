# Revue portfolio · The Royal Snail (La Table du Royal Snail) · passe 1
Verdict : A_CORRIGER (F0 : 0, F1 : 3, F2 : 5, F3 : 3)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : un restaurant d'hôtel en aubergine et or, à menu unique 4 services, qui s'ouvre sur la façade et la terrasse, puis déroule menu, lunch, hôtel et galerie noir et blanc avec de grands chiffres (4, 62, 30, 1).

Scores /10
- Design 7 : palette aubergine/or cohérente et sobre, chiffres géants et iris de la table (`home/planche.png`, d-02, d-03) ; la galerie casse à 1024 px.
- Usabilité 7 : nav, burger 390 px (4 liens), Tab (14 arrêts, outline 2 px, lien d'évitement en premier), 170 liens internes sans lien mort ; galerie non focusable et débordement à 1024.
- Créativité 6 : iris, compteurs, rideau de transition ; l'ensemble reste un gabarit « velours » à sections classiques (chiffre + texte + photo).
- Contenu 7 : faits justes (19 plats et prix confrontés à `donnees.json`, 0 écart ; horaires, téléphone, adresse 23, e-mail), mais titre par défaut faux, une photo mal étiquetée et deux affirmations non prouvées.
- Technique 8 : 0 erreur console, 0 requête en échec, 0 violation axe critique, CLS 0, LCP mobile 1,3 s (CPU x4 + 4G lente, 2 passes) ; loader trop long.

## Preuves de base
- Build OK (QA-revue1.md), 7 pages dont `404.html` réel (h1, lang, noindex, mention, KYW). Mesure maison (axe-core complet, console, requêtes, débordement, mots coupés, 7 pages x 1440/1024/768/390) : 0 erreur console, 0 requête échouée, 0 mot coupé, 0 h1 multiple, noindex, mention et logo KYW sur toutes les pages. `robots.txt` et `sitemap-index.xml` existent dans le dist : les WARN du QA sont des faux positifs. JSON-LD Restaurant avec adresse, GPS, téléphone et horaires (sans dimanche, cohérent avec « fermé à confirmer »).
- Reduced motion : 0 texte à opacité 0 sur l'accueil.

## Findings

**F1-1 · Galerie de l'accueil : débordement horizontal de 1024 à ~1200 px** (`src/styles/base.css:166`, `index.astro:93-96`)
Preuve : à 1024 px `scrollWidth` = 1107, `scrollTo(300,0)` donne `scrollX` = 83 ; à 1100 px `scrollWidth` = 1147 ; le premier cadre (bar) va de -83 à 141 px, le dernier de 883 à 1107 (capture `scratchpad/rs-p1-gal1024.png` : bar rogné à gauche, jacuzzi rogné à droite). OK à 1280 et à 900 px et moins. Cause : `@media (min-width: 1024px)` passe en `justify-content: center; overflow: visible` alors que les 5 cadres de 14 à 18 rem ne tiennent pas dans 1024 à ~1200 px (iPad paysage, petits portables).
Correction : ne centrer qu'à partir de la largeur où 5 cadres + gouttières tiennent (~1240 px), sinon garder `overflow-x: auto`.

**F1-2 · Photo « Mur végétal » = jacuzzi, doublon visible** (`site.ts:161`, `index.astro:10`, `photos/index.json` n° 12)
Preuve : `gal-vegetal-nb.webp` (900 x 338) est la même scène que `gal-jacuzzi-nb.webp` (mur de pierre, baignoire, bougies) ; le fichier source `12-mur-vegetal.jpg` montre le jacuzzi, son `sujet` « Mur végétal » est faux. Résultat : 2 cadres sur 5 de la galerie (positions 2 et 5, capture ci-dessus) montrent le même jacuzzi, et l'alt « Mur végétal » décrit autre chose que la photo.
Correction : retirer `gal-vegetal-nb` de la galerie (4 cadres) ou la remplacer par une photo distincte (le vrai mur végétal est visible dans `03-table-salle`) ; alt = « Jacuzzi devant un mur de pierre » si elle reste.

**F1-3 · `<title>` par défaut du gabarit faux** (`src/layouts/Base.astro:19`)
Preuve : l'accueil est titré « The Royal Snail | Bistronomie en menu unique à Namur ». Le restaurant n'est pas un « menu unique » (carte de 19 plats, menu 4 services, lunch) et le dossier ne donne aucune baseline (`baseline: null`) : texte de gabarit/inventé qui sort dans l'onglet, les résultats et l'OG.
Correction : `La Table du Royal Snail, restaurant de l'hôtel à Namur | The Royal Snail` (ou le nom seul).

**F2-1 · axe `scrollable-region-focusable` (serious) sur `.galerie__bande`** (accueil, 768 et 390 px)
Preuve : axe-core complet, 1 nœud, `<div class="galerie__bande">` (défilement horizontal `overflow-x: auto`, 5 cadres hors fenêtre à 768 et 390 px, pas de `tabindex`). Un utilisateur clavier ne peut pas faire défiler la galerie.
Correction : `tabindex="0"`, `role="region"` et `aria-label` (déjà porté par la section) sur la bande.

**F2-2 · axe `landmark-no-duplicate-contentinfo` (moderate) sur les 7 pages x 4 largeurs**
Preuve : 2 `<footer>` de premier niveau (pied du site + `kyw-footer`). Correction : passer le pied du site en `<div>` ou `footer` dans `main`/`section`, garder un seul `contentinfo` (vérifier qu'aucun `region` n'apparaît ensuite).

**F2-3 · Loader de 3,1 s**
Preuve : `is-loaded` après 3,1 s sans bridage (1440 et 390 px, 2 passes), 6,4 s sous CPU x4 + 4G lente, pour un LCP de 1,3 s : le loader (compteur 000 à 100, `d-00-firstpaint`) retarde le contenu de plus de 1,5 s (seuil du prompt § C : 2,6 s). Correction : ramener le loader à ≤ 2,2 s ou le sauter hors première visite.

**F2-4 · Affirmation non prouvée sur la carte** (`site.ts:126`)
Preuve : « une cuisine française contemporaine, pensée pour être partagée » : la notion de plats à partager vient d'une paraphrase d'avis non citée (dossier § Réputation, « à confirmer ») ; aucune source client. Correction : « Mont d'Or gratiné, tartare de bœuf, filet de biche rôti : une cuisine française contemporaine. »

**F2-5 · « hôtel 4 étoiles » affirmé sans réserve** (`site.ts:132`, texte de la page hôtel et de l'accueil)
Preuve : dossier : « hôtel 4 étoiles (booking.com, Visit Namur : à confirmer pour le classement) » ; aucune mention d'étoiles dans `site-actuel/`. Correction : « un hôtel de Namur » ou « 4 étoiles (à confirmer) ».

**F3-1 · Filler et répétitions** : « Ce qui compte à table » (`maison.astro:41-42`) liste trois faits déjà dits ailleurs (cuisine française contemporaine, Kaas, vins au verre) ; « à quelques pas de la table » (hôtel) ; les horaires reviennent dans la section de l'accueil, le pied de page de chaque page et la page Réserver (WARN d'audit, 3 phrases répétées) : acceptable pour un pied de page, à alléger dans le corps des pages.
**F3-2 · Apostrophes mêlées** : droites (`'`) et courbes (`’`) coexistent (accueil : 5 droites, hôtel : 3 droites et 2 courbes). Normaliser en U+2019.
**F3-3 · Contraste du héros non tranché** : axe signale 21 nœuds « à vérifier » sur l'accueil (fond non déterminable : `.hero__mot`, `.hero__accroche`, `.hero__sur`, boutons, car texte sur photo) ; à l'œil (`home/d-01-hero.png`) or et crème sur scrim aubergine lisibles, mais à mesurer par échantillonnage de pixels à la révision.

## Ce qui est bien (à ne pas casser)
1. Exactitude des données : 19 plats et prix, menus 62 € et 30 €, supplément Kaas 7,50 €, horaires, adresse 23 (le 22 écarté), téléphone, e-mail, tout conforme ; manques signalés (« à confirmer », « texte illustratif ») et aucune citation ni avis inventé, note Trouve Ton Resto correctement arrondie.
2. Rendu technique : 0 erreur, CLS 0, LCP 1,3 s en mobile bridé, focus visible partout, burger fonctionnel, reduced motion propre, 404 dédiée, JSON-LD complet.
3. Direction visuelle : aubergine et or, chiffres géants, iris de la table et photos en noir et blanc, mobile pensé (menu fixe RS + Réserver, hero plein écran) et non un desktop écrasé.

## Hypothèses et limites
- Captures : celles du QA (accueil, menu, 404 brute) ; carte, hôtel, maison et réservation lues par extraction de texte du dist et par mesures (axe, débordement) à 4 largeurs, pas à l'œil page entière. Liens externes non testés en ligne (URL conformes au dossier). Serveur de test : port 4871, PID 29784, arrêté.
