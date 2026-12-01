# Revue portfolio · Chez Rouge · passe 3
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : un cahier d'écolier quadrillé (kraft, mono, tampon rouge, annotations manuscrites) où chaque page est une page du cahier et la carte se lit comme un menu du jour écrit à la main.

Base de la revue : `QA-revue3.md` absent ; `.shots-chez-rouge-portfolio-revue3/summary.json` n'a que l'accueil (carte et 404 en `shootFailed`, Chromium fermé). dist (02:52:49) postérieur à `src/` (`find -newer` vide), captures d'accueil (02:52:55) postérieures au dist : réutilisées. Le reste est mesuré par scripts maison sur le dist actuel (serveur propre port 4911, PID noté puis tué), 6 pages dont `404.html` réel : axe-core de node_modules complet à 3 positions de défilement x 1440 et 390 px tactile, console, requêtes, HTTP, débordement, cibles, balises ; viewport de mise en page tactile à 360, 390 et 412 px avant et après défilement ; débordement et `scrollX` à 768, 1024, 1440 et 1920 px ; loader, LCP, CLS en 2 passes ; reduced-motion ; menu mobile au clavier ; 1 planche d'accueil, 1 planche de captures du shoot et 3 captures ciblées lues. Build non relancé (dist régénéré par la révision, `src/` n'a pas changé depuis).

## Vérification des corrections annoncées (REVISION-2)
| Id | Annonce | Constat | Statut |
|---|---|---|---|
| F1-1 | loader : `is-loaded` bureau 1 452 / 1 450 ms ; mobile CPU x4 + 4G 4 214 / 4 175 ms ; cible 1,8 s tenue au bureau seulement | mesuré : bureau **1 416 / 1 410 ms** (2 passes, LCP 60 ms, CLS 0) ; mobile CPU x4 + 4G **4 040 / 4 042 ms** (LCP 1 656 / 1 660 ms, CLS 0). Code conforme : `loader.ts:42-45` (facteur 0,3, `shown.v = 100` dès `elapsed >= MIN`), sortie 0,1 + 0,15 + 0,5 s dans `motion/setup.ts`. Le chiffre annoncé est exact (écart < 175 ms) | OK au bureau ; mobile lent voir F2-1 |
| F2-1 | `html { overflow-x: clip }` : `histoire/` à 390 px tactile 390/390/390 | mesuré `innerWidth/visualViewport/scrollWidth` : **identiques** sur 6 pages x 360, 390, 412 px, avant et après défilement par 300 px ; `scrollTo(300,0)` donne `scrollX` 0 sur 6 pages x 768, 1024, 1440, 1920 px. Le polaroïd du dessin n'est pas rogné après reveal (capture `histoire-390-polaroid` : tout le cadre visible, légende « 7 rue Saint-Jean ») | OK |

Corrections de REVISION-1 revérifiées sur le dist : titres et metas inchangés (`Chez Rouge | Bistrot de quartier à Namur`, `La carte | Chez Rouge`, `La maison | …`), 0 occurrence de « brigade », « chez Chez », « par e-mail », « Bistronomie », « produits locaux », 0 tiret cadratin ou demi-cadratin, 1 `<footer>` par page.

## Scores /10
- Design 7 : identité cohérente (cahier, tampon, polaroïds, annotations manuscrites, menu du moment tracé à la main, planche d'accueil) ; la carte reste en colonne étroite à 1440 (F3-0) et la fiche chef a un détail faible (F3-2).
- Usabilité 7 : 1 h1 par page, menu mobile au clavier propre (Tab : Accueil, La carte, La maison, Presse, Réserver, puis la page ; Escape ramène le focus sur le bouton, `aria-expanded=false`), 0 cible < 24 px, 0 débordement sur 6 pages x 7 largeurs ; loader de 1,4 s au bureau.
- Créativité 7 : tampon daté du prochain midi (« MARDI 1 DÉCEMBRE, MIDI »), filet pointillé, marque-page, trois lignes manuscrites qui se tracent ; proche du gabarit « cahier » mais habité par les plats du client.
- Contenu 8 : 0 fait faux, 0 invention non marquée (tampon « H!P of the Year 2027 » écrit ainsi dans `dossier.md`, exemples du menu du moment marqués d'une astérisque « exemple »), presse sourcée, formulaire annoncé comme démonstration ; passe 2 inchangée, `src/` non modifié sur le texte.
- Technique 9 : 0 erreur console, 0 requête échouée, 0 HTTP >= 400, 0 violation axe (12 cas x 3 positions), CLS 0, LCP mobile lent 1,66 s, JSON-LD présent sur 6 pages sur 6, `lang="fr"`, reduced-motion sans aucun texte masqué (0 nœud à opacité < 0,5 sur 3 pages) et loader caché.

## Findings (triés par gravité)
Aucun F0 ni F1 : 0 erreur console, 0 requête échouée, 0 lien mort (6 pages en 200 ; liens externes conformes à `donnees.json`, passe 2), mention « Maquette KYW, certaines données sont illustratives » + 1 logo `.kyw-footer__logo` + `noindex, nofollow` (conforme au prompt § 3.3) sur les 6 pages x 2 largeurs.

### F2 mineur
- **F2-1 · Loader encore long en mobile lent simulé** : `is-loaded` à 4,04 s sous CPU x4 + 4G lente (2 passes à ± 2 ms), mais l'événement `load` n'arrive qu'à 2,75 s (réseau et exécution JS) ; le loader ajoute environ 1,3 s après `load` (MAX 1,0 s + sortie 0,67 s). Hors du périmètre de la cible 1,8 s (bureau), le contenu est lisible dès ~1,7 s (LCP 1,66 s) mais le rideau couvre l'en-tête jusqu'à 4,0 s. Non bloquant. Correction possible : ne jouer le loader qu'à la première visite de la session (`sessionStorage`, try/catch) ou ramener `MAX` à 0,6 s.

### F3 finition (non traitées, hors périmètre de REVISION-2, constat sur le dist actuel)
- **F3-0 · Colonne de carte étroite au bureau** : lignes de la carte dans ~330 px à 1440, moitié droite vide hors annotations (planche de passe 2 `carte-1440`, `QA` carte absent cette passe).
- **F3-1 · Contraste de `.ligne__annot`** : `src/styles/base.css:165` garde `color: var(--c-mine)` avec `opacity: 0.85` (4,26:1 mesuré en passe 1) ; foncer vers ~#5f5a52 et retirer l'opacité.
- **F3-2 · Fiche chef** : titre « Aux fourneaux » + initiale « A » isolée au-dessus d'« Antoine Noel » (`src/pages/histoire.astro:33` et `:38`).
- **F3-3 · Numéros décoratifs 01 à 04** dans « Ce qu'on tient » (`src/pages/histoire.astro:55`, `padStart`), liste de faits sans ordre.
- **F3-4 · Horaires** : aucun U+00A0 dans le texte du dist (0 sur les 6 pages) ; à 390 px le pied de l'accueil tient sur une ligne par jour, mais la page réservation (« 21 h / 30 » coupé en passe 2) n'a pas été revue à 390 px cette passe : mettre « 14 h 30 » et « 21 h 30 » avec insécables.
- **F3-5 · Lien-logo d'en-tête** : `noHoverChange: 1` sur l'accueil (`summary.json`), le logo ne réagit pas au survol.
- **F3-6 · Libellé « Réserver sur Zenchef »** : le lien pointe vers `https://www.chezrouge.be` (`site.ts:53`) ; le dossier ne donne pas d'URL de réservation directe, libellé à nuancer (« Réserver en ligne »).

## Ce qui est bien (à ne pas casser)
1. Le loader tient au bureau (1,41 s, deux passes) sans perdre sa chorégraphie : l'étiquette « p. N » se pose puis le rideau monte, et le héros apparaît net (planche `d-01-hero`).
2. `overflow-x: clip` sur `html` règle le défaut tactile sans rogner le polaroïd (cadre entier visible à 390 px) ni créer de défilement latéral à 768 ou 1920 px.
3. Le menu du moment (trois lignes manuscrites tracées, tampon daté, prix en mono) est lisible une fois tracé à 390 px (capture `home-menu-390`) ; la capture intermédiaire du shoot (« jus de vian ») n'est que l'état du tracé en cours, pas un défaut.

## Non vérifié
Contraste nœud par nœud (axe : seulement des « à vérifier » `color-contrast`, aucun échec ; F3-1 repris de la passe 1). Carte et réservation capturées à 768 et 1024 px (seul le débordement est mesuré : 0). Page réservation à 390 px (F3-4). Test réel du formulaire jusqu'à Zenchef. Build non relancé.
