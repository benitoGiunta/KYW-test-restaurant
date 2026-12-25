# REVISION final2 · entreprise-generale-v2-d08 (JURY-final2 : A_REVISER, 6,6)

Build : `scripts/build-site.mjs gabarits/entreprise-generale-v2-d08` OK. `controle-gabarit` : **0 FAIL**, 28 WARN
(page-pauvre 15, phrases-copiees-accueil 10, cliche-metier 2, epinglage-trop-long 1) → `qa/controle-revision.json`.
Un FAIL intermédiaire (typo-espace-ponctuation, « : poste « » en JSX hors `fr()`) corrigé par insécables littérales.
Preuves : script Playwright `verif.mjs` (scratchpad), journal `.logs/entreprise-generale-v2-d08-verif.log`.

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F0 | Engagements non sourcés (NOTES interieur, construction-neuve) | fait | Remplacés par les capacités du registre BCE (garanties du dossier) ; grep « parcourt », « permis » : 0 dans dist |
| 2 | F1 | TVA réduite / SPF Finances (toiture-facade) | fait | NOTE remplacée (capacités toiture, étanchéité) ; grep « TVA réduit » : 0 |
| 3 | F1 | annexe-05 en grande vignette | fait | Vignette annexe-bois-terrasse → annexe-01 ; grande tuile = bâtiment en pierre ; mesure : 0 image annexe-05 sur l'accueil (1440, 390) |
| 4 | F1 | 4e repère « baie courbe en attente » | fait | `OUVERTURE` (x 71, y 69,5, rangée courbe de blocs, dans la fenêtre 3:1) ; 4 ronds mesurés, cartouche 4 cases égales (règle F3 n° 7 résolue) |
| 5 | F2 | Traits de rappel repère → cartouche | fait | `Reperage.astro` calcule la polyligne sur le DOM (rond → coude → case du cartouche), longueur entière, tracée en 0,7 s à chaque changement ; points mesurés à 1440 (ex. `820,208 → 421,480`) ; sans mouvement : trait plein du repère actif |
| 6 | F2 | /entreprise/ : cartouche de plan agrandi | fait | `dl.plan--page` : fondateur, équipe, forme, BCE, statut, TVA, ONSS, capacités, source ; capture 1440 |
| 7 | F3 | Cartouche inégal ; vide /realisations/ | partiel | cartouche 4/4 ; vide de la grille non repris (voir 17) |
| 8 | F3 | Légende du héros, chapeau /realisations/ | fait | « Étais : poste « Annexes » du lot Extensions et annexes » ; chapeau = liste des chantiers (plus de description d'interface) |
| 9 | F3 | Commune, année, récit | non fait | null au dossier ; déjà dans `client/a-demander-au-client.md` |
| 10 | F1 | Numéro 1 réemployé (repère / poste) | fait (accueil) | La ligne sous le héros nomme l'ouvrage du repère puis le poste et le lot ; page rénovation non reprise (budget de réponses) |
| 11 | F1 | Moment signature | fait en partie | Ronde automatique du premier écran (repère 1→4, trait tracé, cartouche marqué), arrêtée dès que le visiteur survole, touche ou tabule ; mouvement normal : actif 1 → 2 après 2,6 s ; réduit : reste 1 (captures différentes). Grange « d'une phase à l'autre » non appliquée : le cahier exclut l'avant/après et aucune série même ouvrage/même vue n'est vérifiée (leçon « faux avant/après ») |
| 12 | F1 | Fiches : demande, contrainte, solution, commune, année, durée | non fait | Tous null au dossier : rien à inventer ; reste dans a-demander-au-client |
| 13 | F1 | /entreprise/ : présence au chantier, engagements vérifiables | fait | Phrase de méthode « présent chaque jour sur le chantier » en grand ; « Ce que vous pouvez vérifier » (présence, registre, capacités, ONSS, devis) remplace les 5 valeurs génériques ; accueil « Qui fait vos travaux » : même phrase en chapeau. Portrait : null (a-demander) |
| 14 | F1 | H1 « Terrasses et allées » | fait | `charger.ts` (`TITRES_CORRIGES`) ; h1 mesuré « Terrasses et allées » |
| 15 | F2 | Photos verticales en diptyques | non fait | budget de réponses épuisé |
| 16 | F2 | Services : photo élargie | non fait | idem |
| 17 | F2 | Trou de la grille /realisations/ | non fait | idem |
| 18 | F2 | Étiquettes sur vignettes à 390 | non fait | idem |
| 19 | F2 | Garage-piscine : entrées nommées | non fait | idem (epinglage-trop-long reste WARN) |
| 20 | F2 | Phrases recopiées | partiel | NOTES propres à chaque lot pour 3 lots ; WARN 10 (postes des lots exigés sur l'accueil) |
| 21 | F2 | Textes ≥ 14 px | fait | 0.8125rem → 0.875rem (étiquettes sur photo, noms de repères) ; `--t-petit` = 14 px |
| 22 | F2 | Réalisations avant les lots | fait | Ordre des h2 mesuré : Annexes, Six réalisations, Les lots, Qui fait vos travaux, Devis. Vignette par lot : non faite |
| 23 | F2 | Zone : provinces nommées, rayon | non fait | budget ; rayon_km null au dossier |
| 24 | F3 | H1 /realisations/ | fait | « Nos réalisations » |
| 25 | F3 | Rubrique active | fait | `aria-current="true"` sur Réalisations (fiches) et Services (/services/*) ; mesuré sur terrasses-et-allees |
| 26 | F3 | Repères collés (annexe brique) | non fait | budget |

Vérifications : scrollWidth = largeur à 1440 et 390 (accueil, entreprise, services, fiche). Reste à prendre en finition : 15-19, 23, 26.
