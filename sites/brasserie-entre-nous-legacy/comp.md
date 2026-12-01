# Comp · Brasserie Entre Nous (legacy)

Deux comps du premier écran, `.hallmark/comps/c1.html` et `c2.html` (captures `c1.png`, `c2.png`), axe unique : image-led plein cadre contre photo tenue au-dessus et titre posé sur le socle.
- **c1 (choisi)** : Ledge. Photo en champ haut (noir et blanc), titre et phrase sur le socle sous un filet. Raison : le titre en condensé 200 ne chevauche pas le bifteck, la photo garde sa lecture entière.
- c2 : Poster, titre posé sur la grille (scrim 40 %). Écarté : le titre croise les barres du gril, lisibilité faible.

Inventaire des médiums : hero `raster` (hero-stock.jpg, banque d'images, placeholder) ; salle `raster` (photo libre Wikimedia, placeholder) ; comptoir `raster` (photo libre, placeholder) ; carte, horaires, prix `code`. Aucune région `neither`. Questions de reproduction : phase 2.

## Reproduction (phase 2, 1280x800, `.hallmark/shots/localhost-4377-brasserie-entre-nous-legacy-hero-1280x800.png` contre `comps/c1.png`)
- **Masse** : comp, photo 60 % / socle 40 % ; construit, photo 59 % (nav 50 px comprise), socle 41 %. Écart : 1 point, le titre est en 1,15 fois la taille d'affichage au lieu de 1,3 pour rendre de la hauteur à la photo.
- **Intervalle** : titre et phrase alignés sur le bas du socle, filet 1 px au-dessus du socle, 40 px de marge haute (comp 36). Écart : les deux actions (Réserver au téléphone, Voir la carte) s'ajoutent sous la phrase, la comp n'en avait pas ; la phrase remonte d'une ligne. Gardé : réserver est le job de la page.
- **Entrée** : l'oeil entre par la fumée et le bifteck (haut centre), descend au titre en bas à gauche, finit sur le bouton rouge en bas à droite, comme dans la comp. Plus grand écart : le bouton rouge, seul élément chaud de l'écran, absent de la comp.
- Stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`.

## Hero review (auto-notation `self`, aucun sous-agent disponible en session d'agent)
`fix` · 2 findings · 2 resolved : (1) à 375x812 le bouton primaire passait sous le pli (photo 46 dvh plus socle trop haut) : photo à 38 dvh, socle à 24 px, bouton visible ; (2) à 1280x800 la photo tenait 55 % de la hauteur : titre ramené à 1,15 fois, 59 %. Stamp : `hero-review: fix · 2 findings · 2 resolved (self)`. sloplint --stage hero : 0 FAIL réel (FAIL 34 faux positif base.css).

