# Révision 1 : entreprise-generale-v2-d01 « Numéro direct » (24/12/2026)

Entrée : `JURY-1.md` (A_REVISER, note stricte 5,7). Mesures : script Playwright (`launch` de browser.mjs) sur le build
servi au port 6320, à 1440, 768, 390 et 360 ; captures dans le scratchpad (`entreprise-generale-v2-revision-d01/`).
Contrôle final : `qa/controle-revision.json`, **0 FAIL**, 15 WARN.

## F0 et F1

| # | Correction | État | Preuve |
|---|---|---|---|
| 10 | F0 : numéro lisible en colonnes (390, 360, 768) | **Fait** | `NumeroGeant` et `ColonneNumero` écrivent deux lignes pleines (« 0479 25 » / « 26 16 », groupes d'une ligne accolés, `nowrap`). Il n'y a plus de grille 2 × 2. Le lien `tel:` couvre tout le bloc. Mesure : à 390, lignes à y 5351 et 5432, toutes deux à x 16 ; à 1440, une seule ligne (y 3544 pour les deux moitiés). |
| 11 | F1 : numéro sur 4 lignes qui écrase le devis et la 404 | **Fait** | 404 et fin d'accueil : une ligne dès 1024 px. Devis : numéro « compact » sur deux lignes à gauche, formulaire à droite. Mesure à 1440×900 : formulaire en x 643, y 101, ses cinq premiers champs sont visibles au premier écran (capture `devis-1440.png`). |
| 12 | F1 : galerie en moitié gauche, une colonne à 768 | **Fait** | `.vignettes` occupe toute la largeur : une grande première photo (`grande()` : largeur_max ≥ 1000, nette), puis une grille `minmax(15rem, 1fr)`, donc des cases ≤ 360 px (la consigne 8 reste tenue). Mesures : fiche annexe brique à 1440, galerie de 1376 px avec une première photo de 1376×708 ; service rénovation, idem ; accueil à 768, galerie de 731 px sur 2 colonnes. |
| 13 | F1 : premier écran sans image forte, bouton isolé à droite | **Fait** | Ouverture en deux colonnes : h1, bouton (sous le titre, x 32, y 254) et liste à gauche ; photo du service actif sur la moitié droite (`ListeLiee scene` : 664×804 à 1440). La construction neuve est active au repos (façade en brique), à la place de la salle de bain. |
| 14 | F1 : lignes et vignettes non actives assombries | **Fait** | Les lignes sont toutes en `--c-texte` et les vignettes à opacité 1. L'actif est marqué par le filet brique de 3 px, seul. |
| 1 | F1 : vignettes voisines de chantiers différents sans titre (services) | **Fait** | `realisationDe()` : chaque vignette « Sur nos chantiers » porte en tête le titre de sa réalisation, en lien (ex. « Salle de bain sous toiture \| … »). |

## F2

| # | Correction | État | Preuve / raison |
|---|---|---|---|
| 2 | Bouton d'appel isolé à droite (1440/1024) | **Fait** | Voir 13 : il est sous le titre. |
| 3 | Grille 2×2 du numéro à 390/768 | **Fait** | Voir 10. |
| 4 | /devis/ : « joindre en réponse à notre premier e-mail » | **Fait** | La phrase est désormais « Photos ou plans : envoyez-les à info@… » (Formulaire du socle, déjà propagé). grep de « premier e-mail » dans `dist/` : 0. |
| 15 | Accueil : tableau « Déjà sorti de nos mains » et deux intérieurs | **Fait** | La section des intérieurs est supprimée. Les 9 réalisations passent en vignettes titrées, triées construction, extension, rénovation puis intérieur, avec une grande première photo. annexe-05 et neuf-01 sont exclues (consigne 11). |
| 16 | Appels concurrents | **Fait** | Accueil : la colonne du numéro et la barre basse `AppelFixe` sont retirées. Restent l'en-tête collant, un seul bouton et le numéro de fin (la signature). Sur les autres pages, « Appeler pour ce service » devient « Voir le service » (lien vers la page). |
| 17 | Petit gris sur noir | **Fait** | `--c-discret` passe de #8C857C à #B3ACA2. Légendes, résumés et légendes d'aperçu à 15 px, `.coord` à 14 px. |
| 18 | Entreprise ouvre sur l'administratif | **Fait** | La page ouvre sur le h1, la phrase sur Eric Depasse et l'équipe, à côté d'une photo de chantier (deux ouvriers sur des fondations). « Données de l'entreprise » et les capacités sont en bas. La question « Qui suit le chantier ? », qui redisait la phrase, est retirée. |
| 19 | Redites équipe et « Quels travaux réalisez-vous ? » | **Fait en partie** | `equipeNette()` omet le rôle quand le nom le contient déjà (« Un apprenti », « Deux ouvriers qualifiés »). La réponse générique est retirée des pages services ; les inclus numérotés (sur 2 colonnes) la remplacent. Une réponse propre à chaque service n'est pas écrite : les données n'en ont pas et en écrire une serait inventer. |
| 20 | Légendes longues, aucun récit | **Fait en partie** | `legende()` ne garde que la première proposition quand le sujet dépasse 48 caractères, et « (chantier en cours) » devient « (en cours »). Le récit demande, solution, résultat n'est pas écrit : `contrainte` est null pour les 9 réalisations. La demande est ajoutée à `client/a-demander-au-client.md`. |
| 21 | Galerie collée au bord droit à 360 | **Fait** | La galerie est dans `.enveloppe`. Mesure à 360 : bord droit de l'image la plus à droite à 344, soit une gouttière de 16 px de chaque côté. |
| 22 | Zone : liste seule, sans carte ni communes | **Fait en partie** | Ajout d'un schéma de situation en SVG (Malonne, Brabant wallon, Hainaut, province de Namur ; légende « sans échelle »), à côté de la liste. Ce sont des faits géographiques publics, pas des données du client. Les communes autour de Malonne sont absentes des données (`zone.communes` = « Malonne et environs » + 3 provinces) : non inventées, demandées au client. |
| 23 | Créativité : mêmes lignes à filets partout | **Fait** | Nouveau `Bascule.astro` : « Avant · Pendant · Après » sur une règle à trois crans (radios et `:has()`, sans JS), avec un filet brique qui glisse sous le cran choisi et un fondu de 200 ms (aucun en mouvement réduit). Il est présent sur la fiche du bâtiment en pierre (à la place de sa galerie de 3 photos) et sur la page Rénovation. La photo « pendant » est légendée « un bâtiment du même type » : c'est ce que disent les données. |

## F3 (ceux qui coûtaient une ligne)

| # | Correction | État |
|---|---|---|
| 5 | Fiche à 360 : photos au bord | **Fait** (voir 21). |
| 6 | Horaires de l'en-tête à 12 px | **Fait** : 13 px (`.entete__heures`). |
| 7 | Rôle d'Eric Depasse en trois fragments | **Fait** : une ligne, « Fondateur · bachelier en construction · présent sur chantier ». |
| 8 | Vignettes de l'index peu lisibles | **Non fait** : l'index garde sa liste liée ; seule la luminosité est corrigée (14). |
| 9 | « Un apprenti. Apprenti » | **Fait** (voir 19). |
| 24 | Titre trop étroit | **Fait** : « Construire, rénover, agrandir à Malonne ». |
| 25 | Titre de zone plus petit que la liste | **Fait** : h1 à 86 px à 1440 ; liste ramenée à `clamp(2.25rem, 3.2vw, 3rem)`. |

## Contrôle
- Premier passage : 1 FAIL `texte-trop-petit` sur /zone/ à 390 (les étiquettes du SVG réduit tombaient à 10,7 px). Corrigé : étiquettes à 34 et 40 unités sous 1024 px.
- Final : **0 FAIL**. WARN : `cliche-metier` ×2 (« devis gratuit », « 25 ans d'expérience » : des faits du client, déjà admis) ; `page-pauvre` ×13 (fiches de 203 à 246 mots, services de 207 à 249, zone 192). Ce sont des retraits demandés par le jury (redites, légendes longues, réponse générique) ; aucune donnée réelle ne permet de compléter (consigne 7).
- Aucun débordement horizontal (scrollWidth = largeur d'écran à 1440, 768, 390 et 360). `apercu.png` recopié depuis le nouveau premier écran à 1440.
- Piège technique ajouté à `agents/lecons/portfolio-revision.md` : aperçu absolu dans une section en grille.
