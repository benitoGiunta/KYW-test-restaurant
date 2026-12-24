# Anti-slop : boplaw awwwards (24/12/2026)

## Mesure Impeccable 4.13.20 (dist, 7 pages)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 33 | 22 | 11 | 4 |
| après | 29 | 22 | 7 | 3 |

## Changements
- Texte : chapô des Matières (« Les dix matières du cabinet, avec les avocats associés qui les pratiquent. ») ; chapô des Mentions (triade interrogative remplacée par « Éditeur du site, règles professionnelles et protection des données. »).
- Qualité : interligne des engagements 1,15 vers 1,3.
- Mouvement : la respiration du trait commençait à 3 s et finissait à 7 s ; elle part à 2,4 s, dure 2,5 s, immobile avant 5 s (WCAG 2.2.2). Mesure 390 et 1440 : --trait 46,2 % à 3,6 s, 50 % à 5,2 s et 6,5 s.
- UI et faux contenu : rien à retirer (ni eyebrow, ni flèche, ni numéro décoratif, ni avis, ni chiffre).
- Autres boucles : `gsap.ticker` du pilote et de Lenis sans mouvement au repos ; le ticker du loader n'est pas utilisé.

## Signalements gardés
- `gradient-text` (22) : signature du concept (le nom à cheval sur le trait, DESIGN.md).
- `cramped-padding` (6, `.chapo`) : le bleu du chapô se prolonge volontairement dans la moitié haute du titre.
- `low-contrast` (1, `.mur`) : faux positif ; les noms sont sous la coupe, sur blanc (mesuré à 320, 390, 642, 960, 1024 et 1440).
- « passée de l'autre côté du trait » (404) : signature déclarée.
- Textes repris du cabinet (engagements, définitions des matières) : voix conservée.

## Contrôles
Build OK ; contrôle métier sans ALERTE ; 0 erreur console ; captures 1440 et 390 reconnaissables. Palette, polices, mise en page et concept inchangés ; og.png inchangé (premier écran identique). Non commité.
