# Revue legacy · Parfums d'Asie · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : one-page noir et vermillon, capitales ultra-fines, photo de vitrine en couleur puis salle en noir et blanc, 9 € de lunch en signature, carte de 116 plats en tiroirs ; la composition de la galerie est maintenant fermée.

Méthode : `dist/` (20:19) postérieur à tout `src/` et `public/` (`find -newer` vide) ; captures de l'agent captures (20:21 à 20:25) postérieures au dist, planche lue (`QA-revue2.md`). Serveur propre port 4793 (PID 6660, arrêté, vérifié). Deux scripts maison (axe-core complet de node_modules par page, console, requêtes, débordement, balises, 2 pages x 4 largeurs 390/768/1024/1440 ; boîtes de la galerie, colonnes des horaires, textes de plats, formulaire rempli, cibles < 24 px, 30 Tab, reduced-motion, LCP/CLS CDP CPU x4 + 4G en 2 passes) et 4 captures de fenêtre ciblées lues (`.shots-parfums-d-asie-legacy-revue2/r2/`). Plats cités (n° 22, 40, 62A, 09A) confrontés à `donnees.json` : noms et prix identiques.

Scores /10
- Design 7,5 : identité tenue (noir, vermillon, Sofia Sans Extra Condensed), la galerie se ferme enfin (3 portraits alignés + 1 paysage centré, `salle-fenetre-1440.png`, `salle-fenetre-1440b.png`) ; reste un site très sobre en listes à filets.
- Usabilité 8 : un CTA primaire, 30 arrêts de Tab cohérents, plus de lien « La carte » répété (2 restent, ceux de la navigation), le formulaire mène à une issue réelle (mailto pré-rempli) ; cible téléphone 91 x 22 px à 390 px.
- Créativité 6 : le contraste couleur/N&B et le prix signature portent l'idée ; rien de neuf ajouté.
- Contenu 8,5 : 0 fait faux, 0 invention, légendes de salle sans couleurs contredites, plats mis en avant tirés de la carte avec n° et prix exacts.
- Technique 9 : axe 0 violation (accueil et `/404.html`, 4 largeurs, y compris `landmark-no-duplicate-contentinfo` disparu), 0 erreur console, 0 requête en échec, scrollWidth = fenêtre partout, LCP mobile 1084 et 1088 ms, CLS 0 (CPU x4 + 4G, 2 passes), reduced-motion : 0 élément à opacité < 1.

Contrôles « PUBLIABLE » : build OK (dist présent, 404 réelle), 0 erreur console, 0 lien mort (liens internes = ancres résolues), 0 fait faux, 0 invention non marquée, 0 débordement, 0 violation axe, mention « Maquette KYW, certaines données sont illustratives » + 1 seul `.kyw-footer__logo` + `noindex` + `lang="fr"` + 1 `h1` + JSON-LD sur accueil et 404 aux 4 largeurs.

## Vérification des corrections annoncées (REVISION-1.md)
| id | verdict | preuve |
|---|---|---|
| F1-1 galerie | CONFIRMÉ | 1440 : figures `64,212 416x588`, `512,212`, `960,212`, photo 4 `400,832 640x514`, section 1466 px, plus de colonne vide ; 1024 : 3 portraits 277 px + photo 4 centrée `296,659 432x358`, section 1136 px ; 390 : pile propre 358 px de large |
| F2-1 mailto | CONFIRMÉ | formulaire rempli (nm, em, tel, aantal, datum, msg) : message « Votre messagerie s'ouvre avec la demande pré-remplie… Rien n'a été envoyé depuis cette page (maquette). Pour réserver tout de suite, appelez le 081 73 88 22. » ; `data-mailto` = parfums.dasie.namur@gmail.com (e-mail du dossier) |
| F2-2 placeholder/groupe | CONFIRMÉ avec réserve | placeholder tel « Pour vous rappeler », « Pour un groupe, appelez-nous. », plus de « 12 » dans le texte ; le `<select>` reste borné à 12 (F3-10) |
| F2-3 contentinfo | CONFIRMÉ | `footers` = 1 sur accueil et 404 à 4 largeurs, axe 0 violation |
| F2-4 légendes sans couleur | CONFIRMÉ | légendes : « banquettes sombres, plafond lumineux », « Tables dressées, vitrine et orchidée », « Comptoir-bar, étagères de verres » ; aucune couleur citée pour une photo N&B (la photo du hero, en couleur, garde son alt coloré, juste) |
| F2-5 alt = légende | CONFIRMÉ | 5 `img alt=""` à côté de leur `figcaption` |
| F2-6 plats à retenir | CONFIRMÉ | 4 lignes pleines : canard pékinois n° 40 15,00 €, bœuf teppan n° 62A 14,00 €, Ha kao n° 22 6,40 €, potage piquant aux scampis n° 09A 7,30 € (tous conformes à `donnees.json`) ; titre = lien « …, voir à la carte » ; 0 « Voir la carte » vide (`spec-1440.png`) |
| F2-7 horaires | CONFIRMÉ | x des jours unique (76 px à 1440 et 1024, 28 à 390) ; x des heures unique par largeur (338/576 à 1440, 257/415 à 1024) ; la ligne « aujourd'hui » ne décale plus (`horaires-1440.png`) |

## Findings (triés par gravité)

### F0 : aucun
### F1 : aucun
### F2 : aucun

### F3 finition (non traités par la révision, hors périmètre ciblé)
- **F3-1 · Apostrophes droites dans la carte** : 10 occurrences de `\p{L}'\p{L}` dans `#carte` (« Hors d'œuvres » visible dans l'ordre de Tab, « nid d'hirondelles »…) alors que le reste du site utilise « ’ » ; normaliser en U+2019 à l'affichage.
- **F3-2 · Plat 49a** : toujours « 49a. Canard à la sauce teppan » en un seul texte (numéro non séparé) ; `carte.json` : `n: "49A"`, `nom: "Canard à la sauce teppan"`.
- **F3-3 · Prix géant du panneau Midi** : « 9,00 € » en corps 200 avec virgule basse, déjà dit dans le hero (`d-02-scroll.png`) ; réduire l'interlettrage ou passer en texte courant.
- **F3-4 · Cible du téléphone du bloc contact** : 91 x 22 px à 390 px (seule cible < 24 px, mesurée) ; `padding-block: .4rem`.
- **F3-5 · Compteurs « n plats »** : alignement irrégulier des `summary .num` (non retouché) ; colonne fixe alignée à droite.
- **F3-6 · Tailles de la galerie à 1024 px** : portraits 277 x 425 puis 277 x 403 (hauteurs inégales d'environ 22 px à 1024) ; à 768 px chaque portrait fait 720 x 994 px (3 écrans de photos) ; limiter la largeur ou passer à 2 colonnes à 768.
- **F3-7 · sloplint FAIL 48** : `page.css:204` `.kyw-footer__note { color: #455258 }` hors jetons (correctif de contraste de la 404, utile : axe passe) ; le déclarer en variable. Faux positif WARN 28a (image lazy hors écran).
- **F3-8 · « Photographies : Parfums d'Asie. »** (`Pied.astro`) : préciser « site du restaurant » si le client n'est pas l'auteur de toutes les photos.
- **F3-9 · « Commander en ligne »** : `https://parfumsdasie.be`, identique au site d'origine ; le dossier cite aussi `parfumsdasie-namur.be` (« à confirmer ») ; lien non testé en réseau.
- **F3-10 · `<select>` de 1 à 12 personnes** : plafond non fourni par le dossier ; remplacer par un champ nombre libre ou garder, c'est une saisie, pas une règle annoncée.
- **F3-11 · Hero desktop** : ~140 px de noir sous le bloc texte à 1440 x 900 ; `min-height` du hero.

Faux positifs écartés : `skipLinkFirst: false` du QA (le premier arrêt est « Aller au contenu ») ; WARN sitemap/robots de l'audit (`sitemap-index.xml` et `sitemap-0.xml` présents dans dist) ; WARN « phrase répétée 6 fois » (une ligne d'horaires par jour) ; contraste 404 à 4,36 : 1 du QA (non reproduit sur `/404.html` réelle, axe 0 violation à 4 largeurs, couleur #455258 posée par la révision/construction) ; « 404 » de la planche = réponse brute de serve.mjs.

## Ce qui est bien (à ne pas casser)
1. Les données : 116 plats, horaires (mardi midi fermé sauf jour férié), adresse, téléphone, e-mail conformes ; aucune invention.
2. Le hero et la sobriété : un seul CTA rempli, 9 € en signature, LCP mobile ~1,08 s, CLS 0, reduced-motion sans contenu caché.
3. La galerie refermée et les horaires alignés avec la ligne « aujourd'hui » sans décalage ; menu `<dialog>` mobile et focus visibles sur les 30 arrêts relevés.
