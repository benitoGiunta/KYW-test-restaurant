# Derenne & Associés · variante portfolio

## Choix du gabarit
Cabinet de 7 avocats à Namur ; portes d'entrée : accidents, responsabilité, assurances, circulation routière ;
honoraires publiés, 35 publications, portraits homogènes. Aucune réponse de FAQ reprise (promesses, délais à vérifier).

| Gabarit | Note /5 | Motif |
|---|---|---|
| d11 Panneau de roulage | 4 | roulage, dommage corporel, assurances : le panneau affiche les intitulés des domaines du cabinet, sans FAQ |
| d06 Dossier | 3 | honoraires publiés, mais déjà très utilisé et dense en texte à rédiger |
| d08 Encre lente | 2,5 | signature en questions/réponses : les réponses du cabinet ne sont pas reprises |
| d07 Roue des situations | 2,5 | situations à la première personne : inexistantes ici |
| d01 Tiroir | 2 | corpus trop petit |
| d03, d05 | 1 | pas de barème par tranches, pas de liste de juridictions |

Retenu : **avocats-d11** (servi une fois). Adéquation estimée : 75 % (matières du segment, intitulés courts, portraits).
Limite : gamme « petite association » pour une équipe de 7 ; panneau écrit en intitulés nominaux, jamais en questions.

## Sections
- Accueil : h1 visible, panneau (9 intitulés), matières, cabinet, avocats (portraits), mission, honoraires et aide
  juridique, premier rendez-vous.
- Pages : matières, avocats (+ secrétariat), honoraires, publications (ajoutée), rendez-vous, contact, mentions, 404.
- Retirées : `message/<slug>` (9 pages, sans contenu publiable), victimes, formations/services, juridictions, horaires,
  parking, PMR, fax, étapes et documents d'exemple.
- Ajoutés : bandeau adresse + téléphone sous l'en-tête, `AideJuridique.astro`, `contenu.json` (généré de donnees.json).

## Direction artistique
Fond #16171B (dérivé du logo #33353E), diodes dorées #E8BC55 (doré du site du cabinet) à la place du jaune signal.
Favicon : monogramme du logo. OG : composition typographique (`public/og.jpg`). Typo du gabarit (Big Shoulders, Barlow).
Replis de titres ajustés (`size-adjust` sur Arial, Arial Narrow, Roboto) : la bascule vers Big Shoulders ne déplace pas la mise en page (révision 2).
