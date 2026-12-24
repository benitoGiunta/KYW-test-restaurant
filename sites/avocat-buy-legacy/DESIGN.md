# DESIGN · Me Julien Buy, variante legacy

**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Before : .hallmark/before.txt. Keeps : routes, contenu, posture Poster, mât centré, photos du client. Files : sites/avocat-buy-legacy/.
- Shape : kept. Theme : Editorial (deal 1/3, seed law-firm-namur-tax-e8f1·8427b6db·2026-12-24·r0). Écartés : Almanac (ardoise froide, magenta de graphique), Coral (tons feutrés, contrôles en relief).
- Chrome : mât centré et rangée de liens ; pied en colonnes. Hero : photo plein cadre, cartouche de papier. Signature : le cartouche qui mord la photo.
- Sections (accueil) : coordonnées, présentation, matières en rangs, honoraires et photo, écrire et enseigner, rendez-vous et photo.
- Material : 4 photos du client. Comp : c1 (comp.md). Sweep : phase 3.

## Approche
Multi-pages, mêmes routes (9 et 404), calme : une seule entrée en CSS (le cartouche), aucune révélation au défilement. Macrostructure : affiche puis sommaire ; empreinte condensée 800 | Source Serif 4 | filets 4 px et 1 px | carré encre | photo plein cadre | aucune révélation.
Draw 72df14 : on garde hero Poster et footer index columns ; refusés nav slab (le mât d'origine reste), split studio, switcher (le cabinet ne distingue pas particuliers et entreprises), barre collante (phase 2 : refusée, le numéro est dans le mât et le cartouche, une barre ajouterait un second primaire et masquerait du texte).
Test miroir : le cartouche et les rangs à titre condensé distinguent de la grille habituelle des cabinets.

## Thème et jetons
src/styles/tokens.css : papier chaud 97 %, encre froide, vert d'imprimeur réservé au focus et au survol. L'or et le rouge d'origine sont abandonnés (or lié au logo à balance).

## Composants
Matières en rangs (nom à gauche, phrase et points à droite). Coordonnées en bandeau réglé sans icônes. Honoraires en liste de définitions. Formulaire en puits paper-2, mise en garde au-dessus du bouton, mailto. Photos carrées, filet intérieur. Révision 1 : bandeau = GSM, téléphone, e-mail, horaire (adresse portée par le cartouche) ; photo du bloc rendez-vous sur l’accueil seulement (ailleurs, coordonnées en seconde colonne) ; titres des rangs-liens soulignés (accent) ; polices auto-hébergées (public/fonts) avec replis ajustés.

## Interactions et motion (phase 2)
- Signature : le cartouche monte de 1,5 rem et son filet de 4 px se tire (420 ms, --ease-out, une fois, bureau et tablette). Texte peint dès la première image ; rien en mouvement réduit ni sous 40rem.
- Nav (masthead, posture conservée) : sous 60rem, bouton « Menu » et panneau Popover natif (ouvre sans script, Échap, clic dehors, se referme quand le focus en sort).
- Formulaire : validation au blur puis à la saisie, erreurs sous le champ (aria-describedby, aria-invalid), champs facultatifs téléphone et matière (liste du cabinet). Envoi : e-mail prérempli dans la messagerie du visiteur, message « Rien n'a encore été envoyé ». Sans script : validation native et mailto.
- États : bouton (survol, focus, actif, désactivé ; succès et erreur portés par le formulaire ; pas de chargement, aucun envoi réseau), rangs (survol, actif), matière ciblée par ancre (filet vert).

## Hero review (auto-notation, aucun outil de sous-agent) : fix, 3 findings, 3 resolved
1. Photo à hauteur libre (.photo img l'emportait), cartouche coupé sous 800 px : resolved.
2. Sommet du crâne rogné à 1920 : resolved (object-position 50% 5%).
3. Liseré de photo visible au bord gauche du plein cadre : resolved.

## Comp c1, trois questions (captures 1280 x 800)
- Masse : photo plein cadre et cartouche de papier en bas à gauche, environ 45 % de la largeur, comme c1.
- Intervalle : mât sur deux rangs réglés, filet 4 px, photo sans marge ; le cartouche touche le bas du premier écran.
- Entrée : titre, phrase, deux actions, adresse.
- Plus grand écart : le cartouche porte en plus le numéro et l'adresse (premier écran, déontologie § 8) ; gardé.

## Sur-utilisation
- [x] 1. Audit sloplint --before · preuve : .hallmark/before.txt
- [x] 2. Deal avec journal partagé · preuve : DESIGN.md § Picks
- [x] 3. Draw · preuve : 72df14
- [x] 4. Scaffold et stamp · preuve : src/styles/page.css:1
- [x] 5. Deux comps · preuve : .hallmark/comps/comps.png

## Dérogations
Consigne du thème « jamais un visage face à l'objectif » : écartée, les photos du client priment. Eyebrow : aucun.
- [x] 2. Ni transition: all ni géométrie animée (10a) · preuve : src/styles/page.css:55-56 (translate, transform)
- [x] 6. :focus-visible instantané (26a, 15) · preuve : src/styles/page.css:23
- [x] 7. Mouvement réduit ; contenu visible sans script (27, 62) · preuve : page.css:51, base.css:25, contrôle Playwright reduit et sansjs
- [x] 17. Hero en svh (6a) · preuve : page.css:45
- [x] 19. Aucun élément sticky (56) · preuve : Nav.astro
- [x] 20. Aucun radio-onglet (53) · [x] 21. Aucune vidéo (28a, 28b) · [x] 24. Ni tooltip ni rotation (17, 18) · preuve : src/
- [x] 22. Aucun reveal dépendant du script (62) · preuve : page.css:51-56
- [x] 23. États d'input (39a) · preuve : page.css:110-120
- [x] 29. Aucun faux envoi (70) · preuve : contact.astro (message « Rien n'a encore été envoyé »)
- [x] 30. Aucun SVG décoratif (33)
- [x] 48. Un signal au survol, pas de toast (11, 12, 16) · [x] 49. :active, :disabled, contrôles 44 à 52px (26b, 39b) · preuve : page.css:58-63, contrôle à 320, 390, 768 sans cible sous 44px
- [x] 56. Un seul primaire rempli par écran (F4) · [x] 58. Aucun conteneur en pilule, aucun pattern de scroll (F7, F8)
- [x] 63. ::selection, caret-color, scrollbar-color (F16) · preuve : base.css:3-5
- [x] 72. Responsive 60rem et 40rem, pointer coarse, safe-area · preuve : page.css:127-160
- [x] sloplint --render sur 9 routes (phase 3) : 0 FAIL, 0 REFLEX ; 59, 77, 44c, 78 waivés ; 2 WARN « kept » dismissed (rendu avant non rejoué) · preuve : .logs/sloplint.log, stamp de page.css

## Checklist phase 3 (auto-jugée, aucun outil de sous-agent ; captures des 9 pages à 1440 et 390)
- [x] 1. Couleurs via tokens, 0 couleur en dur dans page.css · preuve : grep = 0
- [x] 3. Aucun italique dans un titre · [x] 4. overflow-x: clip · [x] 5. minmax(0,1fr), overflow-wrap · preuve : base.css:2, page.css:85, sloplint
- [x] 8. Rien d'inventé · preuve : grep déontologie sur dist = 0 occurrence
- [x] 9. Aucun eyebrow · [x] 10. Aucun « A · B · C » · [x] 11. Ni dégradé ni carte dans carte · preuve : captures
- [x] 12. Hero à 1280x800 · [x] 13. Hero sobre ; NOTE 58 sur les pages listes (liste complète voulue) · [x] 14. Conteneur 1440/64 · [x] 15. Stamp en tête · preuve : page.css:1, captures home
- [x] 16. sloplint --render propre · [x] 18. Pas de #000/#fff hors tokens · [x] 25. Contraste (bord des champs passé en --color-muted) · preuve : sloplint 40 résolu
- [x] 26. Images chargées, aucune cassée · preuve : contrôle Playwright · [x] 27. Liens raccourcis à 320px · preuve : sloplint 49b résolu · [x] 28. Ni tiret cadratin ni slogan · preuve : sloplint
- [x] 31. Bricolage Grotesque + Source Serif 4 · [x] 32. Deux familles, mesure ≤ 75ch · preuve : tokens.css
- [x] 33. à 47. (cartes, hero, gabarit, coutures, espacements, accent, glow, mot accentué, mono, titres, boîtes, illustrations, faux produit, clôture coordonnées, chrome) · preuve : sloplint 0 REFLEX ouvert, captures
- [x] 50. Aucune icône · [x] 51. Aucun texte de décoration · [x] 52. Aucun slot vide · [x] 53. Aucune frame d'appareil · [x] 54. Aucun gradient text · preuve : captures
- [x] 55. Typographie (guillemets, balance, pretty) · [x] 57. Chiffres tabulaires (.chiffres) · [x] 59. Aucun avatar · [x] 60. Soulignement 1px · [x] 61. Accent à un rôle · [x] 62. Invariants de page · preuve : base.css, captures
- [x] 64. Cibles ≥ 44px · [x] 65. Hiérarchie de titres · [x] 66. lang, title, description · [x] 67. Rien de caché à 375 · preuve : Base.astro, captures 390
- [x] 68. à 71. (type, OKLCH, profondeur, imagery client) · preuve : tokens.css, Photo.astro

## House style à surveiller
Waivers 59, 77, 44c, 78 (NOTE sloplint) : propres aux pages de consultation de ce site (listes courtes sous un titre), documentés au stamp.
