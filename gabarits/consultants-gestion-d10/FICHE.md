# Gabarit « Le rapport de gestion » (consultants-gestion d10)

![Aperçu](apercu.png)

Un feuillet ivoire posé sur du kraft : sommaire, sections numérotées, annexes et proposition, annotés à l'encre rouge
(entourages, soulignés, flèches, notes de marge). Motion M0 : aucun mouvement, aucun script d'animation.

## Pour qui

Cabinet de conseil financier et de transmission (PME), avec un registre d'opérations publié, des cas rédigés et une
équipe identifiée. Parcours : demande de proposition (V2, `/proposition`) et premier entretien (V1, `/contact`).
Segments démontrables avec les données : finance et contrôle, transmission. Moins adapté au coaching, à la formation
ou à un cabinet sans opérations à lister (le rapport perd son sommaire et ses annexes).

## Pages et sections

| Page | Contenu |
| --- | --- |
| Accueil | Sommaire, sections 1 à 4 (conseil), 5 (transactions), annexes A (opérations par type) et B (équipe), proposition |
| /expertises | Sommaire en deux parties, bilan par ligne, note sur les publications |
| /expertises/[id] (8) | Conseil : champ de la section, renvois aux transactions ; transactions : dossier en quatre temps, cas, registre |
| /etudes-de-cas | Cas dépliables sans JS, registre des opérations |
| /cabinet | Note sur le cabinet, atouts, méthode, équipe |
| /contact | Formulaire V1, bureaux |
| /proposition | Formulaire V2 numéroté, confidentialité, sujets section par section |
| 404 | « Section introuvable » |

## Composants

Socle : `EnTete`, `Formulaire`, `FilAriane`, `Photo`, `Portrait`, `PiedSite`, `SEO`. Propres : `components/rapport/`
(`Entoure` avec les tracés `mot`, `chiffre`, `phrase` ; `Fleche` ; `Note` ; `Renvoi` ; `Vignette`), styles
`styles/rapport.css`, textes et comptes `data/rapport.ts`.

## Données consommées

`src/data/client/donnees.json` : cabinet, consultants, expertises, méthode, références, transactions, ressources,
bureaux ; parcours V1 et V2 de `fiche.json` ; portraits d'`actifs.json`.

## Champs `null` ou absents

E-mail du cabinet, coordonnées géographiques, honoraires, durées et formats d'expertise, livrables, citations, taille
et province des références, rôle dans certaines transactions : la ligne ou le bloc disparaît, rien n'est remplacé.
Un bureau sans numéro propre est listé sans numéro.

## Comptes calculés au build (exclusion « valeurs absentes des données »)

Comptes par type de l'annexe A (15, 5, 4, 3, 1) et total (28) : `length` du registre `transactions`. Numéros de
section, de note et de page : ordre d'affichage. « 23 » (classement FUSACQ 2025) est une donnée du cabinet, toujours
avec son libellé complet et « chiffre déclaré par le cabinet ».

## Limites

- Flèche de la section annotée : ancrage CSS à partir de 900 px ; sinon renvoi numéroté. Une seule par page.
- Si une note de marge s'allonge, vérifier qu'elle ne descend pas sous le folio.
- Entourage d'une phrase de plus de trois mots : `trace="phrase"`, sinon l'ellipse mord les lettres des bouts.
- Démonstration : les formulaires n'envoient rien (écran de succès du socle ; événement `formulaire:succes`).

## Segments non démontrables

Honoraires et formations : blocs à ajouter comme sections numérotées quand les champs sont renseignés.
