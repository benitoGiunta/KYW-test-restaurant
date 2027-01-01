Anti-slop : avant 1/1 → après 1/1 (Impeccable 4.13.20)

# Correction 1 — incorrect / raw-skills (01/01/2027)

Capture après correction (planche infos, carte, maison ; desktop et mobile), regardée puis supprimée : `.shots-a4-apres-incorrect-raw-skills/planche.png`. Build OK, scan brouillon 0. Le signalement restant (`tight-leading`, citation display) est gardé par ANTISLOP.md. Marqueur refusé (journal de lecture absent : hook non chargé), les 4 planches ont été ouvertes.

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| 01 | brouillon | corrige | « (à confirmer) » retiré des horaires du pied, valeurs gardées | scan 0 ; planche après |
| 02 | brouillon | corrige | « Horaires à confirmer. » retiré (infos) | planche après |
| 03 | brouillon | corrige | « Prix à confirmer. » retiré (carte) | planche après |
| 04 | brouillon | corrige | description « À confirmer » retirée du JSON-LD | src/data.js ; build |
| 05 | langue | corrige | « Quand vernir » → « Quand venir » (r final retourné) | planche après |
| 06 | langue | a_verifier | « Chescesake » gardé tel que sur la carte relevée | donnees.json |
| 07 | contenu | corrige | « (sélection HIP) » retiré du titre Gault&Millau | src/data/donnees.json |
| 08 | slop | refuse | pile 4,8 / 4,7 / HIP gardée (données sourcées, mise en page) | planche accueil |

## À vérifier avec le restaurant
| valeur | décision | source actuelle |
|---|---|---|
| Horaires (mar. 18-21 ; mer.-sam. 12-14 et 18-21 ; dim., lun. fermé) | a_verifier | fiche Google via agrégateurs ; communiqué 04/2026 : « mardi au samedi soir » |
| Prix de la carte | a_verifier | PDF du site, peut-être antérieur (communiqué : pizzas de 19 à 27 €) |
| Avis Google 4,8 (281) et Tripadvisor 4,7 (20) | a_verifier | relevé donnees.json |
| Téléphone 081 13 85 61 (seul affiché) | a_verifier | site du restaurant ; la fiche Google donne un autre numéro |
| E-mail | a_verifier | aucun relevé, aucun affiché |
| Pizzas à emporter | a_verifier | dossier.md (Le Fooding), absent de donnees.json |
| Dessert « Chescesake » | a_verifier | carte relevée |

Photos Anthony Florio (4) : crédit affiché sous chacune, aucun filigrane ; gardées.

## Reprise (mentions « à confirmer »)
Les mentions 01 à 03 (pied, /carte/, /infos/) sont absentes des sources, du `dist/` local et du `dist/` de la branche `publication` (site en ligne non consulté). Horaires (fiche Google via agrégateurs) et prix (carte PDF du restaurant) ont une source : affichés sans mention, toujours « à vérifier » ci-dessus. Retiré en plus : « (à confirmer) » dans les horaires de `src/data/donnees.json` (non affiché, `dist/` inchangé, aucune capture à refaire). Build OK, scan brouillon 0, `verifier-livraison.mjs` OK (R19), Impeccable 1/1. Marqueur refusé (hook non chargé), les 4 planches ont été ouvertes.
