# Anti-slop · Derenne & Associés · portfolio (avocat-v3)

## Mesures (Impeccable 4.13.20, dist/)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 1 | 0 | 1 | 1 |
| Après | 1 | 0 | 1 | 1 |

Signalement gardé : `low-contrast` « :hover » #16171b sur #16171b. Faux positif (le fond du bouton est un remplissage
en `linear-gradient` de 0 à 100 %, invisible au détecteur) : 133 survols mesurés au navigateur sur 6 pages, 0 sous 4,5:1.

## Changements
- UI : flèche décorative « → » au survol des rangs retirée (`a.rang::after`) ; le filet doré qui court reste.
- Texte : formules creuses retirées, par raccourcissement seulement (tableau ci-dessous). Faux contenu : aucun.
- Boucles : aucune sans fin. Le panneau change deux fois en moins de 5 s puis s'arrête ; le tour n'est lancé qu'à la demande, avec pause. `gsap.ticker` ne sert qu'à Lenis et au chargeur.

## Textes réécrits
| fichier | avant (mot pour mot) | après |
|---|---|---|
| src/data/site.ts | Le cabinet est situé au cœur de Namur, à deux pas de la gare et du nouveau palais de justice. | Le cabinet est situé à Namur, à deux pas de la gare et du nouveau palais de justice. |
| src/data/site.ts | Notre équipe accompagne aussi bien les personnes mises en cause pour une infraction que les victimes d’accidents de la route, avec le souci constant de défendre vos droits et de limiter l’impact des procédures sur votre quotidien. | Notre équipe accompagne aussi bien les personnes mises en cause pour une infraction que les victimes d’accidents de la route. |
| src/data/site.ts | Notre cabinet s’engage à défendre vos droits, à évaluer précisément votre dossier et à vous accompagner à chaque étape pour faire valoir vos intérêts. | Notre cabinet évalue votre dossier et vous accompagne à chaque étape. |
| src/data/site.ts | … notre cabinet vous accompagne avec rigueur et engagement pour anticiper les risques et résoudre les litiges. | … notre cabinet vous accompagne pour anticiper les risques et résoudre les litiges. |

Fichiers de `src/` touchés : `src/data/site.ts`, `src/styles/base.css`.

## Gardés (DA ou voix du cabinet)
- Titres en capitales condensées, trame de points, halo et ombre du caisson : signature du panneau.
- Flèches ← → du panneau : commandes étiquetées. « Nous pratiquons les matières que nous connaissons bien » : phrase du site du cabinet.
- Honoraires et mission : texte du cabinet, repris tel quel.

## Contrôles
Build OK ; contrôle métier sans ALERTE ; captures 1440 et 390 (accueil, Matières) : site inchangé à l'œil, aucun débordement. `og.jpg` sans texte concerné. Faits corrigés : aucun.
