# Revue portfolio · SVS Avocats · passe 1

Verdict : BLOQUANT (un seul F0, correctif d'une ligne ; le reste relève de A_CORRIGER)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une suite d'affiches typographiques, une par matière, numérotées de 01 à 07, qui se remplacent par lamelles, en framboise et graphite.

Scores /10
- design 6 : palette du logo et panneaux très tenus, mais des signes géants sans sens (« Me », « 5000 », « € ») et de grands vides sur mobile.
- usabilité 6,5 : appel, matières, menu et formulaire fonctionnent, mais textes à 12,8 et 14 px et nom du cabinet à peine visible à l'ouverture.
- créativité 7 : le panneau à lamelles et le sommaire numéroté donnent une signature reconnaissable.
- contenu 6 : tout est rattaché au dossier, rien d'inventé ; les pages matière tiennent en une phrase.
- technique 8 : 0 erreur console, 0 lien interne mort, 0 débordement (1440 et 390, 9 pages), CLS 0, LCP mobile ≈ 990 ms.

## Contrôles passés (ne pas refaire)
- Build OK (QA-revue1.md), 14 pages ; `noindex`, un seul h1, JSON-LD `LegalService`, mention et logo KYW présents.
- Grep déontologie sur `dist/` : « spécialis » (titre de Me Versailles, sourcé annuaire) et « 2032% » (encodage d'URL) seulement. Aucun avis, chiffre, tarif, promesse ni cas client.
- Faits (noms, adresse, téléphone, fax, e-mail, BCE, TVA, matières par avocat) conformes à `donnees.json`.
- Formulaire : mise en garde exacte, aucun envoi, `?matiere=` présélectionne ; menu mobile 44 px ; lien d'évitement au premier Tab ; contenu complet sans JS et en mouvement réduit.
- axe : 0 violation sérieuse ou critique.

## Findings

### F0-1 · deontologie · le lien « code de déontologie » mène à l'accueil d'avocats.be
- Fichiers : `src/data/site.ts:122` (`deontologie_url: 'https://avocats.be'`), utilisé par `src/pages/mentions.astro:22` et `src/components/Footer.astro:24` ; `src/pages/honoraires.astro:23` a la même racine en dur.
- Preuve : `href="https://avocats.be"` dans `dist/…/mentions/index.html` sous le libellé « Règles professionnelles : code de déontologie ». La déontologie § 7 exige un lien vers le code, et le § 9 classe tout manquement au § 7 en F0.
- Correction : `deontologie_url: 'https://avocats.be/deontologie'` (page « Déontologie », 200 vérifié le 23/12/2026). Cette page renvoie au PDF `https://avocats.be/sites/default/files/2026-09/30.04.2026-code-deontologie-version-francaise-en-vigueur-au-30.04.2026-4.pdf`. Pour le lien d'aide juridique des honoraires, garder la racine seulement si aucune page précise n'est vérifiée (sinon l'intituler « Site d'AVOCATS.BE »).

### F1-1 · identité · le premier écran de l'accueil ne dit pas clairement qu'on est chez un cabinet d'avocats
- Fichiers : `src/pages/index.astro:11` (h1 en `class="sr"`, boîte mesurée 1×1 px) et `:15`.
- Preuve : captures `home/d-01-hero.png` et `m-01-hero.png` : le nom se réduit au sigle « SVS » (37 px de large) et à une petite ligne « SVS Avocats, Rue Saint-Jacques 32 à Namur » ; « 01 » géant domine, la page se lit comme une page sur le droit du travail. Sur 390×844, environ 45 % de l'écran au-dessus du « 01 » est vide.
- Correction : sur la première affiche, rendre visible en grand « SVS Avocats » et « avocats au barreau de Namur-Dinant » (le h1 existant), dans le vide au-dessus du « 01 » sur mobile et à une taille au moins égale au titre de matière sur bureau. Ne rien ajouter d'autre.

### F1-2 · accessibilité (§ 8) · textes sous 17 px, cibles sous 44 px, téléphone absent du premier écran intérieur
- Preuve (mesure 1440 et 390) : libellés du sommaire 12,8 px (7) ; rôles des avocats 14 px ; tout le pied (adresse, téléphone, BCE) 14 px ; boutons `.btn` 16 px. Cibles : liens du pied 32 px de haut (téléphone 79×32, e-mail, rendez-vous, déontologie, mentions), « SVS » 37×44, « Baux » 36×44.
- Premier écran mobile de `/matieres/*`, `/avocats/`, `/honoraires/`, `/mentions/` : ni numéro ni adresse (la barre fixe dit seulement « Rendez-vous »).
- Correction : corps et pied ≥ 17 px, sommaire ≥ 14 px au minimum (17 px visé), liens du pied `min-height: 44px`, liens matière `min-width: 44px` ; barre mobile à deux actions « Appeler 081 22 33 26 » et « Rendez-vous ». Ne pas toucher au composant KYW.

### F2-1 · design · les signes géants des pages intérieures sont du remplissage
- Fichiers : `src/pages/avocats.astro:11` (« Me »), `contact.astro:10` (code postal « 5000 »), `honoraires.astro:9` (« € »), `mentions.astro:11` (« § »), `rendez-vous.astro:10` (« RDV »).
- Preuve : planche des premiers écrans : « Me » de 300 px se lit comme le mot anglais, « 5000 » comme une quantité, « € » annonce des prix alors qu'aucun tarif n'est publié.
- Correction : sur ces pages, le titre devient la grande forme (ou un signe utile : « SVS », « 32 » de la rue sur Contact) ; les numéros 01 à 07 des matières restent.

### F2-2 · responsive · premiers écrans mobiles à moitié vides
- Preuve : captures 390×844 : contact, mentions, rendez-vous, 404 et accueil ont 40 à 50 % d'aplat vide au-dessus du contenu (affiche calée en bas sur une hauteur plein écran) ; `m-02` à `m-04` de l'accueil de même.
- Correction : sous 700 px, réduire la hauteur minimale des affiches intérieures (≈ 60 svh) ou centrer le bloc ; les informations suivantes (téléphone, adresse, début du formulaire) doivent apparaître sans défiler.

### F2-3 · SEO · même meta description sur 7 pages
- Fichier : `src/layouts/Base.astro:22` (défaut `descriptionSite`).
- Preuve : accueil, avocats, honoraires, rendez-vous, contact, mentions et 404 portent la même phrase « … : matières, avocats et contact. »
- Correction : une `description` propre par page, avec les seuls faits du dossier.

### F2-4 · contenu · pages matière presque vides
- Fichier : `src/pages/matieres/[id].astro`.
- Preuve : `/matieres/travail/` : une phrase de définition (déjà sur l'accueil), puis « Au cabinet » avec le nom, la source du titre et le contact.
- Correction : ajouter 2 à 4 phrases d'information générale exactes en droit belge par matière (sans chiffre, sans engagement, en cas de doute ne rien écrire) et afficher la liste des autres matières du même avocat ; aucune situation ni cas inventé.

### F2-5 · pertinence · « Les avocats » de l'accueil ne distingue pas les trois personnes
- Fichiers : `src/pages/index.astro`, `src/components/Equipe.astro`.
- Preuve : noms, « avocat(e) au barreau » en 14 px et un grand aplat « PV » ; en mouvement réduit ou sans JS, « PV » reste seul mis en avant.
- Correction : sous chaque nom, ses matières (titre de spécialiste pour Me Versailles, matières préférentielles, rien pour Me Willems) ; trois pastilles d'initiales égales ou pas d'aplat.

### F3-1 · le bouton flottant « Rendez-vous » recouvre « BCE et TVA » du pied au défilement
- Preuve : mesure à 1280×640 (accueil, contact, mentions) et 1440×900 (mentions, y = 600). Correction : marge droite au pied ou masquer le bouton quand le pied est visible.

### F3-2 · typographie du pied et des mentions
- « BCE et TVA BE0823.480.114 » (`Footer.astro:23`) : écrire « BCE 0823.480.114 · TVA BE0823.480.114 ». Apostrophe droite dans « société civile d'avocats » (mentions).

### F3-3 · retours à la ligne
- `/avocats/` mobile : « Me / Manon Willems » coupé, et une ligne commence par « · Baux » ; accueil bureau : « Droit de / l'urbanisme et de / l'environnement ». Correction : espaces insécables après « Me », point médian collé au mot précédent, colonne de titre élargie.

### F3-4 · axe modéré
- `landmark-no-duplicate-contentinfo` (pied du site + `kyw-footer`) et `region` sur toutes les pages. Correction : pied du site en `div` hors `footer`, ou bloc fautif placé dans un repère.

## Point à vérifier (non compté)
- « Namur-Dinant » vient de `donnees.json` ; la déontologie § 7 écrit « barreau de Namur ». À confirmer par la recherche sur l'annuaire, sans changement d'office.

## Ce qui est bien (à ne pas casser)
1. Aucune invention : titre de spécialiste limité à Me Versailles et sourcé, matières préférentielles bien nommées, Me Willems laissée sans matière.
2. Palette tirée du logo, panneau à lamelles et sommaire 01 à 07 : identité nette, lisible sans JS et en mouvement réduit.
3. Parcours de contact : « Appeler le 081 22 33 26 » sur chaque affiche de matière, formulaire honnête avec mise en garde et matière présélectionnée.
