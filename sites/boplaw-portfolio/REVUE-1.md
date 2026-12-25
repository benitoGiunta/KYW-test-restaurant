# Revue portfolio · Boplaw Avocats · passe 1

Verdict : **BLOQUANT** (1 F0, correction d'une phrase dans la page Mentions).

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : les dix matières forment une pile de panneaux qu'on feuillette, chacune avec sa scène au trait et l'avocat qui la traite.

Scores /10 :
- Design 7 : palette bleue et scènes au trait cohérentes ; vides à droite de la photo de groupe et dans les panneaux de l'accueil (`p2.png`, voir preuves).
- Usabilité 6,5 : téléphone et adresse au premier écran de 320 à 1366 px ; matière présélectionnée dans le formulaire et dix panneaux avant l'index.
- Créativité 8 : la pile et les scènes dessinées ne ressemblent pas à un site de cabinet type ; aucun cliché (balance, marteau, colonnes).
- Contenu 7,5 : matières, couples avocat / matière et tarifs exacts ; chapôs répétés dans les pages matière.
- Technique 8,5 : 0 erreur console, 0 violation axe (QA), 0 lien interne mort sur 580, 0 débordement, rien de mobile au repos.

## Contrôles de déontologie

- Contrôle métier (QA-revue1) : aucune ligne ALERTE. Les trois lignes « montant » (50, 65, 90, 110 à 150 euros) sont sur la page Honoraires seule, avec leurs conditions : conformes. Liens avocats.be en 200.
- Grep du § 9 : deux occurrences (`2028%`, `205000%` sur Contact), encodage d'URL de la carte : faux positifs.
- Couples avocat ↔ matière : fiches, pages matière et panneaux comparés à `donnees.json` et aux textes source : aucun rattachement sans source (Dassonville ↔ pénal : annuaire).
- Tarifs contre la page source entière : quatre montants exacts ; critères, forfait, provisions, états de frais et encodage à la minute repris. « Résultat obtenu » reste un critère parmi cinq : conforme.
- Mentions contre le § 7 : tout présent (BCE, TVA, adresse, téléphone, e-mails, quatre avocats et barreau, deux Ordres, code) ; un écart sur le RGPD (F0-1).
- Formulaire : mise en garde exacte, bouton `disabled` sans JS (Entrée ne déclenche aucune requête), actif après navigation client, aucun stockage. Photo `bureau.webp` agrandie : aucun nom lisible sur les dossiers.

## Findings

### F0

- **F0-1 · deontologie (§ 7)** · `src/pages/mentions.astro:20`. « Responsables du traitement : les avocats associés François Sion, … ». Le § 7 impose « responsable du traitement = le cabinet ». Le site source écrit « Personne responsable » (un contact), que la maquette transforme en quatre responsables du traitement. Correction : « Responsable du traitement : Boplaw Avocats (SNC Sion, Etienne, Lambert & Dassonville), Rue Rogier 28, 5000 Namur. Contact : info@boplaw.be, +32 81 23 05 02. » Signaler l'écart en `a_verifier`.

### F1

- **F1-1 · formulaire** · `src/pages/rendez-vous.astro:24`. Sans `?matiere=`, « Droit de la famille » est présélectionné (mesuré après un clic sur « Rendez-vous » dans l'en-tête ; visible aussi à 390 px). Qui ne touche pas la liste prépare un e-mail « Matière : Droit de la famille » pour un dossier pénal ou de bail. Correction : « Je ne sais pas » sélectionné par défaut, ou une première option vide « Choisir une matière » (et ne rien écrire dans le corps si elle reste).

### F2

- **F2-1** · `src/pages/index.astro:35-40`. Panneaux à plusieurs avocats (Biens, Responsabilité, Bail) : seul le premier est nommé, les autres sont des vignettes minuscules au nom masqué (`classe sr`). Le premier paraît seul responsable de la matière. Preuve : `home/d-02-scroll.png`, `m-02-scroll.png`. Correction : afficher tous les noms.
- **F2-2** · `src/pages/index.astro`. L'accueil impose dix panneaux plein écran avant « Toutes les matières » ; le premier panneau ne propose aucun accès à la liste (seul l'en-tête, ou le menu au téléphone). Correction : un lien « Les dix matières » dans le premier panneau, vers l'index ou `/matieres/`.
- **F2-3** · `src/data/site.ts:19`. La description de l'accueil (reprise en OG, Twitter et 404) liste neuf matières : « responsabilité, assurances et circulation routière » manque.
- **F2-4** · `src/pages/404.astro:11-12`. « Cette pièce manque à la pile » et « Revenir à la pile » : jargon de la maquette, aucun texte visible ne dit que la page est introuvable. Correction : « Page introuvable » (h1 ou ligne visible) et « Revenir à l'accueil ».
- **F2-5** · `src/pages/matieres/[id].astro:18` et section « Ce que recouvre la matière ». Sur Droit commercial, le chapô est répété mot pour mot comme texte de section (audit WARN) ; bail, roulage, responsabilité le paraphrasent. Correction : ne pas afficher le paragraphe quand `texte` est nul ou égal au chapô.
- **F2-6 · accessibilité (§ 8)**. Cibles de 23 px : e-mail et téléphone des Mentions, « Conditions sur AVOCATS.BE » aux Honoraires (mesure à 390 et 1440). Correction : 44 px pour ces liens seuls sur leur ligne. (Le « Réalisé par » de 24 px vient du paquet KYW, non modifiable ici.)

### F3

- **F3-1** · À 320×640, la barre basse « Rendez-vous / Appeler » couvre le bouton « Rendez-vous pour cette matière » du premier panneau (`elementFromPoint` → `jumele__a`).
- **F3-2** · Aucune espace insécable dans le HTML : une quarantaine d'espaces simples avant « : » et « ; », qui peuvent passer à la ligne.
- **F3-3** · Numérotation décorative « 01 / 10 », « 01 … 10 » dans l'index et surtitre « Matière 06 » au-dessus de chaque titre de matière.
- **F3-4** · Scène de Droit commercial : un achat de pain en boulangerie, sans rapport avec les contrats de distribution, le bancaire ou le recouvrement. Avocats et Contact partagent la même scène de porte.
- **F3-5** · « Les pratiques du commerce » : intitulé ancien repris du cabinet ; à garder dans `a_verifier` (déjà noté).
- **F3-6** · Accueil : la rangée des quatre noms sous la photo de groupe peut se lire comme une légende par position, alors que l'ordre des personnes diffère (chaque nom a son portrait). La séparer de la photo ou la placer à côté, ce qui comblerait aussi le vide à droite.
- **F3-7** · Honoraires : « Maître Étienne accepte l'aide juridique. La première ligne (premiers conseils) est gratuite » peut faire croire à un premier conseil gratuit chez lui, à côté des 50 euros. Placer l'explication générale d'abord, puis la phrase sur Maître Étienne dans un paragraphe séparé.
- **F3-8** · Formulaire : si aucune messagerie n'est configurée, « Préparer l'e-mail » ne produit rien de visible. Ajouter sous le bouton le téléphone et l'adresse e-mail, affichés aussi avec JS.

## Ce qui est bien (à ne pas casser)

1. Premier écran : nom, « Avocats à Namur », adresse et téléphone visibles de 320 à 1366 px, sans débordement.
2. Contenu sobre et sourcé : ni « spécialisé » ni « expert », aide juridique limitée à Maître Étienne, barème complet dans un seul bloc.
3. Formulaire et mouvement : rien ne part sans JS, préremplissage par `?matiere=`, ancres de fiches justes après navigation client, aucun mouvement au repos.

## Preuves et limites

- Captures QA : `/home/user/KYW-test-restaurant/.shots-boplaw-portfolio-revue1/` (accueil, matières, 404).
- Captures ciblées de cette revue (avocats, contact, honoraires, mentions, rendez-vous, pages matière, 320 à 1440 px, menu, sans JS) : scratchpad de session, non conservées. Mesures dans `.logs/boplaw-portfolio-{mesure,inter,menu,menu2,skip}.log`.
- Cinq pages matière sur dix n'ont pas été capturées une à une (même gabarit) ; leur texte a été relu dans le HTML.
- Le serveur a été arrêté par son PID.
