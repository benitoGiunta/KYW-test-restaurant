# Huet-Duvivier, variante portfolio : gabarit avocats-d07 « Roue des situations »

## Choix du gabarit
Cabinet : 2 avocates, structure familiale, 5 matières en une phrase chacune, particuliers et professionnels, pas de FAQ,
pas de tarif, deux portraits (dont un petit).

| Gabarit | Note /5 | Raison |
|---|---|---|
| d07 roue | 4 | les énumérations du cabinet donnent 17 situations nominales ; ton chaleureux ; fonctionne sans FAQ |
| d10 panneaux | 3 | 5 matières possibles, mais chaque scène au trait est à redessiner, tenue sombre |
| d13 lamelles | 3 | demande des situations types et des portraits détourés ; déjà très utilisé |
| d04 interligne | 2,5 | demande une accroche de trois mots et des questions publiées |
| d09 deux portes | 2 | le site ne distingue pas deux publics |
| d02, d11 | 2 | phrases à la première personne ou messages frontaux à inventer |
| d01, d03, d06, d08, d12, d14, d15 | 1 | exigent corpus, barème, réponses rédigées ou documents de rendez-vous absents |

Adéquation estimée : 70 %. Pour : situations tirées mot pour mot des matières, parcours appel et rendez-vous, lisibilité.
Limite : peu de texte par matière (une phrase), pas de FAQ, pas de premier rendez-vous décrit.

## Adaptation
- Conservé : roue (listbox, glisser, boutons), panneau, aplats qui suivent le cran, formulaire préparant un e-mail.
- Retiré : pages `situations/*` (doublons), secrétariat et pastille, étapes et documents d'exemple, FAQ, question en titre,
  oscillation de repos (WCAG 2.2.2).
- Ajouté : roue bouclée (voisins au-dessus et au-dessous dès le premier cran), bandeau téléphone et adresse, logo en
  en-tête, histoire du cabinet, fiches des deux avocates, page Contact, Mentions complètes.
- Couleurs : lilas du logo (#CFA9F8), perle (#EADFFB), sable (#F4E4C4), encre aubergine (#231830).
- Typo du gabarit : Bespoke Slab et General Sans (auto-hébergées).
- Photos : deux portraits du site (celui d'H. Huet en petit). Photo du palais de justice non utilisée.

## Révision 1 (revue 1)
- « Sujets » remplace « situations » à l'écran : la moitié des libellés sont des rubriques, pas des situations. La RC porte le cran « Responsabilité civile et assurances » (mots de la phrase de présentation du cabinet).
- Panneau : la matière montre tous ses sujets, le sujet choisi est marqué.
- Roue (bureau) : texte rendu d'au moins 17 px, opacité d'au moins 0,75, cran masqué s'il sortirait de la roue ; fondu haut et bas retiré ; pas réduit sur une roue basse.
- 800 px et moins : puces compactes à défilement natif, choix au toucher ou aux boutons (le défilement ne choisit plus), titre du panneau masqué à l'œil.
- Les deux portraits ont le même cadre (272 x 344 au plus).
