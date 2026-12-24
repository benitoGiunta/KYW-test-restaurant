# Anti-slop : citalex-avocat, awwwards (avocat v1, 24/12/2026)

## Mesures (Impeccable 4.13.20, dist)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 22 | 0 | 22 | 4 |
| après | 21 | 0 | 21 | 3 |

## Changements
- Texte (4) : « À qui parlerez-vous ? » devient « Les deux associées » ; « Vous hésitez entre deux ? » devient « Si vous
  hésitez entre deux matières, appelez le… » ; chapô 404 sans la chute « Le cabinet, lui, n'a pas bougé » ; intertitre
  « Bon à savoir » (honoraires) devient « Protection juridique ».
- UI : le courant du fil, qui bouclait sans fin, coule 4,5 s à chaque passage à l'écran puis s'arrête (WCAG 2.2.2,
  `motion/fil.ts`). Fil, tracé, point et courant conservés.
- Qualité : interligne du grand paragraphe « première consultation » porté de 1,25 à 1,3 (`site.css`).
- Faux contenu : aucun trouvé. Faits : aucun modifié.

## Gardés
- `low-contrast` et `gray-on-color` (#6E929A sur #1F4147, 7 pages chacun) : mot géant « CITALEX » du pied, décoratif
  (`aria-hidden`), 3,3:1, au-dessus du seuil des grands textes (3:1) ; palette protégée.
- `cramped-padding` (`pied__eau`, 7 pages) : mot géant volontairement rogné au pied (faux positif connu).
- Titre 404 « Cette page a dérivé. » : prévu au DESIGN.md (concept du fleuve).
- Points médians entre matières préférentielles : certaines contiennent des virgules.
- Phrases du cabinet (matières, mission, première consultation) : voix du client.

## Contrôles
- Build OK ; accueil, matières, honoraires à 1440 et 390 : pas de débordement, pas d'erreur console, site reconnaissable.
- Courant à l'arrêt après 7 s sur l'accueil (mesuré). Grep déontologie : seuls « Garanties », « Expertise » (listes du
  cabinet) et « sans pouvoir garantir ». Pied KYW et `noindex` non touchés.
