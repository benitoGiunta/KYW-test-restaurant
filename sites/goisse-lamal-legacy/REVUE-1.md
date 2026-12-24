# Revue legacy · Goisse-Lamal & Associés · passe 1

Verdict : BLOQUANT

Un seul F0 (page Mentions incomplète au sens strict du § 9.4), corrigeable en une phrase. Aucun fait inventé ni faux relevé.

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le cabinet rural se lit comme un plan cadastral, où chaque matière est une parcelle et le bail à ferme la plus grande.

Scores /10 :
- Design 7 : la mosaïque de parcelles est propre à ce cabinet (accueil, og.jpg) ; les pages intérieures sont sobres et très semblables (listes à filets).
- Usabilité 7,5 : téléphone visible à toutes les largeurs testées et formulaire solide ; nom du cabinet absent des pages intérieures sous 640 px (F1).
- Créativité 6,5 : une idée forte sur l'accueil, reprise en repère sur les pages matière.
- Contenu 8 : textes du cabinet fidèles, couples avocat / matière exacts ; vie privée appauvrie.
- Technique 9 : sur 20 pages et la 404 à 320, 390, 768, 1024 et 1440 px, 0 erreur console, 0 requête en échec, 0 débordement, 0 texte rogné ; 0 violation axe à 390 et 1440 ; sloplint 0 FAIL, 2 WARN.

## Contrôles faits
- **Contrôle métier** (`QA-revue1.md`, journal `.logs/goisse-lamal-legacy-revue1-metier.log`) : aucune ligne ALERTE. Les extraits § 9 (« expertises », « experts ») viennent de la page Honoraires du cabinet et ne sont pas des titres. Les deux liens avocats.be répondent 200.
- **Avocat ↔ matière** : `src/data/site.ts` comparé à `donnees.json`, aux rubriques « Spécialisations » des fiches de G. Goisse et V. Lamal, aux fiches d'E. et R. Goisse et à l'annuaire. 7 matières, 0 couple non prouvé.
- **Barreau** : « Namur-Dinant » est donné par l'annuaire pour les quatre avocats.
- **Tarifs** : aucun montant publié. Page Honoraires comparée à `textes/honoraires.txt` en entier : pas de montant, pas d'honoraire de résultat, pas de « à partir de ».
- **Mentions** : dénomination, SRL, BCE 0632.719.320 et 0776.960.595, TVA, les deux adresses, `tel:`, les 5 `mailto:`, les 4 avocats, l'Ordre et le lien déontologie sont présents. Manque : voir F0-1.
- **Formulaire** : JS coupé, bouton inactif et 0 requête ; avec JS, `mailto:` bien encodé (« Zoé & fils », accents, retour à la ligne), matière préremplie, aucun message « envoyé », mise en garde au-dessus du bouton.
- **Premier écran** (320x568 à 1366x768, dont 844x390) : téléphone et adresse visibles sur l'accueil et Contact.
- **Clavier et mouvement** : focus jamais masqué (449 arrêts) ; menu mobile ouvert puis fermé par Échap ; 0 animation en reduced motion ; 0 animation en cours à 3 s.
- **Liens externes** : avocats.be, APD, les 7 articles et les 2 cartes répondent 200. LinkedIn répond 999 (anti-robot) ; kyngroup.be (paquet KYW) n'est pas joignable d'ici.
- **Balises** : mention maquette et `noindex` sur toutes les pages HTML.

## Findings

### F0 (bloquant)
- **F0-1 · deontologie · page Mentions sans la protection des données** · `src/pages/avocat-politique-de-confidentialite/mentions-legales.astro:22-24`.
  - Preuve : la section « Données personnelles » ne contient qu'un lien « Politique de vie privée » (planche bureau, `p-1440-mentions-legales`). Ni « responsable du traitement » ni son contact dédié n'y figurent, alors que le § 7 les demande et que le § 9.4 les cherche dans le HTML de cette page.
  - L'information existe à un clic, sur la page Vie privée.
  - Correction : ajouter avant le lien « Responsable du traitement des données : SRL G.L. & associés, rue Pépin 26, 5000 Namur, BCE 0632.719.320. Contact : avocats@goisse-lamal.be. » (adresse en `mailto:`), puis garder le lien.

### F1 (majeur)
- **F1-1 · nom du cabinet invisible sous 640 px** · `src/styles/page.css:202` (dans `@media (max-width: 40rem)`, ligne 187).
  - Preuve : planches mobiles à 390 px. L'en-tête ne montre que le monogramme de 34 px, dont le texte « Avocats associés » est illisible, puis le téléphone et « Menu ». Sur les pages matière, avocat, Honoraires, Contact et Mentions (hors corps du texte), « Goisse-Lamal » n'apparaît pas au premier écran.
  - Correction : afficher le nom sur deux lignes à côté du logo (la place existe à 360 et 390 px). Sous 360 px, une forme courte « Goisse-Lamal » ; vérifier à 320 px que le téléphone et « Menu » tiennent.

### F2 (mineur)
- **F2-1 · page « Planification patrimoniale et successorale », bloc à un seul avocat mal composé** · `src/components/Gens.astro:17` et `page.css:129-132`.
  - Preuve : `p-1440-avocat-planification…`. La colonne de droite commence par « Avocat, fondateur du cabinet » sans nom ; « Me Gaëtan Goisse » est 250 px plus bas, sous la photo. La biographie complète de la fiche est en plus répétée.
  - Correction : mettre le nom en tête de la colonne de texte et réduire ou retirer la biographie (un lien vers la fiche suffit).
- **F2-2 · vie privée réduite par rapport à celle que le cabinet publie** · `src/pages/avocat-politique-de-confidentialite/index.astro`.
  - Preuve : la page garde responsable, conservation, droits et « Ce site ». La source (`textes/avocat-politique-de-confidentialite-politique-de-protection-de-la-vie-privee.txt`, sections II à V) publie aussi les finalités, les destinataires et le secret professionnel avec les mesures de sécurité.
  - Correction : reprendre en bref les finalités, bases et destinataires réellement écrits dans la source, sans rien ajouter.

### F3 (finition)
- **F3-1** · `Plan.astro` / `page.css:69` : sur les pages matière, la parcelle courante n'a qu'un liseré fin, presque invisible (planche bureau, « Droit rural »). La marquer nettement (filet épais ou aplat), sans dépendre de la seule couleur.
- **F3-2** · `honoraires.astro:12` : « Ils tiennent compte de l'orientation du cabinet en matière rurale, patrimoniale et de liquidation » se comprend mal. La source cite aussi « des publications et de l'enseignement de la matière » comme éléments pris en compte. Reformuler au plus près, sans les « 40 ans » ni « spécialisation ».
- **F3-3** · `honoraires.astro:20` : « Maître » ici, « Me » partout ailleurs.
- **F3-4** · `equipe/[slug].astro:8` : la méta « avocat, fondateur du cabinet à Namur chez Goisse-Lamal & Associés » est lourde et laisse croire à une fondation à Namur (le cabinet est né à Gembloux). Écrire « Me Gaëtan Goisse, fondateur de Goisse-Lamal & Associés, avocats à Namur ».
- **F3-5** · métadonnées (audit) : description de 44 caractères sur Droit civil (les autres matières sont aussi très courtes) ; titre de 71 caractères sur Planification.
- **F3-6** · `contact.astro:13-17` : les aides vides (`.aide`) donnent des écarts inégaux entre Nom, E-mail et Objet, et un grand vide entre « Écrire » et « Nom » à 390 px (`p-390-contact`).
- **F3-7** · `contact.astro:22` : le `<noscript>` dit « écrivez ou appelez directement » sans les liens ; le § 4 les attend dans le `noscript` (ils sont juste au-dessus). Les y répéter.
- **F3-8** · `og.jpg` et mosaïque à 390 px : coupures « pa-trimoniale », « bâti-ments », « environne-ment ». Couper la césure sur les libellés et refaire l'image OG.
- **F3-9** · fiches G. Goisse et V. Lamal (`site.ts:32,36`) : « aux Facultés Notre-Dame de la Paix à Namur, à Leuven et à Louvain-la-Neuve » laisse croire à des Facultés dans les trois villes. Écrire « à Namur (Facultés Notre-Dame de la Paix), puis à Leuven et à Louvain-la-Neuve » (pour V. Lamal : « puis à Louvain-la-Neuve »).

## À confirmer avec le cabinet (rien à afficher sur le site)
- Bureau de Bruxelles : publié par le cabinet, sans unité d'établissement à la BCE.
- Lien LinkedIn : son adresse porte encore l'ancien nom « goisse.lamal.mailleux ».
- Les 7 liens d'actualités pointent vers l'ancien site WordPress ; ils casseront si la maquette le remplace.
- Conditions de paiement (intérêts, frais de 25 €, clause de 10 %) : non reprises, choix de la recherche.

## Ce qui est bien (à ne pas casser)
1. La mosaïque cadastrale de l'accueil, avec le bail à ferme en grande parcelle : elle tient de 320 à 1440 px sans texte rogné et sert aussi d'image OG.
2. Le contenu : matières et situations dans les mots du cabinet, sans « spécialisé » ni « 40 ans », aide juridique limitée aux deux avocats que l'annuaire indique, actualités datées avec l'avertissement sur 2020.
3. Le formulaire et le téléphone : rien ne part sans JavaScript, erreurs en texte de 17 px avec focus sur le premier champ, numéro toujours dans l'en-tête.
