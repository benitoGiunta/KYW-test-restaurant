# d11 « Panneau de chantier » · rapport QA (26/12/2026)

Concept : l'accueil est le panneau d'entreprise posé devant le chantier, chaque information une fois.

## Contrôle
`controle-gabarit` complet (`qa/controle-build.json`) : 0 FAIL. WARN restants :
- `page-pauvre` : fiches réalisation, plusieurs services et pages courtes sous la fourchette du cahier. Le dossier
  n'a pas d'autre matière propre ; un bloc générique ajouté partout serait interdit (charte, point 8).
- `phrases-copiees-accueil` (/contact/) : notes du formulaire du socle, présent aussi sur l'accueil.

`capture-gabarit` : 20 pages, 5 largeurs, normal et réduit, 0 erreur (692 s sous charge).

## Corrections de la QA
- Déroulé (fiches service et réalisation) : texte collé au bord des cases et bandes sombres épaisses (styles scopés
  du composant plus forts que la feuille du gabarit) : sélecteurs préfixés `body .deroule`.
- 360 px : « transformations » coupé dans le h1 : h1 des cases à 26 px sous 380 px.
- Galerie de quatre photos : une photo seule au second rang : quatre colonnes à partir de 900 px.
- 404 et registre : une phrase de plus ; lien vers les réalisations sur la 404.

## Leçons
- Une règle globale sur un composant du socle doit compter plus qu'une classe (styles scopés) ; ni FAIL ni WARN ne
  signale le texte collé au bord, seules les captures le montrent.
