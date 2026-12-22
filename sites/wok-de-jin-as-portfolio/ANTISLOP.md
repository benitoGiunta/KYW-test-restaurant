# ANTISLOP · Wok de Jin, portfolio (copie R&D)

antislop active : during (session override : consigne R&D `rd/antislop-lot2/PROMPT.md`, aucune question possible à la session mère).

Skills appliquées : antislop 4.1.4 (commit 39f240b) + antislop-ui, antislop-copywriting, antislop-human, antislop-layoutmobile ; frontend-design (anthropics/skills, commit c82f95b) ; avoid-ai-writing-fr 1.0.0 (jurigis/avoid-ai-writing-multilingual, commit 1dac06d). Lues hors outil Skill pour les trois dernières puis appliquées à la lettre.

Design Read : « Reading this as: site vitrine d'un buffet asiatique familial pour des familles et des groupes de Namur, dans un langage guinguette (objets au trait, tirages photo), dial ENERGY 2 / RHYTHM 3 / MOTION 2. » Direction : `DESIGN.md` (reprise de l'original).

## Mesure Impeccable 4.13.20 (7 pages HTML)
| | total | slop | quality | top |
|---|---|---|---|---|
| Avant | 87 | 52 | 35 | bounce-easing 29, cramped-padding 19, low-contrast 11, cream-palette 7, marquee 7 |
| Après | 12 | 0 | 12 | cramped-padding 12 |

Les 12 restants sont des faux positifs assumés : sections dont l'enfant `.wrap` crée la gouttière (`width: min(100% - 2 * var(--gutter), 72rem)`, non calculé par l'outil) et le pied bordeaux dont le mot final « À table ! » est volontairement coupé par le bas (pleine largeur).

## Changements
1. Fond lin crème `#f4e9de` remplacé par un rosé framboise pâle `#fbe4e8` (sortie du cliché crème + serif + terracotta, reflet de la salle rouge) ; corail texte assombri `#c9432d` vers `#b23a25` (4,06:1 vers 4,93:1).
2. Plus de mouvement sans fin : bandeau défilant (marquee 38 s en boucle) rendu fixe et centré ; pastille « attrapez-moi » tournante supprimée ; objets flottants et vapeur en boucle supprimés (la vapeur monte deux fois au survol d'un objet).
3. Easings à rebond `cubic-bezier(.34, 1.56, .64, 1)` (29 occurrences) et `back.out` du rangement remplacés par une sortie douce `cubic-bezier(.22, 1, .36, 1)` ; seule la chute des tirages sur la table garde son rebond (moment signature unique).
4. Capitales espacées retirées (boutons, bandeau, noms de tarifs, « fermé », titres du pied, pastilles) ; eyebrows « Le buffet », « Cuisine ouverte », « Erreur 404 » retirés ; mots en italique d'accent dans les titres (« à la plaque », « 31 décembre », « une grande tablée », « boissons comprises », « le réveillon », « n'existe pas ») remis en romain ; méta à point médian (« Wok de Jin · adresse ») supprimée.
5. Faux formulaire de réservation (nom, téléphone, couverts, message, rien envoyé) remplacé par un vérificateur réel « Ouvert à cette heure-là ? » (jour + heure, réponse calculée depuis les horaires) ; cibles tactiles à 44 px en mobile ; débordement transitoire de 10 px (carte des tarifs en `scale`) corrigé (`#tarifs { overflow-x: clip }`).

## Réécriture des textes (avoid-ai-writing-fr, mode réécriture, contexte « blog »)
Problèmes trouvés : peu de vocabulaire Tier 1/2 (texte déjà factuel) ; titre inexact « Un prix, tout à volonté » (il y a six prix) ; puces nominales nues (4 pastilles « Sushis, nigiris, makis »…) redondantes avec le paragraphe ; libellé d'outil répété « Réservation en ligne via Rendez-vous en ligne » ; méta « Wok de Jin · adresse ».
Textes réécrits (22) : accroche d'adresse du hero ; 2e paragraphe du buffet (les puces deviennent une phrase) ; boutons « Voir la salle », « Remettre les photos en place », « Voir les tarifs », « Réserver en ligne », « Vérifier l'heure » ; titres « Le prix selon le service », « Au wok et à la plaque », « Réveillon du 31 décembre », « Ouvert à cette heure-là ? » ; texte du bandeau réveillon (deux phrases au lieu d'une liste après deux-points) ; bandeau « Réservations au +32 81 30 68 88 » ; pied « Réservation en ligne sur wokdejin.com » ; chapô et méta-description de la réservation ; intro et messages du vérificateur ; titre et texte de la 404 ; 4 titres sans italique d'accent.
Second passage : aucun tiret cadratin, aucun fait ajouté (prix, horaires, plats, téléphone, adresse identiques à l'original).

## frontend-design (clichés passés)
- Crème + serif + accent terracotta : corrigé (fond rosé, voir 1).
- Eyebrows en capitales, libellés en capitales : corrigé (voir 4).
- Mot isolé en italique ou en couleur dans un titre : corrigé (voir 4). L'accroche italique corail est une ligne entière du client, gardée.
- Méta à points médians : corrigé. Flèches « → » : aucune. 01/02/03 décoratifs : aucun.
- Cartes identiques : les deux cartes de tarifs sont des données parallèles (buffet seul / buffet et boissons), gardées ; les trois fiches « Pour tous » de la page maison ont chacune leur objet au trait.
- Mouvement non déclenché : un seul moment orchestré gardé (la table), le reste supprimé (voir 2).

## Delivery Gate (rapport complet)
### Bloc 1 : Hard Gate
- R-02 PASS : `grep` du texte rendu des 7 pages : 0 « — ».
- R-03 PASS : 390 px, `scrollWidth` = 390 sur toutes les pages après défilement complet ; cibles < 44 px en mobile : 0 (script `tap.cjs`).
- R-17 PASS : seuls chiffres affichés = prix, horaires, âges, acompte, relevés sur le site du client (dossier) ; aucun chiffre de fréquentation.
- R-18 PASS : aucun avis (section retirée dès l'original, aucun avis vérifié).
- R-23 PASS : logo non dessiné (nom en Zodiak) ; photos réelles du client ; aucun avatar.
- R-24 PASS : 6 entrées de navigation, 6 pages existantes (crawl : 0 lien cassé).
- R-25 PASS : Impeccable 0 low-contrast ; corail texte 4,93:1, muted 6,25:1, encre 14,6:1 sur `#fbe4e8`.
- R-26 PASS : le faux formulaire est devenu un vérificateur qui calcule une vraie réponse ; « Remettre les photos en place » range vraiment la table.
- R-27 PASS : pas de vue de données distante ; le vérificateur a ses états (fermé, hors service, servi), le bandeau a un état sans JS (« Horaires du jour »).
- R-28 PASS : pas de FAQ.
- R-32 PASS : premier Tab = lien d'évitement puis contenus, contour 3 px bordeaux visible ; tirages et objets déplaçables aux flèches (testé : +30 px à 5 appuis sur Flèche droite).
- R-33 PASS : modifications écrites dans les sources (`base.css`, `.astro`, `site.ts`), aucun script de patch laissé dans le dépôt.
- R-34 PASS : un seul thème, pas de bascule.
- R-35 PASS : build OK, 0 erreur console sur les 6 pages parcourues ; clic à clic : nav (6 liens → pages 200), « Réserver une table » → /reservation/, « Voir les tarifs » → /tarifs/, vérificateur : mardi 12:30 → « fermé ce jour-là », mercredi 16:00 → « hors des heures de service », mercredi 19:00 → « servi » ; tirage glissé à la souris (+400 px), au clavier (+30 px), « Remettre les photos en place » → retour à 0 ; mouvement réduit : 0 animation en cours.
- R-36 PASS : aucune revendication de sécurité, de conformité ou de performance.
- R-37 PASS : direction `DESIGN.md` ; aucun motif nommé imposé par la direction.
- R-38 PASS : contenus issus du dossier client ; rien d'inventé ajouté.
- R-39 PASS : `cursor: pointer` sur tous les liens et boutons visibles (grab sur les objets déplaçables) ; images avec `alt` ; `lang="fr"`, titre unique, landmarks, un `h1` par page ; mouvement long supprimé.
- R-40 PASS : photo du hero en `<img>` dimensionnée, `fetchpriority="high"`, non lazy ; images dimensionnées ; aucun script tiers bloquant. Web Vitals : non mesurés.

### Bloc 2 : Purpose-Gate
- R-01 PASS : pas de dégradé. R-04 PASS : pictos = objets de table dessinés pour ce restaurant (bol, théière, wok…). R-06 PASS : Zodiak + Satoshi justifiés dans DESIGN.md, plus de capitales espacées. R-07 PASS : pas de grille de fond. R-08 PASS : aucune flèche. R-09 PASS : plus de pastilles décoratives ; la pastille « exemple » ne sert qu'aux données illustratives. R-10 PASS : un seul flou (en-tête collant, lisibilité au défilement). R-12 PASS : ombres réservées aux tirages et cartes posés sur la nappe (élévation physique de la métaphore). R-13 PASS : pas de glow. R-14 PASS : voir frontend-design. R-19 PASS : un seul moment animé (la table), raison : la signature « grande tablée ». R-22 PASS : objets au trait propres au sujet.

### Bloc 3 : Liveliness
Dials déclarés (2/3/2) et tenus : compositions variées (poster, split photo, table plein écran, carte blanche, bandeau corail, carte horaires). Point focal par écran : titre du hero, la table, la carte des prix. Blanc structurel entre sections. Accent unique corail. Motif : objets au trait et tirages inclinés. Design Read déclaré : oui. Tous OUI.

### Bloc 4 : Craftsmanship
C-1 à C-5 : NON (aucun choix « par défaut », aucun contrôle mort, aucune section de remplissage, aucun cas cassé, aucune preuve inventée). R-05 NON (pas de gabarit IA). R-11 NON (rayons 24 px cartes, ovales boutons : hiérarchie). R-15 NON (CTA spécifiques). R-16 NON. R-20 NON (identité guinguette propre au buffet). R-21 NON (thème clair justifié : restaurant familial, photos lumineuses). R-29 NON (corail + bordeaux + or). R-30 NON. R-31 NON (raisons écrites ci-dessus et dans DESIGN.md).

**Gate : PASS.**

## Skills de soutien (checklists)
- antislop-ui : toutes OUI (palette issue de DESIGN.md, accent au moment clé, pas d'emoji, rythme varié, pas de boîtes imbriquées, pas de pastille au-dessus du H1, plus de boucle, médias dimensionnés).
- antislop-human : OUI (contrastes vérifiés au calcul et par Impeccable, focus visible, clavier, états du vérificateur, mouvement réduit respecté).
- antislop-layoutmobile : OUI (nav du bas en mobile, cibles 44 px, aucune fuite horizontale, colonnes qui s'empilent).
- antislop-copywriting : OUI (voir réécriture).
