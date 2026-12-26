# Révision finale 2 · entreprise-generale-v3-d11 (verdict : `JURY-final2.md`, A_REVISER, note stricte 6,65)

## Arbitrages
- **Héros (F1 design) contre revue de collection (règle 5 : deux accueils par chantier)** : les deux ouvrages cités par le
  critique sont saturés (`neuf-01` maison à baie cintrée : d04, d10 ; `annexe-05` annexe bois : d08 et la règle). Le héros
  passe sur des ouvrages **finis** d'autres chantiers : `garage-piscine-08` (piscine et plage, `fini`) et `exterieur-04`
  (marches et palier en pierre bleue, `fini`). La grille d'accueil remplace garage-et-piscine et abords par les deux annexes
  (aucun chantier répété, extérieur ramené de 3 à 1 sur 6).
- **Formulaire (F1 usabilité, deux fois dans le verdict)** : non fait. `Formulaire.astro` est un composant du socle
  (charte : pas de version maison) et l'envoi réel exige un service d'envoi absent du dossier : décision de la session mère.
- **Grange « avant/après » (F2 créativité)** : il n'existe pas de photo `fini` de la grange (`transformation-03` est
  `en_cours`) et le même point de vue n'est pas vérifié (leçon du volet superposé) : comparaison **côte à côte** « Avant
  travaux | Pendant les travaux » dans le cartouche de la fiche, pas de volet ni de mot « Après ». Pas de reprise sur
  l'accueil : R3 (signature à un seul endroit, le panneau) et la revue de collection (chantier déjà en grille).
- **Registre (F2 usabilité) contre revue de collection F0 « Par service » à 390** : le verdict final l'emporte ; une seule
  rangée (Tous, Construire, Rénover, Aménager), le registre reste trié par service.
- **sizes « cover »** contre le contrôle `image-surdimensionnee` (servi/affiché > 2) : facteur de cover plafonné (480 px en
  grille 3 colonnes, 120 vw en mobile).

## Corrections
| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1, 10 | F1 | Formulaire « il reste à l'envoyer » | non fait (socle, arbitrage) | — |
| 8 | F1 | Services sans affordance | **fait** : flèche → visible au repos, ligne entière en lien, case à l'encre (fond #1F2633, texte crème) au survol et au focus, flèche glissée hors mouvement réduit | survol 1366×768 : `background rgb(31, 38, 51)` ; capture lue |
| 9 | F1 | Héros terre / blocs nus | **fait** (arbitrage) : piscine finie + marches en pierre bleue | capture accueil 1366×768 lue, `apercu.png` recopié |
| 11 | F1 | annexe-bois-terrasse maigre, bloc « Autres travaux du même service » | **fait en partie** : bloc retiré de toutes les fiches (grep dist : 0) ; commune, besoin, contrainte, durée absents du dossier (null) : rien inventé, déjà listés dans `client/a-demander-au-client.md` | grep ; page-pauvre reste WARN, 0 FAIL |
| 2, 12 | F2 | Carte seule « Dans le même service » vide aux 2/3 | **fait** : texte centré verticalement, titre en `--t-l`, résumé 17 px, carte et duo | capture 1440 lue |
| 13 | F2 | Carré sombre parasite (carte Combles) | **fait** par le même correctif : la photo de la carte était servie trop petite (cover) et la colonne centrée ; à vérifier par la revue suivante | mesures carte 1440/1024 |
| 3 | F2 | Photos agrandies (sizes sur la largeur) | **fait** : sizes = case × max(1, ¾ × ratio) dans `GrillePanneaux`, galerie, registre ; héros 100 vw / 90 vw sous 900 px | script d'échelle (cover) : lignes > x1,12 de 32 à 6 ; restent la suite par étapes (composant du socle, `sizes` interne, x1,19 à x1,35) et les vignettes du registre plafonnées |
| 14 | F2 | Suite par étapes du garage | **fait** : cadre jusqu'à 760 px, collé à entête + 12 svh (168-574 à 1366×768, centré), étapes 38 svh au lieu de 42 ; à 600-899 étape en deux colonnes (photo bornée / texte) | mesure cadre |
| 15 | F2 | Navigation flottante (300 px vides) | **fait** : nav translatée à droite tant que Appeler/Devis sont masqués (transform, pas de décalage de mise en page) | nav droite 1288 / actions 1283 |
| 16 | F2 | Surtitre « Construire », lien de service gros, « Pendant : » | **fait** : surtitre retiré, lien courant sous le H1, « Pendant : » retiré des intitulés | grep dist : 0 |
| 17, 4, 21 | F2/F3 | 11 filtres ; hors écran et puce coupée à 390 | **fait** : 4 cases, passage à la ligne | 390 : droites 209/176/298/175, scrollWidth 390 |
| 18 | F2 | FAQ et phrases de devis identiques | **fait** : une question propre par service (capacités enregistrées, suivi, ouvrages des photos ; ni durée ni prix), pièces à joindre propres à chaque service | build, grep |
| 19 | F2 | Grange en vignettes | **fait** (arbitrage) : paire avant / pendant dans le cartouche, 309×466 chacune | mesure Playwright |
| 23 | F2 | R2 hiérarchie | **fait en partie** par 16, 17 et le retrait du bloc de mots-clés | — |
| 20 | F3 | Orphelins 2 + 1 à 768 ; « Autres vues » 1/3 vide | **fait** : 3 cartes en 3 colonnes dès 768 ; galerie de 2 en 2 colonnes | CSS |
| 7 | F3 | Jargon « Choisissez un verbe… », légende descriptive | **fait** (« Touchez Construire, Rénover ou Aménager… » ; « Combles ouverts jusqu'à la charpente ») ; « Combles aménagés » sur Rénovation : non fait | grep |
| 5, 6 | F3 | Tableau du registre, BCE dans la case nuit | non fait (arbitrages du jury 1) | — |
| 22 | F3 | Accueil 390 sans photo au premier écran | non fait (ordre du cahier : h1, pied, Travaux, photo) | — |

## Contrôle
`controle-gabarit` sur le build final : **0 FAIL, 15 WARN** (`qa/controle-revision.json` ; WARN : page-pauvre 14 faute de
données, phrases-copiees-accueil 1 du socle).
