# Révision finale 2 : entreprise-generale-v2-d01 « Numéro direct » (24/12/2026)

Verdict recopié dans `JURY-final2.md` (A_REVISER, note stricte 6,1). Build OK. `qa/controle-revision.json` : **0 FAIL**,
20 WARN (page-pauvre ×16 : fiches et services sans récit, données absentes ; cliché ×2 faits du client ; phrases-copiees-accueil ×2 :
consigne du volet avant/après, même composant sur 3 pages). Mesures : scripts Playwright du scratchpad
(`entreprise-generale-v2-revision/mesure.mjs`, port 6320, journal `.logs/entreprise-generale-v2-d01-mesure.log`).

## F0 / F1
| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | Statut « Fermé… », « samedi et dimanche fermé » | Fait | `Horaires.astro` n'affiche que la plage publiée (« Lundi au vendredi 08:00-19:00 »), aucun statut, aucune ligne fermée. /devis/ et /zone/ : 0 « Fermé / samedi / Ouvert » (mesuré). |
| 2 | « Atelier et siège » | Fait | Bande de coordonnées de l'accueil supprimée (voir 17) : « Atelier » absent de l'accueil (mesuré). L'entreprise dit déjà « Siège ». |
| 3, 19 | Ouverture sur coffrage, photos en cours non dites | Fait | Titre « Sur nos chantiers » ; rangée triée ouvrage fini d'abord (1re vignette : Garage et piscine) ; mention « Photo en cours de chantier » sous 4 vignettes ; « En cours » sous chaque photo en cours des fiches (baie cintrée : 6 photos, toutes marquées) ; photo active de l'accueil : « — en cours de chantier » après le service. |
| 4 | Photos agrandies au-delà de largeur_max | Fait | Galeries de petites sources (`vignettes--petites`) : colonnes à la largeur utile (200 px), ratio 4:3 commun ; `photosDuService` écarte les sources < 400 px. Mesure 1440 (rendu > plus grand candidat du srcset) : 0 image agrandie sur /services/interieur/, /services/renovation/, /services/toiture-facade/, fiches combles, salle de bain, baie cintrée, terrasses. |
| 10 | Récit des fiches (demande, problème, commune, durée) | Non fait | `commune`, `annee`, `duree_mois`, `contrainte` valent null dans `donnees.json` : rien n'est inventé ; déjà dans `client/a-demander-au-client.md`. Les fiches gagnent l'état des photos et une numérotation juste. |
| 11 | Geste propre au métier | Fait | `Bascule` devient un volet superposé piloté par le visiteur : avant et après du même pignon (même point de vue, vérifié à l'œil) dans un cadre de 500 px (largeur utile, jamais agrandi), filet et poignée brique, curseur clavier/toucher (`input range`) ; colonne de droite : consigne et deux légendes. Accueil, Rénovation et fiche du bâtiment en pierre. Clic à 85 % : `--pos` 86 %, `clip-path: inset(0 0 0 86%)`. Réduit : rien ne bouge seul. |
| 12 | Numérotation 01, 01, 03 | Fait | Tête = 01, galerie à la suite. Mesuré : baie cintrée 01-06, terrasses 01-05, combles 01-04, salle de bain 01-04. |
| 13 | Pas de grande photo au premier écran mobile | Fait | Photo de chantier pleine largeur sous le titre et l'appel : 390 → top 403, 390×260 ; 360 → 360×240 ; 768 → 768×512 ; débordement 0. |
| 14 | Extrait de la Banque-Carrefour | Fait | Entreprise : mentions et capacités remplacées par une ligne légale (« Entreprise Depasse · Entreprise en personne physique · fondée en 2010 · BCE … ») ; services : bloc « Capacités enregistrées » retiré, les savoir-faire restent dits par « Ce que ça couvre ». ONSS / Statut / Capacités : 0 occurrence (mesuré). |

## F2
| # | Correction | État | Preuve |
|---|---|---|---|
| 5 | Signature partielle (colonne du numéro) | Non fait | Le numéro reste dans l'appel sous le h1, l'en-tête et le numéro géant ; la colonne en quatre groupes ne revient pas à l'accueil (la photo liée occupe la moitié droite, et le jury demande aussi de retirer le numéro de la légende, 22). |
| 15 | Filtres coupés à 390 / 360 | Fait | Passage à la ligne : bord droit du dernier filtre 283 px (390 et 360), débordement 0. |
| 16 | Images qui ne remplissent pas leur colonne | Fait | Voir 4 : colonnes à la largeur utile, images en `width: 100%`, ratio 4:3. |
| 17 | Bandes redondantes (accueil, devis) | Fait | Accueil : bande adresse / BCE / e-mail retirée ; devis : adresse et horaires retirés (une fois au pied). |
| 18 | Bande noire sous le pied KYW (404) | Fait | `body` en colonne flex, `min-height: 100dvh` : bas du pied = 900 / 900 (1440) et 768 / 768 (1024). |
| 20 | Photos sombres | Fait en partie | Cuisine (renovation-04) et vasques (sanitaire-01/-03) sorties des galeries (sources de 200 px) ; aucune retouche d'exposition. |
| 21 | « Détail » gris minuscule | Fait | Ligne entière cliquable (clic hors bouton → fiche), soulignement brique au survol, « Détail » et résumés en 16 px pleine couleur (opacité 0,86), légendes d'aperçu 14 px. |
| 22 | Légende coupée, numéro répété | Fait | Numéro retiré de la légende ; photo bornée à la hauteur utile : bas de la légende 858 px à 1440×900 (901 avant). |
| 23 | /realisations/ 768 en une colonne | Fait | Deux colonnes de 700 à 1023 px (mesuré : 2 colonnes à 768). |
| 24 | Devis : colonne gauche vide | Fait | Bloc du numéro collant dès 1024 px : top 100 px à 200 et 400 px de défilement (1440). |

## F3
| 6 | Légende coupée au bas | Fait (voir 22). |
| 7 | Quart droit vide de l'avant/après | Fait : le volet a sa colonne de texte à droite (consigne, légendes). |
| 8 | Cuisine sous les aménagements intérieurs | Fait : renovation-04 sort de la galerie (source 200 px). |
| 9 | Fiches courtes | Non fait : données absentes (voir 10). |
| 25 | « Réalisations en photos : 1 » | Fait : compteur affiché à partir de 3 seulement. |
| 26 | Carte de zone | Non fait : coût hors F3 bon marché. |
| 27 | Filet rouge sur une entrée variable | Fait : hors accueil, le filet n'apparaît qu'au survol ou au focus. |
| 28 | Deux formats d'horaires | Fait : « 08:00-19:00 » partout (« 8 h » : 0 occurrence sur /devis/ et /zone/). |

`apercu.png` recopié (haut de l'accueil changé : légende sans numéro).
