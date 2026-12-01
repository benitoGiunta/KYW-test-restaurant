# DESIGN, La Chine (Namur), variante awwwards

## Brief
- Sujet : La Chine, restaurant chinois familial, Chaussée de Louvain 165, Namur (famille Chen, ouvert à Namur en 2000 selon le restaurant, à confirmer).
- Publics : midi (habitués, travailleurs), soir et week-end (familles, groupes), emporter (commande au téléphone, moins 10 %), touristes et nouveaux venus qui lisent la carte.
- Métier du site : appeler pour réserver ou commander (téléphone seul), voir la carte complète (104 plats, aujourd'hui en PDF), venir (adresse, horaires).
- Ressources : 5 photos exploitables (façade, salle le soir, jardin, deux assiettes), carte PDF, horaires, téléphone. Aucun avis, presse, prix de boissons.
- Contraintes : statique Astro, base `/la-chine-namur/awwwards/`, pas de backend, `noindex`.
- Hypothèses : réservation par téléphone uniquement ; dates « années 80 » et 2000 auto-déclarées ; aucune description de plat inventée ; photos des plats possiblement retouchées (alt neutres).

## Trois concepts
| | Composer | La table tournante | De la rue au jardin |
|---|---|---|---|
| Territoire | service, commande | matière, partage | lieu |
| Phrase | À La Chine on dit le numéro : le site est un bon de commande où chaque chiffre se compose | Les plats tournent au centre de la table | On traverse la maison, de la Chaussée à l'étang |
| Règle | colonne des numéros + colonne des prix, numéro géant comme échelle | cercle, rotation | séquence horizontale façade, salle, jardin |
| Verbe | composer | tourner | traverser |
| Palette | laque de la salle, cinabre de l'enseigne | porcelaine bleu et blanc | vert de l'étang, bambou |
| Signature | compteur de chiffres qui roulent (motion.md, reveal par masque) | anneau de plats en rotation | parallaxe horizontale |
| Ancre | 104 plats numérotés, n° 75 canard laqué spécial de Pékin, téléphone | menu 31 € dès 2 couverts | jardin à étang réel |
| Originalité / adéquation / faisabilité / portabilité | 4 / 5 / 5 / 3 | 3 / 4 / 3 / 4 | 3 / 4 / 4 / 2 |
- Test de l'échange : « un 75 » n'existe que dans cette carte (dizaine = famille, 7x canard) ; la phrase ne tient pas avec une pizzeria ni avec un autre chinois à la carte différente.
- Choix : Composer (meilleur total, tient jusqu'au pied, à la carte, à la réservation et à la 404). Écartés : la table tournante fournit le sceau rond « moins 10 % » ; la rue au jardin fournit la bande de trois photos de la page Histoire.

## Concept Card
- Idée : La Chine se commande par numéro, du 1 au 145 ; le site est ce bon de commande.
- Métaphore : le comptoir et le téléphone, on dit le numéro, on compose le numéro.
- Signature (et recette) : le compteur, des chiffres qui roulent en colonnes masquées jusqu'au numéro du plat ou du téléphone (motion.md, reveal par masque, une horloge GSAP). Phase 2.
- Émotion (3 premières secondes) : l'appétit et la certitude : un grand 75 rouge sur un canard laqué, « La Chine » en serif ample, un bouton pour appeler.
- Verbe : composer.
- Capture : le hero au numéro 75, ou le pied avec le téléphone en 15 rem.
- Ancre : 104 plats numérotés, 75 canard laqué spécial de Pékin à 19 €, 081 41 47 88.
- Théâtre : loader non (restaurant de quartier, l'appel prime, la page doit afficher le téléphone tout de suite) ; GL non (les photos sont le sujet, pas une matière à déformer ; le compteur DOM suffit).

## Système
- Palette (rôles) : ground `#170e0b` (laque de la salle le soir), ink `#f3e9d2` (papier de riz), muted `#b3a493`, line `rgb(243 233 210 / .22)`, accent `#ee6a4c` (lanternes, lisible en petit sur laque), curtain `#b3261e` (cinabre du sceau). Tons de section : papier `#efe4cc` / `#2a1510` / accent `#b3261e` ; cinabre `#b3261e` / `#f7ecd6`. Références : laque, sceau de cinabre, photos 01 et 02.
- Typo : Boska 500 et 700 (display, numéros, prix de menus), Switzer 400 et 600 (corps, UI). 4 fichiers, 2 préchargés (Boska 700, Switzer 400). Échelle fluide `--t-mega` 7,5 à 30 rem, `--t-xl`, `--t-l`, `--t-m`, `--t-body`, `--t-s`, `--t-xs`. Display : interlettrage de -0,045 em (hero) à -0,015 em, interligne 0,86 à 1,05, `text-wrap: balance`. Corps 16 à 18 px, interligne 1,55. Prix en `tabular-nums`, insécables dans « 19 € », « 12 h 30 », « n° 75 ».
- Grille : 12 colonnes (4 au téléphone). Lignes fortes : la colonne des numéros (gauche) et la colonne des prix (droite), comme un bon de commande ; c'est l'équivalent justifié du cadre quatre coins. Humeurs d'espacement : poster, liste, serré, pied. Rayon 0, seul le sceau est rond.
- Mouvement (à planifier) : famille `ease.out|inOut` de l'engine, durées 0,35 à 0,7 s ; verbe composer = remplissage qui monte (boutons), souligné qui se trace (nav), lignes de la carte qui s'avancent de 0,5 rem, chiffres du téléphone qui s'écartent (pied) ; phase 2 : compteur qui roule. Hover : CTA = remplissage, nav = soulignement, plats et images = décalage, liens texte = couleur. Repos : le sceau « moins 10 % » tourne lentement (phase 2, une horloge, coupé en mouvement réduit).
- Plan de composition : accueil = poster (hero), statement + index des familles (papier), paire asymétrique (quatre numéros), données (menus, cinabre), média plein cadre (salle), pied. Carte = index (liste numéro / nom / prix, titres sticky, bande de familles en scroll-snap). Histoire = narration, filmstrip de trois photos, données. Réservation = numéro géant, blocs d'infos, média. 404 = numéro géant. Mobile 390 : hero média en haut puis titre et CTA, index en une colonne, bande `overflow-x` + `scroll-snap`, titres de famille non collants.
- Test de généricité : un modèle atterrirait-il ici ? Oui sur le hero image + titre (changé : numéro géant superposé à l'assiette), oui sur les trois colonnes du pied (changé : le téléphone devient la composition), oui sur « nos valeurs » (supprimé, aucun bloc de ce type).

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md (ni braise, ni pavage, ni gril, ni cadre, ni solde, ni phrase unique) : concepts ci-dessus.
3. [x] Concept Card au format exact, verbe « composer » : section Concept Card.
4. [x] Concept au pied (`Pied.astro`, téléphone géant), à la carte (`carte.astro`, numéros et dizaines), à la réservation (`reservation.astro`, « Réserver, c'est un appel »), à la 404 (`404.astro`, « Le n° 404 n'est pas à la carte »).
5. [x] Moment signature : le compteur, recette motion.md (reveal par masque), phase 2.
6. [x] Palette de 6 rôles, références réelles : section Système.
7. [x] Aucun des 8 defaults : fond laque (pas crème), serif Boska (pas Fraunces ni Playfair), accent cinabre de l'enseigne, pas de dégradé violet ni verre, pas d'eyebrow sur chaque titre, pas de 01/02/03 décoratif (les numéros sont des numéros de plats). Le crème `#efe4cc` n'existe qu'en ton de section, avec cinabre profond, pas terracotta.
8. [x] Test de généricité : section Système.
9. [~] Détails 7 à 8 : sélection (inverse ink/ground dans engine.css), focus dans l'accent (`:focus-visible`), favicon du sceau « 75 » (`public/favicon.svg`), OG composée (`public/og.png`), pied en composition finale, 404 dans le concept : faits ; reste à vérifier en phase 3.
10. [x] Polices : `public/fonts/` (Boska 500 et 700, Switzer 400 et 600), préchargement dans `Base.astro`.
11. [x] Échelle fluide unique, grands sauts : `tokens.css` (`--t-mega` à `--t-xs`).
12. [x] Display réglé : `.display--xl|l|m` dans `site.css`.
13. [x] Corps et UI : `--t-body` 16 à 18 px, UI `--t-s` et `--t-xs` AA.
14. [x] Typographie française : insécables dans `site.ts` (`euro`, téléphone, horaires), « n° », apostrophes courbes.
15. [x] Grille et lignes fortes : `.grid`, colonnes numéros et prix (`.plat`, `.maison__liste li`).
16. [x] Famille de section au plus une fois par page : voir plan de composition (menus en données sur l'accueil, en bandeau papier sur la carte).
17. [x] Hero en 3 s : mesure Playwright, CTA bas à 841 px à 1440 × 900, h1 et CTA dans la flottaison aux 4 viewports.
18. [x] Mobile 390 recomposé : media du hero en haut, index en une colonne, bande scroll-snap, aucun débordement horizontal (`scrollWidth - innerWidth = 0` sur 5 pages).
