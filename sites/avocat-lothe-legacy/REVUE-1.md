# Revue legacy · Pierre Lothe, avocat · passe 1

Verdict : **A_CORRIGER** (F0 : 0, F1 : 1, F2 : 6, F3 : 6)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : la carte de visite sobre d'un avocat généraliste namurois, où l'index des six matières est le héros et mène à ses textes à la première personne.

## Scores /10
- Design 7 : hiérarchie nette, filets et bleu du logo cohérents ; à 1440 la colonne gauche du héros a un grand trou avant l'adresse.
- Usabilité 8 : matières visibles au premier écran, menu correct de 360 à 1200 px, formulaire avec messages clairs ; pas de téléphone.
- Créativité 6 : composition typographique juste mais calme, une seule image forte (Namur).
- Contenu 8 : texte sourcé, aucune invention trouvée ; une affirmation d'assurance trop ferme.
- Technique 8 : 0 erreur console, 0 lien mort sur 31, 0 débordement (320 à 1920), LCP mobile bridé 0,68 à 0,69 s, CLS < 0,001.

## Contrôles passés
- Grep déontologie (§ 9) : seules occurrences « expertises » (liste de prestations, sourcée) et « 6% » (hors texte visible). Aucun avis, chiffre de résultat, « spécialiste », cas client ; « obtenir réparation » et « décharge entièrement » reformulés.
- Formulaire : mise en garde au-dessus du bouton, `mailto:` seul, `data-endpoint=""`, validation et statut corrects, action `mailto:` sans JS.
- Mention maquette, logo KYW et `noindex` sur les 14 pages ; `lang="fr"`, un `h1`, lien d'évitement au premier Tab.
- axe (14 pages, 390 et 1440) : aucune violation sérieuse ni critique ; une modérée (F3-1).

## Findings

### F1
- **F1-1 · exactitude, prudence** · `src/pages/honoraires.astro:26` : « une assurance protection juridique **qui prendra en charge** les frais et honoraires de l'avocat ». La prise en charge dépend du contrat (plafond, exclusions). La page circulation a été corrigée en « peut prendre en charge », pas celle-ci, et `dossier.md` demande cette formule (il croit à tort que la page honoraires la porte déjà). Classé F1 et non F0 : la phrase vient du cabinet, est tempérée par « souvent » et ne promet pas de résultat. Correction : « qui peut prendre en charge les frais et honoraires de l'avocat, selon les conditions de votre contrat. »

### F2
- **F2-1 · mentions** · `src/pages/mentions.astro:12` : numéro de TVA absent, alors que `donnees.json` le donne (« assujetti (BCE) : BE 0770.266.706 »). Ajouter la ligne « TVA : BE 0770.266.706 ».
- **F2-2 · texte** · `src/pages/aide-juridique.astro:10` : sous le titre « Deux niveaux », le premier paragraphe est « Je considère en effet qu'il est de l'honneur du Barreau… ». Le « en effet » renvoie au chapeau et la phrase ne parle pas des niveaux. La placer avant le titre (sous le chapeau), sans « en effet » si elle reste isolée.
- **F2-3 · méta** · `src/pages/matieres/[slug].astro:9` : les six descriptions enchaînent deux deux-points, avec une majuscule après le premier (« Droit de la famille : Famille et jeunesse : divorce… », « Autres matières : À titre occasionnel : … »). Écrire une phrase (par exemple `resume` suivi de « Pierre Lothe, avocat à Namur. »).
- **F2-4 · SEO** · `src/layouts/Base.astro` : aucun JSON-LD (`ld+json` : 0 sur 14 pages), ni canonical, `og:*`, `twitter:card` (WARN de `audit.mjs`). Ajouter `LegalService` avec les seules données prouvées (nom, adresse, e-mail, géo, horaires ; pas de téléphone) et les balises OG avec une image.
- **F2-5 · données personnelles, performance** · `src/layouts/Base.astro`, `<head>` : polices chargées depuis `fonts.googleapis.com`, donc adresse IP transmise à un tiers, non signalée dans « Données personnelles ». Auto-héberger les deux polices et précharger celle du titre.
- **F2-6 · composition** · `src/styles/page.css:53` (`.hero-contact { margin-top: auto }`) : à 1440 x 900, plus de 300 px vides entre « Prendre contact » et l'adresse, qui flotte seule en bas de colonne (capture `.shots-avocat-lothe-legacy-revue1/home/`, `d-01-hero.png` ; même effet à 1024). Rattacher l'adresse au bouton, ou occuper l'espace avec les horaires publiés.

### F3
- **F3-1 · a11y** · `src/layouts/Base.astro`, `footer.close` + pied KYW : `landmark-no-duplicate-contentinfo` sur les 14 pages. Faire de `.close` une `section`.
- **F3-2 · liens** · mentions et aide juridique : « avocats.be » mène à l'accueil et non au code de déontologie ; le « Bureau d'aide juridique de Namur » est nommé sans lien. N'ajouter que des URL vérifiées.
- **F3-3 · parcours** · `/aide-juridique/` et `/honoraires/` : aucun bouton « Prendre contact » dans le corps, contrairement aux pages matières.
- **F3-4 · répétition** · `/a-propos/` : la liste « droit pénal, droit de la famille, droit des étrangers » apparaît dans la biographie et dans « Philosophie ».
- **F3-5 · typographie** · accueil à 1440 : « Besoin d'assistance ? Je / suis prêt à vous aider. » laisse « Je » en fin de ligne. Lier « Je suis » par une espace insécable.
- **F3-6 · image** · portrait de 255 x 236 px, seul fichier disponible, mou sur écran à haute densité. Demander un original au cabinet ; à défaut, l'afficher plus petit sur mobile.

## À trancher avant publication (pas à corriger par le réviseur)
- Téléphone en conflit (0472/43.63.43 sur le site, 0472 43 16 06 à la BCE) : aucun numéro affiché, à juste titre, mais le parcours « appeler » manque.
- Tarif de 110 € publié sans date : à confirmer par le cabinet.
- SAJ et SPJ : le site développe les sigles correctement (aide à la jeunesse, protection de la jeunesse) alors que le site du cabinet écrit « aide judiciaire » et « protection judiciaire » ; signaler cette correction au cabinet.

## Faux positifs de `QA-revue1.md` et des outils
- La « 404 » du QA (contraste 4,36, lien de 128 x 20 px) est `dist/404.html`, la 404 racine du dépôt, pas celle du site ; `404.html` du site n'a ni ce lien ni ce contraste.
- Logo KYW absent de certaines captures pleine page : image `loading="lazy"`, chargée après défilement.
- Filets d'index de longueurs inégales à 768 et 1024 : animation de tracé en cours ; les liens ont tous la même largeur.
- sloplint sur les URL servies (accueil, contact) : 1 FAIL « 97 mots sur un écran », qui est l'index des matières voulu ; non retenu.

## Ce qui est bien (à ne pas casser)
1. L'index des six matières au premier écran, avec un résumé concret par ligne.
2. Les textes à la première personne du cabinet, nettoyés de leurs coquilles et du « l'un des 6 avocats ».
3. Le formulaire honnête : mise en garde, e-mail préparé, « Rien n'a été envoyé par ce site ».
