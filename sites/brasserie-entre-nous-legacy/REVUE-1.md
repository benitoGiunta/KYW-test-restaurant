# Revue legacy · Brasserie Entre Nous · passe 1
Verdict : A_CORRIGER (0 F0, 1 F1, 5 F2, 5 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une page unique sombre et sobre, noir et blanc avec un seul rouge, qui sert la carte lisible en onglets, les horaires et le téléphone d'une brasserie namuroise, avec la viande grillée en ouverture.

## Preuves et limites
- `QA-revue1.md` absent pour ce site. Le dossier `.shots-brasserie-entre-nous-legacy-revue1/` contient seulement 8 captures desktop de l'accueil plus 4 captures clavier (`shootFailed` : navigateur fermé en cours de route, pas de mobile, pas de 404). Les captures datent de 22:51:51, après le `dist/` (22:51:41), donc valables. Je les ai lues par planche, puis complété par 3 scripts de mesure maison (serveur en processus, aucun PID à tuer) : 7 largeurs (320, 375, 390, 768, 1024, 1440, 1920), axe-core 390 et 1440 sur l'accueil et sur le vrai `404.html`, console et requêtes, 15 liens, clavier, formulaire, mouvement réduit, JS coupé, menu mobile, LCP et CLS en 4G lente (2 passes), captures mobile en 11 pas, planches lues : desktop, mobile, onglet « poissons ».
- Build : non relancé, le `dist/` est postérieur à `src/` (22:32), les build et index ont été faits par la QA du build. `sloplint --url ... --genre atmospheric --render` : 0 FAIL, 1 REFLEX, 0 WARN.

## Scores /10
- Design 7,5 : noir et blanc cohérents, un seul rouge réservé au CTA, grille de la carte très lisible (`d-02-scroll`, `m-01`) ; la section « Le coin du boucher » en gros chiffres est la seule vraie idée visuelle et elle répète la carte.
- Usabilité 8 : téléphone au premier écran à 1440 et 390 (`d-01-hero`, `m-00`), onglets clavier OK (flèches et Fin testés), menu popover ouvre, change de libellé et se ferme au clic (ancre à 88 px sous la nav), formulaire honnête (« Rien n'a été envoyé… »), 0 cible sous 24 px, focus 2 px visible sur 22 arrêts.
- Créativité 6 : exécution propre mais très retenue ; peu d'identité propre au lieu (photos de remplacement d'autres établissements).
- Contenu 6,5 : prix et plats conformes à `donnees.json` (49 prix, 0 écart relevé), mais une note interne visible (F1), un doublon de section et des photos qui ne sont pas du restaurant.
- Technique 8 : 0 débordement à 7 largeurs, 0 erreur console, 0 requête en échec, 0 lien mort (15 liens, 6 externes conformes au dossier), LCP mobile throttlé 780 à 852 ms, 0 violation axe sérieuse ou critique, mouvement réduit et JS coupé : tout visible. Points faibles : CLS et JSON-LD absent.

## Findings

### F1 (majeur)
- **T-note : note de suivi copiée du dossier dans le texte client.** `src/data/carte.json:224` : `"description": "prix non lisible sur l’image"` s'affiche sous « Tagliatelles au pesto et roquette » (onglet Les poissons, `poissons-1440.png` et `poissons-390.png` : « prix non lisible sur l'image » puis « prix à confirmer »). C'est une remarque interne du transcripteur, lisible par un visiteur. Correction : vider la description de cette ligne ; garder seulement le slot `prix à confirmer` déjà marqué.

### F2 (mineur)
- **F2-1 Photo du comptoir sans mention d'illustration.** `src/components/Services.astro` : la photo (tireuses d'un autre bar, Trougnouf CC BY 4.0) n'a aucune légende visible ; seule la salle porte « Photographie d'illustration, à remplacer par une photo de la salle ». Le texte du dist n'en compte qu'une occurrence (`grep -c "Photographie d"` = 1). Elle apparaît à côté de « Services et paiement » comme si c'était le comptoir de la brasserie. Correction : légende équivalente sous la photo du comptoir (« Photographie d'illustration, à remplacer par une photo du comptoir »). Même remarque pour le hero (photo de banque d'images) : légende discrète ou mention dans les crédits déjà présente, à garder.
- **F2-2 Deux `contentinfo` (axe `landmark-no-duplicate-contentinfo`, moderate, 1 nœud `.foot`, accueil et 404 à 390 et 1440).** `src/components/Footer.astro` pose `<footer class="foot">` et le paquet `kyw-footer` en pose un second. Ne pas toucher au paquet : remplacer `<footer class="foot">` par `<div class="foot">` (ou `<section aria-label="Coordonnées">`).
- **F2-3 CLS au-dessus du seuil 0,05.** Bureau : 0,0487 à 725 ms, sources `.hero__base`, `.nav__links`, `.nav__cta` ; mobile 4G lente : 0,064 (2 passes) ; la 404 est à 0. Cause probable : échange des polices Google (`display=swap`, ni préchargement ni métriques de repli). Correction : `<link rel="preload" as="font">` pour Sofia Sans Extra Condensed et Barlow, ou `size-adjust`/`ascent-override` sur le repli, puis remesurer.
- **F2-4 JSON-LD `Restaurant` absent** (`grep -c ld+json` = 0 sur `index.html`). Correction : un bloc avec nom, adresse (Rue des Carmes 83, 5000 Namur), téléphone, `openingHoursSpecification` des horaires du site, `servesCuisine`, sans `aggregateRating` ni image inventée.
- **F2-5 Répétition entre sections.** « Le coin du boucher » existe deux fois : onglet de la carte (H3, 8 lignes) et section dédiée (H2, 3 gros prix 16,90 / 23,00 / 25,50 € + la phrase des sauces à 3,00 €, déjà dans l'onglet). Deux titres identiques dans le plan du document. De plus `donnees.json` marque l'entrecôte à 23,00 € « à confirmer » alors que la section la met en 5xl sans réserve. Correction : soit retirer la section, soit lui faire dire autre chose que la carte (accompagnements seuls) ; renommer le titre pour que les H2/H3 ne soient pas homonymes.

### F3 (finition)
- **F3-1 Rail d'onglets mobile sans indice de défilement.** À 390 px, `.tabs` fait 698 px pour 358 visibles : 3 onglets sur 6 apparaissent, sans dégradé ni flèche (`m-01`). ETAT.md annonce « Début/Fin » : non visible. Ajouter un masque en dégradé sur le bord droit ou un onglet rogné plus marqué.
- **F3-2 `alt` des photos qui parlent du chantier.** « … : la vraie photo de la salle de la brasserie remplacera ce visuel » (idem comptoir) : l'alt doit décrire l'image ; garder le message de remplacement dans la légende.
- **F3-3 Téléphone avec espaces simples** (+32 81 22 16 31, 5 occurrences) : peut se couper en fin de ligne ; U+00A0 entre les groupes. Les 49 prix, les heures (« 9 h 00 ») et les « » sont déjà corrects.
- **F3-4 sloplint REFLEX 77** : section « Horaires » mince (72 % de large, 7 lignes, pas de visuel ≥ 300 px) ; l'ordre horaire puis accès côte à côte est acceptable, à étoffer seulement si la photo de salle réelle arrive.
- **F3-5 Catégorie à vérifier.** « Tagliatelles au pesto et roquette » (prix inconnu) est rangée sous « Les poissons » : vérifier sur `carte-img/` si l'image d'origine la met bien là. Les horaires du site d'origine (lun-mer 9 h 00 à 15 h 30…) contredisent Rankeat/Schlouk (`manques` de donnees.json) ; la page n'en dit rien, seul RAPPORT.md le signale. Acceptable pour une maquette, à confirmer avec le client.

## Vérifications conformes (pour le critère PUBLIABLE)
Build du `dist/` présent, 0 erreur console, 0 lien mort, 0 fait faux (nom, adresse Rue des Carmes 83, téléphone +32 81 22 16 31, e-mail, Facebook, Instagram, horaires du site, 49 prix, services, moyens de paiement identiques à donnees.json), 0 invention non marquée (aucun avis, aucune date, aucune histoire), 0 débordement, 0 violation axe critique, mention « Maquette KYW, certaines données sont illustratives » + logo KYW (`kyw-signature`, un seul) + `noindex` sur l'accueil et le vrai `404.html` (h1, title, lang fr, liens vers `/brasserie-entre-nous/legacy/`), un seul h1, `lang="fr"`, skip link en premier arrêt, vouvoiement, 0 tiret cadratin, 0 apostrophe droite. Le seul obstacle formel est F1 (note interne visible), les autres points sont des améliorations.

## Ce qui est bien (à ne pas casser à la révision)
1. La carte en onglets (rôles `tablist`, flèches, Fin, repli sans JS avec 6 panneaux visibles) : lisible, exacte, jusqu'à 320 px.
2. Le menu mobile en Popover (libellé Menu/Fermer, fermeture au clic, ancre à 88 px) et le formulaire sincère : aucun faux « merci ».
3. Le hero qui tient le titre et le CTA téléphone dans le premier écran à 390 et 1440, en noir et blanc avec un seul rouge ; le jour courant des horaires calculé en `Europe/Brussels`.
