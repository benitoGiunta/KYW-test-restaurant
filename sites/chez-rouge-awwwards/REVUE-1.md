# Revue awwwards · Chez Rouge · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un bistrot dessiné au trait (façade et bonhomme du logo) en grands titres condensés noirs, rouge réservé aux actions, carte et horaires traités comme un tableau d'affichage.

Hypothèses : `QA-revue1.md` n'existe pas pour cette variante (seul `QA-revue1.md` de chez-rouge-legacy est présent). J'ai réutilisé `.shots/` (home2, carte, histoire, reservation : captures de 02:11 à 02:21, `src/` inchangé depuis 02:06, donc valables pour le build de 02:21) et `dist/chez-rouge/awwwards` (identique à `sites/chez-rouge-awwwards/dist`). Mesures complémentaires faites par scripts ciblés sur mon propre serveur (port 4781, PID 26943, arrêté) : axe-core complet, contraste canvas, débordements, 5 pages x 2 largeurs, puis 320 à 2560 px. Pas de shoot complet relancé.

## Scores /10
- Design 7,5 : identité forte et cohérente (titres Big Shoulders, mono, rouge unique, façade qui se trace), mais plusieurs écrans desktop à moitié vides (`home2/d-04`, `d-05`) et un tableau d'horaires qui déborde sur mobile.
- Usabilité 6 : réservation en 3 gestes clairs, menu mobile correct (focus sur « Accueil », Échap ferme, `aria-expanded` false), mais formulaire coupé à 320/360 px.
- Créativité 7 : tracé de façade, panneau qui respire, ligne de rue ; hover de la carte discret (RAPPORT le reconnaît).
- Contenu 7,5 : 14 plats, prix, horaires, adresse, téléphone, e-mail conformes à `donnees.json` ; quelques ajouts non prouvés et un énoncé faux (F2-4).
- Technique 7 : build OK, 0 erreur console, 0 requête échouée, LCP mobile 1208 ms, CLS 0,007, JS 61 Ko gz ; mais débordement 381 px sur réservation et `landmark-no-duplicate-contentinfo` sur les 5 pages.

## Findings (triés par gravité)

### F1 majeurs
- **F1-1 · Réservation : formulaire coupé sur petits téléphones.** `src/styles/site.css:153` (`.form .deux-champs { grid-template-columns: 1fr 1fr }`) : les champs ont une largeur minimale (date native, `input`) qui force 381 px. Mesure : `scrollWidth` 381 à 320 et à 360 px (`H2`, `DIV.deux-champs`, `LABEL Convives`, `INPUT` à right=381) ; masqué par `overflow-x: clip` (`src/styles/engine.css:21`), donc shoot et audit voient « 0 débordement ». Preuve : `cr-aw1-res-320.png` (champs « Convives » et « Service », « Message » et bouton « Ouvrir mon e-mail » coupés à droite). À 390 px : OK. Correction : `grid-template-columns: repeat(2, minmax(0, 1fr))` plus `min-width: 0` sur `.form input`, ou une colonne sous 26 rem ; contrôler 320, 360, 390.

### F2 mineurs
- **F2-1 · axe `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages, 1440 et 390 px** : pied du site `.pied` + `kyw-footer` sont deux `<footer>` de premier niveau (2 `<footer>` comptés par page). RAPPORT annonce « axe : 0 violation » : faux, shoot.mjs ne voit pas cette règle. Correction : `.pied` en `<div>`/`<section aria-label>` ou un seul `contentinfo`, sans repeindre le composant KYW.
- **F2-2 · Accueil 390 px : tableau « Boire et manger », l'étiquette « MANGER » déborde sur la cellule « non » du lundi.** `src/styles/site.css:64` (`.semaine tbody th`, `width: 12%`, `font-size: var(--t-m)`) ; mesure : cellule `Manger` `scrollWidth` + 9 px. Preuve : `cr-aw1-table-m.png` et `home2/m-02-scroll.png` (« MANGERnon » collés). Correction : élargir la première colonne (≥ 16 %) ou réduire la taille de `th` sous 600 px.
- **F2-3 · Réservation à 768 px : le h1 « RÉSERVER » dépasse de 26 px** (texte right 794 pour une fenêtre de 768, boîte right 746, `font-size` 243 px) ; clip silencieux de la dernière lettre. À 700 (140 px), 820 et 900 px : OK. Fichier : `site.css:116` et `:173` (le palier 700 px fait passer la taille de 20vw à un `clamp` plus grand). Correction : plafonner la taille du h1 de `.page-tete` entre 701 et 900 px (ex. `min(…, 26vw)`).
- **F2-4 · Texte faux : « Plan ouvert dans un nouvel onglet. »** (`src/pages/reservation.astro:41`) alors que le lien Google Maps n'a pas `target="_blank"` (`rel="noopener"` seulement, 0 occurrence de `_blank` dans le build). Correction : ajouter `target="_blank"` ou retirer la phrase.
- **F2-5 · Méta description de la réservation : « Réserver une table chez Chez Rouge »** (`src/pages/reservation.astro:6`, repris dans `og:description`). Correction : « Réserver une table à Chez Rouge, … ».
- **F2-6 · 404 desktop 1440 x 900 : le h1 sur 4 lignes remplit toute la fenêtre**, texte et boutons « Retour à l'accueil » / « Voir la carte » sous la ligne de flottaison, moitié droite quasi vide (`cr-aw1-404-d.png`, capture à 3 s). Sur mobile (`cr-aw1-404-m.png`) la composition est bonne. Correction : réduire le h1 de `.perdu` sur grand écran ou le placer sur deux lignes.

### F3 finitions
- **F3-1 · Ajouts non prouvés par le dossier** (aucun n'est marqué illustratif) : « elle suit le marché » (`carte`, le dossier dit « menu du moment », « carte courte et changeante ») ; « Au téléphone, indiquez le jour, le service (midi ou soir) et le nombre de convives » (procédure inventée ; le dossier dit seulement « plus de 14 personnes par téléphone ») ; « nouveau bistrot » (ouverture « 2026, à confirmer ») ; « Ici, on voit les assiettes se préparer ». Correction : neutraliser ou formuler à partir du dossier (« carte du moment », « cuisine ouverte sur la salle »).
- **F3-2 · Nom accessible du logo redondant** : « Chez Rouge, accueil : Chez Rouge » (liste des arrêts clavier). Correction : `aria-label="Chez Rouge, accueil"`.
- **F3-3 · Réaction au survol des lignes de plats discrète** (prix qui vire au rouge, filet de 5 px ; `colorOnly` du RAPPORT) : renforcer par un décalage ou une inversion de la ligne.
- **F3-4 · Rythme vertical desktop de l'accueil** : écrans quasi vides autour de « Affogato comme un tiramisu » (`home2/d-04-scroll.png`) et de « La cuisine est dans la salle » (`d-05`, logo et titre seuls). Resserrer les espacements.
- **F3-5 · Formulaire e-mail** : `action="mailto:…" method="post" enctype="text/plain"` : honnête (bouton « Ouvrir mon e-mail », pas de faux « merci ») mais le corps arrive en `champ=valeur` brut ; `name="service"` en texte libre. Acceptable pour une maquette.

### Contrôles sans écart
- Faits : adresse, téléphone, e-mail, horaires (mar-sam 12:00-14:30 et 18:00-21:30, bar tous les jours), 14 plats et 15 prix confrontés à `donnees.json` : 0 écart ; presse (Vif 10/09/2026 4 étoiles, Moustique 25/09/2026, G&M H!P of the Year 2027 Wallonie) conforme ; adresse rue des Fripiers non reprise (conforme à la décision). JSON-LD `Restaurant` avec adresse et `openingHoursSpecification` présent sur chaque page.
- Mention « Maquette KYW, certaines données sont illustratives. », logo KYW (1 `.kyw-footer__logo`), `noindex, nofollow` : présents sur les 5 pages. `lang="fr"`, 1 seul `h1`, skip link premier arrêt (`stops[0]`), 0 `alt` manquant, 0 image cassée.
- Liens internes (accueil, carte, histoire, réservation, ancres `#plats`, `#entrees`, `#desserts`, `#main`) : 0 mort ; `sitemap-0.xml`, `sitemap-index.xml`, `robots.txt` présents (le WARN « no sitemap » de l'audit est un faux positif sous `base`).
- Contraste : script canvas (couleur calculée, opacité cumulée, fond opaque ancêtre) sur tous les nœuds texte, 5 pages x 2 largeurs : 0 écart sous 4,5:1 (3:1 pour le grand texte) ; les 20 « needs review » du RAPPORT sont levés. Aucune police sous 12 px.
- Mouvement réduit : 0 texte caché. Console : 0 erreur, 0 requête échouée sur 10 chargements. 320 px : seule la réservation déborde ; 768, 1024, 1920, 2560 px : pas de débordement de page (hors F2-3).

## Ce qui est bien (à ne pas casser)
1. Le dessin de façade et le bonhomme du logo comme seules images : identité cohérente, honnête (aucune fausse photo), LCP 1208 ms.
2. Le tableau « Boire et manger » (noir, mardi courant en rouge, cases fermées hachurées) : lisible et propre au restaurant (hors F2-2).
3. Mobile 390 px pensé (menu plein rouge avec focus géré, boutons de réservation pleine largeur, carte en lignes prix à droite) et carte fidèle aux données.
