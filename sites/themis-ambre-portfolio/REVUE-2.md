# Revue portfolio · Themisambre · passe 2

Verdict : PUBLIABLE (F0 : 0, F1 : 0, F2 : 2, F3 : 6)

Idée du site, lue sur les captures : le cabinet présenté comme un dossier annoté au stylo rouge, feuille par feuille (§ 1 à 6), tout typographique, avec trois portraits en noir et blanc.

Mesures : build OK (16 pages, `QA-revue2.md`, audit 0 FAIL). 16 pages à 320, 390, 1024 et 1440 px : 0 erreur console, 0 requête en échec, 0 débordement, un `h1`, `lang="fr"`, `noindex`, mention et logo KYW, un seul `<footer>`. axe complet (16 pages à 390 et 1440) : 0 violation. 38 liens, 0 lien interne mort. La violation de contraste relevée par `QA-revue2.md` sur « 404 » vient de la 404 racine servie par `serve.mjs` pour une adresse inconnue ; le `404.html` du site n'en a aucune. Grep § 9 : « expert », « succès » et pourcentages sur `/honoraires/` seulement (conditions générales du cabinet).

## Scores /10
- Design : 8. Le bloc « 125 € » est revenu au corps courant (capture 390 et 1440 de `/honoraires/`) ; portraits encore inégaux.
- Usabilité : 8,5. « Appeler » en 44 px dans l'en-tête à 320 et 390 ; rappel présélectionné à 320, 390 et 1440 ; textes secondaires à 14,4 px.
- Créativité : 7. Traits au stylo, notes de marge et feuille tournée ; les pages matières restent des colonnes de texte.
- Contenu : 8. Plus de note de recherche, de curatelle ni de généralité inexacte ; reste la clause de compétence du client.
- Technique : 9. Ni erreur, ni lien mort, ni débordement, axe à 0 ; repli sans JS et `prefers-reduced-motion` lisibles.

## Vérification des corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| F0-1 curateur | vérifié | dist : 0 « curat », 0 « redressement » ; page sociétés réduite à la phrase proposée |
| F0-2 mentions | vérifié | liste des avocats aux mentions ; « Avocate au barreau de Namur, gérante » sur la fiche ; barreau de Me Canvat non affirmé |
| F0-3 généralités | vérifié | « elles peuvent demander au juge d'homologuer leur accord » ; 0 « trancher » |
| F1-1 bloc 125 € | vérifié | paragraphe au corps courant, montant en gras |
| F1-2 rappel | vérifié | clic réel depuis `/contact/`, puis retour et second clic : « Être rappelé » coché à 320, 390, 1440 ; `?matiere=penal` toujours lu |
| F1-3 notes internes | vérifié | 0 « non avocate », « SPRL », « nomme aussi » |
| F2-1 répétitions | vérifié | 1 « Préparer votre message » sur l'accueil ; agrément dit une fois sur la médiation |
| F2-2 accueil | vérifié | note § 1 supprimée, titre et phrase honoraires réécrits, pénal et médiation au chapeau |
| F2-3 cibles | vérifié | liens isolés conformes ; restent sous 24 px les seuls « Me Sohet » et « Me Canvat » en pleine phrase (exception WCAG 2.5.8) |
| F2-4 petits corps | vérifié pour les éléments cités | mise en garde, domaines et notes à 17 px ; autres textes à 14,4 px : voir F2-1 |
| F2-5 téléphone mobile | vérifié | 52 × 44 px à 320 et 390 ; aucun chevauchement à 768, 880, 900 |
| F2-6 `contentinfo` | vérifié | un seul `<footer>`, axe 0 |

Autres parcours : sommaire mobile fermé par Échap ; formulaire vide = 3 erreurs et focus sur « Nom » ; sans JS, `action="mailto:…"` et aucun texte à l'opacité 0.

## Findings

### F2 (mineurs)

- **F2-1 · corps de texte sous 17 px** (§ 8 ; `src/styles/base.css`, `.ligne__detail`, `.champ label, .champ legend`, `.petit`) : à 390 comme à 1440, 14,4 px pour les descriptions des matières (accueil et `/matieres/`), les libellés « Matière » et « Vous souhaitez », « Ce bouton ouvre votre messagerie : rien n'est envoyé par ce site. » et les en-têtes de tableau des honoraires. Correction : `var(--t-body)` pour les descriptions, les libellés et la phrase sous le bouton.
- **F2-2 · clause de compétence inexacte** (`src/pages/mentions.astro:21`) : « les tribunaux de l'arrondissement judiciaire de Liège, division Namur ». Le texte est fidèle aux conditions générales du cabinet, mais Namur forme son propre arrondissement judiciaire (divisions Namur et Dinant). La rubrique n'est pas exigée par le § 7. Correction : retirer « Droit applicable » des mentions et signaler la clause au cabinet.

### F3 (finitions)

- **F3-1** (reste de la passe 1) : portraits de 179 × 209, 180 × 262 et 179 × 215 px à 1440, légendes non alignées (accueil § 2, `/avocats/`).
- **F3-2** (reste) : `og.jpg` en polices de repli, filet en escalier.
- **F3-3** (reste) : `facade-brique.webp` (217 Ko) et `logo.webp` dans `dist/`, cités par aucune page ni CSS ni JS.
- **F3-4** (reste, amélioré) : titre de la page suivante visible environ 1,4 s après le clic (2 mesures à 1440) ; viser moins d'1 s.
- **F3-5** : de 901 à 1100 px, aucun téléphone visible dans l'en-tête (`.header__tel` masqué à 1100, `.header__appel` affiché sous 900 seulement) ; il reste dans « Sommaire ». Correction : afficher « Appeler » dès 1100 px.
- **F3-6** (`/honoraires/`) : « 125 € … indexé chaque année et arrondi à l'euro supérieur » laisse croire que 125 € est arrondi. Correction : « … (indice de septembre 2018). Ce taux est indexé chaque année, puis arrondi à l'euro supérieur. »

## Ce qui est bien
1. Accueil : titre, quartier, téléphone, adresse et deux actions au premier écran.
2. Formulaire honnête et complet : mise en garde au-dessus du bouton, erreurs liées aux champs, matière et rappel présélectionnés.
3. Sobriété déontologique : ni cliché ni argument chiffré, secrétaire distinguée des avocats.

## Points ouverts (hors findings, pour le porteur)
Droits du portrait d'Isabelle Sohet ; URL des réseaux sociaux non vérifiées ; lien avec Me Coline Blanquart à trancher avant démarchage ; clause de compétence (F2-2). La révision (sources et `dist/`) n'était pas commitée au moment de la revue : la session de correction doit le faire, puis `pnpm index`.
