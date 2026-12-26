# Révision 1 · entreprise-generale-v3-d14 (verdict JURY-1 : A_REVISER, note stricte 6,75)

## Arbitrages
- **R6 contre F2 « service en simple lien » (21)** : R6 exige le service en grand avec lien sous le nom de la réalisation. Gardé sous le h1, ramené de `--t-xl` à `--t-l` ; c'est la ligne « J'ai … » au-dessus du h1 qui part (fiches, services, /services/). « J'ai » reste sur l'accueil, le filtre, l'appel final et la 404.
- **Consigne du cahier « ligne métier 20 à 24 px » contre F1 (13)** : F1 d'abord. « Entreprise générale à Malonne : » passe à 36 px (1440), 35 (1366), 30 (1024), 22 (390), toujours dans le h1 et plus petit que la phrase.
- **Formulaire (15, F1)** : non appliqué. Le socle (`Formulaire.astro`, garanties) interdit tout envoi branché ou toute réception simulée dans une maquette, et le dossier ne donne aucun service de réception. Ajouté à `client/a-demander-au-client.md`.
- **Garage (14, F1)** : aucune photo de garage fini au dossier (garage-piscine-03 = élévation en blocs). Forme de repli demandée par le critique : titre affiché « Piscine et gros œuvre du garage » (`TITRES`, couvertures.ts), situation de la fiche « une dalle à couler », récit corrigé ; photo du garage fini demandée au client.
- **Mur à ouvrir (2, 12, F1)** : la photo aux étais (transformation-04) n'a aucune réalisation au dossier, on ne peut pas en faire une carte. Le héros garde « un mur à ouvrir » avec cette photo (et la page Rénovation aussi, en tête) ; le filtre des réalisations dit « une grange à rénover » (champ `filtre`) et ne montre plus que la grange ; les combles sont reclassés en Aménagements intérieurs (« Aménagement de grenier », `RECLASSE`) et sortent de Rénovation (filtre, chantiers du service, liées).
- **Largeur 768 (24) contre `largeur_max`** : photo du héros et photos de tête en pleine colonne, plafonnées à 700 px (largeur_max la plus basse des photos du héros), 600/500 px pour les photos plus petites (`data-lmax`).

## Corrections
| # | Niv. | Fait | Comment / preuve |
|---|---|---|---|
| 1 | F2 | fait | Légendes des galeries réduites à l'état (« Terminé », « Pendant le chantier ») ; 3e ligne des étapes de Sequence (`detail`) retirée. grep « sol en panneaux bruts », « piquets d'implantation » dans dist : 0. |
| 2, 12 | F2/F1 | fait | Voir arbitrage. Mesure : filtre « une grange à rénover » → 1 carte, « Transformation d'un bâtiment en pierre ». |
| 3 | F2 | fait | « plain-pied », « dans le même niveau que l'intérieur », « sol dégagé et plus facile à entretenir », « vivre dehors / sans se salir les pieds / s'abriter des regards » retirés (`recit.ts`). |
| 4 | F2 | fait | Étape Chantier : texte publié (Eric Depasse présent chaque jour, travail contrôlé et validé étape après étape), surcharge retirée. |
| 5, 16 | F3/F2 | fait | Choix en grille 3 × 2, Pause à part (à droite ≥ 900, dessous en lien sous 900). Mesure : 2 rangs à 1440, 1366, 1024, 768, 390 ; scrollWidth = largeur partout. |
| 6 | F3 | fait | « Nos derniers chantiers » (accueil), « Nos chantiers, du gros œuvre aux finitions. » (réalisations). |
| 7 | F3 | fait | Bloc « Les mêmes chantiers, service par service » retiré, appel gardé. |
| 8 | F3 | non fait | Rangée liée (composant du socle `RangeeRealisations`) ; laissé pour la passe suivante. |
| 9, 19, 29 | F3/F2/F1 | fait | Services sur fond clair rose pâle (plan net contre le héros prune), titre « Services » puis une photo par famille au-dessus de chaque colonne (neuf-08, transformation-02, exterieur-04 : aucune déjà prise par le héros ou la rangée), noms 1,75-2,25 rem ; rangée de réalisations sur prune profond ; bloc équipe et zone sur rose pâle : alternance foncé / clair / foncé / clair / foncé. |
| 10 | F3 | assumé | Écarts déjà écrits dans ETAT.md (sous-titre, « toiture à isoler »). |
| 11, 27 | F3 | non fait | page-pauvre reste en WARN (13 pages, aucune sous 100 mots, 0 FAIL) : retrait des légendes descriptives et du bloc par service ; pas de remplissage inventé. Zone d'intervention laissée sous la liste. |
| 13, 28 | F1 | fait | Les six boutons portent les noms des services (noms complets ≥ 900, courts sous 900 : Intérieur, Extensions, Extérieur, Rénovation, Toiture, Construction) ; ligne métier grossie. Mesure : h1, six services, Pause, bouton de devis et photo dans le premier écran à 1440×900 (devis bas 714), 1366×768 (638), 1024×768 (618), 390×844 (814). Capture apercu.png. |
| 14 | F1 | fait (repli) | Voir arbitrage. |
| 15 | F1 | non fait | Voir arbitrage (socle, donnée absente). |
| 17 | F2 | fait | Galerie à 1 vue : pleine colonne plafonnée 600 px ; à 2 vues : deux grandes colonnes (3:2), `sizes` adapté. |
| 18 | F2 | fait | Page Extensions : photo de tête = direct-2593 (cadrage vertical de la même vue), la carte « Annexe bardée de bois et terrasse » garde la vue entière annexe-05 (plus de gros plan). |
| 20 | F2 | fait | Avec 1 : plus aucune description d'image en légende. |
| 21, 30 | F2 | fait | « J'ai » retiré des en-têtes des fiches, des services et de /services/ (voir arbitrage) ; contact inchangé (« Demander un devis » / « J'ai un projet à chiffrer » vient de `Devis`, laissé). |
| 22 | F2 | partiel | Couverture de la grange = vue finie transformation-03 (au lieu de la façade en isolation) ; les combles (4 photos floues au dossier) sortent de Rénovation ; photos nettes déjà demandées au client. |
| 23 | F2 | fait | Accueil, bloc « Qui vient chez vous » : Eric Depasse, fondateur et bachelier en construction, 25 ans de métier, chaque jour sur le chantier, avec deux ouvriers qualifiés et un apprenti (equipe, experience_annees). |
| 24 | F2 | fait | 600-899 px : photo du héros en pleine colonne (16:9, ≤ 700 px), photos de tête 3:2. |
| 25 | F3 | non fait | Animation de la phrase : hors budget de la passe. |
| 26 | F3 | non fait | Menu 390 (composant d'en-tête) : laissé. |

## Contrôle
- Build `scripts/build-site.mjs`, élagage, `controle-gabarit` (`qa/controle-revision.json`) : **0 FAIL**, 13 WARN `page-pauvre` (contrôle final, après le passage de la photo 768 en 16:9 : 20 pages, 0 FAIL, 13 WARN).
