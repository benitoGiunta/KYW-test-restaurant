# Revue legacy · Pizzeria Treviglio · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une carte-affiche sobre, fond lie-de-vin, encre parchemin et une pointe d'or, où l'accueil est l'index de la carte (6 chapitres, prix de départ) et la réservation reste collée en bas d'écran.

Méthode : QA-revue1.md et ses captures réutilisés (dist 20:23, captures 20:25, aucun src plus récent). Pages non couvertes par le QA (à propos, contact, vrai 404.html) capturées et mesurées à 1440 et 390 px par script maison (serveur propre sur le port 4871, PID 8579, arrêté). Texte du dist confronté à `donnees.json` et `dossier.md` ; 68 plats comparés (nom, prix, description) : 0 écart.

Scores /10
- Design 6,5 : cohérent (une teinte, un serif gothique allégé, filets), mais 3 photos de 300 px agrandies à 414-526 px (`d-02-scroll`, `ptrev1-about-1440`) et grands vides oxblood sans image au hero.
- Usabilité 8 : clavier, menu popover (focus sur « Fermer », Échap OK), formulaire honnête (« Rien n'a été envoyé : ce formulaire n'est pas encore relié »), 0 débordement à 1440 et 390, barre de réservation 74 px.
- Créativité 5,5 : l'idée « accueil = index de la carte » est juste ; le reste est un gabarit éditorial standard (trois colonnes d'avis égales, chiffres 01 à 06, sections à filet).
- Contenu 6 : faits exacts (adresse, 2 téléphones, e-mail, horaires, 68 plats, réseaux), mais page « À propos » en filler repris du client et une phrase d'accueil non prouvée (F2-2).
- Technique 7,5 : build OK, 0 erreur console, 0 requête en échec, 0 lien interne mort (10), LCP 348 ms bureau / 752 ms mobile, CLS ≤ 0,007, 804 Ko au total ; JSON-LD absent, landmark dupliqué.

## Findings

### F1 majeur
- **F1-1 · JSON-LD `Restaurant` absent** sur les 5 pages (`grep -c ld+json` = 0 partout ; `og:*` = 0, pas de canonical). Le prompt (§ C, SEO) exige un JSON-LD avec adresse et horaires. Correction : un bloc `application/ld+json` dans `src/layouts/Base.astro`, alimenté par `src/data/site.ts` (nom, adresse Rue Georges Emmanuel 3, 5020 Flawinne, telephone, `openingHoursSpecification` mardi à dimanche 12:00-15:00 et 17:30-22:00, vendredi et samedi 23:00, lundi absent, `servesCuisine`, `sameAs`). Pas de `aggregateRating` (note inconnue).

### F2 mineur
- **F2-1 · `landmark-no-duplicate-contentinfo`** (axe-core, `node_modules/axe-core`, 5 pages x 1440/390) : deux `<footer>` de premier niveau, `Footer.astro` (`<footer class="foot">`) et celui de `@kyw/footer`. Le QA affiche « axe 0 » car il ne voit pas cette règle. Correction : passer `.foot` en `<div class="foot" role="presentation">` ou `<section aria-label="Coordonnées">` ; ne pas toucher au paquet kyw-footer.
- **F2-2 · Affirmation non prouvée** `src/pages/index.astro:52` : « Des plats que les clients citent, de la pizza Treviglio à l'ossobuco ». Les 6 avis du dossier ne citent que l'osso buco, les calamars frits et l'escalope ; Treviglio, Ragù, Gamberi alla griglia et Ravioli al tartufo ne sont cités par personne. Correction : « Quelques plats de la carte, de la pizza Treviglio à l'ossobuco. » ou remplacer le choix par ossobuco, Calamari fritti, Scaloppine (plats réellement cités).
- **F2-3 · Photos 300 px agrandies** : fichiers `webp` de 720 px issus de sources de 300 px, affichés à 414 (hero four), 526 (table dressée), 438 (à propos) px CSS soit x1,4 à x1,75 (x2,8 à 3,5 en densité 2) ; flou net sur `05-table-verres-serviettes-rouges` et `07-salle-bar` (planche `ptr-B`, `ptrev1-about-1440`). Le pied de page l'avoue, mais le dossier prévoit des photos libres marquées placeholder pour les grands formats. Correction : limiter les cadres à 300 CSS px de large ou à 2 colonnes de 300 px, ou ajouter des photos libres marquées « illustratif » pour le hero ; ne pas passer l'accueil à la plus grande taille.
- **F2-4 · Filler repris tel quel sur `/about/`** (`about.astro:9-60`) : « passionnée » x3 (+ « passion » x3 dont le h1 et le chapeau), « hospitalité légendaire », « Le secret de notre succès ? », « amour inconditionnel », « inimitable », « authentique(s) » x4. Le texte vient du site actuel, mais le titre « Notre histoire » coiffe un paragraphe qui ne raconte aucune histoire (année, chef : inconnus). Correction : renommer « Notre histoire » en « Qui nous sommes », couper les superlatifs et ne garder que les faits du dossier (four à bois, pâte au long repos façonnée à la main, produits frais, locaux ou d'Italie, sur place / à emporter / livraison), un seul emploi de « passion ».

### F3 finition
- **F3-1 · Même légende x3 sous les avis** : « Avis affiché sur le site actuel, auteur et plateforme non indiqués (à vérifier) » répété sous chaque citation (`site.ts:56`, `index.astro:74`), relevé par l'audit (« répété 2x »). Correction : une seule note sous le titre « Ce que disent les clients ».
- **F3-2 · Typographie** : 22 apostrophes droites sur `/menu/` et 2 sur l'accueil (descriptions de `carte.json`, « d'une », « l'extérieur ») contre `’` partout ailleurs ; un seul U+00A0 sur l'accueil, donc « ! », « : » et « ? » sont précédés d'une espace sécable (« d'Italia ! », « succès ? ») et peuvent passer en début de ligne. Correction : normaliser `'` en `’` à la lecture de `carte.json` (`site.ts`) et remplacer les espaces avant `: ; ? !` par U+00A0 dans les chaînes de page.
- **F3-3 · Cibles < 24 px** : liens de nav, téléphones, e-mail et Facebook en 21 px de haut à 1440 (QA : 8 sur l'accueil ; 11 à 15 liens courts dans `main` et pied selon la page) ; 0 à 390. Correction : `min-height: 24px` avec `display: inline-flex; align-items: center` sur `.foot a` et `.mast__nav a`.
- **F3-4 · CTA en triple** : « Réserver une table » dans le hero, dans la barre collante (74 px, visible sur toutes les pages sauf contact et 404) et « Commander » dans l'en-tête, puis encore dans « Venez nous voir ». Sur mobile la barre occupe 9 % de la fenêtre. Correction : retirer le bouton « Appeler » du hero ou la barre sur l'accueil ; garder une seule action primaire par écran.
- **F3-5 · Méta de partage** : pas de `og:title`, `og:description`, `og:image`, `twitter:card` ni canonical (WARN audit x5). Sans effet pour une page `noindex`, mais utile à l'aperçu de lien envoyé au restaurateur.
- **F3-6 · Gabarit éditorial** : trois colonnes d'avis égales et chiffres 01 à 06 en tête de liste (`index.astro:25`). Acceptable car le chiffre sert d'ancre vers les chapitres ; à surveiller si on retouche.

## Vérifié sans écart (ne pas casser)
- Faits : adresse, 2 téléphones (`tel:+3281570790`, `tel:+32493762927`), e-mail, horaires des 7 jours, Facebook, Instagram, privacy et mentions légales (liens vers le site client), 68 plats (0 écart nom, prix, description), décomptes d'accueil (25 / 4 / 9 / 10 / 19 / 3 €).
- noindex, mention « Maquette KYW, certaines données sont illustratives. », logo KYW (`kyw-footer__logo`), `lang="fr"`, un h1, un `main`, titres uniques sur les 5 pages, 404.html réelle designée (lang, title, h1, liens), 0 tiret cadratin, 0 tutoiement.
- Contraste mesuré (canvas) : avis 8,0:1, légendes 7,2:1, crédits 8,0:1, texte courant 13,1:1 ; texte minimal 12 px ; reduced-motion : contenu visible.
- Le lien « Itinéraire » (`site.ts:12`, 50.45969 / 4.84142) vient du site actuel (`site-actuel/pages/contact/infos.json:25`) mais diffère du géocodage du dossier (50.4605 / 4.7977, soit environ 3 km). À signaler au client ; remplacer par une requête sur l'adresse (`query=Rue+Georges+Emmanuel+3+5020+Flawinne`) rend le lien indépendant de la coordonnée.
- Non reproduit : le contraste 4,36:1 de `.kyw-footer__note` sur la 404 (QA) n'apparaît pas à l'axe complet ; paquet `kyw-footer`, à ne pas modifier.
- Sloplint sur `dist/*.html` (CSS externe) : faux FAIL 26a et 34 (`:focus-visible` présent 6 fois dans `src/styles`, `overflow-x: clip` en `base.css:2`) ; vrais WARN : apostrophes droites (F3-2), 1270 mots sur la carte (normal pour une carte).

## Ce qui est bien
1. L'accueil-index (6 chapitres avec nombre de plats et prix de départ) donne la carte en un écran et sert de navigation ; la barre de chapitres collante de la carte (`aria-current`) fonctionne à 1440 et 390.
2. Formulaire de contact franc : validation par champ (6 erreurs, focus sur « Prénom »), message « Rien n'a été envoyé » après un envoi valide, aucun faux merci.
3. Palette lie-de-vin et or tenue, contrastes confortables, aucun reveal ni parallax, perfs excellentes (LCP 348 ms / 752 ms, CLS 0,002 / 0,007).
