# Revue portfolio · Brasserie François · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une « ardoise » de brasserie, noir charbon, titres capitales massifs, l'accueil étant la carte elle-même (onglets midi/soir, lignes plat/prix) avec une suggestion tournante, un bandeau d'état ouvert/fermé et une barre fixe Réserver/Appeler/Brunch.

Scores /10 :
- Design 7,5 : cohérence forte noir/or/crème, titres typographiques sans photo en hero (`home/planche.png` d-01, m-01) ; sections basses un peu vides (padding excessif en bas de `histoire`, `brunch`).
- Usabilité 7 : barre d'action fixe, carte lisible, formulaire honnête ; en mobile l'en-tête ne garde que « La carte » et « La maison » (m-01, `salle_-390`), « Salle et terrasse » et « Réserver » n'y sont accessibles que par la page ou le pied.
- Créativité 7 : l'accueil-ardoise est une vraie idée, mais le reste des pages retombe sur le motif titre + paragraphe + deux boutons.
- Contenu 7 : tous les faits vérifiés, 56 plats sur 56 présents avec le bon prix (comparaison automatique à `donnees.json`) ; deux affirmations dépassent le dossier (F2-1, F2-2).
- Technique 8,5 : build OK, 0 erreur console, 0 requête en échec, 0 violation axe, LCP 140 ms bureau / 1044 ms mobile, CLS 0, pas de débordement, 7 pages en 200, JSON-LD Restaurant complet ; loader mobile à 2 599 ms, au seuil.

Périmètre de la preuve : captures complètes de l'accueil par l'agent captures (`QA-revue1.md`, home/report.json) ; carte, brunch, salle, histoire, réservation et 404 relues ici par un script ciblé (1440 et 390 px, défilement à la molette, texte, console, 4xx, images, contraste calculé sur tous les textes de 4 pages : 0 sous seuil), textes comparés au dossier. Les `report.json` (vitals mobiles, mouvement réduit, clavier) ne couvrent que l'accueil.

## Findings

### F0 / F1
Aucun. Build OK, 0 fait faux, 0 lien mort (7 pages internes 200, `robots.txt`, `sitemap-index.xml`, `og.jpg`, `favicon.svg` 200 ; liens externes Zenchef, Facebook, OpenStreetMap = ceux du dossier), mention « Maquette KYW, certaines données sont illustratives » et logo Know Your Website sur les 7 pages, `noindex, nofollow` sur les 7 pages (conforme au prompt § 3.3).

### F2 (majeurs mineurs, à corriger avant publication)
- **F2-1 · T-invente · procédure inventée** : `carte` hero et accueil « Menu du jour en semaine : à demander sur place ». Le dossier dit « menu du jour en semaine, composition inconnue » et le site actuel « le chef vous concocte également un menu du jour » ; « à demander sur place » est une procédure non prouvée (leçon commun.md). Preuve : `carte_-1440.txt` ligne 18. Correction : « En semaine, le chef propose aussi un menu du jour. » (formulation du site actuel).
- **F2-2 · T-faux · généralisation** : accueil (« La maison ») et `histoire` : « le bœuf vient de La Boucherie de la Ferme, à Pondrôme ». Le dossier ne le prouve que pour le pavé de bœuf (`carte`, « Pavé de bœuf de « La Boucherie de la Ferme » à Pondrôme »). Correction : « le pavé de bœuf vient de La Boucherie de la Ferme, à Pondrôme ».
- **F2-3 · T-invente · placement trompeur** : `brunch` et accueil, carte « Brunch enfant » : « Le même buffet, dans la salle de l'étage ; environ une centaine de places » ; la capacité de la salle est collée au tarif enfant. Correction : déplacer « environ une centaine de places » dans le chapeau de la page ou la section salle, laisser sur la carte enfant « Le même buffet. ».
- **F2-4 · Prix des huîtres ambigus** : `carte`, accueil : « 25 € · 38 € » sans dire que c'est 6 ou 9 pièces (`donnees.json` : « 25,00 € (6) / 38,00 € (9) »), quatre lignes. Preuve : `carte_-1440.txt` lignes 54 à 62. Correction : « 6 : 25 € · 9 : 38 € » (ou « 25 € les 6, 38 € les 9 »).
- **F2-5 · Titres dupliqués visibles** : `carte` : h1 « LA CARTE » puis h2 « LA CARTE » juste dessous, et « BOISSONS » (h2) puis « BOISSONS » (h3) (captures `brasserie-francois-item/planche.png` d-01 et d-06). Hiérarchie répétitive et bruit pour lecteur d'écran. Correction : supprimer le h2 « La carte » et le h3 « Boissons » redondants (ou les masquer pour tous les usages), ou les remplacer par un vrai sous-titre.
- **F2-6 · Navigation mobile** : à 390 px l'en-tête n'affiche que « LA CARTE » et « LA MAISON » ; « Brunch » est dans la barre fixe, mais « Salle et terrasse » n'est atteignable que par un lien de page ou le pied (`salle_-390.png`, `home-390.png`). Correction : ajouter un menu (burger) ou une ligne de défilement horizontal avec les 5 entrées de l'en-tête bureau.
- **F2-7 · « CE QU'ON EN DIT » sans propos** : `histoire`, section au titre « REPÈRES » : deux notes tierces (Petit Futé 4,5 / 5 sur 26 avis, Google via Sluurpy 4,2 / 5 « nombre inconnu ») avec la mention « à confirmer » en corps minuscule. Le surtitre promet des avis alors qu'il n'y a que deux notes non confirmées affichées publiquement. Correction : retirer la section (ou ne garder qu'un renvoi neutre) tant que les notes ne sont pas confirmées ; au minimum renommer le surtitre en « Notes relevées ».
- **F2-8 · Eyebrow au-dessus de presque chaque titre** (motif IA) : accueil « BRUNCH / Le dimanche, le brunch à volonté », « LA SALLE DE RÉCEPTIONS / Une salle classée… », « LA MAISON / Le décor de Paris… », « HORAIRES / Sept jours sur sept », « NOS PRINCIPES / Faite sur place », `brunch` « SALLE DE RÉCEPTIONS / Une salle classée », `histoire` « CE QU'ON EN DIT / Repères ». Le surtitre répète souvent le titre (« BRUNCH » / « le brunch »). Correction : supprimer les surtitres qui redoublent le titre, n'en garder que là où ils apportent une information.
- **F2-9 · Contenu doublé accueil / carte** : la carte entière (276 lignes de texte) est sur l'accueil et sur `/carte/` ; `audit.mjs` signale aussi deux phrases en double (horaires, brunch). Choix assumé (accueil = ardoise) mais le doublon pèse en lecture et en SEO. Correction : limiter l'accueil à une sélection (une rubrique ou la suggestion + « Voir toute la carte ») ou accepter explicitement ; au minimum supprimer la phrase d'horaires répétée dans le même document (2 occurrences par page, bandeau double + texte).

### F3 (finition)
- **F3-1** : tableau des horaires en « 12:00 à 15:00 » (accueil, `reservation`) alors que le reste du site écrit « 12 h à 15 h ». Uniformiser en « 12 h à 15 h ».
- **F3-2** : bandeau d'état « Fermé, ouvre demain à 12h00 » (écrit sans espace) contredit « Ouvert dès 10 h » du paragraphe d'accès ; écrire « 12 h 00 » et préciser « repas dès 12 h » ou aligner sur 10 h.
- **F3-3** : « au tarif adapté aux générations » (`brunch`, carte adolescent) est une formule creuse ; écrire « Le même buffet, 55 € dès le 1er janvier 2027. »
- **F3-4** : grands vides dans le bas de `histoire` et `brunch` (hauteur de section > 300 px sans contenu, `planche-pages`) ; réduire le padding bas.
- **F3-5** : loader mobile à 2 599 ms (seuil 2,6 s), 1 997 ms en bureau ; raccourcir de 500 ms ou le sauter sur retour dans le site.
- **F3-6** : `skipLinkFirst: false` dans le rapport clavier est le faux positif connu (lien présent) ; non retenu.

## Ce qui est bien (à ne pas casser)
1. L'accueil-ardoise : suggestion tournante, onglets midi/soir/boissons et lignes plat/prix, avec LCP de 140 ms et aucune photo décorative superflue ; la carte est exacte (56 plats, prix et mentions MAISON, VÉGÉ, LOCAL cohérents avec `donnees.json`).
2. Honnêteté des données : formulaire annoncé « de démonstration sans envoi », e-mail inventé non affiché (`info@` absent de toutes les pages), tarifs de brunch 2026 et 2027 conformes au dossier, notes tierces marquées « à confirmer ».
3. Socle technique propre : 404 designée (« EFFACÉ ») avec retour, JSON-LD `Restaurant` avec horaires, 3 polices préchargées, alt de photos conformes au champ `sujet` de `photos/index.json`, contrastes sans écart sur les quatre pages mesurées, pas de débordement à 390 px.
