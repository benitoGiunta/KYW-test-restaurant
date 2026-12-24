# Anti-slop · dumont-bouge awwwards (23/12/2026)

Impeccable 4.13.20 : avant 22 (slop 0, quality 22, 11 distincts) ; après 17 (slop 0, quality 17, 9 distincts).
DA inchangée : palette, Bricolage Grotesque, mise en page, concept « 7 h à 18 h » et pinceau.

## Changements
- Texte (10) : citation de la maison réduite à ses mots sans « bien plus qu'un salon de thé » ni « passionnés » ;
  même tic retiré de La maison ; chute à deux-points (pain, gâteaux) ; « du X au Y » (carte, Dagobert) ;
  question rhétorique (allergies) ; 404 (texte et méta) sans formule en triade ; chapeau de La maison remis d'aplomb.
- UI : capitales espacées retirées (titres du pied, en-tête du menu mobile).
- Mouvement : la dérive sinusoïdale du pinceau s'éteint en 5 s (l'influence du pointeur reste).
- Qualité : interlignage 1,3 (accroche du héros, chapeaux, texte 404).
- Faux contenu : aucun trouvé. Aucun « à confirmer » affiché.

## Signalements gardés (17)
- `low-contrast` / `gray-on-color` sur `.lien`, `.lien-util`, `.jour__h span` : aplats de soulignement en
  background-size nul ou filet de 1 px sous le texte, faux positifs (vérifié au navigateur).
- `#ffffff on #fff3f6` : « Bouge » blanc posé sur le pinceau rose en masque (signature).
- `tight-leading` 1,02 : grande citation en corps display.

## Faits
- Aucun fait corrigé. À vérifier avec le restaurant : formule Dumont 13,80 € (carte) contre 13,50 € (`menus` de
  donnees.json) ; formule Français « sandwichs ou pistolets » (carte) contre « croissants ou pistolets » (`menus`),
  l'accueil dit « couques ou croissants » d'après `menus`.
