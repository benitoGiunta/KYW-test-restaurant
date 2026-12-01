# DESIGN : Brasserie Entre Nous (variante awwwards)

## Brief
- **Sujet** : brasserie belge, Rue des Carmes 83, 5000 Namur. Tartares, coin du boucher, scampis, pâtes. Ouvert lundi au samedi (horaires du site, lun à mer 9 h à 15 h 30, jeu jusqu'à 16 h 30, ven et sam 9 h à 21 h, dimanche fermé).
- **Publics** : midi en semaine (employés, habitués), soir du vendredi et du samedi, passants et touristes à Namur. **Métier du site** : réserver (appel d'abord), lire la carte, venir.
- **Ressources** : `donnees.json` (carte complète avec prix, coordonnées, services, paiements), une seule image (banque d'images du site actuel, hors client), aucune histoire ni équipe.
- **Contraintes** : statique, `base` `/brasserie-entre-nous/awwwards/`, réservation par `tel:`, `mailto:` et lien externe, aucun avis ni note affiché.
- **Hypothèses** : voir RAPPORT.md (horaires du site retenus, adresse Rue des Carmes 83, histoire réduite à des faits de la carte, équipe vide, visuel unique = placeholder).

## Trois concepts
| | A. Entre nous (nom) | B. La pesée (matière) | C. Le 83 (lieu) |
|---|---|---|---|
| Territoire | nom / étymologie | matière du métier | lieu et culture |
| Phrase | Tout est dit entre deux voix qui se font face, séparées par un interstice qui porte l'essentiel. | Chaque plat est pesé : la page est un ticket de balance de boucher. | La rue est un axe : le site se lit comme une façade numérotée. |
| Règle de mise en page | deux colonnes face à face, axe central, interstice mesuré | colonnes de tickets, poids et prix alignés | une façade, une porte, des numéros |
| Verbe | se pencher (se rapprocher) | peser | frapper à la porte |
| Voix typo | grotesque large en capitales + texte serif calme | mono de ticket | enseigne émaillée |
| Palette | pierre bleue de Meuse, papier de boucher, émail rouge | papier thermique, encre | émail, brique |
| Signature | la largeur des mots ENTRE et NOUS se resserre quand on s'approche de l'axe | l'aiguille d'une balance se stabilise sur le prix | la porte s'ouvre sur la carte |
| Frame partageable | ENTRE et NOUS aux deux bords, l'axe entre eux | un plat et son ticket | le numéro 83 en grand |
| Ancre | le nom « Entre nous » (la confidence, deux personnes à table) | les poids de la carte (+/- 250 g, 400 g) | l'adresse Rue des Carmes 83 |
| Originalité / adéquation / faisabilité / portabilité | 4 / 5 / 5 / 1 | 3 / 3 / 4 / 3 | 3 / 3 / 4 / 3 |

**Test de l'échange** : A ne tient qu'avec ce nom (portabilité 1) ; B marche pour n'importe quel boucher ; C pour n'importe quelle adresse. **Choix : A**, seule idée dont chaque règle découle du nom. **Détails volés** : B fournit le détail des coupes (poids en petit sous le nom, page d'accueil) ; C est écarté, l'adresse reste un fait, pas une structure. Aucun des exemples travaillés de concepts.md n'est repris.

## Concept Card
```
Idée:        Une brasserie qui se dit entre deux personnes : chaque page est une table pour deux, deux voix face à face séparées par un interstice qui porte l'essentiel.
Métaphore:   La banquette en face-à-face et la confidence : on se penche pour parler bas.
Signature (et recette): « Se pencher » : la largeur (axe wdth d'Archivo) des mots ENTRE et NOUS se resserre quand le pointeur ou le défilement approche de l'axe ; au pied les deux mots se rejoignent. Recette : variable font + moteur de défilement (motion.md, texte variable piloté par une valeur), un seul pilote (distance à l'axe). Phase 2.
Émotion (3 premières secondes): on entre, on comprend le nom, on sait qu'il suffit d'appeler : calme, direct, un peu complice.
Verbe:       se pencher (se rapprocher, se resserrer, jamais glisser).
Capture:     ENTRE collé au bord gauche, NOUS au bord droit, l'axe fin entre eux, le numéro de téléphone dessous.
Ancre:       le nom du restaurant, « Entre nous » (fait réel du client).
Théâtre:     Loader non (une brasserie de midi : on doit lire la carte en 3 s, la transition de page rideau suffit). GL non (une seule image, aucun besoin ; la signature passe par la typographie variable).
```
Le concept tient jusqu'au pied (les mots se rejoignent), à la carte (chaque ligne est une paire nom | prix de part et d'autre de l'interstice), à la réservation (« Dites-le-nous », deux colonnes adresse | horaires) et à la 404 (« Resté entre nous »).

## Système
- **Palette** (rôles, tokens.css) : `ground` #141a20 (pierre bleue de Meuse, mouillée), `ink` #eae4d6 (papier d'emballage du boucher), `muted` #96a0a8 (calcaire, 6,6:1 sur le fond), `line` papier à 22 %, `accent` #ee6a52 (émail rouge des enseignes, 5,7:1 sur le fond), `curtain` #0b0f13. Deux humeurs de section : `papier` (fond papier, accent #b02f1c) et `email` (fond #b02f1c, texte #f6efe2). Le défaut n° 1 (crème, serif contrasté, terracotta) est écarté : le fond est nuit, le serif sert de corps seulement, l'accent est un rouge d'émail. Pas d'acide sur noir, de dégradé violet, de verre dépoli, d'eyebrow sur chaque titre, de 01/02/03 décoratif, d'Inter, Fraunces, Instrument Serif ou Playfair.
- **Typo** : Archivo variable (Google, wdth 62 à 125, 100 à 900) pour l'affichage et l'interface, Sentient (Fontshare, 400 et italique) pour le corps. 3 fichiers woff2, 2 préchargés. Échelle fluide `--t-mega` (3,6 à 16 rem) / `--t-xl` / `--t-l` / `--t-m` / `--t-body` (17 à 19 px) / `--t-s` / `--t-xs`. Display : interlettrage -0,05 em (mega) à -0,015 em (m), interligne 0,86 à 1,05, `text-wrap: balance`, `font-stretch: 90 %` au repos pour laisser de la marge à la signature. Corps 17 à 19 px, interligne 1,5 à 1,55, mesure 62 car. maximum. UI 12 à 14 px. Prix `tabular-nums lining-nums`. Insécables avant `? ! : ; » €` et après `«`, apostrophes courbes (lib/typo.ts).
- **Grille** : 12 colonnes (4 au téléphone), gouttière fluide 16 à 40 px, deux lignes verticales fortes (le bord gauche du `.wrap` et l'axe central), interstice `--entre` (20 à 64 px). Humeurs d'espacement : `sect--haute` (3 entre), `sect` (2,2), `sect--serre` (1,2), plus l'en-tête des pages intérieures. Rayon : 0 partout.
- **Mouvement (planifié, phase 2)** : easing `ease.out` pour les entrées, `ease.inOut` pour le rideau, durées 0,35 à 0,8 s. Transition de page : rideau pierre bleue portant « Entre nous ». Verbe : les éléments se rapprochent de l'axe (translation vers le centre, largeur qui se resserre). Rôles de hover : (1) CTA : remplissage depuis le bas, couleurs inversées (en place) ; (2) navigation : trait d'accent qui s'ouvre depuis le centre (en place) ; (3) spécialités du mur : le mot se resserre (wdth 74 %), passe à l'accent et le prix se rapproche de lui (phase 2 : « s'élargir » contredisait le verbe). Liens texte : soulignement épaissi et accent. **Repos** : la largeur d'ENTRE et NOUS respire d'un pour cent autour de l'axe (idle de la signature, une valeur de temps dans le même pilote) ; coupé en réduction de mouvement.
- **Plan de composition** (une famille par section, jamais deux fois sur une page) :
  - Accueil : poster (ENTRE | NOUS) / données face à face (horaires, ton papier) / paire asymétrique média + coupes / mur typographique (spécialités) / énoncé en bandeau émail / pied (mots réunis).
  - Carte : poster court + navigation de chapitres (strip défilant à `scroll-snap` sur mobile) / index : titre collé à gauche, lignes nom | prix à droite.
  - La maison : poster court / paire texte et média / données face à face (services | paiements) / accès.
  - Réservation : poster court avec trois grandes actions / données face à face (adresse | horaires) puis (sur place | paiement).
  - 404 : énoncé seul.
  ```
  Hero desktop                                  Hero 390
  | BRASSERIE BELGE        RUE DES CARMES 83 |  | BRASSERIE BELGE |
  |                    :                      |  | ENTRE           |
  | ENTRE              :              NOUS    |  |           NOUS  |
  |                    :                      |  | texte, CTA      |
  | texte         :    [Appeler] [Réserver]   |  |                 |
  ```
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Oui sur trois points, changés : (1) hero « grosse photo de viande + titre centré » devenu poster typographique sans photo, l'unique image étant une banque d'images ; (2) carte en pavage de cartes devenue index de lignes nom | prix ; (3) horaires en tableau gris devenus deux grands chiffres face à face. Corps serif + grotesque en capitales : voulu, le serif est le ton de la confidence.

## Sur-utilisation de la skill (phase 1)
1. [x] Trois concepts, trois territoires (nom, matière, lieu), notés, ancres, test de l'échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé : ni braise, pavage, mise en place, cadre, solde, phrase unique (comparer avec concepts.md l. 45 à 110).
3. [x] Concept Card exacte (sections Idée à Théâtre), verbe « se pencher » compris (largeur qui se resserre vers l'axe).
4. [x] Concept au pied (`Footer.astro` : « Entre Nous » d'un seul mot), à la carte (`carte.astro`, `.plat` nom | prix), à la réservation (`.coords`, `.liste-voix`), à la 404 (`404.astro`, « Resté entre nous »).
5. [x] Moment signature et recette : « Se pencher », variable font wdth piloté par la distance à l'axe (motion.md), à construire en phase 2 ; le repos est planifié.
6. [x] Palette 6 rôles, références réelles nommées (pierre bleue de Meuse, papier de boucher, émail d'enseigne) : `src/styles/tokens.css` l. 1 à 25.
7. [x] Aucun des 8 défauts à éviter (justification au § Palette).
8. [x] Test de généricité : § ci-dessus, trois changements.
9. [~] Détails 7 vers 8 : sélection en accent (`site.css` l. 2), focus en accent (`engine.css` l. 33), favicon à l'identité (E | N, axe rouge : `public/favicon.svg`), OG composée depuis le hero réel (`public/og.png`, 1200x630), pied en composition finale, 404 dans le concept ; vérifications visuelles en phase 3.
10. [x] Polices : `public/fonts/` (3 woff2), préchargement de 2 dans `Base.astro`.
11. [x] Échelle fluide unique (`tokens.css`), sauts mega 16 rem / body 1,06 rem.
12. [x] Display réglé (`site.css` `.display--*`, interlettrage et interligne par taille).
13. [x] Corps 17 à 19 px, UI 12 à 14 px, mesure 62 car. (`.texte__corps`).
14. [x] Typographie française : `lib/typo.ts`, insécables avant `€`, `:`, `?`, apostrophes courbes (contrôle visuel de la carte).
15. [x] Grille 12 colonnes, deux lignes fortes (axe central du hero en `.hero::before`, bord du wrap) ; cadre quatre coins non retenu, remplacé par l'axe (justifié par le concept).
16. [x] Une famille par section et par page (voir plan de composition).
17. [x] Hero en 3 s : nom, « Brasserie belge », adresse, action « Appeler le +32 81 22 16 31 » au-dessus de la flottaison à 1440x900 (mesure : CTA y 791 à 839).
18. [x] Mobile 390 recomposé : titre empilé en quinconce (ENTRE gauche, NOUS droite), axe retiré, colonnes empilées, chapitres de la carte en strip `overflow-x` + `scroll-snap`, aucun débordement (scrollWidth 390 sur les 5 pages).

## Mouvement construit (phase 2)
- **Pilote** `src/motion/pencher.ts` : une variable, `--lean` (0 repos, 1 penché), somme de quatre entrées : pointeur près de l'axe (carré de la proximité, max 0,5, retard de `idle.ts`), part du hero défilée (x 0,85), intro (0 vers 0,45 vers 0), respiration de repos `0,016 x (1 - cos 0,6 t)` ; au toucher, la vitesse de défilement remplace le pointeur. Effet : `font-stretch: calc(90% - 16% x lean)` sur ENTRE et NOUS et `--dx` qui les rapproche de l'axe sans le franchir (bord intérieur borné à axe moins demi-interstice, mesuré au refresh). Au téléphone (mots empilés), ils glissent vers le centre (55 % de l'écart).
- **Pied** : NOUS part du bord droit et rejoint ENTRE (scrub 0,6 de « top bottom » à « bottom 75% ») ; un filet d'accent entre eux s'efface. Sans JS ou en réduit : mots réunis.
- **Transition** : rideau à deux battants, chacun porte un mot (« Entre » | « nous ») ; ils partent des bords et se rejoignent sur l'axe en 0,7 s (`expo.inOut`), le nom se forme à la jonction, puis se rouvrent vers les bords en 0,8 s.
- **Intro** : l'axe du hero se trace (`--axe` 0 vers 1, 1,2 s), les deux mots se penchent puis se rasseyent, le kicker apparaît. Le titre reste peint dès le premier rendu (pas de `data-intro` ni de masquage sur le h1 : LCP).
- **Révélations** : `data-split="lines"` sur les h2, `data-reveal` `up` (voix, coupes, listes), `clip` (figures), `fade` (listes de plats, intro des pages intérieures) ; aucun bloc révélé ne contient de lien (mesure : 0 sur 5 pages).
- **Menu** (décision changée en phase 2) : sous 720 px, les liens de nav cèdent la place à « Menu » ; panneau plein écran qui s'ouvre depuis l'axe (clip-path), lignes alternées gauche | droite, grand « Appeler ». La phase 1 gardait les liens en ligne ; le prompt de phase 2 exige le menu et il apporte l'appel en 44 px.
- **Repos** : mesuré à 1440x900, 0,43 % de pixels changés en 1,2 s (seuil `settled` 1 %, seuil `idleMotion` 0,05 %).

## Sur-utilisation de la skill (phase 2)
19. [x] Menu mobile : `Header.astro` (`aria-expanded`, `aria-controls="menu-plein"`, `role="dialog"`), `motion/menu.ts` (focus sur le premier lien, Tab piégé, Échap, focus rendu) ; test Playwright 390 : ouvert `aria-expanded=true`, focus dans le menu après 7 Tab, Échap rend le focus à « Menu ».
20. [x] Engine verbatim (`src/engine/` inchangé en phase 2), `astro.ts` ; `transition:persist="curtain"` (`Base.astro` l. 65), `transition:animate="none"` (l. 34) ; ni `#gl` ni `#cursor` (pas de GL, pas de suiveur).
21. [x] Une horloge : `grep` sans `addEventListener('scroll')` ni `requestAnimationFrame` dans `src/motion` ; tout sur `gsap.ticker` (`idle.ts` l. 16, `pencher.ts` tick).
22. [x] Code de page dans `onPage()` avec nettoyage (`pencher.ts`, `menu.ts` : retour de fonctions qui tuent ScrollTrigger, ticker et écouteurs).
23. [x] Aucune CSS `transform` (grep `transform:` sur `site.css` : seulement `transform-origin`, `text-transform`) ; le pilote écrit des variables, `translate` CSS porte `--dx`.
24. [x] Module pilote avec `startIdle` (`pencher.ts` l. 34) et pointeur (`idle.px`, l. 50).
25. [x] Loader décidé : aucun (Concept Card, Théâtre) ; pas de `#loader` dans le HTML.
26. [x] Transition du concept : battants 0,7 s puis 0,8 s (`setup.ts`), test : carte atteinte, rideau `hidden` après.
27. [x] Intro : `data-intro` sur le kicker et les intros intérieures, axe et penché par la timeline d'intro (`pencher.ts` l. 70 à 72) ; premier frame = poster complet (titre peint).
28. [x] Épinglage : aucun pin (sans objet) ; le hero n'est pas épinglé, `.cats` est en `position: sticky` CSS.
29. [x] Repli statique dessiné : `html:not(.motion)` (`site.css` l. 235 et 236), pied réuni par défaut, `--axe` vaut 1 par défaut ; test réduit : `hidden` 0, pas de `lenis`.
30. [x] Copies décoratives : aucune ; les mots du rideau sont `aria-hidden` (le `#curtain` entier).
31. [x] Une famille d'easing (`ease.out`, `ease.inOut`, `ease.soft` de l'engine ; CSS `cubic-bezier(0.22, 1, 0.36, 1)` pour les survols), stagger 60 ms (menu), 80 ms (lignes, engine).
32. [x] Traitements : (1) remplissage depuis le bas (CTA), (2) trait depuis le centre (nav, chapitres, logo qui se resserre), (3) resserrement wdth + rapprochement (mur) ; liens texte soulignés.
33. [x] `:hover` sous `@media (hover: hover)` (`site.css` l. 17, 22, 26, 35, 42, 107, 117, 212), mêmes états sur `:focus-visible`, `:active` présent ; en réduit les transitions passent à 0,01 s, l'état reste.
34. [x] Liens texte soulignés au repos (`.lien`, `.menu-btn`).
35. [ ] `hover.noHoverChange` : à lire dans `report.json` (phase 3) ; lien du pied KYW traité (`site.css` l. 199).
36. [~] `idleMotion` : respiration mesurée 0,43 % en 1,2 s ; à confirmer par `report.json`.
37. [x] Curseur natif, pas de suiveur ; rien ne dépend du survol au toucher (le penché suit la vitesse de défilement).
38. [x] Ni blur animé, ni `box-shadow` au scroll, ni `will-change`.
39. [~] Réduit : ni Lenis (test : pas de classe `lenis`), ni GL, ni scrub (pilote coupé), ni loader ; `hiddenText` 0 au test maison, à confirmer par `report.json`.
40. [x] GL sans objet (Concept Card, Théâtre) ; lignes `// GL` déjà absentes de l'engine.
41. [x] Sans objet (pas de GL).
44. [~] Lien d'évitement premier (`Base.astro`), anneau de focus accent (`engine.css` l. 33) ; à confirmer en phase 3.
45. [ ] Contraste AA : phase 3 (rideau : texte papier sur #0b0f13).
46. [x] Texte réel partout (titre du hero en DOM, pas de canvas).
47. [x] Cibles : « Réserver » de l'en-tête 44 px au téléphone, « Menu » 53x44, « Appeler » du menu 52 px.
