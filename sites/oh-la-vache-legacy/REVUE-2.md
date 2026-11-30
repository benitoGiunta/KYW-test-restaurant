# Revue legacy · Oh la Vache ! · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : inchangée depuis la passe 1, une page unique crème et brun qui ouvre sur la façade et l'enseigne vache, puis horaires, carte à onglets, photos de plats et un seul appel à l'action, le téléphone.

Preuves : `QA-revue2.md` et ses planches (dist 17:02:57, captures 17:03, postérieures au dist ; `find -newer` sur `src/` et `public/` vide, donc réutilisées). Mesures complémentaires du relecteur sur son propre port (4958) : 2 pages (accueil, `404.html` réelle) × 360/390/768/1024/1440 px, axe-core complet de `node_modules` après défilement par 300 px et 2,5 s de repos, console, requêtes, débordement, cibles, balises, présence de chaque correction ; cadre de la photo d'entrecôte à 6 largeurs ; CLS/LCP mobile CDP (CPU x4, 1,6 Mbit/s, 150 ms) en 2 passes ; survols ; texte du `dist` confronté à `dossier.md`/`donnees.json`. Journaux : `.logs/olv-relecteur2-mesure.log`, `.logs/olv-relecteur2-cible.log` ; captures `.shots-oh-la-vache-legacy-revue2/rev/`. `sloplint` non relancé (la révision en donne 2 FAIL + 1 REFLEX à l'accueil, voir F3-5) : l'AI slop reste une auto-notation `self`.

## Vérification des 8 corrections annoncées par REVISION-1
| id | verdict | preuve |
|---|---|---|
| F1-1 e-mail société | confirmé | `mailto` : 0 et `hotmail`/`sprl-lacroix` : 0 dans le HTML de l'accueil et de la 404 aux 5 largeurs ; `donnees.json` `email: null` respecté ; le CTA reste le téléphone (`tel:+32494294472`, 6 occurrences) |
| F2-1 ancres 404 | confirmé | `404.html` : 4 liens d'en-tête (et 4 du menu mobile) vers `/oh-la-vache/legacy/#horaires` etc. ; la cible existe sur l'accueil (`#horaires`, `#carte`, `#photos`, `#reserver`) |
| F2-2 SEO | confirmé | accueil : canonical, `og:image` 1200x630 (fichier `og.webp` vérifié par PIL : 1200 x 630, 90 Ko, façade avec enseigne, bien cadrée), `twitter:image`, 1 JSON-LD `Restaurant` valide (nom, téléphone, adresse Chaussée de Marche 581, 5101, `geo` identique à `donnees.json`, 7 `openingHoursSpecification` identiques aux horaires, `sameAs` Facebook et Instagram du dossier). Réserves en F3-6 et F3-7 |
| F2-3 horaires | confirmé | « Horaires à confirmer avec le restaurant. » sous le tableau (`horaires-1440.png`), valeurs inchangées, mise en page propre (conteneur `split__sched`, 678 px de large) |
| F2-4 emploi | confirmé | « personne de salle » / « cherchons » : 0 ; « Accès : voiture conseillée, pas de bus ni de train à proximité (d'après le site actuel du restaurant). » est étayé par `dossier.md:28` et `site-actuel/page.html:423` |
| F2-5 pied unique | confirmé | axe complet : 0 violation (accueil et 404, 5 largeurs), dont plus de `landmark-no-duplicate-contentinfo` ; 1 seul `<footer>`, 1 `.kyw-footer__logo` par page |
| F2-6 en-tête opaque | confirmé | fond `oklch(0.976 0.007 82)` sans alpha, `backdrop-filter: none` à 390 et 1440 px ; `nav-390.png` : plus aucun texte visible à travers la barre |
| F2-7 bande sous l'entrecôte | confirmé | `.photo` = `img` (même boîte) à 320, 360, 390, 412, 768 et 1440 px (par ex. 358 x 477 à 390 px, rapport natif 1000 x 1333) ; écart image-légende 8 px (`hang-390.png`) |

## Résultats de mesure (accueil et `404.html`, 360 à 1440 px)
Build OK (QA-build, exit 0). 0 erreur console, 0 requête en échec. 0 débordement (scrollWidth = fenêtre, 0 élément à droite de la fenêtre). 0 cible < 24 px. axe : 0 violation sur les 10 cas ; « contrast needs review » : 2 à 360/390 px, 7 à 768 et plus, sur l'accueil seulement (non tranchés par axe, non reproduits comme défaut sur les captures). 1 h1 par page, `lang="fr"`, `noindex` (1 par page), mention « Maquette KYW, certaines données sont illustratives » et logo KYW présents. Liens : téléphone, Facebook `restoohlavache`, Instagram `resto_oh_la_vache` conformes au dossier ; ancres internes toutes résolues. Texte : pas de tiret cadratin, vouvoiement, ponctuation française avec insécable (« 0494 29 44 72 », « € »), `&nbsp;` avant « ! » ; « Carte d'octobre 2024 », « un seul paiement par table », « doggy bag 0,90 € », « 1,3 kg », « Angus », « charolaise », « treize gin'to » sont tous dans `dossier.md`/`donnees.json`.
Faux positifs QA à ne pas corriger : la « violation color-contrast serious » de la 404 est la réponse brute de `serve.mjs` (sur `404.html` : 0 violation, 1 h1) ; « pas de robots.txt / sitemap » (présents dans `dist`, `sitemap-index.xml` servi).

## Scores /10
- Design 7 : inchangé, hero façade + enseigne pleine largeur, serif lisible, en-tête désormais net ; palette toujours proche du défaut crème-brun.
- Usabilité 8 : en-tête opaque, ancres de la 404 fonctionnelles, 0 cible < 24 px, menu mobile et tél. cliquable cohérents.
- Créativité 5,5 : une seule idée (la photo d'enseigne) ; gabarit propre mais attendu.
- Contenu 8 : 0 fait faux, 0 invention (l'e-mail de société et l'offre d'emploi ont disparu), horaires signalés « à confirmer ».
- Technique 8 : 0 violation axe, 0 erreur console, JSON-LD/OG/canonical posés ; LCP mobile 2,0 à 2,1 s ; CLS 0,0509 (2 passes) à la limite.

## Findings

### F0 / F1 / F2
Aucun.

### F3 finitions (aucune ne bloque la publication ; F3-1 à F3-5 de la passe 1 étaient hors liste de révision)
- **F3-1 · Titre du hero encore cassé à 1440 px** : `d-01-hero.png` montre « Grill d'Erpent, / ouvert / 7 jours sur 7 » avec « ouvert » seul. Le `<span class="nb">` n'a réglé que le groupe « 7 jours sur 7 ». Correction : `text-wrap: balance` sur le `h1` ou largeur de colonne plus grande.
- **F3-2 · Survol** : le logo « Oh la Vache ! » (`.nav a:first-child`) ne change toujours pas au survol (mesure `getComputedStyle` avant/après) ; nav, téléphone et boutons réagissent désormais. Correction : soulignement ou couleur.
- **F3-3 · CLS mobile 0,0509** (2 passes, seuil 0,05) : décalage unique de `.actions` / `p.lead` / `section.section` dans le hero au chargement (sources `layout-shift`), probablement le swap de la police Hanken Grotesk (Google Fonts, `display=swap`). Correction : précharger la police ou `size-adjust` sur le repli.
- **F3-4 · Poids** : `photos/terrasse-canapes.webp` 308 Ko (> 300 Ko) ; `audit.mjs` signale encore une police TTF (`ieVq2YZ…ttf`). Correction : recompresser (qualité 78) et livrer en woff2.
- **F3-5 · sloplint (rapporté par la révision, non relancé)** : FAIL « no overflow-x: clip on html and body » (`Base.astro`) et « Salle sous tente » sous une image ; sans effet mesuré (scrollWidth = fenêtre partout), à traiter si la règle est exigée.
- **F3-6 · 404 : canonical et `og:url` vers `/oh-la-vache/legacy/404/`**, adresse qui n'existe pas (la page est `404.html`), et `og:image` sur une page d'erreur. Correction : ne pas poser canonical/`og:url` sur la 404 (prop `schema`-like `erreur`), ou pointer vers l'accueil.
- **F3-7 · `og:image` en WebP** : les aperçus de certains réseaux et messageries n'affichent pas le WebP ; fournir `og.jpg` 1200 x 630. Le JSON-LD donne par ailleurs des horaires sans réserve alors que la page dit « à confirmer » : sans conséquence tant que la maquette est `noindex`.
- **F3-8 · Colonne gauche vide à 1440 px dans « Horaires et adresse »** (≈ 250 px sous le téléphone, `horaires-1440.png`) et titre « Cette page n'existe pas » collé à son sous-titre sur la 404 (`404-1440-top.png`). Correction : marge sous le h1 de la 404 ; rien d'obligatoire pour l'horaire.

## Critères de publication
Build OK, 0 erreur console, 0 requête en échec, 0 lien mort, 0 fait faux, 0 invention non marquée, 0 débordement (360 à 1440 px), 0 violation axe, mention + logo KYW + noindex présents sur l'accueil et la 404 : tous remplis. Aucun F0, F1, F2.

## Ce qui est bien (à ne pas casser)
1. La carte : 231 lignes, noms et prix identiques à `donnees.json`, onglets accessibles, aucune invention ; les mentions de carte (paiement, doggy bag) viennent du dossier.
2. Le hero sur la photo de façade avec l'enseigne (LCP mobile ≈ 2,0 s) et l'`og.webp` recadré sur cette même photo.
3. Le contact sobre autour du seul téléphone, sans adresse de société ni offre d'emploi, et le pied KYW unique (`contentinfo` seul).
