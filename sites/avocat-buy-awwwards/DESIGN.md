# Julien Buy, avocat fiscaliste : système de design (variante awwwards)

## Brief
- Sujet : Me Julien Buy, avocat fiscaliste à Namur, associé du cabinet Walter.
- Publics : contribuable qui reçoit un avis de rectification, indépendant ou entreprise en difficulté, personne endettée, confrère ou comptable qui oriente.
- Métier du site : appeler, prendre rendez-vous, trouver sa matière, venir au cabinet (Salzinnes ou Beez).
- Ressources : textes du site, liste précise des matières, honoraires publiés, 12 publications, 5 photos réelles utiles.
- Contraintes : statique, base /avocat-buy/awwwards/, déontologie avocats v1.

## Concepts (trois territoires ; notes originalité, adéquation, faisabilité, portabilité de 1 à 5, portabilité basse = mieux)
1. **La ligne lue** (geste de lecture, photo du cabinet : un doigt suit la ligne). Tout est registre ; la ligne que l'on lit est surlignée au jaune des fardes du bureau. Verbe : suivre. Typo : Source Serif et Archivo. Signature : règle de lecture qui accompagne le défilement. Frame : une matière surlignée. Ancre : « Réponse à un avis de rectification » et « traiter personnellement votre dossier ». Notes 4, 5, 5, 2. **Retenu** : il tient sur les matières, les honoraires, le contact et la 404 sans gêner l'appel.
2. **Le talon détachable** (objet administratif). Chaque page se termine par un coupon à pointillés. Verbe : détacher. Signature : le coupon se détache au défilement. Frame : la ligne de découpe. Ancre : rendez-vous uniquement. Notes 3, 4, 4, 3. Écarté, un seul détail gardé : le pied de page.
3. **Le confluent** (Namur, deux cabinets, Salzinnes et Beez, Sambre et Meuse). Deux colonnes qui se rejoignent. Verbe : réunir. Signature : deux flux SVG. Frame : la jonction. Ancre : deux adresses. Notes 3, 2, 4, 4. Écarté : la géographie ne dit rien du droit fiscal.

Test de l'échange : « la ligne que le fiscaliste suit du doigt » s'appuie sur ses photos, ses fardes jaunes et sa liste de démarches ; la phrase seule pourrait convenir à un autre juriste, pas la matière des lignes ni la palette tirée de son bureau.

## Concept Card
Idée : un cabinet fiscal se lit ligne à ligne
Métaphore : le doigt qui suit une ligne du Code
Signature (et recette) : ligne surlignée dans le registre, puis règle de lecture liée au défilement (motion.md, révélation par clip-path et quickTo)
Émotion (3 premières secondes) : calme, clarté, « je sais où aller »
Verbe : suivre
Capture : le registre des matières avec une ligne jaune
Ancre : photo 07 du cabinet et « traiter personnellement votre dossier »
Théâtre (loader oui/non et pourquoi ; GL oui/non et pourquoi) : loader non (visiteur pressé) ; GL non (le registre est du texte)

## Palette
ground #eff2ec (papier de registre), ink #14221c (encre vert noir), muted #48574f, line encre à 22 %, accent #f2d84b (farde jaune visible sur les photos du bureau), curtain #12362b (couverture de registre). Ni bleu marine et or, ni crème et terracotta.

## Typographie
Source Serif (titres, chiffres publiés) et Archivo (texte, interface), 2 fichiers latins préchargés. Échelle --t-mega à --t-xs dans tokens.css. Corps de 17 à 19 px, interligne 1,55, mesure 62ch.

## Grille et composition
12 colonnes, lignes fortes au début de la colonne 1 et de la colonne 6 (registre). Rayon 0.
```
Accueil  [nom mega, matières, CTA    |portrait]
         [registre : 3 familles              ]
         [      citation sur vert            ]
         [première réunion  |  photo au téléphone]
         [talon jaune à pointillés           ]
```
Familles : poster, index, statement, paire, pied final. Cabinet : paire, dates, média plein cadre, index. Mobile 390 : une colonne, nav visible sur une ligne, portrait 4:3 après les CTA.

## Mouvement (phase 2)
Famille d'easing de l'engine (out, soft, inOut). Rôles de hover : bouton (remplissage jaune de gauche à droite), ligne de registre (surlignage), nav et liens (trait jaune). Repos : la règle de lecture dérive très lentement sur le registre visible, coupée en mouvement réduit.

## Test de généricité
Un modèle générique atterrirait sur marine, or et balance (le logo actuel) : écartés. Sur une grille de cartes à icônes : remplacée par le registre. Sur un hero photo assombri : remplacé par le nom et le portrait côte à côte.

## Sur-utilisation de la skill (phase 1)
- [x] 1. Trois concepts notés : § Concepts.
- [x] 2. Aucun exemple travaillé : § Concepts.
- [x] 3. Concept Card : § Concept Card.
- [x] 4. Concept au pied, matières, rendez-vous, 404 : Base.astro (.talon), pages/matieres.astro, rendez-vous.astro, 404.astro (.registre).
- [x] 5. Signature : règle de lecture liée au défilement, src/motion/regle.ts (ligne de lecture à 45 % de la fenêtre).
- [x] 6. Palette à 6 rôles : styles/tokens.css.
- [x] 7. Aucun des défauts à éviter : § Palette.
- [x] 8. Test de généricité : § ci-dessus.
- [x] 9. Sélection, focus accent, favicon, OG, pied, 404 : site.css, public/favicon.svg, public/og.jpg.
- [x] 10. Polices : public/fonts (35 et 51 Ko).
- [x] 11. Échelle unique : tokens.css.
- [x] 12. Display réglé : site.css h1, h2, .hero h1.
- [x] 13. Corps et interface : tokens.css --t-body, --t-s.
- [x] 14. Typographie française : apostrophes et guillemets dans data/site.ts, insécables avant € et h.
- [x] 15. Grille et lignes fortes : site.css .grille, .ligne.
- [x] 16. Une famille de section par page : § Grille.
- [x] 17. Hero en 3 s : mesure 1440, 1280, 1024, 390 : CTA au-dessus de la flottaison (bas des boutons 748/900, 611/720, 648/768, 565/844).
- [x] 18. Mobile 390 recomposé : site.css @media, scrollWidth 390 sur 7 pages.

## Sur-utilisation de la skill (phase 2)
- [ ] 19. Menu mobile : sans objet, décision de phase 1 maintenue (quatre liens tiennent sur une ligne à 390 px, cibles 44 px : site.css .nav a ; capture .shots/p2-mobile-haut.png). Aucun bouton « Menu » à piéger.
- [x] 20. Engine verbatim, astro.ts ; `transition:persist` sur #curtain (Base.astro:54), `transition:animate="none"` sur <html> (Base.astro:28) ; ni #gl ni #cursor (pas de GL ni de suiveur).
- [x] 21. Une horloge : grep `addEventListener('scroll'|requestAnimationFrame` dans src/motion = 0 ; règle et doigt par gsap.ticker (regle.ts).
- [x] 22. Code de page dans onPage() avec nettoyage (regle.ts : ticker retiré, écouteurs retirés, classes retirées).
- [x] 23. Aucune CSS transform sur élément GSAP : grep `transform` dans site.css = 0 ; la règle bouge par `translate: var(--ry)`, GSAP n'écrit que des variables.
- [x] 24. Module pilote src/motion/regle.ts, appelé une fois par src/motion/setup.ts : variable = ligne de lecture ; pointeur (ligne survolée, doigt suit l'abscisse) ; focus clavier ; repos = doigt d'encre à 64 px/s.
- [x] 25. Loader : non (visiteur pressé, Concept Card) ; aucun composant ni role="status".
- [x] 26. Transition du concept : le surligneur couvre la page de gauche à droite (0,55 s) puis la découvre (0,6 s), setup.ts ; capture .shots/p2-transition.png.
- [x] 27. Intro : le surligneur passe sous le titre (`.hl`, --hl 0 → 1, 1,1 s) ; titre et portrait peints au premier frame (aucun data-intro sur le hero, LCP intact).
- [x] 28. Épinglages : aucun (la règle suit le défilement sans pin).
- [x] 29. Repli statique dessiné : sans .has-regle, chaque ligne garde son surlignage au survol, au focus et en :target ; --hl = 1 ; vérifié en reducedMotion sur 7 pages (0 texte caché, pas de Lenis, pas de règle).
- [x] 30. Copies décoratives : aucune ; règle et doigt sont des pseudo-éléments sans texte.
- [x] 31. Une famille d'easing (ease.out, ease.inOut de l'engine), Timing : 0,55 à 1,1 s ; stagger 60 ms (.hl), 80 ms (lignes SplitText).
- [x] 32. Traitements par rôle (3) dans le verbe « suivre / surligner » : remplissage jaune (boutons), trait jaune (nav, téléphone, liens), règle (lignes de registre).
- [x] 33. Hover sous `@media (hover: hover)`, même état sur :focus-visible, :active présent (site.css).
- [x] 34. Liens texte soulignés au repos (site.css `a`).
- [x] 35. `hover.noHoverChange` (report.json, accueil) : h-03 et h-04, lignes du registre déjà surlignées par la règle au moment du survol (faux positif connu) ; `colorOnly` : h-06, le nom en en-tête.
- [x] 36. Repos : doigt d'encre 4rem × 6 px à vitesse constante, `--fx` +64 px par seconde mesuré sur 7 pages (bureau et 390) ; idleMotion à confirmer en phase 3.
- [x] 37. Curseur natif visible, aucun suiveur ; au toucher la règle suit le défilement seul.
- [x] 38. Ni blur animé, ni box-shadow au scroll, ni will-change.
- [x] 39. Réduit : ni Lenis, ni règle, ni scrub, ni loader ; 0 texte caché (script de contrôle, 7 pages).
- [x] 40. GL : sans objet, décision écrite (Concept Card).
- [x] 41. Sans objet (pas de GL).
- [x] 44. Lien d'évitement en premier (Base.astro:53), focus accent (site.css:3).
- [x] 45. Contraste AA : axe 0 violation sérieuse sur les 7 pages (contrôle Playwright p3) ; 15 à 38 `contrastNeedsReview` vus à l'œil (encre sur jaune et blanc sur vert, lisibles).
- [x] 46. Texte réel partout, aucun canvas.
- [x] 47. Cibles 44 px : nav, téléphone, boutons 52 px, liens du talon.

## Sur-utilisation de la skill (phase 3)
- [x] 42. Sémantique : lang fr, un h1 par page (contrôle p3, 7 pages), listes et registres.
- [x] 43. audit.mjs : 0 FAIL (.shots/audit.txt) ; og.jpg, favicons, sitemap-index.xml présents.
- [x] 48. Images par astro:assets (webp, width/height).
- [x] 49. LCP mobile 896 ms (.shots/home/report.json).
- [x] 50. CLS mobile 0.
- [x] 51. Page la plus lourde 280 Ko, JS 60 Ko gz (audit.txt).
- [x] 52. settledMs 2317, 60 FPS bureau et mobile.
- [x] 53. 0 tiret cadratin ou demi-cadratin dans les HTML (script Python).
- [x] 54. audit.mjs sans WARN de texte.
- [x] 55. Accroche courte ; « Prendre rendez-vous » et téléphone sur chaque page (en-tête et talon).
- [x] 56. 0 placeholder.
- [x] 57. Crédit « Photos : cabinet Julien Buy » au talon.
- [x] 58. Grep déontologie § 9 sur le texte visible : 0 occurrence ; mise en garde sur le formulaire ; page Mentions. Meta robots partout.
- [x] 59. KywFooter partout, lien porté à 44 px.
- [x] 60. 0 requête en échec sous /avocat-buy/awwwards/.
- [ ] 61. Non tenu : pas d'outil Agent, une seule auto-notation (RAPPORT.md).
- [ ] 62. Non vérifiable sans critique indépendant.
- [ ] 63. Voir RAPPORT.md (auto-notation sous 8 en Creativity).

Repos : `desktop.idleMotion` = false selon shoot.mjs (le doigt d'encre, 4rem x 6 px, passe sous son seuil) ; le mouvement de `--fx` a été mesuré en phase 2. Accessoire retiré : le découpage du texte de la citation (SplitText, aria-label interdit sur un paragraphe).

## Révision 1
Accueil, bureau (>= 64 rem) : hero raccourci (photo à 52svh) pour que la première ligne surlignée du registre soit au premier écran ; adresse sous les boutons ; « La première réunion » montre la photo au téléphone (la photo d'entretien, avec une personne non identifiée, est retirée). Honoraires : le montant géant est supprimé, le tarif vit dans le registre avec la TVA et les frais. Liens dans le texte soulignés ; textes secondaires à 16 px minimum.
