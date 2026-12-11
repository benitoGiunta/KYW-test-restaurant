# Revue awwwards · Brasserie Le Bovesse · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : une brasserie « vue à travers une vitre embuée » (photos de clients voilées, plage claire qui s'ouvre au pointeur) sur un vert sapin / gris perle, grande serif Gloock et carte complète lisible.

Scores /10
- Design 8 : composition inchangée et tenue ; le hero au repos est désormais ouvert sur la voûte et les baies (`hero-d.png`), les clients restent flous.
- Usabilité 8 : 5 pages x 4 largeurs sans débordement, 138 liens/ressources internes résolus dans `dist/` (0 mort), menu et clavier déjà validés en passe 1 (code non modifié dans ces zones).
- Créativité 7 : la buée reste le parti pris, un peu limitée à 2 ou 3 photos ; la correction F2-1 lui rend sa cohérence (visages voilés au repos).
- Contenu 8 : 0 des 6 noms fautifs dans `dist/` (grep), 101 des 103 entrées de `donnees.json` retrouvées telles quelles (les 2 autres sont des libellés recomposés : « Vin maison » à 4 formats, menu de Noël non repris) ; « vue sur l'avenue » et « telles qu'elles sortent de la cuisine » : 0 occurrence.
- Technique 8 : build OK (QA-revue2), 0 erreur console, 0 requête en échec, axe 0 violation sur 20 cas (5 pages x 1440/768/390/320), LCP mobile 1,33 s, CLS 0,003.

Preuves. `dist/` (10:35) postérieur à `src/` (aucun fichier plus récent) ; captures QA-revue2 (10:41) postérieures au `dist/`, réutilisées (planches accueil, carte, 404 lues). Complété par un script maison (serveur propre sur le port 4741, tué par PID) : axe-core complet après défilement, console, réponses >= 400, débordement, cibles non inline < 24 px, `h1`, `lang`, robots, mention, nombre de `<footer>`, attributs du mur ; captures ciblées `hero-d.png` et `apropos-serveur.png` ; confrontation de `donnees.json` au texte du `dist/`. La « 404 » de la planche `404/` est la 404 brute de `serve.mjs` (page racine KYW, faux positif connu, lecons/commun.md) : la vraie `404.html` du site est propre (axe 0, h1, lang, noindex, mention, 4 largeurs).

## Vérification des corrections annoncées (REVISION-1.md)
- F1-1 : CONFIRMÉ. Grep sur tout le `dist/` : « gatin », « gecque », « gillés », « genouilles », « mix gill » absents ; noms conformes à `donnees.json`.
- F1-2 : CONFIRMÉ. `.mur__grille` : `role="region"`, `tabindex="0"`, `aria-label="Cinq assiettes de la maison"`, défile bien (`scrollWidth > clientWidth` à 390 et 320) ; axe 0 violation à 390, 768 (et 320).
- F2-1 : CONFIRMÉ en capture. Hero 1440 au repos : plage sur la voûte et les baies, visages du fond flous ; hero mobile idem (planche m-01-hero) ; portrait du serveur de « La maison » (`apropos-serveur.png`) : visage flou, plateau net. Le cadrage non vérifié par le réviseur est bon.
- F2-2 : CONFIRMÉ. Chapeau « Cinq assiettes de la maison » ; plus de « vue sur l'avenue » ni de « telles qu'elles sortent… ».
- F2-3 : CONFIRMÉ. Un seul `<footer>` par page (20 cas), plus de `landmark-no-duplicate-contentinfo`, pas de `region`.
- F2-4 : CONFIRMÉ à 768 (le point que le réviseur n'avait pas mesuré) : 0 cible non inline < 24 px sur la carte à 768, 390, 320 et 1440.
Aucune régression : pas de nouvelle violation, console propre, mention + logo KYW + `noindex, nofollow` sur les 5 pages.

## Findings (aucun F0, aucun F1, aucun F2)
- **F3-1 · cible tactile de l'e-mail** : `info@lebovesse.be` (pied, accueil, carte, a-propos, réservation) est un lien `inline` de 143 x 22 px (shoot QA-revue2, mesure maison). Écart de 2 px sous 24 px, hors de la mesure « non inline » ; correction : `display: inline-block; min-height: 24px` sur ce lien.
- **F3-2 · poids** (passe 1, non traité, hors liste) : `05-terrasse-facade` 322 Ko et `09-terrasse-vue-large` 340 Ko > 300 Ko dans `dist/_astro/`.
- **F3-3 · index de la carte** (passe 1, non traité) : `Boissons` peut rester `aria-current` après un `scrollTo(0, 0)` (`src/motion/page.ts`).
- **F3-4 · logo du client** (passe 1, non traité) : logo 379 px sur fond noir en rectangle noir sur le pied sapin (`apropos-bas.png`), pixelisé sous 2x ; à poser sur une pastille.
- **F3-5 · menu de Noël** : `donnees.json` (« affiche du site, déc. 2026 ») contient un menu des fêtes, absent du site alors que nous sommes en décembre ; à ajouter à la carte ou à l'accueil si le client veut le mettre en avant (choix éditorial, pas une erreur).

## Ce qui est bien (à ne pas casser)
1. Le concept « buée » cohérent avec la véranda, jusque dans la 404 et le pied (« Dehors ou dedans, la vitre est essuyée »), sans WebGL ni loader.
2. La carte : 12 rubriques, prix exacts, index qui suit la lecture, rail mobile, réservation honnête.
3. Performance et accessibilité : LCP mobile 1,33 s, CLS 0,003, axe 0 violation de 320 à 1440 px, aucun débordement.
