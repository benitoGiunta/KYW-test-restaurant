# Anti-slop (avocat-v1, 24/12/2026)

## Mesures Impeccable 4.13.20 (dist/bds-avocats/awwwards/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 4 | 0 | 4 | 1 |
| après | 4 | 0 | 4 | 1 |

## Changements
- Texte : « Parlons-en. » (pied) devient « Contacter le cabinet ».
- Fait corrigé : la méta-description de « Le cabinet » annonçait une adresse e-mail pour chaque avocat ; la fiche de Guillaume Tellier n'en a pas (`email: null`, donnees.json).
- Qualité : en-tête à 360-375 px, « Menu » ne chevauche plus « BDS Avocats » (F1-1 de REVUE-3). Mesuré : 8, 11, 16 et 15 px d'écart à 360, 365, 375 et 390 ; 0 débordement, 0 erreur JS.
- UI : aucun autre tell trouvé (ni capitales espacées, ni flèches, ni boucle CSS, ni ombre décorative). Faux contenu : aucun.

## Signalement gardé
- `low-contrast` au survol (4, un seul distinct) : faux positif. Impeccable ignore le dégradé qui remplit le bouton ; au navigateur, l'encre #122126 repose sur le fond clair #EDF0EE (`background-size: 100%`).

## Gardé (DA, signature ou texte du cabinet)
- Palette, polices, mise en page, filet « rive », titre 404 « autre rive », « Qui pour votre question ? ».
- « Nos priorités », honoraires (dont la commission en cas de gain) et « baux à loyers » : mots du site du cabinet.
- « Huit avocats » au-dessus d'une photo de neuf personnes (REVUE-3 F3-3) : huit fiches, le chiffre est exact.

Captures de contrôle : accueil et cabinet, 1440 et 390 ; reconnaissable, rien de cassé. Non commité.
