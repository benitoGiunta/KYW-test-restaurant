# Revue portfolio · Oh Happy Food · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans relire DESIGN.md) : un « cahier de recettes » quadrillé (tampons, manuscrit SVG, polaroïds) pour l'activité d'animation culinaire de Gwen à Wépion, honnête sur l'absence de carte et d'horaires.

Fraîcheur : `dist/` (19:01) postérieur à `src/` et `public/` (`find -newer` vide) ; captures de `QA-revue2.md` (19:07) postérieures au dist, réutilisées (planches accueil et ateliers lues). Mesures maison (serveur propre sur le port 4871, PID tué) : axe-core complet de `node_modules`, console, requêtes, débordement, cibles < 24 px, balises, mention, logo, 7 pages (dont `404.html` réel) x 1440 et 390 px ; liens ; loader ; LCP/CLS sous CPU x4 + 4G (3 passes) ; reduced-motion ; extraction du texte rendu des 7 pages confrontée au dossier et à `site-actuel/`. Pas de rebuild (build annoncé OK par la révision et par QA-revue2).

## Vérification des corrections annoncées (REVISION-1)
| id | verdict | preuve |
|---|---|---|
| F1-1 faux « dès 8 personnes » teambuilding | OK | `aria-label="Teambuilding sur devis"` sur l'accueil et `ateliers/` ; capture d'élément à 5 s de repos à 1440 et 390 px : « Teambuilding sur devis » lisible, tracé complet ; « dès 8 personnes » n'apparaît plus que pour les ateliers adultes (conforme à `site-actuel/pages/ateliers.html`) |
| F2-1 notes d'agence | OK | 0 « site actuel » et 0 « à confirmer » dans le dist ; partenaires et contact réécrits en voix du site (« Gwen travaille avec ces adresses… Noms illustratifs. ») |
| F2-2 légendes | OK | légendes = `sujet` de `photos/index.json` (« Toasts découpés en animaux sur assiette fleurie », « Galette en forme de cœur », « Salade composée sur table dressée ») ; 0 « pour les ateliers enfants » |
| F2-3 loader | Partiel, acceptable | `is-loaded` à 1 970-2 023 ms (4 mesures, 1440 et 390) contre 2 925-2 967 ms ; sous la limite de 2,6 s du gabarit ; reste ~2 s avant le contenu à la première visite |
| F2-4 LCP / poids | OK | 3 passes CPU x4 + 4G à 390 px : LCP 1 220 à 1 236 ms, CLS 0 (élément mesuré : paragraphe, pas l'image ; la révision annonce 2,31 s avec l'image, dans les deux cas < 2,5 s) ; `assiette-legumes-390.webp` 390x585 49 Ko, `-780.webp` 780x1170 109 Ko, chargé sur le hero mobile ; plus aucun `.webp` > 300 Ko (max 278 Ko) ; preload des 3 polices |
| F2-5 répétitions | Presque | liste « Ce qu'on tient » absente de `partenaires/` (reste sur `gwen/`) ; « prix à demander » 2 fois sur `traiteur/` ; mais `ateliers/` garde 3 mentions de 75 € (lignes 05, 06, « Ce que ça coûte ») : voir F3-6 |

## Scores /10
- Design 7,5 : cahier cohérent, tampon, manuscrit et polaroïds nets sur `planche.png` accueil et ateliers ; beige quadrillé dominant, peu de variation entre pages secondaires.
- Usabilité 7,5 : 0 débordement (scrollWidth = fenêtre sur 14 cas), 0 cible < 24 px, menu « MENU » présent à 390 px ; le formulaire de contact ne transmet toujours rien (F3-2).
- Créativité 7,5 : structure en pages numérotées, manuscrit animé, tampons, sans cartes égales ni eyebrow systématique.
- Contenu 7,5 : 0 fait faux, 0 invention non marquée (adresse, tél. +32 498 57 73 21, e-mail, 75 € HTVA, 8 personnes ateliers, stage 21-22/12/2026, Les Epicurieux, partenaires conformes au dossier) ; reste de la répétition légère et une description meta cassée.
- Technique 8,5 : 0 erreur console, 0 requête en échec, 236 liens internes, 0 mort, 0 lien à la racine, `lang="fr"`, un `h1`, `noindex, nofollow`, mention et un seul logo KYW sur les 7 pages, axe : 0 violation sauf `landmark-unique` (moderate), reduced-motion : 0 texte sous 50 % d'opacité (accueil, ateliers, gwen).

## Findings
Aucun F0, F1 ni F2. Critères PUBLIABLE tenus : build OK, 0 erreur console, 0 lien mort, 0 fait faux, 0 invention non marquée, 0 débordement, 0 violation axe grave ou critique, mention + logo + noindex présents.

### F3 finition (non bloquants)
- **F3-1 · Meta description cassée (introduite par la révision).** `ateliers/index.html` : « …Oh Happy Food, à Wépion , ateliers adultes dès 8 personnes. » (espace avant la virgule, virgule au lieu d'un point ou d'un deux-points). Source : description de `src/pages/ateliers.astro`. Correction : « …à Wépion. Ateliers adultes dès 8 personnes. »
- **F3-2 · Formulaire de contact** (non traité, hors liste) : toujours un GET vers `oh-happy-food.odoo.com/contactus`, champs non repris par Odoo ; annoncé « Formulaire illustratif » donc honnête. Correction : lien `mailto:` prérempli ou retrait des champs.
- **F3-3 · `landmark-unique` (moderate)** sur `.couverture` de l'accueil, 1440 et 390 px (inchangé) ; JSON-LD `FoodEstablishment` avec `url` vers le site Odoo (inchangé).
- **F3-4 · En-tête** : adresse et téléphone dans un seul `<a href="tel:…">` (inchangé).
- **F3-5 · Numérotation décorative 01 à 05** dans « Ce qu'elle tient » (`gwen/`, 5) et la liste des partenaires (`partenaires/`, 3) ; apostrophes mêlées droites (« Ce qu'on met », « n'est plus », « d'Oh », « l'asbl ») et typographiques (« l’école », « d’entreprise ») : harmoniser en U+2019.
- **F3-6 · Prix teambuilding 3 fois sur `ateliers/`** (lignes 05 et 06 du sommaire puis « Ce que ça coûte ») et « teambuilding sur devis » juxtaposé à « dès 75 € HTVA » sur l'accueil : la demande F2-5 (« une seule mention par page ») n'est tenue qu'à moitié. Retirer le tarif de l'une des deux lignes ou de l'encart final.
- **F3-7 · Procédure déduite** : « se réservent par téléphone ou par e-mail » (pied de page des 7 pages, contact) alors que le dossier donne « formulaire de contact et téléphone uniquement » ; l'e-mail `gwen.evrard@gmail.com` existe dans `donnees.json` (divergence avec `gwen@ohhappyfood.be` signalée au dossier) : formuler « Contact : téléphone, e-mail ou formulaire ».
- **F3-8 · Loader ~2 s** à la première visite (4,9 s sous CPU x4 + 4G d'après QA) : sous le seuil du gabarit mais perceptible.

## Ce qui est bien (à ne pas casser)
1. Parti pris « cahier de recettes » cohérent d'une page à l'autre (pages numérotées, tampon « stage 21 et 22 décembre », manuscrit SVG, polaroïds).
2. Honnêteté du périmètre : « Pas de salle ouverte au public », « à demander », « sur devis » plutôt que prix ou horaires inventés ; textes en voix du site, sans notes d'agence.
3. Technique propre : 0 débordement, CLS 0, LCP mobile ≤ 2,5 s avec `srcset` 390/780, reduced-motion sans texte masqué, 404 réelle designée (« Page arrachée », h1, lang, noindex, pied KYW, 0 violation axe).
