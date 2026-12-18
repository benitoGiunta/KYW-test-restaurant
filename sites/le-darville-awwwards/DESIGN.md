# DESIGN : Le D'Arville, variante awwwards « La Balade »

Phase 1 (construction-1) écrite le 18/12/2026. Sans tiret cadratin. Sources : `data/restaurants/le-darville/`.

## Brief

- **Sujet** : restaurant gastronomique (Michelin €€€, cuisine moderne) dans une ferme en brique du 19e siècle, Rue d'Arville 94, Wierde (Namur). Chef Olivier Bourguignon, Estelle à l'accueil. Terrasse, jardin, point d'eau, parking privé. Villa Barabas (chambres, piscine, séminaires) à 200 m.
- **Publics** : couples et familles du week-end (midi vendredi, samedi, dimanche), soirées jeudi à samedi, repas de fêtes et groupes (plus de 6 : téléphone ou e-mail), clients de la Villa.
- **Métier** : réserver (Zenchef sur le site du client, téléphone, e-mail), consulter la carte et les menus, venir (accès, parking).
- **Ressources** : 23 photos du client sans filigrane, monogramme 298 px (inutilisable net), carte de décembre 2026 complète en `donnees.json`.
- **Contraintes** : statique Astro, `base` `/le-darville/awwwards/`, pas de backend, aucune donnée inventée (avis, distinctions, heures de service : absents).
- **Hypothèses** : heures de service inconnues, donc aucune heure affichée ni `openingHoursSpecification` ; prix des desserts absents du dossier, donc non affichés ; Julien Bouillé « à confirmer ». Aucun `placeholder: true` nécessaire.

## Trois concepts

| | Territoire | Phrase | Originalité | Adéquation | Faisabilité | Portabilité (bas = mieux) |
|---|---|---|---|---|---|---|
| A. **La Balade** | lieu et culture + nom du menu | Le site est un sentier : de la porte de la ferme à la Villa Barabas, 200 m à travers cinq hectares de prairie. | 4 | 5 | 4 | 1 |
| B. **Le Vivier** | matière du métier | Le homard arrive vivant du vivier de la maison : la page est un bassin, la carte remonte à la surface. | 3 | 3 | 3 | 3 |
| C. **La Vigne** | saison | La vigne vierge de la façade vire à l'écarlate : la carte suit la couleur de la saison. | 3 | 4 | 4 | 3 |

- **A** : règle de mise en page = un trait vertical continu à gauche, des bornes (cercle + nom de station) ; verbe cheminer ; voix : serif aigu + grotesque sobre ; palette : vert de la vigne, chaux, écarlate ; signature : le sentier qui se trace au défilement (recette motion.md, tracé SVG scrubé) ; frame : « 0 m La porte » face à « 200 m La Villa » ; **ancre** : la Villa Barabas à 200 m et la prairie de plus de 5 ha acquise entre les deux (dossier.md, Identité). **Test de l'échange** : avec un autre restaurant la phrase ne tient pas (200 m, prairie, Villa : faits propres au D'Arville).
- **B** : un seul plat (le homard) porte le concept ; ne tient ni à la 404 ni à la réservation. Écarté ; ne fournit rien.
- **C** : fonctionne comme un style de saison (portable à toute ferme ou tout jardin). Écarté ; fournit **l'accent** : l'écarlate de la vigne en novembre.
- **Choix : A**, parce que le menu « Balade » donne déjà le mot au restaurant, que la géographie réelle (200 m, 5 ha) est une ancre vérifiable et que le sentier est une structure qui tient du hero au pied, à la carte, à la réservation et à la 404.

## Concept Card

- **Idée** : le restaurant est le départ d'une promenade ; la page est le sentier.
- **Métaphore** : une balade à pied de la porte de la ferme jusqu'à la Villa Barabas, à travers la prairie ; chaque section est une borne, le menu « Balade » est l'itinéraire.
- **Signature (et recette)** : un trait vertical continu à gauche, qui se trace au défilement et allume une borne par section (motion.md : tracé SVG scrubé, phase 2). Statique : trait fixe, bornes en cercle accent.
- **Émotion (3 premières secondes)** : le calme d'un chemin de campagne avant le service ; un grand « Le D'Arville » posé sur la façade en vigne vierge.
- **Verbe** : cheminer.
- **Capture** : « 0 m La porte » (hero) puis « 200 m La Villa Barabas » (plein cadre piscine) reliées par le même trait.
- **Ancre** : la Villa Barabas à 200 m, plus de 5 ha de prairie entre les deux (dossier.md).
- **Théâtre** : loader non (le contenu est déjà le seuil, le rideau de page suffit) ; GL non (photos réelles de qualité, aucun effet à justifier).

## Système

- **Palette** (rôles) : `ground` #16201a vert de la vigne la nuit ; `ink` #ece8d9 chaux du mur ; `muted` #a6b1a0 sauge ; `line` #3a4a40 sentier ; `accent` #ee6a4f écarlate de la vigne en novembre ; `curtain` #0e1511. Surface `chaux` #e7e3d3 (texte #16201a, accent #a8301c) pour les sections de lecture. Références réelles : Parthenocissus (vigne vierge) de la façade, photo 01 ; vert proche de Farrow & Ball « Studio Green » ; chaux des murs de ferme. Défaut n° 1 (crème, serif contrasté, terracotta) évité : fond vert profond dominant, accent écarlate pris sur la façade, la chaux n'est qu'une surface de lecture.
- **Typo** : Zodiak 400 normal et italique (serif contemporain aigu, Indian Type Foundry via Fontshare) pour le display et les noms de plats ; Switzer 400/600 (Fontshare) pour le corps et l'interface. Ni Inter, ni Fraunces, ni Instrument Serif, ni Playfair. Échelle fluide `--t-mega` (3,9 à 14 rem) à `--t-xs`, display interligne 0,9 à 1,05 et interlettrage -0,025 à -0,035 em, `text-wrap: balance`, corps 16 à 17 px, interligne 1,5, mesure 60 car., prix `tabular-nums`, insécables dans « 24 € » et les « ».
- **Grille** : 12 colonnes (4 au téléphone), gouttière `--gutter`, **rail** à gauche (`--rail`) occupé par le sentier ; deux lignes fortes : le rail (x = gutter + 5 px) et le bord gauche du contenu ; espacements : `--serre`, `--normal`, `--aere`, `--entracte`. Rayon : 0 partout (angles droits de la brique).
- **Cadre** : le rail à gauche et la bande de pied tiennent lieu de cadre ; pas de quatre coins (justifié : le sentier est la seule ligne structurelle, un cadre le doublerait).
- **Mouvement (phase 2, fait)** : verbe cheminer, tout avance à la verticale, jamais de glissement latéral. Easing de l'engine seulement (`ease.out` révélations et tracé, `ease.inOut` rideau, `ease.soft` sortie du libellé ; courbes CSS `cubic-bezier(0.165, 0.84, 0.44, 1)` pour les hovers et `(0.87, 0, 0.13, 1)` pour le menu, équivalents d'`expo`). **Signature** : le sentier (`src/motion/sentier.ts`), une variable = la longueur parcourue ; le marcheur (point écarlate) se tient à 62 % de la fenêtre, le trait écarlate se trace derrière lui, les pas en pointillé l'attendent devant, chaque borne s'allume quand il l'atteint ; sur l'accueil, un compteur vertical va de 0 m (« La porte ») à 200 m (« La Villa Barabas »), calé sur les deux bornes réelles. Pointeur : le marcheur penche de ±24 px vers le pointeur (au toucher : vitesse de défilement). **Intro** : le sentier se dessine depuis la porte (1,6 s) pendant que le h1 monte par lignes. **Repos** : les pas avancent (9 px/s) et le point respire (anneau), par `gsap.ticker`, rien hors écran, à zéro en mouvement réduit. **Transition** : le rideau vert monte (0,8 s) et porte la borne et le nom de la station d'arrivée (« La carte », « L’histoire », « À table », « La porte »), puis sort par le haut (0,95 s). **Loader** : aucun (décision phase 1). **404** : `data-hors`, le sentier ne se trace pas, seuls les pas en pointillé avancent. **Hovers** : 3 traitements, voir checklist 32.
- **Plan de composition** (familles, une fois par page) :
  - Accueil : poster (h1 + façade) / paire asymétrique (salle) / index (la carte) / mur (terrasse) / données (jours, chaux) / statement (la prairie, chiffres) / plein cadre (Villa) / pied.
  - Carte : poster typographique / données (menus, chaux) / index (à la carte, 3 catégories) / plein cadre / pied.
  - Histoire : poster / narration (3 étapes) / données (équipe, chaux) / mur (Villa) / pied.
  - Réservation : poster + actions / données (jours) / accès (chaux) / paire (formulaire mailto et photo) / pied.
  - 404 : statement plein écran dans le concept.
  - Mobile 390 : 4 colonnes, rail réduit à 1,6 rem, h1 recalé à 51 px, photos en pleine largeur, type re-réglé, liste des plats en colonne unique.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Hero « photo façade + gros titre + bouton » : oui, donc le hero porte la borne « 0 m La porte » et le sentier. Index de carte : oui, donc chaque ligne est une étape du chemin (ancre vers la catégorie). Bloc horaires : oui, donc fermé lundi à mercredi dit comme « hors du sentier ». Pied « À table. » à la place de « Contactez-nous ». Changé partout.

## Sur-utilisation de la skill

1. Trois concepts, trois territoires, notés, ancre, test de l'échange : § Trois concepts ci-dessus.
2. Aucun exemple travaillé de concepts.md (pas de braise, pavage, gril, cadre, solde, phrase unique) : § Trois concepts, A à C.
3. Concept Card au format exact, verbe « cheminer » : § Concept Card.
4. Concept au pied, carte, réservation, 404 : `Footer.astro` (« À table. » sous le sentier), `carte.astro` (catégories en index, ancres), `reservation.astro` (borne « Venir »), `404.astro` (« Vous avez quitté le sentier »).
5. Moment signature et recette : le sentier tracé au défilement (motion.md, tracé SVG scrubé), prévu en phase 2 ; base statique `site.css:2` (`main::before`) et `.borne::before`.
6. Palette 4 à 6 rôles, références réelles : § Système ; jetons `tokens.css:8-19`.
7. Aucun des 8 « defaults to avoid » : fond vert (pas crème ni noir acide), accent écarlate (pas terracotta ni acide), pas de dégradé violet ni de verre dépoli, pas d'eyebrow sur chaque titre (la borne est un élément du concept, pas un surtitre), pas de 01/02/03, polices hors liste.
8. Test de généricité : § Système.
9. « Details that separate 7 from 8 » : sélection en accent (`site.css` `::selection`), focus dans l'accent (`site.css` `:focus-visible`), favicon de l'identité (`public/favicon.svg` : borne sur le sentier), OG composée (`public/og.png`, façade + nom + borne), pied comme composition finale (`.pied`), 404 dans le concept.
10. Polices : `public/fonts/` zodiak-400 normal et italique, switzer-400 et 600 (4 fichiers) ; deux préchargées (`Base.astro:63-64`).
11. Échelle fluide unique `tokens.css:21-27`, grands sauts mega 14 rem / corps 1 rem.
12. Display réglé : `.display`, `.t-mega` (`site.css:20-23`).
13. Corps et UI : `--t-body` 16 à 17 px, `--t-s` 14 px, `--t-xs` 13 px, rapports de contraste notés dans `tokens.css`.
14. Typographie française : insécables `prix()` (`site.ts` dernière ligne) et « » avec U+00A0, apostrophes ’.
15. Grille et lignes fortes : § Système ; mesures à 1440, 1280, 1024, 390 : h1 `left` ≥ 42 px (gouttière + rail), aucun débordement (`scrollWidth` = largeur de fenêtre sur 4 pages, mesure du 18/12).
16. Famille de section au plus une fois par page : § Plan de composition.
17. Hero en 3 s : nom, cuisine, bouton « Réserver une table » et téléphone ; à remesurer en phase 3 (CTA à 1003 px à 1440x900 avant réduction du padding du hero).
18. Mobile 390 recomposé : `site.css` bloc `@media (max-width: 760px)` ; strips `overflow-x` non utilisés (aucune bande horizontale dans ce concept, justifié).

### Phase 2 (construction-2, 18/12/2026)

19. [x] Menu mobile accessible : `Header.astro` (bouton « Menu », `aria-expanded`, `aria-controls="menu"`), `menu.ts:16` (aria-expanded), `:25` (Échap, focus rendu au bouton), `:26-30` (focus piégé), `site.css:205-206` (plein écran, rideau qui monte). Test Playwright 390 px : ouvert `true/visible`, focus sur « La carte », 5 Tab restent dans `.tete`, Échap rend `false/hidden` et le focus à `.tete__menu`.
20. [x] Engine verbatim (copié de le-royal en phase 1), adaptateur `src/engine/astro.ts`, `transition:persist="curtain"` (`Base.astro:73`), `transition:animate="none"` sur `<html>` (`Base.astro:36`). `#gl` et `#cursor` : sans objet (ni GL ni suiveur, décision écrite).
21. [x] Une horloge : `grep -rn "addEventListener('scroll'\|requestAnimationFrame" src/motion src/components src/pages` = 0 ; tout passe par `gsap.ticker` (`idle.ts:14`, `sentier.ts:73`).
22. [x] Code de page dans `onPage()` avec nettoyage : `sentier.ts:56-75` (retire le ticker, vide les références), `menu.ts` (retire clic, touche, media query ; rend le défilement).
23. [x] Aucune CSS `transform` sur élément GSAP : `.sentier__trace` (scaleY par `quickSetter`) n'a que `transform-origin`, `.sentier__pas` (y) aucun, `.curtain__panel` et `.curtain__dest` aucun ; le point utilise `translate` individuel sur un enfant non animé par GSAP.
24. [x] Module pilote `src/motion/sentier.ts` avec entrée de repos (`idle.ts`, `startIdle()` appelé une fois dans `setup.ts:29`) et pointeur (`idle.y * 48`, `sentier.ts` `appliquer`).
25. [x] Loader décidé : aucun (Concept Card, Théâtre) ; pas de composant ni de `role="status"`.
26. [x] Transition du concept : sortie 0,8 s (libellé jusqu'à 0,95 s), entrée 0,95 s (`setup.ts`) ; mesure de durée à confirmer par `report.json` (phase 3).
27. [x] Intro `data-intro` : h1 de chaque page (`data-split="lines" data-intro`) et tracé du sentier ajouté à l'intro (`sentier.ts:72`). Photo du hero sortie du `data-reveal="clip"` (leçon LCP : peinte au premier rendu).
28. [x] Épinglages : aucun pin ni scrub ScrollTrigger ; le sentier suit `scrollState()` dans le ticker. Sans objet.
29. [x] Repli statique dessiné : `html:not(.motion)` garde `main::before` (trait fixe) et remplit chaque borne (`site.css:71`) ; capture `r-haut.png` (.shots/phase2).
30. [x] Copies décoratives : le libellé de mètres et la station du rideau sont dans des conteneurs `aria-hidden` (`.sentier`, `#curtain`) ; aucun titre dupliqué.
31. [x] Une famille d'easing (expo et power3 de l'engine, `cubic-bezier` CSS équivalents), durées du tableau Timing (hover 0,25 à 0,45 s, rideau 0,8 à 0,95 s, tracé 1,6 s), stagger des lignes de l'engine.
32. [x] Trois traitements dans le verbe : (1) CTA, le remplissage monte depuis le bas (`site.css:39`, `:52`) ; (2) nav, trait qui se trace (`.nl::after`), liens texte soulignés qui montent en bande (`site.css:31`) ; (3) lignes d'index, une borne s'allume et la ligne fait un pas (`site.css:104-108`). Utilitaires (`.lien-util`) : couleur seule. Capture `d-index.png`, `d-cta.png`.
33. [x] `:hover` sous `@media (hover: hover)` (`site.css:48-55`, `:108`), même état sur `:focus-visible` (`.cta:focus-visible`, `.lien:focus-visible`, `.nl:focus-visible::after`, `.index a:focus-visible`), `:active` (scale 0,97). En réduit, les transitions durent 0,01 ms mais l'état final reste visible (`engine.css`).
34. [x] Liens texte soulignés au repos : `.lien` porte un trait de 1 px accent (`site.css:31`).
35. [x] `hover.noHoverChange` vide sur home, carte, réservation, histoire (`.shots/*/report.json`, passe 3) ; logo et lien courant restylés (`site.css` bloc « QA phase 3 »).
36. [x] Repos : pas en pointillé qui avancent et point qui respire ; test : deux captures à 1,5 s d'écart diffèrent (« change »). `idleMotion` à confirmer en phase 3.
37. [x] Curseur natif toujours visible (aucun suiveur) ; rien ne dépend du hover au toucher (menu au tap, index et CTA sont des liens simples).
38. [x] Ni blur animé, ni `box-shadow` au défilement, ni `will-change` permanent (grep).
39. [x] Réduit : `startIdle` et `startSentier` sortent tôt, engine sans Lenis ni reveals ; test Playwright sur 5 pages : `.sentier` `display: none`, `main::before` affiché, seul `.curtain__dest` (rideau caché, `aria-hidden`) est invisible.
40. [x] GL : sans objet, décision écrite (Concept Card, Théâtre).
41. [x] Sans objet (pas de GL).
44. [x] Lien d'évitement en premier (`Base.astro:72`), focus en accent 2 px partout (`engine.css`, `site.css` `:focus-visible`).
45. [x] Contraste AA : calculé pour les nouveaux états (bande de lien 7,5:1 sur vert, 7,2:1 sur chaux, 8,3:1 au pied ; CTA survolé 13,6:1) ; libellé de mètres sur pastille `--c-bg` (5,9:1) ; axe en phase 3.
46. [x] Texte réel partout, aucun canvas.
47. [x] Cibles : `.cta` `min-height: 44px`, bouton « Menu » 70 × 44 px (mesuré), « Appeler » du hero est un `.cta` ; `.lien-util` `padding-block` ; mesure complète en phase 3.

## Phase 3 : QA (18/12/2026)

42. [x] Sémantique : axe 0 violation (4 pages), un h1, `lang="fr"` (`.shots/*/report.json` a11y).
43. [x] Titres, descriptions, canonical, OG, favicon, sitemap-index lié, JSON-LD `Restaurant` (grep du HTML rendu ; `og.png` composé du hero réel, lu à l'œil).
48. [x] Images width/height, avif/webp, hero `fetchpriority="high"`, première photo de /histoire/ prioritaire (LCP mobile 2704 puis 1936 ms).
49. [x] LCP mobile : home 2360, carte 888, réservation 896, histoire 1936 ms (img ou texte). 50. [x] CLS 0 partout.
51. [x] JS 61 Ko gz, page la plus lourde 2018 Ko, aucune ttf/otf (`audit.txt` ligne « heaviest page »).
52. [x] settledMs 2228 à 2412, scrollFps 60 desktop et mobile.
53. [x] `grep` tirets cadratins : vide (src, DESIGN.md, HTML). 54. [x] audit.mjs : 0 FAIL, 1 WARN (sitemap sous base, faux positif connu).
55 à 57. [x] Contenu réel, aucun complément `placeholder` (site.ts:4), crédit photos dans le colophon.
58. [x] `grep -L 'name="robots"'` vide. 59. [x] KywFooter rendu partout, absent de noHoverChange. 60. [x] 0 requête échouée, `BASE_URL` partout.
61. [~] Pas d'outil Agent : auto-notation, un seul passage (RAPPORT.md). 62. [~] Lecture de l'idée non indépendante. 63. [~] Voir RAPPORT.md.
Idle (36) : `idleMotion` true sur les 4 pages après passage des pas à 27 px/s et halo du point élargi (9 px/s sur 1,5 s ne changeait pas assez de pixels).
Accessoire retiré : le trait écarlate décoratif sur la section chaux n'est pas retiré (c'est la signature) ; retiré : rien de plus, le halo de la borne du rideau en réduit (`display: none`).
