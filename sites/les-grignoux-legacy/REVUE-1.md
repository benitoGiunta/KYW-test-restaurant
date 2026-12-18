# Revue legacy · Brasserie Sauvenière (Les Grignoux, Liège) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (avant DESIGN.md) : une carte de brasserie lisible comme un menu imprimé (fond crème, titres en Yeseva One brun, filets et cadres doubles, prix en chiffres bordeaux), centrée sur le cinéma voisin, la carte et la bière maison ; honnête mais sage.

Sources relues : QA-revue1.md, planches home/carte, captures p-pratique et p-autres-brasseries (shoots ciblés de cette passe, port 4561, serveur arrêté), 404 réelle (`/404.html`), menu mobile ouvert (390 px), contrôle à 320 px, texte extrait du `dist/` confronté à `donnees.json`, `dossier.md` et au PDF de la carte (`site-actuel/250602_brasserie-sauv_carte_web.txt`). Hypothèses : variante legacy = rendu sobre et conservateur attendu ; `noindex` simple conforme au prompt.

## Scores /10
- Design 6,5 : hiérarchie nette et cohérente (hero `d-01-hero`, section bière `d-04-scroll`), mais palette crème/brun/rouge très attendue et deux photos seulement.
- Usabilité 8 : horaires avec jour courant surligné, ancres de la carte, menu mobile fonctionnel (9 liens), 0 erreur console, 0 requête en échec, 0 débordement à 320 et 390 px.
- Créativité 5,5 : cadres doubles « ticket » et chiffres de prix soignés, mais mise en page standard ; assumé pour une variante legacy.
- Contenu 8 : texte propre à ce lieu (boulet, brailleux, CinéMiam, Grignoux dorée), tous les prix de la carte conformes à `donnees.json`, photos d'ambiance légendées comme telles ; un écart de procédure (F2-1).
- Technique 8 : build OK, LCP mobile 760 à 890 ms, CLS ≤ 0,005, 60 fps, axe 0 violation sur les 4 pages réelles, `lang="fr"`, un `h1` par page, favicon, 404 designée, poids max ~470 Ko.

## Findings
- **F2-1 · T-invente (procédure) · `src/pages/pratique.astro:26`** : « Réservation : Il n'y en a pas. Appelez-nous au +32 4 222 27 78 pour toute question. » Le dossier dit seulement « Pas de réservation » ; inviter à appeler est une procédure non prouvée (leçon commune 19). Preuve : `dossier.md` § Pratique. Correction : « Il n'y en a pas : le service se fait au comptoir. » et garder le téléphone dans le bloc contact.
- **F2-2 · Bloc vide · `src/data/site.ts:34` (Ciné P'tit Dej, `logo: null`)** : un aplat beige de 160×60 px s'affiche à la place du logo sur `/autres-brasseries/` (desktop `p-autres-brasseries/d-03-scroll`, mobile `m-02-scroll` : rectangle beige plein sans contenu). Correction : ne rien rendre quand `logo` est null (comme pour les deux autres, sans cadre) ou mettre un pictogramme réel.
- **F2-3 · SEO · `src/layouts/*.astro:14` (JSON-LD)** : `Restaurant` avec adresse mais sans horaires (`openingHoursSpecification`), alors que le tableau est affiché ; en plus, `og:image` absent sur les 4 pages (WARN d'audit). Correction : ajouter les 7 jours (bar) au JSON-LD et un `og:image` (salle 1200×675, déjà dans `public/photos`).
- **F2-4 · Accessibilité des liens · `src/pages/autres-brasseries.astro:21`** : trois liens identiques « Page sur grignoux.be » hors contexte (liste de liens ambiguë pour lecteur d'écran) ; cible 150×17 px. Correction : « Page du Café Le Parc sur grignoux.be » (ou `aria-label`) et un padding vertical pour atteindre 24 px.
- **F3-1 · Cibles tactiles < 24 px** : liens de crédits photo (152×24, 108×24, 211×17 sur accueil), lien de marque mobile 214×20, liens du corps « grignoux.be » 84×17 (`p-pratique`). Correction : `padding-block` sur les liens isolés (crédits, marque).
- **F3-2 · Typographie** : retours à la ligne dans une heure (carte, « de 18 / h 00 à la fermeture » visible sur `les-grignoux-item/d-01-hero`) et dans le téléphone de Café Le Parc (« +32 4 343 / 05 06 », `p-autres-brasseries/d-01-hero`). Correction : espaces insécables (U+00A0 ou U+202F) dans « 18 h 00 » et dans les numéros. Les horaires « 12 h 00 à 21 h 00 » sont aussi lourds : « 12 h à 21 h » suffit.
- **F3-3 · Incohérence de prix** : « 15 € » (formule) à côté de « 16,00 € » (carte) dans « Pour se repérer » (`d-01-hero`). Correction : afficher « 15,00 € » ou aligner tous les prix entiers.
- **F3-4 · Chiffres décoratifs 1, 2, 3** sur « Le service » (`p-pratique/d-01-hero`) : trois points qui ne forment pas une suite d'étapes obligées ; et « Le service se fait au comptoir » est répété 3 fois sur le site (accueil, carte-info, mode d'emploi). Correction : retirer la numérotation (liste simple) et dédupliquer.
- **F3-5 · Photo hero plein écran limitée à 1200 px** (`srcset` 800/1200) étirée à 1440 px CSS : léger flou sur écran large. Correction : ajouter une variante 1600 (la source fait 1200 px : sinon limiter la largeur du cadre à 1200).
- **F3-6 · Jours fériés absents** du tableau d'horaires alors que `donnees.json` (`horaires_note`) les donne (bar 12 h–23 h, cuisine 12 h–21 h). Correction : une ligne sous le tableau.
- **F3-7 · Menu mobile** (`p-menu-mobile.png`) : le panneau ouvert masque le nom de la brasserie et ne garde que « Fermer » ; fonctionnel mais sec. Correction facultative : laisser la marque visible.

Écartés après vérification (faux positifs documentés) : axe `color-contrast` ×2 et « survol sans changement » sur la « 404 » du QA = réponse brute de `serve.mjs` ; la vraie 404 (`/404.html`) est designée, avec `h1`, `title`, `lang`, mention, logo et `noindex` (leçon commune 15). `keyboard.stuck: true` sur `/autres-brasseries/` : faux positif (3 liens de même libellé) ; un balayage Tab de 22 arrêts progresse normalement jusqu'au pied de page. Sloplint (`--genre editorial --render`, 26 FAIL / 27 REFLEX) : rendu depuis `file://`, polices et images de `/les-grignoux/legacy/` introuvables (« fonts or stylesheets did not load », « 320 px scrollWidth 728 ») ; contre-vérifié en HTTP : `scrollWidth` 320 à 320 px sur les 4 pages, `overflow-x: clip` sur `html` et `body`, `:focus-visible` présent. Non retenu. Auto-notation `self`.

Contrôles qui passent : noms, adresse, téléphone, e-mail, horaires bar/cuisine, prix de tous les plats vérifiés sur la carte, texte de CinéMiam, de la suggestion du chef et de la saison (« du 1er avril au 31 décembre ») conformes aux données ; « Caméo », « brailleux », « 1 h à l'avance » et « 14 h 15 / 18 h » trouvés dans les sources (site actuel, PDF) ; mention « Maquette KYW, certaines données sont illustratives », logo KYW et `noindex` sur les 5 pages ; images d'ambiance étiquetées « pas la brasserie » / « pas un gâteau de la maison » avec licence ; vouvoiement, 0 tiret cadratin repéré ; liens internes avec le bon préfixe.

## Ce qui est bien (à ne pas casser)
1. Honnêteté des données : photos d'ambiance et autres établissements explicitement signalés, avis et réseaux absents plutôt qu'inventés.
2. « Pour se repérer » et le tableau d'horaires avec le jour courant surligné : l'essentiel (prix, heures) est lisible dès l'accueil.
3. Technique propre : 0 erreur, CLS quasi nul, LCP < 1 s sous CPU ×4 + 4G, polices locales, 404 sur mesure.

Verdict : 0 F0, 0 F1, 4 F2, 7 F3. Non publiable en l'état à cause de F2-1 (invention de procédure) et F2-2 (bloc vide visible) ; reste correctible en une passe courte.
