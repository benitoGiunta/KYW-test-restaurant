# Revue portfolio · La Piste Mettet (Diabolo Events) · passe 3
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site : un « programme officiel » de course automobile en néo-brutalisme (aplats rouge, jaune, brun, titres XXL, ombres dures), chaque table est une écurie et la carte se lit comme cinq virages ; identité inchangée depuis la passe 2.

Méthode : `dist/` (13:52) identique à `sites/…/dist`, postérieur à `src/` ; planches de `QA-revue3.md` (13:58 : accueil, carte, 404) lues. La « 404 » de la planche est la réponse brute de `serve.mjs` (page KYW générique) : sa violation axe `kyw-footer__note` 4,36:1 ne concerne pas le site, la vraie `/404.html` est mesurée à part (0 violation). Mesures maison sur mon port 4961 (serveur arrêté, PID 9641) : 6 pages (404.html réelle incluse) x 390/1024/1440 (axe-core complet à scroll 0 et 15 %, console, requêtes, débordement, h1, lang, noindex, mention, logo) ; CLS avec `sources` en 3 régimes (sans limitation, CPU x4, CPU x4 + 4G lente) x accueil / réservation / carte x 1440 / 390, 2 passes ; liens internes du `dist/` par script.

## Vérification des corrections de REVISION-2
| Point | Résultat | Preuve |
|---|---|---|
| F1-A méta réservation | corrigé | 0 « par téléphone » ; `description`, `og:description` et `twitter:description` : « …jusqu'au 7 février. Inscription en ligne sur le site de La Piste. » |
| F2-A CLS bureau (pastille) | corrigé pour la pastille, non pour le CLS sous 4G lente | pastille 312 x 31 stable (`previousRect` = `currentRect`) ; sans limitation et CPU x4 : accueil 1440 = 0,025, réservation 1440 = 0,029, mobile 0 (< 0,05, chiffres annoncés confirmés). Sous CPU x4 + 4G lente : voir F2-C |
| F2-B contraste scène | corrigé | opacité des 5 lignes = 0,6 ; axe complet 390/1024/1440, scroll 0 et 15 % : 0 `color-contrast` |
| F3-1 espace avant « : » | corrigé | `Raclette\xa0: à table` dans `dist/…/index.html` |

## Scores /10
- Design 8 : aucune régression visible sur les planches (héros, scène brune, carte en virages, pied KYW clair) ; mobile 390 pensé (pile de cartes, tableau d'horaires en aplats).
- Usabilité 8 : 0 débordement sur 18 cas, un seul `h1` par page, menu et formulaires inchangés.
- Créativité 8 : concept de course tenu de bout en bout.
- Contenu 8 : méta réservation désormais conforme au dossier ; reste des répétitions d'horaires (F3-2).
- Technique 7 : 0 erreur console, 0 requête en échec, 135 liens internes sur 135 vivants, axe 0 violation sur 18 cas, mais CLS 0,10 à 0,21 sous 4G lente (F2-C).

## Findings

### F0 / F1 : aucun

### F2 mineur
- **F2-C · CLS sous CPU x4 + 4G lente : bascule de police à ~1,4 s.** `font-display: swap` sur l'unique Archivo variable (`@font-face`, 90 Ko, déjà préchargée) : quand la police arrive, `hero__grille` change de hauteur (1440 : 531 vers 500 px ; 390 : 664 vers 636 px), les spans du loader et le `marquee` (34 vers 50 px) aussi. Mesure, 2 passes identiques : accueil 1440 = 0,208 (dont 0,183 à t = 1414 ms), accueil 390 = 0,097 ; réservation 1440 = 0,029, carte 1440 = 0,008. Sans 4G lente : 0,025 (1440) et 0. Les mêmes conditions donnaient 0,062 bureau et 0 mobile en passe 2 : la mesure bouge d'une passe à l'autre selon l'instant d'arrivée de la police, donc le correctif de la pastille est bon mais l'écart de fond demeure. Correction : fallback à métriques alignées (`@font-face` local « Archivo Fallback » avec `size-adjust`, `ascent-override`, `descent-override` calés sur Archivo, utilisé en 2e famille), ou `font-display: optional` avec la police préchargée ; vérifier ensuite par `PerformanceObserver('layout-shift')` sous CDP CPU x4 + 4G.

### F3 finitions (restes non traités, déjà notés en passe 2)
- **F3-2** : « Du jeudi au dimanche dès 18 h » 3 fois sur l'accueil (le WARN de `audit.mjs` la voit sur 5 pages) ; « dès 18h00 » 8 fois contre « dès 18 h » ; apostrophes droites (« Aujourd'hui » x 10 sur accueil et réservation, « L'histoire ») ; « Soirée d'ouverture le jeudi 19 novembre 2026 » en dur sur l'accueil, date passée au 18/12/2026.
- **F3-3** : tuiles fournisseurs en aplats jaunes à une lettre, sans information visuelle.

## Vérifications sans écart
- Obligations sur les 6 pages du `dist/` : un `h1`, `lang="fr"`, `noindex`, mention « Maquette KYW, certaines données sont illustratives », un seul logo `kyw-footer__logo`, 0 tiret cadratin.
- Liens externes : lapiste-bistro.be, Instagram, Google Maps, kyngroup.be seulement (URL du dossier).
- Faux positifs écartés : « pas de robots.txt / sitemap » de l'audit (présents dans `dist/…/` : `robots.txt`, `sitemap-index.xml`) ; 7 WARN de phrase répétée = F3-2.
- Non rejoué : progression d'allumage pas à pas de la scène épinglée (déjà signalé en passe 2) ; aucune capture nouvelle de la scène, mais 0 violation axe aux deux positions testées.

## Ce qui est bien (à ne pas casser)
1. Pastille d'en-tête à largeur fixe (`min-width: 24em`) : ne pas la rendre fluide.
2. Titres XXL dans leurs boîtes à toutes les largeurs (`display--demi`, `display--long`).
3. Contenu fidèle au dossier, mentions « illustratif » honnêtes, LCP mobile ~0,9 s, 0 erreur console.
