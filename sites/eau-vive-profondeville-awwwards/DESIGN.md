# DESIGN.md : L'Eau Vive (variante awwwards)

## Brief
- Sujet : L'Eau Vive, restaurant deux étoiles Michelin (millésime 2025) dans un ancien moulin du XVIIe siècle à Arbre (Profondeville). Chef Pierre Résimont, cheffe de salle Anne Résimont. Le site actuel (eau-vive.be) est d'abord celui de la maison d'hôtes : carte en PDF, bandeau de cookies, vidéo plein écran.
- Publics : couples et tables de fête du soir (occasion, budget 150 à 200 €), déjeuners d'affaires en semaine (lunch à 100 €), touristes de Namur et Dinant, habitués.
- Métier du site : réserver (téléphone, e-mail, bouton du site client), venir (adresse, gares), lire la carte (en HTML, pas en PDF).
- Ressources : 40 photos du client (salles, terrasse, vues aériennes, plats sur eau noire, équipe). Écartées : chambres (08), Le Comptoir (37 à 40, autre établissement).
- Contraintes : site statique sous `base` /eau-vive-profondeville/awwwards/, aucun backend, aucune donnée inventée (aucun placeholder).
- Hypothèses : carte du PDF datée 12/11/26, indicative ; outil de réservation inconnu ; parking inconnu ; avis et notes non repris ; Gault&Millau non repris (à confirmer).

## Trois concepts
1. **Le déversoir** (lieu : moulin, bief, chute d'eau du jardin). Phrase : « La page tombe comme l'eau sur le seuil. » Règle : sections séparées par un seuil horizontal où le contenu chute. Verbe : déverser. Voix : grotesque dense. Palette : pierre et mousse. Signature : scroll en chute (motion.md, pin + translate). Ancre : la chute d'eau (photo 06). Originalité 3, adéquation 4, faisabilité 4, portabilité 2.
2. **Les services** (métier : la carte comme structure). Phrase : « Trois menus, trois longueurs de page. » Règle : la page se déroule en 3, 4 ou 6 services. Verbe : dérouler. Palette : nappe et encre. Ancre : menus à 100, 150 et 200 €. Originalité 4, adéquation 3, faisabilité 3, portabilité 4 (tient pour tout restaurant à menus).
3. **La ride** (matière : l'eau noire des photos). Phrase : « Une assiette posée sur une eau noire : chaque geste y fait un cercle. » Règle : une seule forme arrondie (le rond), dans une grille orthogonale stricte. Verbe : affleurer. Palette : eau noire, nappe, chemin de table rouge. Signature : la ride émise du point de contact, qui devient la transition de page. Ancre : trois photos de plats du client posés sur une eau noire ridée (28, 29, 31) et la baseline « Entre confort et géométrie contemporaine ». Originalité 4, adéquation 5, faisabilité 5, portabilité 2.

**Test de l'échange** : concept 2 tient avec n'importe quel restaurant à menus (portabilité 4), écarté ; concept 1 s'échangerait avec tout moulin ; concept 3 ne tient pas sans le nom « Eau Vive » ni les photos d'eau noire du client. **Choisi : La ride** (note 4/5/5/2). Détails repris des écartés : la chute d'eau devient une photo de la page Accueil et le détail de la 404 (« partie au fil de l'eau ») ; le lunch à 100 € rythme l'index des menus.

## Concept Card
- **Idée** : l'assiette posée sur une eau vive ; la page est la surface de l'eau, chaque geste y trace un cercle.
- **Métaphore** : la rivière qui passe sous le moulin ; le service est une pierre posée dans l'eau.
- **Signature (et recette)** : la ride. Anneaux concentriques fins (SVG, `rings`) émis depuis le point cliqué, qui deviennent la transition de page (rideau rouge en `clip-path: circle()` depuis le lien cliqué, recette motion.md « clip-path curtain »). Phase 2.
- **Émotion (3 premières secondes)** : calme sombre, précision ; « une grande table, au bord de l'eau ».
- **Verbe** : affleurer (ce qui apparaît remonte doucement à la surface, ease.soft ; les cibles répondent par un anneau qui s'élargit).
- **Capture** : le hero : « L'Eau Vive » en Zodiak clair sur eau noire, l'assiette verte ronde cerclée d'anneaux rouges.
- **Ancre** : photos 28, 29, 31 (assiettes sur eau ridée), chemin de table rouge (19, 21), moulin du XVIIe, baseline du client.
- **Théâtre** : loader non (le premier cadre est le mot lui-même, un restaurant doit répondre en 3 s) ; GL non (CSS et SVG suffisent, les photos sont le spectacle).

## Système
- **Palette** (références réelles) : `ground` #0c1110 eau noire (fond des photos 28, 29, 31) ; `ink` #ece8df nappe blanche ; `muted` #a3a89f galet mouillé ; `line` rgb(236 232 223 / .16) ; `accent` #d2432c chemin de table rouge (photos 19, 21, logo aux fleurs rouges) ; `curtain` #d2432c. Surface « nappe » (carte, menus) : #ece8df / #14191a / #a8321f. Fond sombre justifié : identité anthracite du client et photos sur noir ; le rouge est un chemin de table, pas un acide.
- **Typo** : Zodiak 300 romain et italique (display : serif contemporain à italiques vifs, justifié par la table étoilée, jamais Playfair/Fraunces) ; Switzer 400 et 500 (corps, UI). 4 fichiers, 2 préchargés. Échelle fluide `--t-mega` 4,6 à 17,5 rem, `--t-xl`, `--t-l`, `--t-m`, `--t-body` 16 à 19 px, `--t-s` 14, `--t-xs` 13. Display : interlettrage -0,045 em au mega, -0,03 em ailleurs, interligne 0,86 à 0,95, `text-wrap: balance`. Prix `tabular-nums`, insécables « 90 € », « 12 h ».
- **Grille** : 12 colonnes (4 au téléphone), lignes fortes : gutter gauche et colonne 7. Espacements `--serre`, `--normal`, `--aere`. Une règle de rayon : 0 partout, 50 % pour les ronds (assiettes, anneaux).
- **Mouvement (à réaliser en phase 2)** : easing de l'engine `ease.soft` pour l'apparition (affleurer), `ease.inOut` pour la goutte de transition ; durées 0,6 à 0,9 s. Hovers : CTA = remplissage rouge brique ; nav = trait rouge qui s'étend ; plats = anneau qui s'élargit autour de l'aperçu rond ; liens texte = soulignement qui se retire. Repos : un anneau émis lentement du rond du hero toutes les 6 s (l'eau vive ne s'arrête pas), coupé en reduced-motion.
- **Plan de composition** : Accueil : poster asymétrique (hero) / énoncé (statement) / paire asymétrique (lieu) / index (menus, nappe) / mur de ronds (strip scroll-snap au téléphone) / média plein cadre (salle) / pied final. Carte : en-tête, index des menus, liste index par service avec rond sticky. Maison : plein cadre aérien, narration, citation, paire équipe, trois colonnes décalées. Réservation : appel géant + média, trois colonnes de données. 404 : anneaux plein cadre. Mobile 390 : titre à 24 vw, rond recentré, colonnes empilées, mur en bande horizontale.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » (1) hero centré crème + serif + terracotta : non, fond eau noire, rouge chemin de table, titre en deux lignes décalées ; (2) grille de cartes de plats : remplacée par un index sur nappe ; (3) trois menus en cartes égales : index en lignes ; (4) cadre photo rectangulaire pour les plats : ronds ; (5) eyebrow sur chaque titre : aucun ; (6) numéros 01/02/03 : aucun.

## Sur-utilisation de la skill (phase 1)
1. [x] Trois concepts, trois territoires (lieu, métier, matière), notés, ancre, test de l'échange : § Trois concepts.
2. [x] Aucun exemple travaillé de concepts.md (ni braise, ni pavage, ni gril, ni cadre, ni solde, ni phrase unique) : écartés explicitement ci-dessus.
3. [x] Concept Card au format exact, verbe « affleurer » défini : § Concept Card.
4. [x] Concept au pied (`pied__rings`, Footer.astro), à la carte (rond sticky, index), à la réservation (anneaux/CTA) et à la 404 (`perdu__rings`, src/pages/404.astro).
5. [x] Moment signature : la ride (recette clip-path circle), planifié en phase 2.
6. [x] Palette 6 rôles, références nommées : src/styles/tokens.css:15-27.
7. [x] Aucun des défauts : fond sombre justifié, pas de crème/terracotta, pas de Playfair/Fraunces/Instrument, pas d'eyebrow, pas de 01/02/03, pas de dégradé violet ni de verre dépoli.
8. [x] Test de généricité : § Système.
9. [ ] « Details that separate 7 from 8 » : favicon de l'identité fait (public/favicon.svg, anneaux et rond) ; OG composée (public/og.png) ; pied composé (Footer.astro) ; 404 dans le concept ; sélection (::selection engine.css) et focus accent (engine.css) en place ; vérification en navigateur en phase 2/3.
10. [x] Polices : Zodiak 300 + 300 italique, Switzer 400 + 500 (public/fonts, 4 fichiers) ; 2 préchargées dans Base.astro.
11. [x] Échelle fluide unique tokens.css:29-35, grand saut mega/xl/l.
12. [x] Display réglé : `.display` dans site.css (interlettrage, interligne, balance).
13. [x] Corps 16 à 19 px, UI 13 à 14 px, contrastes calculés dans tokens.css.
14. [x] Typographie française : insécables dans site.ts (`NB`), apostrophes ’ et « » partout.
15. [x] Grille 12 colonnes, lignes fortes (gutter, colonne 7) ; cadre quatre coins non retenu : le rond est la forme, justifié.
16. [x] Une famille de section au plus une fois par page (voir plan).
17. [x] Hero en 3 s : nom, cuisine, deux étoiles, réserver/appeler (mesuré à 1440x900 : CTA à y 781 à 833).
18. [x] Mobile 390 recomposé : titre 24 vw, lignes `auto`, mur en `overflow-x` + `scroll-snap`.
