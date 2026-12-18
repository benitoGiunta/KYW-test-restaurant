# DESIGN.md : Brasserie 126, variante awwwards « Le 126 »

## Brief

- **Sujet** : Brasserie 126, brasserie française et méditerranéenne, viandes grillées, avenue du Bourgmestre Jean Materne 126, 5100 Namur (Jambes). Tenue par Del et Geo, dans une ancienne maison de maître qu'ils ont rénovée eux-mêmes ; cuisine ouverte, grande terrasse privative à l'arrière, chalet au fond (STUDIO126 vendredi et samedi, KARAOKE126 une à deux fois par mois, source : site du client, à confirmer).
- **Publics** : midi (actifs de Jambes et du quartier des administrations), soir (couples, familles, groupes), habitués du chalet, visiteurs qui cherchent l'adresse et l'heure. **Métier du site** : réserver (téléphone), venir (adresse, horaires), voir la carte.
- **Ressources** : une seule photo cliente (851 x 315 px, charcuterie et verre de vin), qualité 2 : jamais agrandie, servie à 560 px au plus. Aucune carte, aucun prix, aucun GPS, aucune note. Pas de photo libre importée : le site se compose en typographie.
- **Contraintes** : statique Astro 5, `base=/brasserie-126/awwwards/`, réservation par `tel:` et `mailto:` (aucun module en ligne chez le client), noindex, mention de maquette portée par `KywFooter`.
- **Hypothèses** (détail dans ETAT.md) : (1) statut d'activité non établi (faillite de la SRL ouverte le 06/03/2026, site client toujours en ligne) : le site ne dit rien de cette question, signalée dans ETAT.md ; (2) carte et prix illustratifs, `placeholder: true`, annoncés sur la page ; (3) « Del » et « Geo » : prénoms seuls ; (4) horaires du site client (mardi à samedi midi et soir, dimanche midi, lundi fermé).

## Trois concepts (trois territoires)

| | A. Le 126 (retenu) | B. Del + Geo | C. La marque du gril |
|---|---|---|---|
| Territoires | nom (le numéro de porte), lieu (maison de maître de Jambes), process (le parcours du client) | nom et identité (« Del et Geo », « Lugar del Geo »), formel (deux moitiés) | matière du métier (viandes grillées), formel (barres) |
| Phrase | Le site est la maison du 126 que l'on traverse de la rue au chalet, une pièce par section. | La page est tenue par deux voix : française et méditerranéenne, deux moitiés qui se rejoignent. | Tout est tracé en barres de gril : les lignes de la page sont des marques sur la viande. |
| Règle de mise en page | une ligne verticale « couloir » traverse chaque section ; à gauche le repère de la pièce, à droite son contenu | deux colonnes égales, gauche France, droite Méditerranée | grille de barres parallèles, contenu entre les barres |
| Verbe | traverser | rejoindre | marquer |
| Voix typo | grotesque étroite de plaque émaillée, laiton sur pierre | une paire de graisses | gras compact |
| Palette | pierre bleue, laiton du numéro, chaux | ocre et bleu | noir braise, rouge |
| Signature | numéro 126 monumental, battants de porte en transition, couloir qui se parcourt (phase 2) | la page se scinde puis se rejoint | barres qui se marquent au survol |
| Frame partageable | le 126 laiton sur pierre bleue | split deux couleurs | barres rouges |
| Ancre réelle | maison de maître rénovée, cuisine ouverte, terrasse arrière, chalet au fond (donnees.json) | deux prénoms, deux cuisines (donnees.json) | viandes grillées (donnees.json) |
| Originalité / adéquation / faisabilité / portabilité (bas = mieux) | 4 / 5 / 5 / 1 | 3 / 3 / 5 / 3 | 3 / 4 / 4 / 4 |

**Test de l'échange** : A ne tient avec aucun autre restaurant (numéro de porte, maison de maître, cuisine ouverte, terrasse arrière, chalet) ; B tient avec tout duo ; C avec tout grill. **Choix : A.** Détail repris des écartés : de C, le trait fin qui « marque » (soulignement qui traverse au survol) ; de B, l'écriture à deux voix dans la signature de la page de réservation (phase 2).
Aucun exemple travaillé de concepts.md n'est utilisé (ni braise qui refroidit, ni pavage, ni cadre, ni solde courant, ni phrase unique).

## Concept Card

- **Idée** : le site est la maison du 126, traversée de l'avant vers l'arrière, de la porte sur l'avenue jusqu'au chalet au fond du jardin.
- **Métaphore** : le numéro de porte et l'enfilade des pièces ; chaque section est une pièce, la page est le couloir.
- **Signature (et recette)** : le 126 monumental en laiton, vrai texte du h1 ; en phase 2, `motion.md` « line draw » : le trait du couloir se remplit à mesure que l'on traverse, et le numéro de la pièce courante se met à jour (scrub sur la ligne verticale, pilotée par l'engine). Transition de page : deux battants de porte (`src/motion/setup.ts`).
- **Émotion (3 premières secondes)** : on est sur le trottoir devant une porte en pierre bleue, le numéro luit en laiton ; on lit « Brasserie 126 » et l'on sait quand elle ouvre.
- **Verbe** : traverser. Les liens ne changent pas de couleur seulement : un trait ou un remplissage de laiton va d'un bord à l'autre ; les pages se traversent par des battants.
- **Capture** : le hero, 126 laiton sur pierre bleue, la ligne du couloir à gauche, « Devant la porte » en repère (`public/og.png`).
- **Ancre** : « ancienne maison de maître, rénovée par leurs soins ; grande terrasse privative à l'arrière ; cuisine ouverte » et le chalet au fond de la terrasse (site actuel du client, repris dans donnees.json et dossier.md).
- **Théâtre** : loader **non** (un restaurant : le visiteur veut l'heure et le téléphone, le LCP est du texte ; la traversée se joue dans les transitions de page, pas dans une attente). GL **non** : aucune matière à servir en shader, la seule photo fait 851 px, la typographie et la couleur portent le poster.

## Système

### Palette (rôles)
| Rôle | Hex | Monde | Contraste |
|---|---|---|---|
| ground | `#11181b` | pierre bleue de Namur, la nuit | |
| ink | `#ece6d8` | chaux de la façade | 14,6:1 sur ground |
| muted | `#9faaa8` | pierre mouillée | 7,3:1 |
| line | `#2c3a3e` | joints de la pierre | décoratif |
| accent | `#d6ab4b` | laiton du numéro de porte | 8,3:1 sur ground |
| curtain | `#0a0f11` | le battant, pierre plus noire | |
| jour (terrasse) | ground `#e7e1d2`, ink `#11181b`, muted `#46524f`, accent `#7a5810` | la chaux au soleil | accent 5,3:1 sur ground jour |

Références réelles : plaques de numéro émaillées et laitons de portes de maisons de maître belges, pierre bleue de Meuse. Le défaut n° 1 (crème, serif contrasté, terracotta) est évité : fond nuit, grotesque étroite, laiton.

### Typo
- Display : **Big Shoulders** (variable, un fichier, `public/fonts/big-shoulders.woff2`), grotesque étroite de plaque, 600 à 800, majuscules pour « BRASSERIE » et le 126, bas de casse ailleurs. Corps : **Schibsted Grotesk** (variable, un fichier). Deux fichiers préchargés, aucun italique.
- Échelle fluide unique : `--t-mega` 9 à 26 rem (126), `--t-xl` 3,5 à 9,5, `--t-l` 2,5 à 5, `--t-m` 1,5 à 2,25, `--t-body` 1 à 1,125, `--t-s` 0,875, `--t-xs` 0,8125 (`tokens.css`).
- Display réglé : interlettrage -0,015 em (titres) et -0,03 em (126), interligne 0,8 à 0,96, `text-wrap: balance`, 126 décalé de -0,04 em pour l'alignement optique du 1. Corps interligne 1,55, mesure 38 à 62 car. UI 13 à 14 px en AA. Prix en `tabular-nums` ; insécables dans « 24 € », « 12 h 30 », numéro de téléphone ; apostrophes et guillemets français ; aucun tiret cadratin.

### Grille et espace
12 colonnes (4 au téléphone), gouttière `--g`, **deux lignes fortes** : le couloir (trait vertical à la 3e colonne, `.sec::before`, au bord gauche au téléphone) et le bord droit du contenu ; la colonne 1 à 2 porte les repères (nom de la pièce, heure), le contenu commence à la colonne 3. Humeurs d'espacement : `--serre` (2,5 u), `--normal` (6 u), `--aere` (9 u), `--entracte` (14 u, réservé aux transitions de phase 2). Rayon : 0 partout (plaque, rectangle).

### Mouvement (à planifier, phase 2)
- Easing : `ease.inOut` pour les battants et traits, `ease.out` pour les révélations. Durées du tableau Timing : trait 0,5 s, battants 0,7 à 0,8 s, révélations 0,8 s à 1,2 s. Verbe traduit : tout élément primaire « traverse » (trait, remplissage ou battant d'un bord à l'autre).
- **Rôles de hover** (3 traitements) : CTA (remplissage laiton de gauche à droite, 0,5 s) ; nav et liens (trait qui traverse, `scaleX` 0 à 1) ; rangées de pièces et de plats (filet laiton qui traverse en haut de la rangée, décalage de 1,2 rem pour les plats). Utilitaires (pied, réseaux) : changement de couleur seulement.
- **Repos** : phase 2 : la lueur d'une fenêtre allumée (halo tiède) respire derrière le 126 du hero, sur l'horloge unique, arrêtée hors écran et en reduced motion. Si la mesure `idleMotion` échoue, immobilité décidée : le concept vit par ses hovers et la transition.
- Phase 2 aussi : badge « Ouvert maintenant / ce soir » calculé depuis `semaine` (`site.ts`), testé avec `page.clock` en Europe/Brussels.

### Plan de composition
Accueil : (1) **poster** hero 126 ; (2) **statement** « Del et Geo ont rénové eux-mêmes… » ; (3) **index** « De la rue au chalet » (4 pièces : salle, cuisine ouverte, terrasse, chalet) ; (4) **données** « Quand franchir la porte » (tableau des services, humeur jour) ; (5) **paire asymétrique** carte et photo ; (6) **pied final** composé (126 refermé, adresse, appel).
```
[Devant la porte |  BRASSERIE            ]      [ mar-sam  ]
[ repère         |  126 (laiton géant)    ]      [ dim      ]
[                |  accroche  [Réserver][Appeler]            ]
```
Carte : patron **index** par catégories (filet, nom, description, prix à droite) ; la photo en bandeau 851 px. Histoire : statement long + deux noms + fiche (liste de définitions). Réservation : contact en 4 blocs, tableau des services, formulaire `mailto:`. 404 : « Cette porte ne s'ouvre pas. » avec 404 en laiton, retour à l'entrée.
**Mobile 390** : une colonne, couloir au bord gauche (8 px), 126 à 1,5 fois l'échelle desktop, repères au-dessus des titres, tableau des services conservé (3 colonnes tiennent), CTA empilés ; aucune bande horizontale en phase 1.

### Test de généricité
« Un modèle générique atterrirait-il ici ? » Oui sur : hero centré avec photo plein cadre (changé : poster typographique, pas de photo hero), trois cartes égales pour les services (changé : index en rangées), horaires en bandeau (changé : tableau complet en humeur jour). Non sur : le 126 en laiton, le couloir, le tableau de services, la 404.

## Sur-utilisation de la skill (phase 1)

1. [x] Trois concepts, trois territoires, notés, ancre, test de l'échange : § Trois concepts ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md : phrase d'exclusion § Trois concepts ; le concept A n'est ni braise, ni pavage, ni cadre, ni solde, ni phrase unique.
3. [x] Concept Card au format exact, verbe « traverser » compris : § Concept Card ; traduit en hover (`.nl::after`, `.cta::before`, `.enf__piece::after` de `site.css`) et en transition (`src/motion/setup.ts`).
4. [x] Concept au pied, carte, réservation, 404 : pied `Pied.astro` (126 refermé, « On vous attend au 126. ») ; carte `carte.astro` (rangées avec filet qui traverse, `.plat::before`) ; réservation `reservation.astro` (« Franchir la porte ») ; `404.astro` (« Cette porte ne s'ouvre pas. »).
5. [x] Un moment signature et sa recette : § Concept Card (couloir qui se remplit, battants) ; la recette est implémentée en phase 2.
6. [x] Palette 4 à 6 rôles (6 + humeur jour), références réelles : § Palette ; valeurs dans `tokens.css`.
7. [x] Aucun des 8 « defaults to avoid » : pas de crème + serif + terracotta (fond nuit, grotesque étroite, laiton), pas d'acide sur noir (laiton mat), pas de dégradé violet, pas de verre dépoli, pas d'eyebrow sur chaque titre (repères de pièce seulement, porteurs d'info : heure, lieu), pas de 01/02/03, pas d'Inter/Fraunces/Instrument Serif/Playfair.
8. [x] Test de généricité : § Test de généricité.
9. [x] Détails 7 à 8 : sélection (`::selection` de `engine.css`, chaux sur pierre) ; focus dans l'accent (`:focus-visible` de `engine.css`, laiton) ; favicon de l'identité (`public/favicon.svg`, plaque 126) ; OG composée (`public/og.png`, tirée du hero, 1200 x 630) ; pied comme composition finale (`Pied.astro`) ; 404 dans le concept.
10. [x] Polices : Big Shoulders + Schibsted Grotesk, 2 fichiers variables (`public/fonts/`), 2 préchargements (`Base.astro`), `@font-face` avec la base (`tokens.css`).
11. [x] Échelle fluide unique, grands sauts : `--t-mega` à `--t-xs` (`tokens.css`), rapport mega/body de 15 à 20.
12. [x] Display réglé : § Typo ; `h1, h2, h3, .display` dans `site.css` (interlettrage, interligne, balance).
13. [x] Corps et UI : `--t-body` 16 à 18 px, interligne 1,55, UI à 13 et 14 px.
14. [x] Typographie française : insécables dans `site.ts` (`nb`, `plage`, téléphone), apostrophes courbes dans les pages, zéro tiret cadratin ou demi-cadratin (contrôle Python sur `src/` et `dist/*.html` : 0).
15. [x] Grille, lignes fortes, équivalent du cadre : 12 colonnes, couloir (`.sec::before`) et colonne de repères ; pas de cadre quatre coins (justifié : la structure est le couloir).
16. [x] Une famille de section par page : accueil = poster, statement, index, données, paire, pied (une fois chacune).
17. [x] Hero en 3 s : nom, cuisine, horaires de base, CTA « Réserver une table » et « Appeler » au-dessus de la flottaison à 1440 x 900, 1280 x 720, 1024 x 768 et 390 x 844 (mesures : CTA haut 720, 664, 656, 505 px).
18. [x] Mobile 390 recomposé : 126 à 1,5 x, couloir au bord, repères au-dessus des titres (`@media (max-width: 47.99rem)` de `site.css`) ; scrollWidth 390 sur les 4 pages ; aucune bande horizontale (donc pas de scroll-snap nécessaire).

## Mouvement livré (phase 2)

- **Module pilote** `src/motion/maison.ts` : une variable, la position du visiteur dans la maison. Chaque pièce (`[data-piece]`, sections et pied) reçoit `--f` (progression ScrollTrigger `top 55%` à `bottom 55%`) qui remplit son trait laiton du couloir (`.sec[data-piece]::after`, `scale: 1 calc(var(--f) * var(--intro))`) ; la plaque fixe `#piece` (bureau, colonne des repères, `aria-hidden`) nomme la pièce traversée (« Vous êtes devant la porte, dans l'enfilade, à l'horloge... ») et la réécrit par un clip de gauche à droite. Pointeur : la lueur `.hero__lueur` derrière le 126 suit le pointeur (retardé) ; au toucher, la vitesse de scroll.
- **Signature** : intro de l'accueil, le 126 monte chiffre par chiffre (`data-split="chars"`), puis le trait du couloir se dessine depuis la porte (`--intro` 0 à 1, 1,2 s, `ease.inOut`) et se remplit au fil de la traversée ; transition de page par battants (0,7 s / 0,8 s).
- **Repos** : un reflet laiton (`.pas__reflet`, 4 x 192 px) traverse le couloir du hero à vitesse constante (90 px/s, `gsap.utils.wrap`), sur `gsap.ticker`, en pause hors écran : « quelqu'un traverse la maison ». Mesure Playwright : 1 259 px changés en 1,5 s à 1440 x 900 (0,097 %), 1 249 à 390 x 844 (0,38 %), sous le seuil de 1 % de `settled`.
- **Loader** : aucun (décision de phase 1 maintenue). **GL** : aucun.
- **Menu mobile** `src/motion/volet.ts` : bouton « Menu » (`aria-expanded`, `aria-controls`), `<dialog>` modal plein écran qui glisse d'un bord à l'autre (clip-path 0,6 s) puis liens ligne à ligne ; boucle Tab, Échap ferme, focus rendu au bouton, fermeture avant navigation.
- **Statut d'ouverture** (`[data-statut]`, accueil) : calculé depuis `semaine` à l'heure de Bruxelles (`Intl.DateTimeFormat` + `formatToParts`), « Ouvert maintenant, jusqu'à 14 h 30 » ou « Fermé pour l'instant. On ouvre à 12 h » ; caché sans JS.
- **Mouvement réduit** : ni Lenis ni reveal (engine), aucun `--f` écrit (trait laiton masqué, couloir gris seul), reflet immobile en lampe (`translate: 0 4rem`), menu sans animation, plaque mise à jour sans clip.

## Sur-utilisation de la skill (phase 2)

19. [x] Menu mobile accessible : `Header.astro` (bouton `aria-expanded`, `<dialog id="volet">`), `volet.ts` (boucle Tab, `cancel` → fermeture, `btn.focus()`) ; mesure 390 x 844 : ouvert, `aria-expanded=true`, 7 Tab restés dans le dialog, Échap : fermé, focus sur `.tete__menu` ; navigation par le menu vers /histoire/ : dialog fermé.
20. [x] Engine verbatim (copié en phase 1), `astro.ts` (`start(setupMotion)` dans `Base.astro`), `transition:persist` sur `#curtain` (`Base.astro`), `transition:animate="none"` sur `<html>` ; `#gl` et `#cursor` sans objet (pas de GL, pas de follower : décision).
21. [x] Une horloge : `grep "addEventListener('scroll'\|requestAnimationFrame" src/motion` = 0 ; repos et lueur par `gsap.ticker` (`maison.ts`).
22. [x] Code de page dans `onPage()` avec nettoyage : `maison.ts` (kill des ScrollTrigger, `ticker.remove`, `resize`), `volet.ts` (retrait des écouteurs, fermeture).
23. [x] Aucune CSS `transform` sur élément GSAP : `.pas__reflet` (y GSAP) n'a que `translate` en repli réduit hors `.motion` ; trait du couloir en `scale` sur un pseudo-élément piloté par variable ; `.volet` en `clipPath` puis `clearProps`.
24. [x] Module pilote avec `startIdle` et pointeur : `maison.ts` (`startIdle`, `idle.x/y` → lueur, `idle.t` → reflet), appelé une fois depuis `setup.ts`.
25. [x] Loader décidé : aucun (Concept Card, § Théâtre).
26. [x] Transition du concept ≤ 1 s par sens : battants 0,7 s + 0,04 s (sortie), 0,8 s + 0,09 s (entrée), `setup.ts`.
27. [x] Intro `data-intro` : accueil (repère, BRASSERIE, 126 en chiffres, accroche, jours), pages (repère, h1 en lettres, chapeau), 404 (404, titre, suite) ; mesure : aucun `[data-split]/[data-reveal]` caché dans le premier écran 2,6 s après chargement (5 pages x 3 réglages).
28. [x] Épinglages : aucun épinglage (décision : le couloir se lit en scrub sans pin).
29. [x] Repli statique dessiné : `html:not(.motion)` (couloir gris, lampe du couloir immobile), capture `1440R` relue.
30. [x] Copies décoratives `aria-hidden` : `.pied__num`, `.pas`, `.hero__lueur`, `#piece` ; aucun titre dupliqué.
31. [x] Une famille d'easing (`ease.inOut`, `ease.out` de l'engine, `--ease` CSS équivalent), Timing (hover 0,4 à 0,6 s, lignes 1,2 s, battants 0,7 à 0,8 s), stagger 50 à 80 ms (menu 50, lignes 80 de l'engine).
32. [x] Trois traitements, verbe « traverser » : remplissage de gauche à droite (CTA, plaque de marque), trait qui traverse (nav, rangées de pièces, plats), soulignement épaissi + laiton (liens texte, liens du menu en couleur).
33. [x] Hover sous `@media (hover: hover)` (`site.css`, bloc final ; aucun `:hover` hors de ce bloc), même état sur `:focus-visible`, `:active` (`scale: .97` ou opacité) ; transitions instantanées mais présentes en réduit.
34. [x] Liens texte soulignés au repos : `.tl` (`text-decoration: underline`).
35. [ ] Champs `hover.*` de `report.json` : phase 3 (lien de nav courant et CTA courant dotés d'un survol pour éviter `noHoverChange`).
36. [x] `idleMotion` : reflet du couloir, 0,097 % de pixels en 1,5 s mesurés ; `report.json` en phase 3.
37. [x] Curseur natif visible (pas de follower), rien ne dépend du hover au toucher (menu au clic, plaque informative seulement).
38. [x] Pas de blur, pas de `box-shadow` au scroll, aucun `will-change` posé.
39. [x] Réduit : ni Lenis ni reveal (engine), aucun scrub écrit (`--f` vide mesuré), pas de loader ; mesure `1440R` : 0 texte caché.
40. [x] GL sans objet, décision écrite (Concept Card).
41. [x] Sans objet (pas de GL).
44. [x] Skip link en premier (`Base.astro`), focus laiton (`engine.css`) ; preuve `report.json` en phase 3.
45. [ ] Contraste AA à prouver en phase 3 (`report.json`).
46. [x] Texte réel partout, aucun canvas.
47. [x] Cibles : « Réserver » d'en-tête 44 px au téléphone (`min-height: 2.75rem`), « Menu » et « Fermer » 44 px, CTA 48 px ; preuve `report.json` en phase 3.

## Sur-utilisation de la skill (phase 3)
42. [x] `lang="fr"`, un h1, landmarks : axe 0 violation sur accueil, histoire, réservation, 404 (`.shots/*/report.json`).
43. [x] Titre, description, canonical, OG, favicon SVG, sitemap-index.xml (`dist/.../sitemap-index.xml`), JSON-LD Restaurant.
45. [x] Contraste AA : axe 0 violation de contraste ; `contrastNeedsReview` (12/4/8/6) lus sur captures, texte clair sur fond sombre.
48. [x] Photo unique 560 px max, aucune image > 500 Ko (`find -size +500k` vide).
49. [x] LCP mobile 2136 ms accueil, 1040 histoire et réservation, 2388 404 (texte). 50. [x] CLS ≤ 0,007.
51. [x] JS 61 Ko gz, page ~200 Ko, aucune ttf/otf (`audit.txt`). 52. [x] `settledMs` 2,2 à 2,4 s, `scrollFps` 60.
53. [x] 0 tiret cadratin (grep). 54. [x] audit : plus de phrase répétée (CTA réservation devenu « Téléphoner au »).
56. [x] Placeholders listés dans RAPPORT.md. 58. [x] Meta robots partout (grep vide). 59. [x] KywFooter partout. 60. [x] 0 requête échouée.
61 à 63. [ ] Critique neuf non lancé (pas d'outil Agent) : voir RAPPORT.md. Immobilité au repos hors accueil : voulue (le reflet du couloir n'existe qu'à l'accueil).
