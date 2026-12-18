# Revue legacy · Brasserie 126 · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une page nuit marine et rose, sobre, qui répond en questions (« Que mange-t-on ici ? », « Y a-t-il une terrasse ? », « Quand venir, et comment réserver ? ») autour d'une unique photo en duotone ; le fond est juste, mais la matière est mince.

Méthode : build et captures du QA (dist 08:38, captures 08:41, `src/` non modifié depuis : réutilisés) ; planches home et 404 lues ; captures d'écran d-01, d-02, d-04, d-06 ouvertes ; texte du `src/` confronté à `donnees.json`, `dossier.md` et `site-actuel/page.html` ; script maison (axe-core complet de node_modules, console, requêtes, débordement, cibles, balises) sur 3 pages x 1440, 390 et 360 px ; menu mobile tactile, 14 Tab, reduced-motion, 3 horloges (`page.clock`). Serveur propre sur le port 4761 (PID 27436), arrêté par `kill`.

Scores /10
- Design 6 : hiérarchie nette, grande typographie Mona Sans en largeur 125 (d-01-hero), mais le bloc terrasse est un grand aplat vide (d-04-scroll) et la page est faite de lignes d'une phrase.
- Usabilité 8 : appel et horaires à portée, menu popover OK (4 liens de 48 px, se ferme au clic), skip link premier arrêt Tab, jour courant signalé ; 0 débordement à 1440, 390 et 360 px.
- Créativité 5 : le fil « question-réponse » donne une voix, mais palette et structure reprennent le site d'origine (nuit et rose) et la section « soirées » est un trio de colonnes égales.
- Contenu 5 : faits exacts (nom, adresse, téléphone, horaires, e-mail, Facebook, Maps vérifiés), mais quelques formules ne sont pas dans le dossier et la carte est vide (placeholder marqué).
- Technique 8 : 0 erreur console, 0 requête en échec, LCP 404 ms bureau et 720 ms mobile, CLS 0, page de 306 Ko ; manquent JSON-LD et canonical, et un axe modéré passe sous le QA.

## Findings

### F1 majeur
- **F1-1 T-invente · formules absentes du dossier, non marquées.** `src/data/site.ts:33` « Au bar, et les soirs d'événement » : aucun bar dans le dossier ni dans `page.html` (grep : 0). `site.ts:32` « À partager, en soirée comme au chalet » : « à partager » et « en soirée » ne sont pas sourcés (le dossier dit seulement « cocktails, tapas » au chalet). `site.ts:38` « Pour passer une belle soirée » : remplissage sans fait. `src/components/Cuisine.astro:8` « La carte bouge au fil des semaines » : le dossier donne des suggestions hebdomadaires, la carte est « inconnue » (et la ligne d'en dessous dit que la carte reste à fournir). Preuve : `dossier.md` § Identité et § Offre et carte. Correction : Tapas « Au chalet, au fond de la terrasse. », Cocktails « Au chalet, les soirs d'événement. » (à confirmer par la maison, marquer en illustratif si gardé), supprimer « Pour passer une belle soirée » (ou reprendre « Cocktails, tapas » seul), et écrire « Du gril d'abord. Des suggestions changent chaque semaine. ».

### F2 mineur
- **F2-1 Contradiction non signalée entre « non-stop » et horaires.** `src/components/NonStop.astro:9` affirme sans condition « Oui : la cuisine tourne non-stop de 14 h 30 à 18 h 00 » alors que le tableau annonce lundi fermé, dimanche 12 h 00 à 14 h 30 et que le dossier ne réconcilie pas les deux (hypothèse seulement dans `interactions.js` : badge « en cours » du mardi au samedi). Preuve : horloge dimanche 15 h → badge absent, texte inchangé. Correction : marquer l'information « à confirmer avec la maison » (placeholder ou note discrète) au lieu de l'asserter, ou ajouter la réserve « du mardi au samedi » seulement une fois confirmée.
- **F2-2 Activité de l'établissement non reflétée.** Dossier : faillite de la SRL GODELFRAY ouverte le 06/03/2026, « à confirmer auprès du client avant tout développement ». Le site parle au présent (« Réserver au 0478 60 75 05 », « Aujourd'hui », « la cuisine tourne ») ; seul le pied de page dit « certaines données sont illustratives ». RAPPORT.md:26 note l'alerte « avant diffusion ». Pas une correction de code : décision orchestrateur avant toute publication (voir verdict).
- **F2-3 axe `landmark-no-duplicate-contentinfo` (moderate)** sur accueil et `/privacy/` à 1440, 390 et 360 px : `.colophon` (`src/components/Colophon.astro:4`, `<footer>`) + `kyw-footer`. Le QA annonce « 0 violation » : ce défaut lui échappe. Correction : `<div class="colophon">` (garder le style), ou `role="presentation"`-free : simple `div`. `/404.html` : 0 violation.
- **F2-4 Bloc terrasse = grand aplat vide.** `d-04-scroll.png` : 748 x 560 px de bleu uni avec « Photo à fournir » en 14 px dans un cadre pointillé ; idem mobile (`m-03-scroll`, `m-04-scroll`, 358 x ~270 px). Marqué placeholder (conforme), mais le visiteur lit un défaut. Correction : bande plus basse (ratio 21 / 9 ou 3 / 1) avec libellé lisible « Photo de la terrasse à fournir », ou section texte seul tant que la photo manque.
- **F2-5 Méta et données structurées.** `grep` sur le `dist` : 0 `ld+json` (le § C du prompt exige JSON-LD `Restaurant` avec adresse et horaires), 0 `rel="canonical"`, pas d'`og:image` ni `twitter:card` (WARN de l'audit). Correction : JSON-LD `Restaurant` (nom, adresse, téléphone, `openingHoursSpecification` d'après `site.horaires`, `sameAs` Facebook), canonical, `og:image` (la photo d'origine convient).
- **F2-6 Photo d'accroche hors sujet du titre.** `d-01-hero.png` : le titre dit « Viandes grillées » et l'image montre une planche de charcuterie, de salade et de mozzarella (conforme au `sujet` de `photos/index.json`, seule photo du client). À 1440 px elle est affichée à 1312 px pour 851 px de large (x 1,54), douce mais acceptable. Correction : garder, mais ne pas la présenter comme illustration des grillades (titre ou alt neutre inchangé) ; limiter l'agrandissement (`max-width` à 851 px centrée, ou crop plus serré) si la composition le permet.

### F3 finition
- **F3-1** `/privacy/` : lien « Retour à l'accueil » de 127 x 22 px à 1440, 390 et 360 px (< 24 px) ; lui donner la classe `.link` (`src/pages/privacy.astro:16`).
- **F3-2** Ligne du jour : `padding-inline: var(--space-md)` (`src/styles/page.css:132`) décale « Vendredi » de 16 px et la colonne des heures de 2 px par rapport aux autres lignes (`d-06-scroll.png`) ; compenser par une marge négative ou une bordure interne.
- **F3-3** « STUDIO126 » et « KARAOKE126 » ne disent pas ce que c'est (le dossier non plus) : ajouter « à préciser avec la maison » en illustratif plutôt que laisser le visiteur deviner.
- **F3-4** Trio de colonnes égales (section soirées, `d-05`/`m-04`) : seule trace de gabarit « trois cartes ».
- **F3-5** Pied de la page `/privacy/` : « Photographie : site d'origine… » alors qu'aucune photo n'y figure (`Colophon` réutilisé tel quel).

## Écarts du QA écartés (ne pas corriger)
- Contraste 4,36 : 1 et « la page d'accueil » 128 x 20 sur la « 404 » : c'est la réponse brute de `serve.mjs`. Le vrai `404.html` (lang, title, h1, nav, pied KYW) : axe 0, cibles OK.
- WARN « no robots.txt / no sitemap » : `sitemap-index.xml` et `sitemap-0.xml` sont dans `dist/` (robots.txt absent, sans conséquence sur une maquette noindex). Polices TTF : servies par Google Fonts, hors de notre contrôle. « Phrase répétée 5 fois » : le tableau d'horaires.
- `skipLinkFirst: false` : faux positif, 1er Tab = « Aller au contenu » (3 px).
- `sloplint --render` lancé en `file://` : feuille de style non chargée (« fallback »), donc ses FAIL (focus-visible absent, slot hero à 0 px, `overflow-x: clip` absent) contredisent les mesures (focus 2 px mesuré, image 1312 x 486 rendue, `overflow-x: clip` présent dans `base.css:2`) ; auto-notation `self`, non retenue. Seule piste valable : F26 « Peut-on manger entre les deux services ? » finit sur un mot isolé à 375 px (cosmétique, couvert par F3 si souhaité).

## Contrôles passés
Build OK (QA) ; 0 erreur console ; 0 requête en échec ; 0 lien mort (liens : ancres, `tel:`, `mailto:`, Maps, Facebook, kyngroup.be, tous conformes à `donnees.json`) ; 0 débordement (390, 360, 1440) ; mention « Maquette KYW, certaines données sont illustratives », logo KYW unique et `noindex` sur les 3 pages ; `lang="fr"`, un seul `h1`, ordre des titres correct ; reduced-motion : 0 texte masqué ; faits exacts (téléphone, e-mail, adresse, horaires, Facebook, Maps) ; page `/privacy/` fidèle à `page.html` (statistiques anonymes, sans cookie publicitaire).

## Ce qui est bien (à ne pas casser)
1. Hero : photo en duotone nuit et titre en Mona Sans large, CTA rose « Réserver au 0478 60 75 05 » visible sans défiler (d-01-hero), cohérent bureau et mobile.
2. Tableau des horaires : jour courant signalé (testé : dimanche, lundi, mardi), heures en chasse fixe, « Fermé » lisible, bouton d'appel et adresse à côté.
3. Mobile : menu popover propre (4 liens de 48 px), CTA pleine largeur, titres en question qui tiennent à 360 px, aucun dépassement.
