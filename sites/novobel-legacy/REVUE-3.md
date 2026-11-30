# Revue legacy · Novobel · passe 3
Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site : entreprise de rénovation namuroise en éditorial calme (photo plein cadre et carte de titre, fond crème, serif, listes à filets), propre et crédible, sans geste propre au métier (inchangé).

Méthode : `dist/novobel/legacy/` du 30/11 16:59, postérieur à REVISION-2 ; QA-revue3 et planche `home` ouverts (3 pages ; sa 404 est la réponse brute de `serve.mjs`) ; serveur propre sur le port 4731 (PID 4529, arrêté) ; script maison `novobel-legacy-rev3-mesure.mjs` sur 6 pages réelles (dont `404.html`) à 1440 et 390 px : axe-core complet, console, requêtes, débordement, cibles < 24 px, images, méta ; Tab sur /services ; captures `r3-1440-projects`, `r3-390-projects`, `r3-390-404html` ouvertes ; texte extrait de `dist/` et confronté à `donnees.json` et `dossier.md` ; 6 liens internes testés (tous 200, ancre `#a-propos` présente).

Mesures : 0 erreur console, 0 requête en échec, 0 lien mort, 0 débordement (scrollWidth = largeur partout), 0 violation axe sur 12 cas (5 « à revoir » de contraste à 1440, déjà classés), 0 image cassée, 1 `h1`, `lang="fr"`, `noindex`, mention « Maquette KYW… » et un seul logo KYW sur les 6 pages. Pas de F0, pas de F1.

## Vérification des corrections annoncées (REVISION-2)
| id | annoncé | constat |
|---|---|---|
| F1-A | corrigé | CONFIRMÉ : 2 `<img>` + logo sur `projects/index.html` ; alt conformes à `photos/index.json` (« Quatre personnes en gilets jaunes… », « Cuisine noire et îlot en marbre… ») ; légendes « photo illustrative » ; images 736x414 et 736x552 à 1440, 326x183 et 326x245 à 390 (`r3-1440-projects`, `r3-390-projects`). Le trou de la passe 2 a disparu. |
| F2-A | corrigé | CONFIRMÉ : « réponse sous 24 h (délai illustratif). » ; `grep 'à confirmer'` = 0. |
| F2-B | corrigé | CONFIRMÉ : `og:image` = `https://kyw-test-restaurant.vercel.app/novobel/legacy/photos/combles.webp` sur les 6 pages. |
| F2-C | corrigé | CONFIRMÉ : « Pas de poste qui vous correspond exactement ? Écrivez-nous. » ; la promesse de lecture a disparu. |
| F2-D | corrigé | CONFIRMÉ : `streetAddress` = « 14 boîte 1, Rue Emile Cuvelier », identique au pied de page (6 pages). |

Faux positifs du QA-revue3 : `keyboard.stuck = true` sur /services : Tab parcourt 24 arrêts (menu, formulaire, select, textarea, pied) et reboucle sans blocage ; violation `color-contrast` de la 404 : mesurée sur la réponse brute du serveur, la vraie `404.html` donne 0 violation axe aux deux largeurs (texte du pied #556 sur clair).

## Scores /10
- Design 6 : hiérarchie nette, hero à carte lisible (`d-01-hero`), pages internes toujours très aérées.
- Usabilité 7 : menu popover, un seul primaire par écran, Tab sans piège, formulaire sans envoi réel (annoncé comme tel).
- Créativité 4 : rien de propre au chantier ; inchangé.
- Contenu 7 : faits exacts, aucune note d'atelier, projets illustrés ; quelques intitulés génériques repris du site Wix (« La meilleure qualité », « Sur mesure pour vous »).
- Technique 8 : 0 erreur, 0 axe, 0 lien mort, 0 débordement ; LCP mobile 0,9 s (accueil) à 1,9 s (services), CLS ≤ 0,057 ; polices en TTF sans préchargement.

## Findings

### F0, F1
Aucun.

### F2 (mineur)
- **F2-A · Cible tactile de la 404 à 23 px.** « Retour à l’accueil » = 138 x 23 px à 390 (script maison) ; QA : 128 x 20. Sous le seuil de 24 px. Correction : `padding-block` ou `min-height: 24px` sur le lien de `404.html`.

### F3 (finitions, reportées depuis la passe 2)
- **F3-A** Numéros décoratifs encore présents : 01 à 05 sur /services, 01 à 04 sur /projects.
- **F3-B** /projects à 1440 : les deux photos (736 px) sont alignées à gauche dans un conteneur de 1440, moitié droite vide (`r3-1440-projects`) ; les placer côte à côte ou en pleine largeur. Grands vides conservés autour des sections.
- **F3-C** Polices : Google Fonts `Hanken+Grotesk:wght@400`, TTF, 0 `preload` (WARN audit sur 4 pages).
- **F3-D** Pas de `robots.txt` (WARN) ; /blog (page quasi vide, « Pas d’article publié ») figure au sitemap alors que le site est en `noindex`.
- **F3-E** « (délai illustratif) » : le délai de 24 h reste absent du dossier ; marqué, donc toléré, mais le retirer serait plus sûr.

## Ce qui est bien (à ne pas casser)
1. Hero 1440 : carte à droite, ouvrier visible, un seul bouton primaire ; carte mobile lisible.
2. Rigueur des faits : adresse (identique pied et JSON-LD), téléphone, e-mail, 4 projets et 28 logements, 6 offres ; « 25 ans » omis ; alt fidèles à `photos/index.json`.
3. Technique : 0 erreur, 0 axe, 0 lien mort, 0 débordement, menu popover et clavier sains.
