# Revue portfolio · Helius Avocats · passe 1

Verdict : A_CORRIGER (0 F0, 2 F1, 3 F2, 4 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une ligne d'encre traverse chaque titre (papier au-dessus, noir dessous) et la réponse du cabinet s'écrit sous la ligne au fil du défilement, matière par matière.

## Scores /10
- design : 7. Parti net et cohérent (Spectral et Manrope, deux tons, aucun cliché) ; chapitres de l'accueil très vides (12 487 px de haut à 1440x900).
- usabilité : 6. Téléphone et adresse au premier écran de 320 à 1440 px ; texte tronqué au repos sur les chapitres épinglés.
- créativité : 8. La ligne d'encre dans le titre est une vraie signature, tenue jusqu'à l'image OG.
- contenu : 8. Tous les faits rattachés au dossier, libellés de matières fidèles à chaque fiche.
- technique : 7. Build OK, 0 lien interne mort, 0 débordement ; axe « serious » sur l'accueil et les 6 pages matières.

## Déontologie : contrôles faits, aucun F0
- Grep du § 9 sur `dist/` : « expertise » et « expert » sont des sujets ou des débours ; « 21 % » vient de la FAQ ; les « % » de Contact sont l'encodage de l'URL OpenStreetMap.
- ALERTE « préférentiel » levée : la fiche annuaire de Gilles Vandermeeren, relue en ligne le 24/12/2026, porte « Matière préférentielle » pour les matières affichées ; celle d'Eve Ramaekers ne le porte pas et la page dit « Matières ». « Accepte l'aide juridique » : Eve seulement, comme sur le site.
- Couples avocat / matière : accueil, 6 pages matières, fiches et « Pages matières » comparés à `donnees.json` et aux fiches, dans les deux sens : 0 écart.
- Honoraires : méthode, variation, TVA, débours et provisions identiques à `site-actuel/textes/faqs.txt` ; aucun montant ; « résultat obtenu » reste dans le bloc du taux horaire.
- Mentions : forme, BCE, TVA, adresse, téléphones, e-mails, barreau, Ordres, lien déontologie, protection des données présents.
- Formulaire : mise en garde au-dessus du bouton ; JS coupé, bouton désactivé et 0 requête à la touche Entrée ; `mailto:` correct avec « Zoé & fils ».
- Photos : salle de réunion et portraits, aucun dossier ni nom lisible. Aucune note de travail ni valeur fictive. Mention KYW, logo et `noindex` présents ; pied KYW à 17 px.

## Findings

### F1
- **F1-1 · accessibilité · `src/motion/setup.ts:40`** (SplitText). SplitText pose `aria-label` sur des `<p class="reponse">` et `aria-hidden` sur toutes les lignes. axe : `aria-prohibited-attr` serious, 7 nœuds sur l'accueil et 1 sur chaque page matière, à 390 comme à 1440 (axe lancé après défilement complet ; `QA-revue1` ne l'a pas vu). Un lecteur d'écran qui ignore l'`aria-label` d'un paragraphe perd le texte.
  Correction : `aria: 'none'` dans `SplitText.create` (lignes entières, l'ordre de lecture reste bon), puis relancer axe sur l'accueil et une page matière.
- **F1-2 · lisibilité · `src/motion/setup.ts:29-38` et `:56-60`**. Au bureau, l'écriture de la réponse est liée au défilement : quiconque s'arrête dans un chapitre lit une phrase coupée en plein mot, avec « Au cabinet, pour ce sujet » à demi-opacité. Preuves : planche QA accueil `d-02` et `d-03` (« nous entourent so », « services et d ») ; après sommaire > Urbanisme > « La matière » > retour arrière, au repos 6 s : « structuration spat » coupé, liens à 0,57 d'opacité (état mesuré : lignes `10.1%`, `101%`). Le texte ne se complète qu'en continuant à défiler.
  Correction : ne lier au défilement que la montée de l'encre (`--delta`) ; écrire la réponse au temps à l'entrée du chapitre (la branche mobile le fait déjà), ou au moins l'avoir entière avec `.mention` au début du pin (`pre = 1` implique `e = 1`). Revérifier le retour arrière à 1440 et 1280.

### F2
- **F2-1 · premier écran · `src/motion/setup.ts:46-50`**. À l'ouverture de l'accueil, la présentation s'écrit en 0,9 s + jusqu'à 3,2 s ; la devise et « Prendre rendez-vous » ne sont pleins qu'à la fin (`d-00-firstpaint` : titre seul ; à 390 px et 3,8 s, les deux sont encore gris). Public pressé ou stressé.
  Correction : durée totale sous 1,5 s et lien « Prendre rendez-vous » jamais masqué.
- **F2-2 · rythme de l'accueil · `src/pages/index.astro:24-30`, `src/styles/base.css:55`**. Six chapitres de 100svh plus 60 % de pin chacun pour deux à quatre lignes : 12 487 px à 1440x900, 10 428 px à 1280x720, et près de la moitié basse de chaque chapitre vide (`d-04-scroll`).
  Correction : réduire le pin (30 % ou aucun, lié à F1-2) et la hauteur des chapitres 2 à 6 (`min-height` 70svh).
- **F2-3 · Mentions, protection des données · `src/pages/mentions.astro:41`**. Le paragraphe est publié comme citation entre « » et parle de « La présente Politique », qui n'est pas cette page : on lit un extrait recopié, pas le cabinet. Le droit de réclamation auprès de l'autorité de contrôle, présent dans la politique du cabinet (`vie-privee.txt`), manque, comme la limitation et l'opposition.
  Correction : à la voix du site, avec les mots de la politique (« Responsable du traitement : Gilles Vandermeeren, rue Henri Lemaître 86 à 5000 Namur, BCE BE1035.286.146 »), sans guillemets ; ajouter la phrase de la source sur la réclamation et les droits.

### F3
- **F3-1 · typographie**. Espaces ordinaires avant « : » « ; » « % » et dans « » (accueil « La matière : … », Mentions, Honoraires, Rendez-vous) : poser des U+00A0. Au sommaire à 900 px, « 5. » se sépare d'« Environnement » ; la devise passe à la ligne sur « - Intégrité » à 1024x700 (`index.astro:13,16`).
- **F3-2 · fiches · `src/pages/avocats.astro:21-27`**. « Matières », « Matières préférentielles » et « Il pratique aussi » collent au paragraphe ou à la liste précédente : ajouter une marge haute.
- **F3-3 · cibles**. Nom-lien d'en-tête 61x21 à 390 px, noms « Me … » 36 px de haut, e-mail des Mentions 23 px, « L'aide juridique, sur AVOCATS.BE » 23 px (règle § 8 : 44 px).
- **F3-4 · transition**. Rideau plein écran de 0,8 s + 0,9 s à chaque changement de page (`setup.ts:90-97`) : descendre vers 0,45 s par phase.

## Ce qui est bien (à garder)
- La ligne d'encre à travers les titres, lisible de 320 à 1440 px, reprise sur `og.jpg`.
- Chaque avocat listé sur chaque matière avec le libellé exact de sa propre fiche.
- Navigation solide : Maj+Tab sans focus masqué (390, 900, 1440 ; 9 parcours), ancre du sommaire puis retour arrière à la bonne position, menu mobile fermé par Échap, mouvement réduit sans rien de caché.

## Mesures (scripts ciblés, serveur 5110 arrêté après chaque passe)
Largeurs 320, 360, 390, 844x390, 900, 1024x700, 1440x900 : 0 débordement, 1 `h1`, 0 texte sous 17 px, téléphone et adresse au premier écran. 1280x720, 1366x768 : non remesurés pour le premier écran. Une erreur console « Transition was aborted… Viewport size changed » vue une fois en émulation mobile, non comptée.
