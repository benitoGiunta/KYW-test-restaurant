# Revue portfolio · Chez Rouge · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans nouvelle lecture de DESIGN.md) : un cahier d'écolier quadrillé (kraft, mono, tampon rouge, annotations manuscrites) où chaque page est une page du cahier et la carte se lit comme un menu du jour écrit à la main.

Base de la revue : `QA-revue2.md` absent et `.shots-chez-rouge-portfolio-revue2/summary.json` en `shootFailed` sur les 3 pages (Chromium fermé). dist (02:42:36) postérieur à `src/` (`find -newer` vide) : mesures refaites par scripts maison sur le dist actuel (serveur propre port 4871, PID noté puis tué), 6 pages (dont `404.html` réel) x 1440 et 390 px mobile tactile : axe-core de node_modules complet à 3 positions de défilement, console, requêtes, HTTP, débordement, cibles, balises ; loader, LCP et CLS en 2 passes (bureau libre, mobile CPU x4 + 4G) ; reduced-motion sur 3 pages ; menu mobile au clavier ; 2 planches lues (bureau 4 vues, mobile 2 vues). Build non relancé (dist régénéré par la révision à 02:42).

## Vérification des corrections annoncées (REVISION-1)
| Id | Annonce | Constat | Statut |
|---|---|---|---|
| F1-1 | loader MIN 0,5 s, MAX 1,0 s, total <= 1,65 s | `is-loaded` à **2 371 ms** au bureau (2 passes : 2 371 / 2 371), **4 980 ms** en mobile CPU x4 + 4G (4 978 / 4 982) ; le code est bien modifié (`loader.ts:14-15`, `:56-57`) mais la cible <= 1,8 s n'est pas atteinte (avant : 2 886 / 5 545 ms) | PARTIEL, voir F1-1 |
| F1-2 | « brigade » retirée | 0 occurrence dans le dist ; « La cuisine est ouverte sur la salle : on la voit depuis la table » (conforme au dossier) | OK |
| F2-1 | doublon Gault&Millau | accueil et presse : une seule mention (« GAULT&MILLAU BELGIQUE » / « …, ÉDITION 2027 ») | OK |
| F2-2 | title accueil | `Chez Rouge | Bistrot de quartier à Namur` ; 0 « Bistronomie », 0 « produits locaux » | OK |
| F2-3 | réservation sans « par e-mail » | meta : « en ligne via Zenchef ou par téléphone… » ; bouton « Une question : écrire » ; 0 « par e-mail » | OK |
| F2-4 | meta 404 | « Retrouvez la carte, la maison, la presse et la réservation » ; 0 « producteurs » | OK |
| F2-5 | « chez Chez » | meta « Réserver une table à Chez Rouge, Namur » ; 0 occurrence | OK |
| F2-6 | un seul `<footer>` | 1 `<footer` par page (6/6) ; axe : plus de `landmark-no-duplicate-contentinfo` | OK |
| F2-7 | eyebrow et h3 « Au bar » | accueil : « À boire, tous les jours » sans doublon (planche bar-1440) | OK |

## Scores /10
- Design 7 : identité cohérente (cahier, tampon, polaroïds, annotations) et l'accueil est plus net sans le doublon « Au bar » ; la carte reste en colonne étroite à 1440 (carte-1440) et la page La maison garde des détails faibles (F3-0, F3-2, F3-3).
- Usabilité 6 : 1 h1 par page, clavier du menu mobile propre (Tab : Accueil, La carte, La maison, Presse, Réserver puis la page ; Escape ramène le focus sur le bouton), 0 cible < 24 px ; mais loader encore de 2,4 s (bureau) et 5,0 s (mobile lent) qui couvre l'en-tête.
- Créativité 7 : tampon du prochain midi, filet pointillé, marque-page ; inchangé, reste proche du gabarit « cahier ».
- Contenu 8 : 0 fait faux, 0 invention (KAAS, « Fait maison », « plats phares » retrouvés dans `dossier.md` lignes 43 et 46 et `donnees.json`), presse datée et sourcée, formulaire annoncé comme démonstration ; titres et metas corrigés.
- Technique 8 : 0 erreur console, 0 requête échouée, 0 HTTP >= 400, 0 violation axe (12 cas x 3 positions), LCP mobile lent 1,66 à 1,67 s, CLS 0, JSON-LD présent partout ; un défaut de débordement transitoire sur La maison en mobile (F2-1).

## Findings (triés par gravité)
Aucun F0 : 0 erreur console, 0 requête échouée, 0 violation axe, 0 lien mort (liens internes 200 sur les 6 pages ; Instagram, OpenStreetMap, `mailto:` et `tel:` conformes à `donnees.json`), mention « Maquette KYW, certaines données sont illustratives » + 1 logo `.kyw-footer__logo` + `noindex, nofollow` (conforme au prompt § 3.3) sur les 6 pages.

### F1 majeur
- **F1-1 · Loader encore trop long (correction partielle)** : `is-loaded` à 2 371 ms au bureau et 4 980 ms sous CPU x4 + 4G (script `cr-p2-perf`, 2 passes concordantes à ±5 ms). REVISION annonce 1,65 s au total mais ne l'a pas mesuré. Cause dans `src/engine/loader.ts:41-45` : le compteur suit `shown.v += (goal - shown.v) * 0,12` et n'est considéré fini qu'à 99,5 (environ 40 images, 0,7 s après MIN), puis la sortie dure 0,45 + 0,55 - 0,3 s. Correction attendue : forcer `shown.v = 100` dès que `elapsed >= MIN` et que les ressources critiques sont prêtes (ou facteur d'amortissement >= 0,3), cible <= 1,8 s au bureau ; sinon ne jouer le loader qu'à la première visite de la session (`sessionStorage`, avec try/catch).

### F2 mineur
- **F2-1 · La maison, mobile : la page s'élargit tant que le polaroïd du dessin n'est pas révélé** : sur `histoire/` à 390 px (contexte tactile), `scrollWidth` = 414 et `innerWidth` = 414 alors que `visualViewport.width` = 390 (360 px : 381 ; 412 px : 438), donc page déplaçable de 24 px sur le côté au chargement ; revient à 390 après défilement (polaroïd révélé : `transform` de `matrix(1,03; -0,127…)` et `opacity: 0` avant, `matrix(0,998; -0,052…)` après). Le contrôle de passe 1 (contexte non tactile) ne le voyait pas ; accueil, carte, presse, réservation et 404 : 390/390. Fichiers : `src/pages/histoire.astro:21` (`Polaroid … rot={-3}` dans `.feuille__marge`), état initial du reveal sur `.polaroid` (`src/styles/base.css:101-130`, `engine.css`). Correction attendue : borner l'état initial (rotation et échelle de départ) pour que la boîte tourne dans la colonne, ou `overflow-x: clip` sur `html` en plus de `body` (`engine.css:21`), ou `max-width: calc(100% - 1.5rem)` sur `.polaroid` sous 600 px.

### F3 finition (non traitées par REVISION-1, reportées de la passe 1, constat refait sur le dist actuel)
- **F3-0 · Colonne de carte étroite au bureau** : lignes de la carte dans ~330 px à 1440, moitié droite vide hors annotations (carte-1440).
- **F3-1 · Contraste de `.ligne__annot`** : `color: var(--c-mine)` avec `opacity: 0,85` (`src/styles/base.css:165`), inchangé (4,26:1 mesuré en passe 1) ; foncer vers ~#5f5a52 et retirer l'opacité.
- **F3-2 · Fiche chef** : « Aux fourneaux » dit trois fois et initiale « A » isolée au-dessus d'« Antoine Noel » (histoire-1440, `src/pages/histoire.astro:38`).
- **F3-3 · Numéros décoratifs 01 à 04** dans « Ce qu'on tient » (liste de faits sans ordre ; histoire-1440).
- **F3-4 · Horaires mobile** : « 21 h / 30 » coupé sur 2 lignes pour les 5 jours de service (resa-390), aucun U+00A0 dans les horaires (0 insécable dans le texte de l'accueil) ; mettre « 14 h 30 » et « 21 h 30 » avec insécables ou midi / soir sur deux lignes.
- **F3-5 · Lien-logo d'en-tête** sans retour au survol (passe 1 : `noHoverChange`), non revu depuis.
- **F3-6 · Libellé du bouton « Réserver sur Zenchef »** : il pointe vers `https://www.chezrouge.be` (`site.ts:53`, page du client qui porte le widget Zenchef), pas vers une adresse Zenchef ; hypothèse : le dossier ne donne pas d'URL de réservation directe, donc le lien est le seul prouvé ; libellé à nuancer (« Réserver en ligne ») ou à signaler.

## Ce qui est bien (à ne pas casser)
1. Les neuf corrections textuelles et structurelles de REVISION-1 tiennent sur le dist (titres, metas, un seul `contentinfo`, accueil sans doublon) sans casser le ton ni le cahier.
2. Accessibilité propre : 0 violation axe sur 12 cas à 3 positions de défilement, focus visible, menu mobile avec piège de focus correct et retour de focus sur Escape, reduced-motion sans aucun texte masqué (0 nœud à opacité < 0,5 sur 3 pages) et loader caché.
3. Données exactes et sobres : prix, horaires, adresse, téléphone, e-mail, presse (Le Vif 4 sur 5, Moustique, Gault&Millau) conformes au dossier, formulaire annoncé comme démonstration, LCP mobile 1,67 s et CLS 0.

## Non vérifié
Contraste canvas nœud par nœud (axe : seulement des « à vérifier » `color-contrast`, aucun échec ; contraste de F3-1 repris de la passe 1). Carte et réservation à 768 et 1024 px. Test réel du formulaire jusqu'à Zenchef.
