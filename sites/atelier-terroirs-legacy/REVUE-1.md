# Revue legacy · L'Atelier Terroirs · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un site sobre, tout en vert profond avec une pilule de navigation flottante et un seul bouton pêche, où le téléphone et les prix (24 €, 29 €, 46 €) sont composés en gros chiffres ; la carte et les offres (salles, emporter, vignerons) sont servies en listes à filets.

Méthode : build et captures de l'agent « captures » (QA-revue1.md, 3 pages) ; les 6 autres pages (événements, salles, plats à emporter, vignerons, contact, réservation) plus la carte ont été reprises par un script ciblé (1440 et 390 px, axe-core complet, débordement, cibles, console, réseau, envoi des formulaires), serveur port 4617 arrêté (kill du PID noté). Texte extrait du dist des 9 pages et confronté ligne à ligne à `donnees.json`, `dossier.md` et `site-actuel/pages/*`.

Scores /10
- Design 7 : cohérent, hiérarchie nette, chiffres Gabarito efficaces (`home/d-01-hero.png`) ; mais trois pages d'offre ont un grand vide sous le chapeau (voir F2-5) et la palette vert + pêche reste le défaut du genre.
- Usabilité 6 : CTA clair, formulaires avec validation honnête, menu burger fonctionnel ; mais un bloc illisible sur mobile (F1-1) et des cibles de 19 à 22 px en desktop.
- Créativité 5 : la signature (téléphone et prix en gros chiffres) existe, le reste est une pile de listes à filets et de tuiles égales (« Et aussi » : trois tuiles identiques ; vignerons : quatre tuiles).
- Contenu 8 : 0 fait faux, 0 invention (horaires, prix, salles, vignerons, emporter identiques aux sources) ; les trous sont avoués (« images des domaines à confirmer », agenda vide).
- Technique 6 : build OK, 0 erreur console, 0 requête en échec, 0 lien mort, 0 débordement (390 et 1440, 9 pages), 0 violation axe grave ou critique ; mais un bug de grille mobile, pas d'horaires dans le JSON-LD, pas d'og:image.

## Findings

### F1 (majeur)
- **F1-1 · Vignerons mobile : le nom des domaines s'écrit lettre par lettre.** `src/pages/partenaires-vignerons.astro:13` pose `style="grid-column:6 / span 7"` sur le paragraphe `.d` ; l'attribut inline l'emporte sur la règle mobile `src/styles/page.css:119-120` (grille `1fr auto`, `.d` en `1 / -1`). La grille devient implicite à 7 colonnes et la colonne du `h3` se réduit à une lettre. Preuve : `rev1-mm.png` (390 px, colonne 6) : « L a B a s t i d e S a i n t… » en pile verticale, texte du domaine repoussé à droite. Concerne les 4 domaines. Correction : supprimer l'attribut `style` des `<p class="d">`, laisser `.rows .d` (6 / span 5 en desktop, 1 / -1 en mobile) ou ajouter une classe `.rows--vins .d { grid-column: 6 / -1 }` dans la media query desktop seulement ; revérifier à 320, 360 et 390 px.

### F2 (mineur)
- **F2-1 · Plats à emporter mobile : prix détaché de son plat.** `src/pages/plats-a-emporter.astro:20` : `style="grid-column:1 / span 8"` sur le `h3` (même cause que F1-1, grille mobile `1fr auto`). Preuve : capture mobile 390 px de `plats-a-emporter/`, chaque prix (« 12,50 € ») s'affiche au-dessus et à droite du nom, collé au plat précédent. Correction : retirer le style inline, le `h3` du gabarit `.rows` suffit (`grid-column: 1` en mobile).
- **F2-2 · JSON-LD sans horaires.** `index.html` : bloc `Restaurant` avec adresse, téléphone, geo, sameAs, mais 0 `openingHoursSpecification` (grep `openingHours` = 0 sur les 7 pages testées). Correction : ajouter les 6 plages de `donnees.json` (lundi à mercredi 10:00-16:00, jeudi et vendredi 10:00-23:00, samedi 18:00-23:00).
- **F2-3 · og:image et twitter:card absents.** `og:image` introuvable dans le `<head>` des 9 pages (`grep` sur le dist ; l'audit en comptait 6). Correction : une image 1200×630 (ex. `photos/01-bar-salle.webp`, déjà 1200×630) + `twitter:card=summary_large_image` dans `Base.astro`.
- **F2-4 · Saut de niveau de titre h1 → h3 sur Salles et Vignerons.** axe `heading-order` (modéré) sur `salles/` et `partenaires-vignerons/` ; sloplint F21 le confirme. Les `h3` des listes `.rows` n'ont pas de `h2` parent. Correction : `h2` dans ces deux pages (ou `h2` visuellement masqué « Les salles », « Les domaines »), taille réglée en CSS.
- **F2-5 · Grand vide sous le chapeau des pages d'offre.** `salles/`, `plats-a-emporter/`, `partenaires-vignerons/` : environ 250 px (desktop) et jusqu'à ~300 px (mobile, `m-salles-1`) de vert uni entre le paragraphe d'introduction et le premier contenu (capture `rev1-md1.png`, `m-salles-1.png`). Zone vide sans fonction. Correction : réduire le `min-height` / padding bas du bandeau de page, ou faire remonter la première liste.
- **F2-6 · Cibles tactiles sous 24 px en desktop.** Téléphone de l'en-tête 99×22 sur les 9 pages ; sur l'accueil « Voir les horaires » 108×19, « Toute la carte » 105×22, « Rencontrer les vignerons » 195×22, « Voir sur la carte » 119×22 (QA-revue1) ; 404 « la page d'accueil » 128×20. Correction : `min-block-size: 24px` (padding-block .25rem) sur ces liens.
- **F2-7 · Pied de page : deux régions `contentinfo`.** axe `landmark-no-duplicate-contentinfo` (modéré) sur les 9 pages, nœud `.sitefoot` (pied du site + composant KYW). Correction : donner au pied KYW un `role="complementary"`/`div` ou un seul `<footer>` englobant.
- **F2-8 · Formulaires Réservation et Contact non reliés, couverts 1 à 20 sans source.** Envoi valide : message « Rien n'a été envoyé : ce formulaire n'est pas encore relié. » (honnête, pas de faux merci). Mais le bouton « Envoyer la demande » reste le premier objet de la page réservation après le téléphone. Correction : conserver le message, passer le formulaire sous « Réserver en ligne » (seule voie réelle) ou le marquer « Démonstration » dans le titre ; marquer « illustratif » le choix 1 à 20 couverts (absent de `donnees.json`).

### F3 (finition)
- **F3-1 · Apostrophes droites** dans les textes repris de la carte (« Menu de L'Atelier », « D'jot », « d'automne », 13 occurrences sur l'accueil et la carte, sloplint F1) alors que le reste du site utilise « ’ ». Correction : `’` dans `src/data/carte.json`, `emporter.json` et les pages.
- **F3-2 · Photo du bar** : `01-bar-salle.webp` fait 1200×630 et s'affiche en bande de 1312×230 (recadrage ×1,1 en CSS px, ×2,2 sur écran dense) : légèrement molle (`d-01-hero.png`). Correction : recadrer le fichier source à la bande ou limiter la largeur de la bande.
- **F3-3 · `sitemap-index.xml` publié (dist) sur un site `noindex`, pas de `robots.txt`** : incohérent mais sans effet (noindex présent sur 9 pages). Retirer le sitemap ou ignorer.
- **F3-4 · Légèreté de composition** : tuiles égales (« Et aussi » ×3, vignerons ×4), suggestions identiques en forme à la carte. Pas bloquant ; à diversifier si budget.
- **F3-5 · sloplint** : lancé sur 3 pages HTML seules (`--genre playful`, genres acceptés : editorial, modern-minimal, atmospheric, playful) ; ses FAIL de CSS (stamp, focus-visible, overflow-x) viennent de l'absence de CSS dans le lot et sont contredits par QA-revue1 (focus invisible 0) ; seuls les WARN (guillemets droits, h1→h3, 455 mots sur l'accueil, chapeau de 17 mots) sont retenus.

## Points vérifiés sans défaut
- Faits : nom, adresse (Rue des Hayettes 3, 5150 Floreffe), téléphone, e-mail, horaires (« Midi », « Midi et soir », « Soir » reprennent le site actuel), prix des 40 plats, salles (350/500, 180/300, 20-25 et 40-45 pers.), emporter (7,50 à 13,50 €), vignerons, contact Etienne Dricot, Menu des Fêtes 46 € et suppléments : conformes. Liens externes (réservation Odoo, fetes., carte-cadeau, Facebook, Instagram) conformes au dossier.
- Mention « Maquette KYW, certaines données sont illustratives », logo KYW (`kyw-signature`) et `noindex` : présents sur les 9 pages. `lang="fr"`, un seul h1, titres et descriptions uniques, 404 conçue.
- Contraste du pied KYW corrigé : axe sans `color-contrast` sur la 404. Lien d'évitement bien premier au clavier (« Aller au contenu » : le `skipLinkFirst false` de QA est un faux positif). Mouvement : aucun, rien de caché en mouvement réduit.

## Ce qui est bien (à ne pas casser)
1. Le hero « Counter » : titre massif, carte crème avec le téléphone en gros chiffres et un seul bouton primaire pêche (`home/d-01-hero.png`).
2. Contenu fidèle et honnête : agenda vide assumé, images de vignerons « à confirmer », formulaire qui dit qu'il n'envoie rien.
3. Performances : LCP mobile 0,97 à 1,16 s, CLS 0, 0 erreur console, 0 débordement de 320 à 1440 px selon QA et script ciblé, poids max ~550 Ko.

## Décompte
F0 : 0 · F1 : 1 · F2 : 8 · F3 : 5. Non publiable en l'état (F1-1) ; aucune invention ni fait faux.
