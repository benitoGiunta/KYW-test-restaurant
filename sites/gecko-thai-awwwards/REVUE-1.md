# Revue awwwards · Gecko Thai Kitchen · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un affichage de comptoir orange et noir, très typographique, où l'horloge géante annonce l'heure de retrait « si vous commandez maintenant » et où chaque plat est un numéro, pour un traiteur thaï à emporter à deux adresses.

Fraîcheur des preuves : `dist/` (17:49) postérieur à `src/` (`find -newer` vide) ; captures et QA postérieures au dist, donc réutilisées. QA-revue1 ne couvrait que accueil, carte et 404 brute : j'ai mesuré moi-même les 5 pages (dont `404.html` réelle, `a-propos`, `reservation`) à 1440, 390 et 320 px (axe-core complet, console, requêtes, débordement, cibles, balises), plus 5 horloges simulées, JS désactivé, reduced-motion, Tab, JSON-LD, liens, 38 plats confrontés à `donnees.json`. Serveur PID 1231 (port 4755), arrêté.

Scores /10
- Design 8 : hero orange/noir très affirmé, chiffres Tanker, carte numérotée lisible (`home/d-01-hero.png`, `gecko-thai-item/d-05-scroll.png`) ; plats principaux réduits à des numéros sans description (donnée absente).
- Usabilité 7 : CTA dans la flottaison, 3 liens de nav tiennent à 320 px, focus 3 px sur 14 Tab ; mais le rail mobile de l'accueil est inatteignable au clavier et la promesse d'heure est fausse hors horaires.
- Créativité 8 : l'horloge de retrait pilotée par l'heure réelle est une vraie idée de marque, pas un gabarit.
- Contenu 6 : faits d'adresses, téléphones, horaires et prix justes ; mais une phrase de procédure inventée, une affirmation fausse sur les pictogrammes d'allergènes, 5 plats de Namur absents.
- Technique 7 : 0 erreur console, 0 requête en échec, 0 débordement de 320 à 1440 px, LCP mobile 1388 ms, CLS 0 ; mais 1 violation axe sérieuse (mobile) et 1 modérée sur toutes les pages que le QA n'a pas vues.

## Findings

### F1 (majeurs)
- **F1-1 · T-faux · promesse d'heure de retrait fausse hors horaires** (`src/motion/retrait.ts:22-26`, `src/data/site.ts:61` `creneauxMin` non utilisé). Preuve (horloge simulée par `page.clock`, accueil) : lundi 12 h (deux adresses fermées) affiche « Commandé maintenant, à emporter à 12:30 » ; mardi 03 h → « 03:30 » ; samedi 22 h 30 (fermé depuis 21 h 30) → « 23:00 » ; dimanche 15 h → « 15:30 ». Même texte sur `/reservation/` (« prête vers 20:29 »). L'heure est celle du visiteur (`new Date()`), pas d'Europe/Brussels. C'est l'élément signature du site : il promet un service que le restaurant ne rend pas. Correction attendue : calculer en Europe/Brussels contre `creneauxMin` de chaque adresse ; ouvert → heure de retrait ; fermé → « Fermé, prochaine ouverture mardi 17 h 00 » (ou repli neutre « environ 30 min après l'ouverture »). Même logique sur `/reservation/`.
- **F1-2 · a11y · rail de plats inaccessible au clavier à 390 et 320 px** (`.choix__liste`, accueil). Preuve : axe `scrollable-region-focusable` (serious) à 390 et 320 px, absent à 1440 ; mesure : `overflow-x: auto`, scrollWidth 902 pour 390, aucun `tabindex`, aucun élément focusable dedans. Le QA annonce « 0 violation axe » car il ne lance axe qu'à 1440 px. Correction : `tabindex="0"`, `role="region"` et `aria-label="Trois entrées"` sur la liste, ou rendre chaque carte focusable (lien vers `/carte/#<n>`).

### F2 (mineurs)
- **F2-1 · a11y · `landmark-no-duplicate-contentinfo` (moderate) sur les 4 pages** (`.pied` du site + `kyw-footer`), 0 sur la 404. Preuve : axe complet 1440, 390, 320. Correction : `.pied` en `<div>`/`<section aria-label="Adresses et horaires">` sans rôle contentinfo (garder le `<footer>` du paquet KYW).
- **F2-2 · T-invente · procédure de cuisine non sourcée** : « Chaque commande part au wok à l'instant où vous la passez. » (accueil, bloc valeurs, et page Histoire) ; « sont préparés à la commande » (`a-propos`) ; « Cuisiné à la commande. » (hero). Le dossier dit seulement « pas de précuit, pas de réchauffé », ingrédients frais, prête dans la demi-heure. Correction : reprendre la formule du dossier (« Les plats sont cuisinés avec des ingrédients frais, sans précuit ni réchauffé ») et retirer « au wok à l'instant ».
- **F2-3 · T-faux · pictogrammes d'allergènes** (`src/pages/reservation.astro:29`) : « Pour les allergènes, demandez directement sur place : la carte les indique par pictogrammes. » La carte de CE site n'a aucun pictogramme (grep `picto|allerg` dans `src/` : seule cette phrase) ; le site actuel dit « signalez-le nous » et propose un visuel d'allergènes. Correction : « Allergique ou intolérant ? Signalez-le à la commande. »
- **F2-4 · contenu · 5 plats de la carte de Namur absents** : `donnees.json` (Namur) porte 37 Luk Chin Tod (11,50 €), 220 Yam Pak, 222 Yam Neua, 224 Yam Kung, 225 Yam Plameuk ; aucun n'est sur `/carte/` ni dans `carte.json` (38 numéros = ceux de Grez-Doiceau seulement), alors que la page affiche des prix Namur et dit « Non listé à la carte de Namur » pour l'inverse. Un client de Namur voit une carte incomplète. Correction : ajouter ces 5 plats avec « Grez-Doiceau : non listé » et leurs prix Namur, et nuancer « 38 numéros » (accueil, `carte`) ; les prix des 38 autres numéros sont tous conformes (0 écart, hors n° 14 : voir F3-5).

### F3 (finition)
- **F3-1** : l'heure de retrait et « Il est … » sans JavaScript affichent « À emporter à 30 min » (accueil, hero) et « prête vers 30 min . » (`/reservation/`, espace avant le point). Prévoir un texte statique correct (« prêt environ 30 minutes après la commande »).
- **F3-2** : sur `home/d-01-hero.png`, les secondes du bandeau « Il est 17:51:49 » dépassent le haut du cadre noir (haut des chiffres rogné). Agrandir le cadre ou réduire la taille.
- **F3-3** : le lien `info@geckothai.be` du pied mesure 153 x 22 px à 1440 et 137 x 20 px à 390 (sous 24 px, accueil, Histoire, Commander). Ajouter `padding-block` ou `min-height: 24px`.
- **F3-4** : l'H1 de la page « Histoire » est « Deux adresses, une même cuisine. » ; ni le titre de page ni le mot « histoire » n'apparaissent dans l'H1, et l'URL est `/a-propos/` ; la page « Commander » est servie sur `/reservation/` alors que le site dit « Pas de réservation de table ». Renommer les segments ou garder, mais aligner H1 et libellé de nav.
- **F3-5** : n° 14 Guay Tiew Nam : le site affiche 4 prix par garniture (10,00 à 12,50 €) ; `donnees.json` ne donne que 10,00 € pour Grez-Doiceau, le dossier dit « 10,00 € à 12,50 € selon garniture » (hypothèse signalée dans ETAT). Marquer « selon garniture » ou confirmer.
- **F3-6** : horaires des deux adresses répétés deux fois sur l'accueil (bloc adresses + pied) et sur chaque page (audit : 12 WARN « phrase répétée ») ; acceptable pour un pied de page, à garder compact.
- **F3-7** : `og.png` est le hero de la phase 1 (ETAT) : non rouverte, à vérifier en passe 2.

Faux positifs du QA, à ne pas corriger : « 404 » capturée = réponse brute de `serve.mjs` (la vraie `404.html` a h1, lang, footer, noindex, axe 0, 0 débordement à 1440/390/320) ; « no robots.txt / no sitemap » (présents dans `dist/`) ; `skipLinkFirst: false` (le premier arrêt Tab est bien « Aller au contenu »). `noindex, nofollow` conforme au prompt § 3.3.

## Contrôles passés (preuves)
- Build : dist du 13/12 17:49, 5 pages ; 0 erreur console, 0 requête en échec, 0 statut >= 400 sur 5 pages x 3 largeurs.
- Liens : 13 liens, tous les internes en 200 ; externes (Google Maps, order.geckothai.be, site officiel, kyngroup.be) non testés (proxy), URL identiques à `donnees.json`.
- 1 seul `h1` par page, `lang="fr"`, `<main>`, mention « Maquette KYW, certaines données sont illustratives », logo KYW (1), `noindex` sur les 5 pages.
- JSON-LD `Restaurant` avec adresse, téléphone, horaires de Grez-Doiceau et `department` Namur (mardi à samedi, 11 h 30 à 14 h 30 et 17 h 30 à 21 h 30) : conforme au dossier.
- Reduced-motion : aucun texte à opacité ~0, h1 posé. Focus : contour plein 3 px sur 14 Tab.
- Nom, téléphone, adresses, horaires, prix des 38 plats : conformes à `donnees.json` (hors F2-4, F3-5). Alt des photos = champ `sujet`.

## Ce qui est bien (à ne pas casser)
1. L'horloge de retrait (hero) et le rideau « 02 La carte » : une signature de marque cohérente avec le propos « prêt dans la demi-heure » ; garder le principe en corrigeant F1-1.
2. La carte numérotée avec prix par adresse et encadré « le prix suit l'accompagnement » : claire et exacte à 320 px comme à 1440 px.
3. Performance et robustesse : LCP mobile 1388 ms, CLS 0, aucun débordement de 320 à 1440 px, titres jamais coupés, pas de burger inutile (3 liens tiennent).
