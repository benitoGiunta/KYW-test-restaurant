# ANTISLOP : Pizzeria Doria, legacy (copie `pizzeria-doria-as-legacy`)

antislop actif : after (session override, consigne de la session mère : appliquer toutes les corrections sans liste à approuver).
Skills : antislop 4.1.4 (@39f240b9) + antislop-ui, -copywriting, -human, -layoutmobile ; frontend-design (@c82f95bc) ; avoid-ai-writing-fr 1.0.0 (@1dac06d6).
Direction : `DESIGN.md`. Design Read : refonte du site d'une pizzeria de famille pour des clients de quartier qui cherchent carte, horaires et téléphone, langage « affiche verte de novembre », dial ENERGY 2 / RHYTHM 2 / MOTION 1.

## Constats et corrections
| # | Règle | Constat | Correction |
|---|---|---|---|
| 1 | frontend-design (« big number with a small label »), Impeccable undersized-ui-text | « dès 7,50 € » : gros chiffre et petit libellé (2,9 px pendant l'animation) | les deux bornes réelles de la carte des pizzas, « Marinara 7,50 € » et « Diego Armando Maradona 18 € », libellés en 20 px ; le H2 voisin « De la marinara à la Maradona » devient lisible |
| 2 | copywriting « Template section names » | titre « Une histoire de famille » | « Depuis octobre 2017 » |
| 3 | copywriting « Faux-intimate reader address » | « ils vous reçoivent à Malonne » | « la pizzeria occupe une ancienne banque restaurée de Malonne » |
| 4 | R-38 | « la tiennent toujours à deux » (« à deux » non sourcé) | « la tiennent toujours » |
| 5 | frontend-design (méta « A · B ») | « Mardi · aujourd'hui » | « Mardi aujourd'hui » (étiquette colorée sans point médian) |

Gardé (raisons écrites) : les trois avis Tripadvisor sont réels, verbatim, signés et datés (R-18 : preuve vérifiable) ; le slogan « Venez passer un moment chaleureux et convivial… » est la baseline du site du client (voix du propriétaire, R-37) ; les ingrédients étaient déjà en casse de phrase.

## Delivery Gate (rapport complet)
### Bloc 1 : Hard Gate
- R-02 PASS : 0 tiret long.
- R-03 PASS : `scrollWidth` 390/390 ; aucune cible sous 44 px ; capture `lg-apres-m`.
- R-17 PASS : prix, comptes de la carte, dates.
- R-18 PASS : avis réels datés, source nommée.
- R-23 PASS : aucun nouvel asset ; photos Unsplash créditées dans le pied.
- R-24 PASS : 61 liens internes, 11 ancres, 0 cassé.
- R-25 PASS : contrastes inchangés et validés en production (encre blanche sur vert forêt, pêche foncé sur pêche) ; Impeccable 0.
- R-26 PASS : tel:, mailto:, Pizzy, PDF, Facebook, Tripadvisor, offre d'emploi en `<details>`.
- R-27 PASS : pas de vue de données distante.
- R-28 PASS : pas de FAQ.
- R-32 PASS : Tab ×6 : évitement, marque, Accueil, Menu 2026, Les vins, Contact, contour visible.
- R-33 PASS. R-34 PASS (un thème). 
- R-35 PASS : build OK, 0 erreur console, liens vérifiés par script, captures desktop et mobile.
- R-36 PASS. R-37 PASS. R-38 PASS (« à deux » retiré).
- R-39 PASS : natifs, noms accessibles, `alt`, landmarks, un h1, aucune animation infinie.
- R-40 PASS : photo du hero `fetchpriority="high"` non paresseuse, images dimensionnées ; rien de mesuré annoncé.

### Bloc 2 : Purpose-Gate
R-01 PASS, R-04 PASS, R-06 PASS (Gabarito/Manrope, raisons dans `DESIGN.md`, aucune capitale), R-07 PASS, R-08 PASS, R-09 PASS, R-10 PASS, R-12 PASS (ombre seulement sur la carte crème des suggestions : feuille posée sur le vert), R-13 PASS, R-14 PASS (avis en 1 grand + 2 petits : hiérarchie par longueur réelle), R-19 PASS (MOTION 1 : survols), R-22 PASS.

### Bloc 3 : Liveliness
Dials OUI ; cohérence OUI (RHYTHM 2 : rangs, carte, bande, histoire, avis, tuiles de coffre) ; point focal OUI ; blanc structurel OUI ; un accent OUI (pêche sur les actions) ; motif d'identité OUI (horaires en tuiles de coffre) ; Design Read OUI.

### Bloc 4 : Craftsmanship & Quality Locks
C-1 à C-5 PASS ; R-05 PASS, R-11 PASS, R-15 PASS, R-16 PASS, R-20 PASS, R-21 PASS (thème vert fixe tiré de l'affiche), R-29 PASS, R-30 PASS, R-31 PASS.

**Gate : PASS**

## Impeccable 4.13.20 (5 pages)
Avant 1 (quality, undersized-ui-text) → après 0.
