# Passe anti-slop (avocat v3), 24/12/2026

## Mesures Impeccable 4.13.20
Avant : 0 signalement (slop 0, quality 0, 0 distinct). Après : 0 (slop 0, quality 0, 0 distinct).

## Textes réécrits
| fichier (src/pages) | avant (mot pour mot) | après |
|---|---|---|
| faq.astro (chapô) | Des repères avant de prendre contact. | Les questions les plus fréquemment posées, avec les réponses de nos avocats. |
| faq.astro (méta) | Avis de fixation, appel, faillite, loyers impayés, créances : les réponses du cabinet Bouvier. | Réponses du cabinet Bouvier sur l’avis de fixation, l’appel, la faillite, les loyers impayés et les créances. |
| frais-et-honoraires.astro (méta) | Tarif horaire, provisions et états intermédiaires : comment le cabinet Bouvier facture ses honoraires. | Tarif horaire, provisions et états intermédiaires au cabinet Bouvier. |
| privacy.astro (méta) | Protection des données au cabinet Bouvier : responsable, contact et droits. | Responsable, contact et droits pour la protection des données au cabinet Bouvier. |

Motifs : accroche creuse, chutes à deux-points. Le nouveau chapô reprend les mots de `site-actuel/textes/faq.txt`
(« réponses rédigées par nos avocats face aux questions les plus fréquemment posées »).

Fichiers de `src/` touchés : `src/pages/faq.astro`, `src/pages/frais-et-honoraires.astro`, `src/pages/privacy.astro`.

## UI, mouvement, faux contenu, qualité
Rien à changer : ni surtitre, ni capitales espacées, ni flèche, ni halo. Aucune boucle (grep `ticker`, `repeat: -1`,
`wrap(`, `setInterval`, `requestAnimationFrame`, `infinite` : rien) ; le filet des adresses se trace une fois
(700 ms, décalage 180 ms) et le menu entre en 220 ms. Aucun faux avis, chiffre ni envoi simulé.

## Gardé
- « Notre cabinet allie l’expérience des aînés à la vivacité des jeunes collaborateurs. » : phrase du cabinet (R-37).
- Citations des fiches de Justine Bouvier et Lise Roiseux : textes publiés par le cabinet.
- Filet ocre des adresses datées : signature (DESIGN.md).

## Contrôles
Build refait. Contrôle métier : aucune ALERTE (les 3 lignes §9 sont des intitulés de diplômes).
Captures 1440 et 390 (accueil, FAQ) : mise en page inchangée, aucun débordement. Non commité.
