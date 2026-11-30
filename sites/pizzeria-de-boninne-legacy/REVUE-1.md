# Revue legacy · La Dolce Vita (Boninne) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : one-page sombre, noir et ambre, au titre géant en fines capitales et à l'index de la carte (rubrique + prix « dès ») dans le hero, puis la carte complète en lignes à filet, l'histoire, les horaires et un formulaire ; une barre fixe de réservation par téléphone suit le visiteur.

Méthode : captures et audit du QA (`QA-revue1.md`, planche `home/planche.png`, `d-01-hero.png`, `m-*`) lus ; QA limité à l'accueil et à une « 404 » brute (réponse de serve.mjs, sans valeur) ; dist, QA et src de même date (checkout), donc réutilisés. Mesures propres sur mon port : axe-core complet (1440, 390, 320 px, accueil et vrai `404.html`), débordement, cibles, console/requêtes, images après défilement, CLS/LCP sous CDP (CPU x4, 200 ko/s, 2 passes), hero sur 8 fenêtres, formulaire, menu `popover`, reduced-motion, sloplint `--url --render`, 86 plats confrontés à `donnees.json` (86/86 exacts ; « Tagliata de boeuf » devient « bœuf », voulu).

Scores /10
- Design 6,5 : identité cohérente (noir, ambre, capitales fines, filets) et index de carte singulier, mais le titre de 158 px mange tout le premier écran et le logo d'en-tête est illisible (64 x 50 px).
- Usabilité 7 : carte lisible, appel et barre fixe efficaces, menu `popover` fonctionnel (4 liens à 48-52 px, se referme au clic) ; mais CTA du hero sous le pli et prix « dès 0,00 € » faux.
- Créativité 6 : l'index-prix du hero est une vraie idée ; le reste est une pile classique de sections, avec numéros 01/02/03 décoratifs.
- Contenu 6,5 : prix et noms exacts (86/86), rien d'inventé de chiffré ; un « dès 0,00 € », une ancienneté en dur, une phrase d'aide non sourcée, un texte client générique (« Notre passion »).
- Technique 7,5 : build OK, CLS 0, LCP mobile ~0,8 s (836 et 804 ms sous bridage), aucun débordement de page, 0 erreur console reproductible, axe : 1 violation moderate seulement.

## Findings
**F1-1 · Hero plus haut que l'écran, CTA sous le pli, dernière ligne du titre sous la barre fixe** · `src/styles/page.css:59` (`.hero h1 { max-width: 12ch; font-size: clamp(3.5rem, 11vw, 10.5rem); line-height: .95 }`).
Preuve : mesure à 1440 x 900, h1 de 137 à 889 px, boutons « Appeler » et « Voir la carte » à 1048 px ; à 1920 x 1080 ils sont à 1095 px ; à 1280 x 720 à 993 px ; sloplint `--url` : FAIL 44b (h1 passe le pli 1280 x 800, bas à 806 px), FAIL 44d (hero finit à 1159 px sous 1080), REFLEX 44c (1112 px sous 900). Capture `d-01-hero.png` : « DE BOIS » coupé par la barre « Réserver une table », sous-titre et CTA invisibles à l'ouverture.
Correction : borner le titre à la fenêtre (`font-size: clamp(3.5rem, min(11vw, 17svh), 10.5rem)` ou largeur de 16 à 18 ch pour tenir sur 3 lignes), viser h1 + phrase + deux boutons visibles à 1280 x 720, 1440 x 900 et 1920 x 1080 ; recontrôler la hauteur du hero (`min-height` svh).

**F1-2 · Prix de départ faux : « Enfants, suppléments et à-côtés — dès 0,00 € »** · `src/data/site.ts:49` (`Math.min` sur des plats dont l'un, « Accompagnements », n'a pas de prix) rendu par `src/components/Hero.astro:17`.
Preuve : `index.html`, index du hero et planche de captures ; `donnees.json` : 6 plats, 5 prix de 1,50 à 14 €, « Accompagnements » à prix vide. Un faux prix visible dès l'écran d'accueil (T-faux).
Correction : ignorer les prix vides/nuls dans le minimum (ici dès 1,50 €, ou « dès 10,00 € » sans l'emballage) ou ne pas afficher de « dès » pour cette rubrique ; recontrôler les 9 rubriques.

**F2-1 · Bouton « Envoyer le message » dépasse de 10 px à 320 px** · `src/styles/page.css:37` (`.btn { white-space: nowrap }`).
Preuve : `getBoundingClientRect` à 320 px : droite 330 px, largeur 274 px, fenêtre 320 px ; `scrollWidth` reste 320 (masqué par `overflow-x: clip`) ; sloplint 49a/49b signalent des libellés de liens PDF sur 2 à 3 lignes à 320 px.
Correction : `max-width: 100%` sur `.btn` et autoriser le retour à la ligne sous 26 rem.

**F2-2 · Pas de JSON-LD `Restaurant`** · `src/layouts/Base.astro`.
Preuve : `grep -c ld+json` = 0 sur `index.html` (le prompt § C exige adresse et horaires structurés ; défaut récurrent de la variante legacy).
Correction : JSON-LD `Restaurant` avec nom, adresse (Route d'Hannut 242, 5021 Boninne), téléphone 081 21 11 13, `openingHoursSpecification` mardi-samedi 12:00-14:00 et 18:00-22:00, aucune note ni avis.

**F2-3 · « Depuis 12 ans » en dur** · `src/data/site.ts:15`, `src/components/Histoire.astro:8`.
Preuve : titre « Depuis 12 ans, à Boninne » ; le dossier le tire du site d'origine sans date (règle commune : aucune ancienneté relative dans un gabarit). Le commentaire du code le reconnaît (« non datée »).
Correction : « À Boninne depuis plus de dix ans » ou neutre (« À Boninne »), à marquer illustratif si gardé.

**F2-4 · Numéros décoratifs 01 / 02 / 03 devant les trois valeurs** · section Histoire (`Histoire.astro`, valeurs « Four à bois traditionnel », « Ingrédients frais », « Recettes authentiques »).
Preuve : texte du dist, capture mobile `m-05-scroll.png` (« 01 FOUR À BOIS TRADITIONNEL ») ; motif AI-slop de la liste du prompt § C.
Correction : retirer les chiffres (les trois valeurs ne sont pas une séquence) ou les remplacer par un filet.

**F2-5 · Logo de l'en-tête illisible** · `Nav.astro`, `photos/05-logo.png` rendu à 64 x 50 px (659 x 517 d'origine).
Preuve : `d-01-hero.png` : le nom « La Dolce Vita » du logo est une tache à cette taille ; le nom n'apparaît nulle part ailleurs en en-tête (le lien est nommé par `aria-label`).
Correction : logo à 96 px de haut minimum ou nom en texte à côté du logo.

**F3-1 · Phrase d'aide non sourcée** · `src/components/Contact.astro:25`. « le plus rapide reste le téléphone » est une affirmation absente du dossier (règle sur les procédures déduites). Remplacer par « Appelez le 081 21 11 13 ou écrivez-nous ici ».

**F3-2 · Texte client générique et répété** · `Histoire.astro` : « Notre passion », et « cuisine généreuse » deux fois en trois phrases. Vient du site d'origine ; réduire à une occurrence et retirer « passion ». Le nom « Crée ta pizza » (tutoiement) est celui du client, le reste du site vouvoie : à signaler dans le rapport, pas à corriger.

**F3-3 · Méta incomplètes** · `Base.astro` : pas de `<link rel="canonical">` ni d'`og:image` (audit WARN 1 et 2). Le `noindex` est présent et voulu, donc faible enjeu ; ajouter une `og:image` (photo du four).

**F3-4 · Trois appels au téléphone simultanés au-dessus du pli** (nav « Réserver au 081 21 11 13 », bouton du hero, barre fixe) et horaires répétés cinq fois identiques (audit WARN 3) : regrouper « Mardi à samedi : 12 h 00 à 14 h 00 et 18 h 00 à 22 h 00 ».

**F3-5 · `landmark-no-duplicate-contentinfo` (moderate)** : deux `<footer>` (pied du site et `kyw-footer`) à 1440, 390, 320 px, accueil et 404. Défaut récurrent ; passer le pied du site en `<div role="presentation">` ou fusionner (attention au `region` induit).

## Non retenu (faux positifs du QA, vérifiés)
- « 404 histoire.webp / kyw-signature en mobile » et images cassées sur `m-05-scroll.png` : non reproduits (200 sur tous les fichiers, `naturalWidth` 1600 / 800 / 720 après défilement, 0 requête en échec sous CDP CPU x4 et 200 ko/s, 2 passes) ; probablement un serveur de capture instable.
- « 404 sur `/legacy/` en reduced » et « 404 : cible 128 x 20 » : réponse brute de serve.mjs ; le vrai `404.html` a lang, h1, title « Page introuvable, La Dolce Vita », noindex, mention et logo, 0 cible < 24 px, axe moderate seulement.
- Pas de robots.txt / sitemap : `sitemap-index.xml` et `sitemap-0.xml` existent dans dist ; page en noindex.
- `skipLinkFirst: false` : `keyboard.stops[0]` est « Aller au contenu ». 
- `color-contrast` « à vérifier » sur `#f-sujet` : couleur 0,92 sur fond 0,125 (oklch), flèche en dégradé, sans enjeu.
- Polices TTF : feuille Google Fonts (`display=optional`), CLS 0.

## Contrôles passés (pour mémoire)
Mention « Maquette KYW, certaines données sont illustratives », logo KYW (un seul), `noindex`, `lang="fr"`, un `h1`, 0 débordement de page à 1440/390/320, 0 cible < 24 px, 86/86 prix et noms exacts, horaires, adresse et téléphone conformes (`tel:081211113`), liens PDF 200, itinéraire et Facebook conformes au dossier, avis non affichés, photos marquées illustratives avec crédit CC BY-SA, formulaire honnête (« Rien n'a été envoyé : ce formulaire n'est pas encore relié »), reduced-motion sans texte masqué, menu mobile et focus visibles (12 arrêts, 0 invisible).

## Ce qui est bien (à ne pas casser à la révision)
1. L'index de carte du hero (rubrique + prix « dès » en lignes à filet) : la vraie signature du site, à conserver en corrigeant seulement le calcul et la hauteur.
2. La carte : 86 plats exacts, lisibles à 390 px, descriptions et mentions « nouveau » fidèles, rubriques ancrées.
3. Les performances et l'honnêteté du contenu : CLS 0, LCP mobile ~0,8 s, formulaire qui annonce qu'il n'envoie rien, photos et crédits marqués.

Bilan : 0 F0, 2 F1, 5 F2, 5 F3. Serveur arrêté (PID 29567). Mesures : `.logs/relsite-*.log`.
