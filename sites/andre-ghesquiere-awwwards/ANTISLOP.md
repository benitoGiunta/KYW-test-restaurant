# ANTISLOP : andre-ghesquiere awwwards (24/12/2026, avocat v2)

## Mesures Impeccable 4.13.20 (dist/andre-ghesquiere/awwwards/)
| | Total | slop | quality | Défauts distincts |
|---|---|---|---|---|
| Avant | 5 | 0 | 5 | 2 |
| Après | 4 | 0 | 4 | 1 |

## Changements
- UI : interligne des boutons et de la phrase du cabinet (`.devise`) porté de 1,2 à 1,3.
- Texte : méta-description de Matières, « médiation et plus » remplacé par la liste (circulation, médiation).
- Faux contenu : aucun trouvé. Boucles : aucune visible (grep ticker, repeat, wrap, setInterval ; le `gsap.ticker` de `engine/scroll.ts` ne fait qu'entraîner Lenis, `engine/loader.ts` n'est pas affiché). Aucune flèche décorative, aucune capitale espacée.

## Signalements et tells gardés
- `low-contrast` « :hover 1,0:1 » (4 pages) : faux positif. Au survol, un dégradé d'accent couvre tout le bouton (`background-size` 100 %) sous l'encre #1c2225 (mesuré au navigateur sur les boutons visibles).
- « Deux avocats, une même porte » et « Cette porte ne mène nulle part » : signature du concept « Le seuil ».
- Phrase « respect, écoute, transparence » : texte du cabinet, repris mot pour mot (R-37).
- `.garde` à filet latéral de 6 px : mise en garde du formulaire, dans le motif des montants.

## Contrôles
- `controle-metier.sh` : 0 alerte. Accueil, Matières, Rendez-vous à 1440 et 390, 404 : ni débordement ni erreur JS ; planche accueil et Matières relue.
- Hors périmètre, à connaître : Mentions affiche « TVA : BE <n° BCE> » alors que `donnees.json` note l'assujettissement (BCE) et aucun numéro TVA publié par le site.
