# Revue legacy · Les Terrasses du Prince · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : brasserie de Gembloux présentée comme une carte de salle chaleureuse, crème, brun et rouge, où le papier peint floral de la photo fait toute la personnalité et où la carte complète est l'objet principal de chaque page.

Scores /10 :
- design 7 : palette brun/crème/rouge cohérente avec le décor photographié, Yeseva lisible, hiérarchie calme ; mais gabarit très classique et grands vides dans la grille de la carte à 1440 px.
- usabilité 7 : réservation et téléphone accessibles partout, onglets midi/brasserie/desserts opérants (9, 24, 14 lignes), menu mobile popover OK (Échap le ferme), 0 cible < 24 px, focus 2 px sur 14 arrêts ; mais prix et titres se chevauchent à 390 px sur la carte (F1).
- créativité 6 : un seul vrai parti pris (photos et couleurs du décor) ; structure d'un site de restaurant standard (c'est le périmètre de la variante legacy).
- contenu 8 : 64 plats confrontés à `donnees.json` par script, 0 écart (nom, prix, description) ; faits de pratique et menus de fête conformes ; pas de filler marquant, pas de tiret cadratin, vouvoiement, « 10 h 00 à 14 h 30 » bien typographié.
- technique 7 : 0 erreur console, 0 requête en échec, 0 lien mort, scrollWidth = fenêtre sur 6 pages x 2 largeurs, CLS mobile 0,0005 / 0,0002 et LCP 764 à 868 ms sous CPU x4 + 4G (deux passes) ; mais ni JSON-LD ni OG, et un `landmark-no-duplicate-contentinfo` partout.

Méthode : `QA-revue1.md` et `.shots/` n'existent pas pour ce site (leçon revue : ne pas attendre). Mesures faites par scripts maison sur `dist/` servi sur le port 4781 (PID noté puis tué) : axe-core de `node_modules` complet, 6 pages x 1440 et 390 px ; planches PIL des pages accueil (1440 et 390), la carte (1440 et 390), contact, 404, fêtes, job, menu mobile ; chevauchements par `getBoundingClientRect` à 1440, 768, 390, 360. `dist/` (23:06) est postérieur à `src/` (aucun fichier plus récent). Sloplint lancé sur `src/` (leçon : le CSS externe d'Astro n'est pas lu sur `dist/`), genre `atmospheric`.

## Findings

### F1 (majeur)
- **F1-1 · Chevauchement titre / prix sur la carte à 390 et 360 px.** `la-carte/` : « Fondu au parmesan « maison » » et « Croquette de crevettes « maison » » (Entrées) portent le prix `1 pièce 11 € | 2 pièces 17 €` ; `.row__prix` est en `white-space: nowrap` (`src/styles/page.css:81`), la colonne du nom tombe à quelques pixels : le prix recouvre le nom (« Fondu au1 pièce 11 € | 2 pièces 17 € », description cassée mot par mot sur une colonne d'environ 80 px). Mesure : recouvrement de 8 x 23 px et 16 x 23 px à 390, 38 x 23 et 46 x 23 à 360 ; 0 à 768 et 1440. Preuve : planche mobile de la carte, colonne 2. Correction : pour un prix à plusieurs valeurs (`|` ou `/`), passer la ligne en pile (prix sous le nom, `white-space: normal`, aligné à gauche) sous 600 px, ou séparer en deux lignes « 1 pièce 11 € » / « 2 pièces 17 € » ; contrôler à 360, 390, 412.

### F2 (mineur)
- **F2-1 · Même défaut en moins grave sur l'accueil.** Bloc « Cocktails, gins et bières » : « Orval (jeune / 2 ans / 4 ans) » `6,50 € / 7,50 € / 8,50 €` ; recouvrement de 22 x 23 px à 360 px, et à 390 px le nom est écrasé sur cinq lignes (« Orval / (jeune / / 2 / ans / / 4 ans) ») faute de place. Même correction que F1-1 (`Rows.astro:10`, `page.css:78-81`).
- **F2-2 · Aucun JSON-LD ni Open Graph.** `grep` et DOM : `script[type="application/ld+json"]` = 0 et `meta[property="og:image"]` absent sur les 6 pages ; le prompt § C exige un JSON-LD `Restaurant` avec adresse et horaires (oubli récurrent de la variante legacy). Correction : ajouter dans `src/layouts/Base.astro` un JSON-LD `Restaurant` (nom, adresse Avenue des Combattants 95, 5030 Gembloux, téléphone +32 81 877 008, `openingHoursSpecification` lue dans `site.ts`, `servesCuisine` seulement si présent dans le dossier) et `og:title`, `og:description`, `og:image` (une photo de `public/photos/`).
- **F2-3 · axe `landmark-no-duplicate-contentinfo` (moderate) sur 6 pages x 2 largeurs.** Deux `<footer>` de premier niveau : le pied du site (`src/components/Footer.astro:5`, `<footer class="pied">`) et `kyw-footer`. Le composant KYW est intouchable : transformer le pied du site en `<div class="pied">` (ou `role="group"` avec `aria-label="Coordonnées du restaurant"`). Aucun nom d'attribut à ajouter au composant KYW.
- **F2-4 · Page Job : texte de chantier visible.** `src/pages/job.astro:10` : cadre « Offres en cours : à compléter par le restaurant. » rendu sur le site (planche « autres », 4e vignette). Pour un visiteur, c'est un message d'atelier. Remplacer par une phrase destinée au public ne promettant aucune procédure (par exemple « Les offres sont publiées sur la page Job du site actuel. », lien déjà présent « Page Job actuelle ») et retirer le cadre `.fill`.

### F3 (finition)
- **F3-1 · Horaires du dimanche et du lundi présentés comme certains.** `donnees.json` : « Autres jours de fermeture non précisés (à confirmer) » ; le site affiche dimanche midi et soir ouverts sans réserve (seule la mention de pied de page couvre le doute). Ajouter une note discrète sous le tableau (« Horaires du dimanche à confirmer ») ou marquer la ligne ; hypothèse déjà listée dans ETAT.md.
- **F3-2 · Vides verticaux dans la grille de la carte à 1440 px.** `la-carte/` : colonne gauche vide d'environ 250 px sous « Le midi en semaine », colonne droite vide sous « Poissons » et « Salades » (blocs alignés sur la rangée de grille). Passer à des colonnes CSS (`columns: 2`, `break-inside: avoid`) ou à un empilement par colonne.
- **F3-3 · Sloplint FAIL 34 « overflow-x: clip on html and body » (`Base.astro`).** Aucun débordement mesuré (scrollWidth = fenêtre à 1440 et 390, 6 pages) : appliquer la règle par sécurité ou la lever par waiver `waive 34 · scrollWidth mesuré = fenêtre · aucune grille large`. NOTE : paragraphe de héros de la page fêtes à 13 mots (`menu-fete-a-emporter.astro:58`), facultatif.
- **F3-4 · Bouton « Réserver » vers `https://embed.tablebooker.be/01253920/fr/light`.** URL d'embed du dossier ouverte dans l'onglet courant, sans retour évident vers le site ; réseau non testé ici. Ajouter `target="_blank"` avec `rel="noopener"` si l'outil s'affiche en page nue (à vérifier en ligne).
- **F3-5 · Polices en TTF/OTF et 376 Ko** (QA-build : 4 fichiers) : non traité, hors périmètre maquette ; mentionné pour mémoire.

## Vérifications sans écart
- Faits : nom, adresse (Gembloux, pas le siège BCE de Namur), téléphone 081 877 008, e-mail resto@, Tablebooker 01253920, lunch 22/29/34 €, fêtes 37 à 69 €, retrait 24 et 31/12 10 h à 15 h, zakouskis 10 € par personne : tous présents dans `donnees.json`. 0 `T-faux`, 0 `T-invente` (menu des fêtes quatre services, zakouskis et photos vérifiés ; alt des 4 photos décrivent la photo).
- Mention « Maquette KYW, certaines données sont illustratives », un seul `.kyw-footer__logo`, `meta robots noindex` : présents sur les 6 pages. `lang="fr"`, un `h1` par page, titres et descriptions uniques, 404.html réelle (lang, title, h1), sitemap présent, `robots.txt` absent sous `base` (faux positif d'audit habituel).
- Formulaire contact : champs invalides signalés (`aria-invalid`, aides), envoi valide affiche « Rien n'a été envoyé : ce formulaire n'est pas encore relié. » (honnête, pas de faux « merci »).
- Reduced-motion : 0 texte à l'opacité 0. Axe : 0 violation hors F2-3 ; 4 « à vérifier » du héros d'accueil = fond en pseudo-élément (faux positif ; texte clair sur photo sombre, médiane de luminance 32/255 sous le texte).
- Slop : pas d'eyebrow systématique, pas de trois cartes égales, pas de dégradé violet, pas de glassmorphism, pas de chiffres décoratifs.

## Ce qui est bien (à ne pas casser à la révision)
1. Le héros à photo de salle sur papier peint floral, titre Yeseva en deux lignes, qui tient à 390 px sans CLS (0,0005).
2. La carte en `Rows` (nom Yeseva, description, prix tabulaire, filet) : contenu exact sur 64 plats et onglets midi/brasserie/desserts accessibles au clavier.
3. L'indicateur « aujourd'hui » calculé en JS sur les horaires (`aria-current="date"`) et le formulaire honnête qui n'affirme pas avoir envoyé.
