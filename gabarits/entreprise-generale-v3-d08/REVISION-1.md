# REVISION-1 · entreprise-generale-v3-d08 (verdict JURY-1, A_REVISER, note stricte 6,35)

## Arbitrages
- **Épinglage (F1 n° 12) contre repos coupé à 51 % (correction de diversité de la planche des heros)** : la F1 et R4
  passent avant la consigne de diversité. Plus d'épinglage ni de scrub ; au chargement, photo entière avec ses trois
  repères « + » ; un repère (ou « Voir les parties du chantier ») fait glisser la coupe de 100 % à 0, rallume la partie
  en photo et ouvre son cartouche. Conséquence à suivre par la revue de collection : la vignette se lit « photo »
  et non plus « schéma » (le cahier n'est pas modifié, `matrice-diversite` non relancé, aucun champ changé).
- **Repères nommés (F2 n° 15) contre consigne du cahier « aucune étiquette sur le trait »** : le cahier l'emporte sur
  une F2 ; les repères restent muets à l'écran (nom en aria-label) et le cartouche nomme le service, ses lignes et,
  quand il existe, un autre chantier du même service. Relier les six services : impossible sans inventer des parties
  (l'annexe ne montre ni intérieur, ni rénovation, ni gros œuvre) ; non appliqué.
- **Récit des réalisations (F1 n° 11)** : commune, durée et année sont `null` ; la charte interdit de les inventer,
  même marqués illustratifs. Bloc recomposé avec les seules données (texte, service, lignes citées), demande ajoutée à
  `data/portfolio-entreprise-generale-v3/client/a-demander-au-client.md`.

## Corrections
| # | Niv. | Fait | Ce qui a été fait / pourquoi | Preuve |
|---|---|---|---|---|
| 1 | F1 | fait | /services/ : tête avec présentation et sommaire des catégories, catégories sur fonds alternés (gris / blanc / gris), services en cartes (photo 520 px, liste à puces carrées, lien), appel rattaché à une bande sombre avec titre et phrase | fonds mesurés à 1440 : transparent, #E6E6E1, transparent, #E6E6E1, transparent, #1C1C1B ; capture `services-1440.png` |
| 2 | F2 | non fait | plafond largeur_max des photos agrandies : non traité dans le plafond de réponses (reste pour la passe suivante) | — |
| 3 | F2 | fait | accueil au clavier : repères visibles dès le chargement (atteints au Tab) ; entrée `data-motion` retirée de la rangée des réalisations (plus de visibility:hidden avant défilement) | 40 Tab à 1440/1366 : repères atteints (avant : non) ; rangée atteinte à 390 ; rangée à 1440 après rebuild : à reprouver |
| 4 | F2 | fait | suite de chantier : table `ETAPES` vérifiée photo par photo (pages.ts) ; titre = phase, texte = ce qu'elle permet ; plus aucune légende tirée du sujet | garage-et-piscine : « Fondations », « Dalle coulée », « Élévation en blocs » |
| 5 | F2 | fait | maison brique : deux phases distinctes seulement (arche coffrée, façade fermée) → plus de suite, vues en galerie « En photos » | h2 de la fiche : plus de « Le chantier, dans l'ordre » |
| 6 | F2 | partiel | page-pauvre : fiches complétées par le résumé du service et les résumés des services sans ligne citée ; /services/ par la présentation ; pas de donnée de plus au dossier | controle-revision.json : page-pauvre 15 (avant 16) |
| 7 | F3 | non fait | terrasse rallumée peu lisible | — |
| 8 | F3 | non fait | deux boutons pleins « Demander un devis » (en-tête du socle) | — |
| 9 | F3 | fait | « Gros œuvre d'annexe » en double : la fiche annexe brique n'a plus que deux phases (galerie) ; « Les travaux réalisés » montre le résumé du service quand aucune ligne n'est citée ; phrase « Le chantier touche aussi … » supprimée | dist des fiches |
| 10 | F3 | partiel | bloc BCE de l'accueil remplacé (voir 18) ; « chiffrage poste par poste » de l'étape Devis non repris | — |
| 11 | F1 | partiel | « Le projet » : texte + « Le travail relève de <service> : <résumé> » ; commune, durée, année absentes des données : non inventées (arbitrage) | a-demander-au-client.md |
| 12 | F1 | fait | épinglage supprimé (genre `trait` sans scrub, `passageAuTrait` retiré de motion/gsap.ts) ; photo entière + repères au chargement ; passage au trait au clic | 1440/1366/390 : `--coupe` 100 %, 3 repères visibles, aucun `.pin-spacer`, scrollWidth = largeur ; `acc-*-repos.png`, `acc-*-bardage.png` |
| 13 | F2 | fait | H1 coupé en fin d'épinglage : plus d'épinglage | 1366×768 : h1 à 43 px après ouverture du cartouche (sous l'en-tête) |
| 14 | F2 | fait | cartouche toujours sous le dessin (règle absolue ≥ 1200 retirée), ramené dans l'écran par scrollIntoView `nearest` | `panSousDessin` vrai à 1440, 1366, 390 ; bas du cartouche 824/900, 768/768, 745/844 |
| 15 | F2 | partiel | cartouche : + lien vers un autre chantier du même service s'il existe ; repères muets (cahier) ; 3 services sur 6 (arbitrage) | texte du cartouche |
| 16 | F2 | non fait | tête de /services/extensions/ en trait partiel | — |
| 17 | F2 | non fait | contenu propre par service (aucune donnée d'étapes, délais ou permis par service au dossier) | — |
| 18 | F2 | fait | section de confiance : « Eric Depasse, sur chaque chantier » : présence chaque jour, équipe (deux ouvriers, un apprenti, bachelier en construction), devis gratuit clair et détaillé, zone ; numéros BCE/TVA laissés au pied | index.astro, données methode/equipe/zone |
| 19 | F2 | non fait | exposition et vues finies (combles, bâtiment en pierre) | — |
| 20 | F2 | partiel | relief : /services/ (cartes, fonds alternés, vraies listes, `liste-travaux` et `service-carte` dans base.css) ; 404 non reprise | capture services |
| 21 | F2 | non fait | aucune réalisation « Toiture, isolation et façade » au dossier comme service principal ; ne pas en inventer | — |
| 22 | F2 | fait | « Deux ouvriers sur les fondations » remplacé par « Fondations » et ce que l'étape fixe | voir 4 |
| 23 | F2 | non fait | envoi depuis le site : Formulaire du socle non modifié | — |
| 24 | F2 | fait | 390/360 : la photo passe sous le titre, avant la liste des services (`order: -1` sous 1024 px) | 390 : image 393-588 px dans un écran de 844 |
| 25 | F3 | fait | « Voir les parties du chantier » / « Revoir la photo entière » | ClicheTrait |
| 26-27 | F3 | non fait | alignement 404, filtres sur une ligne | — |
| 28 | F1 | partiel | R6 : /services/ structuré par catégories et cartes ; fiches déjà à sections | — |
| 29 | F1 | partiel | R8 : /services/ sorti du fond unique ; autres pages inchangées | — |
| 30 | F2 | fait | R4 : l'interaction n'est plus un défilement imposé, chaque repère ouvre une partie, son service et ses lignes | voir 12, 14 |

## Contrôle
Rebuild `scripts/build-site.mjs`, élagage, `controle-gabarit` : 20 pages, **0 FAIL** (17 WARN au premier passage :
page-pauvre 15, cliche-metier 1, phrases-copiees-accueil 1) ; `qa/controle-revision.json`. apercu.png recopié
(premier écran changé : photo entière).

## Reste pour la passe suivante
n° 2 (largeur_max), 7, 8, 16, 17, 19, 20 (404), 23, 26, 27 ; vérifier la diversité de la vignette (photo au lieu de schéma).
