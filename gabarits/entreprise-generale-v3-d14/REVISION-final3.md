# Révision finale 3 · entreprise-generale-v3-d14 (verdict JURY-final3, A_REVISER, note stricte 6,8)

## Arbitrages
- **Photos floues (F1, consigne du cahier « actifs flous jamais en grand format »)** contre « remplacer les floues en grand » : toutes les vues des combles sont `nettete: floue` (renovation-01/-02/-03/-05). Aucune vue nette ne peut les remplacer : la fiche combles s'ouvre sans photo (tête sur une colonne) et ses vues restent en vignettes de 320 px. Les originaux nets sont demandés au client (`client/a-demander-au-client.md`). Règle générale posée : la tête d'une fiche prend la première vue nette ; toute vue floue est bornée à 20rem (`data-floue` posé par `Photo.astro`).
- **Formulaire (F1 usabilité)** : aucun point de réception au dossier, donc pas d'envoi réel (décision de la session mère, déjà demandée au client). Forme permise appliquée : l'envoi par e-mail est annoncé AVANT la saisie, au-dessus du formulaire (accueil et contact).
- **FAQ propre à chaque service (F2)** : délais, permis, habiter pendant les travaux sont `null` au dossier ; aucune question inventée. Fait : la question générique « Quels travaux réalisez-vous ? » est retirée des pages de service (remplacée par une question réelle du dossier) ; les données sont ajoutées à `a-demander-au-client.md`.
- **Déroulé sur toutes les pages service (F2, R6)** contre le garde-fou « bloc identique sur toutes les fiches » : R6 (règle v3) l'emporte, le cahier le prévoit ; `Deroule.astro` (socle) tel quel, appel sur Échange pré-rempli `?type=<service>`.
- **« 25 ans de métier » (F3)** : consigne du cahier « aucune ancienneté en années » appliquée, la mention est retirée de l'accueil.
- **Photos sombres (F2)** : pas de retouche d'exposition (hors budget de la passe) ; les vues floues ou voilées sortent des grands formats (combles, terrasse-01 ramenée en vignette, la fiche terrasses s'ouvre sur `terrasse-03` nette).

## Corrections

| # | Niv. | Correction | Statut | Preuve |
|---|---|---|---|---|
| 1 | F1 | Floues ou agrandies en grand | fait | sonde 1440/768 : renovation-01 et -03 à 320×213 (avant 810×540 et 600×400/600×750), garage-piscine-04 à 600×400 = largeur_max (avant 810) ; service intérieurs 1440 : plus aucune floue (`.logs/entreprise-generale-v3-d14r-sonde1.log`) |
| 2, 12 | F2/F1 | « Voir :Extensions » | fait | cause : `.lien` en `inline-flex` mangeait l'espace ; innerText mesuré « Voir : Extensions et annexes → » à 1440, 1366, 1024, 768, 390 |
| 19 | F2 | Accès au service = bouton secondaire net avec flèche | fait | `.bouton--voir` (contour, flèche qui glisse au survol, arrêt en mouvement réduit) ; capture héros 1366×768 : bouton à côté de « Demander un devis », dans l'écran (bas 735 à 1440×900) |
| 3 | F2 | Fiches : « Dans le même esprit » à une carte, « J'ai … » sur la moitié gauche | fait | rangée complétée par la même catégorie puis les autres chantiers jusqu'à 3 (grange 1440 : 3 cartes) ; fin de fiche en 5fr/7fr (« J'ai » + appel à gauche, conseil et service à droite) |
| 4 | F2 | R11 légendes descriptives | fait | légendes des vues réduites à l'état sûr (« Pendant le chantier »), sujets gardés en alt |
| 5 | F2 | Déroulé absent des pages service | fait | section `Deroule` sur les 6 pages `/services/[id]/` |
| 6 | F2 | Récits avec usage inventé | fait | « est rénovée » (grange), « est aménagé sous les fenêtres de toit » (combles) |
| 13 | F1 | 768 : photos portrait étroites calées à gauche | fait | cause : la règle 4:5 / 30rem venait après le bloc 600-899 ; à 768 la photo de tête et des chantiers passe à 721×481 (avant 480×600, 241 px vides) sur toiture, extérieurs, garage |
| 14 | F1 | Envoi du formulaire | fait (annonce) / envoi réel non fait | `.devis__envoi` au-dessus des champs, phrases < 40 car. (pas de WARN phrases-copiees) ; envoi réel : voir Arbitrages |
| 15 | F2 | Grange en grand, section propre | fait | « Le bâtiment en trois temps » sur fond profond, 3 vues 4:5 de ~410 px à 1440 (avant 147 px à 1024, 114 px à 390), titre + phrase de l'étape sous chaque vue ; à 390 pleine largeur |
| 16 | F2 | Séquence garage : maçonnerie atteinte trop tard | fait | étapes 34svh, 36svh de course sous la dernière, bande d'activation haute (12-22 %) ; mesuré sur la course collante à 1440×900 et 1366×768 : 5 % terrassement, 65 % dalle, 95 % maçonnerie, cadre toujours collé (top 102) |
| 18 | F2 | Carte équipe à moitié vide ; services inégaux, une photo pour deux | fait | une photo par service (choisie au build : nette, ≥ 480 px, finie si possible, jamais vue ailleurs sur l'accueil), duo collé au-dessus de chaque carte, mêmes bords (80-481 / 520-920 / 959-1360 à 1440), cartes à 421 px toutes ; carte équipe ajustée au texte (236 px contre 341 de photo) |
| 20 | F2 | Vocabulaire du filtre ≠ héros | fait (vocabulaire) | le filtre reprend les six fins du héros ; résultat unique non traité (F3) |
| 21 | F2 | FAQ générique | partiel | voir Arbitrages |
| 22 | F2 | « Ce qui a été fait » colle au texte | fait | sous 900 px, 1,5u entre intertitre et liste, 8u entre les blocs |
| 24 | F3 | « Nos chantiers : … » dans la liste | fait | paragraphe `.zone-note` détaché (petit, discret, marge) |
| 25 | F1 | R8 site cru | fait (structure) | relief par la structure, pas d'effet : cartes de services avec leurs photos jointes, section profonde des trois temps, fin de fiche composée, bouton secondaire net |
| 10 | F3 | Sous-titre, ancienneté, tuiles | partiel | ancienneté retirée ; sous-titre et toit en tuiles : écarts assumés (ETAT) |
| 17 | F2 | Photos sombres | non fait | voir Arbitrages |
| 7 | F3 | « J'ai » seul à 390, grange petite | partiel | grange faite (n° 15) ; ligne « J'ai » non traitée |
| 8, 9, 11, 23 | F3 | Envoi réel, filtre unique / menu mobile, page-pauvre, 768 rangée coupée | non fait | F3 non à une ligne ; page-pauvre = limite des données (aucun sous 100 mots) |

## Contrôle
- Build `scripts/build-site.mjs` + élagage ; `controle-gabarit` → `qa/controle-revision.json` : **0 FAIL, 7 WARN** (page-pauvre : registre 106 mots, 6 fiches 216-243 mots ; aucune sous 100). `apercu.png` recopié (bouton du héros changé).
- Débordement : scrollWidth = largeur à 1440, 1366, 768, 390 sur les pages sondées.
