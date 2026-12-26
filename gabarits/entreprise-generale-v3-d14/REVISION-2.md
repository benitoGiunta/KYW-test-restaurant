# Révision 2 · entreprise-generale-v3-d14 (verdict JURY-2 : A_REVISER, note stricte 6,7)

## Arbitrages
- **Grange, photo de tête (13, F1) contre Sequence (R5) et « une photo une fois par page »** : F1 d'abord. La couverture
  (transformation-03, pignon vitré) ouvre désormais toujours la fiche et sort de la série ; il ne reste que deux étapes,
  donc la série devient une galerie « Avant les travaux / Pendant le chantier » (transformation-01, -02). La Sequence reste
  sur le garage (4 étapes). Effet de bord : la correction 2 (séquence à 650 px pour largeur_max 500) disparaît.
- **Largeur_max (cahier) contre « photo de tête pleine largeur » (15, 17)** : pleine colonne à 768, 3:2 jusqu'à 42rem
  à 1440, mais toujours plafonnée par `data-lmax` (posé maintenant par `Photo.astro` ; les règles `:has(img[data-lmax])`
  de la révision 1 ne s'appliquaient pas, l'attribut n'existait pas). La grange (largeur_max 500) reste à 500 px.
- **« Montrer Eric Depasse au travail » (20)** : aucune photo d'Eric au dossier. Photo de l'équipe au travail
  (garage-piscine-04, deux ouvriers sur les fondations, visages non reconnaissables) sous le titre, sans dire qui c'est.
  Portrait d'Eric à demander au client (déjà implicite dans les données manquantes).
- **« Faits propres à chaque métier : durée, permis, commune » (19)** : données `null` au dossier, rien d'inventé. Le
  déroulé commun quitte les pages service (gardé sur /services/, R5) ; à sa place, « Ce que nous avons fait sur ces
  chantiers » : une rangée large par réalisation du service (photo | travaux publiés, `TRAVAUX`), qui remplace aussi la
  rangée liée à 1-2 cartes (9, 17).
- **Formulaire (21)** : non appliqué, comme en révision 1 : `Formulaire.astro` (socle) interdit tout envoi branché ou
  réception simulée ; aucun service de réception au dossier (déjà dans `client/a-demander-au-client.md`).
- **« un mur à ouvrir » / « une grange à rénover » (24)** : gardé (arbitrage de la révision 1 : aucune réalisation
  d'ouverture de mur au dossier, le filtre ne peut montrer que la grange).

## Corrections
| # | Niv. | Fait | Comment / preuve |
|---|---|---|---|
| 11 | F1 | fait | h1 : surtitre « Entreprise générale à Malonne » détaché, sans deux-points ; voix du visiteur entre guillemets : « « J'ai une salle de bain à refaire » » (réserve de hauteur mise à jour). Mesure 1366×768 : h1 = `Entreprise générale à Malonne « J'ai une salle de bain à refaire »`. apercu.png recopié. |
| 12, 6 | F1/F3 | fait | `CONSEILS_CHANTIER['batiment-en-pierre']` (recit.ts) : conseil propre à une grange (photos des façades et du pignon, usage visé, état du toit, ce qu'on garde). grep « mur à percer » dans la fiche grange : 0. |
| 13 | F1 | fait | Voir arbitrage. Mesure : tête de la fiche grange 500 px à 1440 et 768, 357 à 390. |
| 27 | F1 | partiel | R8 par la structure : pages service recomposées en rangées larges photo / travaux (plus de carte seule dans une rangée vide), photos de tête agrandies, photo d'équipe, sommaire sur /services/, photos de familles sous leur intertitre. Palette et alternance prune / rose inchangées (DESIGN.md). |
| 1 | F2 | fait | Galerie des fiches : photos à largeur_max < 300 px retirées (renovation-05, -02). Mesure 1440/768/390 : 0 image affichée au-delà de sa largeur_max sur grange, combles, rénovation, /services/. |
| 14 | F2 | fait | `etatLegende()` (choix.ts) : légende seulement si l'état est sûr (avant, `fini`, ou inachevé dit par le sujet) ; sinon pas de légende. Combles : 1 légende « Pendant le chantier » (sol brut) ; grange : « Avant les travaux », « Pendant le chantier ». |
| 15 | F2 | fait | 600-899 px : `.tete__photo` pleine colonne (3:2). Mesure 768 : rénovation 700/721 px (largeur_max 700), combles 600 (lmax 600), grange 500 (lmax 500). |
| 16, 29 | F2 | fait | Filtre : après un choix, le filtre remonte sous l'en-tête (script de 6 lignes, `scroll-margin-top`). Mesure après clic « Aménagements intérieurs » : 1re carte de 404 à 978 px à 1440×900, de 402 à 977 à 1366×768 (avant : seule la pointe d'un toit). |
| 17 | F2 | fait | Tête 5fr/7fr, photo 3:2 jusqu'à 42rem (rénovation 700 px sur 1280 à 1440, au lieu de 416) ; plus de rangée à 1 carte sur les services (voir 19). |
| 18 | F2 | fait | Sous 900 px, chaque photo de famille se place sous son intertitre (grille, `display: contents`, `order`). Mesure 390 et 768 : ordre Construire, photo, Rénover, photo, Aménager, photo ; photo pleine largeur 357 / 721 px. |
| 19 | F2 | fait | Voir arbitrage ; liste d'inclus en fin de fiche retirée (mots-clés). |
| 20 | F2 | fait | Voir arbitrage. Photo 357 px à 390. |
| 21 | F2 | non fait | Voir arbitrage (socle). |
| 28 | F2 | partiel | Moins de texte répété : « J'ai … » retiré des six services de /services/, liste d'inclus des fiches retirée, déroulé commun retiré des pages service. |
| 3 | F3 | fait | `blocs()` colle « une », « des », « les »… au mot suivant : la phrase ne casse plus après l'article. |
| 8 | F3 | fait | Filtre construction : « du gros œuvre à faire » (couvre maison, annexe en blocs, garage). |
| 9, 26 | F3 | fait | /services/ : sommaire des six services sous le h1 (ancres), « J'ai … » retiré. |
| 22 | F3 | fait | Choix pressé : contour rose 2 px et texte rose, trait de progression rose (plus l'aplat de l'appel primaire). Pause inchangé. |
| 23 | F3 | fait | Fin animée d'un bloc (plus de décalage par mot) ; le bouton pressé change avec la nouvelle phrase (dans `ecrire`), plus avant. |
| 4 | F3 | partiel | 360×740 : haut du bouton à 732 px (757 avant), encore coupé ; « Devis » en en-tête. |
| 2 | F3 | fait | Par la correction 13 (plus de séquence sur la grange). |
| 5 | F3 | fait | Par la correction 18. |
| 7 | F3 | assumé | Photo de toit plat à demander au client (écart de la construction). |
| 10 | F3 | non fait | page-pauvre : 14 WARN, aucune page sous 100 mots, 0 FAIL ; pas de remplissage inventé. |
| 24 | F3 | non fait | Voir arbitrage. |
| 25 | F3 | non fait | Recadrage de sanitaire et terrasse : hors budget de la passe. |

## Contrôle
- `scripts/build-site.mjs`, `elaguer-dist.sh`, `controle-gabarit` (`qa/controle-revision.json`) : **0 FAIL**, 14 WARN
  `page-pauvre` (107 à 234 mots ; aucune page sous 100). scrollWidth = largeur à 360, 390, 768, 1366, 1440 sur les pages mesurées.
