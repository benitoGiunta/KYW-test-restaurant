# Revue legacy · Cabinet d’avocats Bouvier · passe 1

Verdict : A_CORRIGER (F0 : 0 · F1 : 2 · F2 : 7 · F3 : 6)

Lecture en une ligne de l'idée du site : un cabinet de famille installé dans sa maison de Beez, présenté par sa façade, ses trois adresses depuis 1967, ses matières et ses six visages, avec le téléphone partout.

## Scores /10

- Design 7 : sobre et cohérent (encre, ocre, façade réelle, portraits du cabinet) ; les têtes de page laissent un grand vide (planche contact/frais à 1440).
- Usabilité 6,5 : téléphone et adresse au premier écran à toutes les largeurs mesurées ; liste de 26 matières à doublons, liens qui ne ressemblent pas à des liens.
- Créativité 5 : la frise des adresses mise à part, listes et grille attendues.
- Contenu 7 : tout rattaché au dossier, aucun chiffre inventé ; une avocate manque sous « Droit familial », la politique de confidentialité n'énonce aucun droit.
- Technique 8 : 0 erreur, 0 débordement, 0 violation axe sur 15 pages à 1440 et 390 ; pas de JSON-LD.

## Contrôles faits

- Contrôle métier : 0 ALERTE. Les lignes « § 9 » (« licence de spécialisation », 3 lignes) sont des intitulés de diplômes sourcés sur les fiches (`site-actuel/textes/`), aucun titre de spécialiste : conformes. La balise « i> » est un artefact de l'extraction du script.
- Couples avocat ↔ matière (script, deux sens) : fiches et page Domaines concordent pour les six personnes ; « Le cabinet » comparé sur le texte extrait, concordant. Seul écart avec la source : F1-1. « Droit du travail » (Henri Lesne) repose sur la fiche annuaire notée dans `donnees.json`, permis par le § 3 (non revérifié en ligne).
- Tarifs : aucun montant publié ni affiché ; texte comparé à `frais-et-honoraires.txt` (écart : F2-5) ; article 459 non repris.
- Mentions contre le § 7 : dénomination, SRL, BCE 0740.852.544, adresse, `tel:`, `mailto:`, les six avocats (barreau prouvé, aucun pour L. Roiseux), Ordre, lien `avocats.be/deontologie`, protection des données : complet. Aucun assureur ni TVA publiés (IBAN écartés).
- Photos : `14-bureau-dossiers.jpg` non publiée ; aucun crédit.
- Formulaire : mise en garde présente ; JS coupé, bouton désactivé et URL inchangée ; envoi vide : 4 erreurs, focus sur « Nom ».
- Navigateur : 7 tailles (320 à 1440, 844x390) sans débordement ni texte sous 17 px ; 56 liens internes, 0 mort ; ancre depuis une fiche (cible à 24 px) puis retour (défilement 300 rendu) à 390 et 1440 ; menu (Échap, ancre sur la même page) ; Maj+Tab depuis le pied à 390, 900, 1440 sans focus masqué (en-tête non collant) ; pied KYW surchargé à 17 px.
- sloplint (`--render`, 15 URL) : 0 FAIL, 2 WARN, 54 waived, 3 rejected.
- Non vérifié : `https://kyngroup.be` (lien du paquet de pied, sans réponse depuis le conteneur).

## Findings

### F1 majeur

**F1-1 · Lise Roiseux absente de « Droit familial ».** `src/data/site.ts:72-73`, `/domaines-expertise/#droit-familial`.
Preuve : la page Domaines du cabinet (`domaines-expertise.txt`, l. 103-110) nomme sous « Droit familial » Geoffroy, Justine, Lise Roiseux et Claire ; `donnees.json` aussi. Le site n'en liste que trois et ouvre juste après une rubrique « Droit de la famille » pour Lise seule. Le visiteur qui cherche « familial » ne la trouve pas.
Correction : une seule rubrique (ancre et entrée de sommaire uniques, accueil compris) qui garde les deux libellés : « Droit familial : Geoffroy Bouvier, Justine Bouvier, Claire Guillaume ; droit de la famille : Lise Roiseux ». Le lien de la fiche de Lise vise cette rubrique.

**F1-2 · 42 liens d'avocats sous 44 px.** `src/styles/page.css:111` (`.rang__avocats a`), `/domaines-expertise/`.
Preuve : mesure à 320, 360, 390, 900, 1024, 1440 et 844x390 : 125 x 36 px ; la déontologie § 8 demande 44 px. Parcours prioritaire « trouver la matière ».
Correction : `display: inline-flex; align-items: center; min-height: 44px` sur ces liens.

### F2 mineur

**F2-1 · Rubriques quasi identiques côte à côte.** `site.ts:78-79` et voisines. « Droit de la circulation routière » / « Droit de la circulation » (Henri Lesne seul) ; « Droit de la responsabilité civile » / « … et des contrats ». Preuve : accueil et sommaire, 26 entrées (`cible/home-reduced.png`, `domaines-expertise-390.png`). Correction : regrouper chaque paire en une rubrique où chaque nom garde le libellé de sa fiche, comme F1-1.

**F2-2 · Liens indiscernables du texte.** Listes `.colonnes` : 26 matières sur l'accueil, sommaire de Domaines, « Les autres avocats » des six fiches. Preuve : `cible/home-reduced.png`, `henri-lesne-1440.png` : ni soulignement, ni couleur, ni flèche, alors que les matières des fiches sont soulignées. Correction : soulignement comme sur `.liste a`.

**F2-3 · « Préparer le message » sans aucun retour.** `src/pages/contact.astro:65`. Preuve : après envoi d'un formulaire rempli, le texte du formulaire est inchangé ; sans logiciel de messagerie, rien ne se passe. Correction : texte d'état (`role="status"`), sans « envoyé » : « Votre messagerie doit s'ouvrir avec le message prêt. Sinon, appelez le 081 25 01 00 ou écrivez à info@bouvier.be. »

**F2-4 · Confidentialité sans les droits.** `src/pages/privacy.astro`. Preuve : la méta annonce « responsable, contact et droits » et la page dit « Pour exercer vos droits » sans en citer un ; la source (`privacy.txt`, l. 67-76) liste accès, copie, rectification, suppression, refus, limitation, plainte, avec la réserve « ces droits ne sont pas absolus ». Correction : reprendre cette liste et sa réserve.

**F2-5 · « Prestations comprises » : liste rendue fermée.** `src/pages/frais-et-honoraires.astro:13`. Preuve : la source dit « Ils incluent les prestations **telles que** … ainsi que **toutes** les démarches habituelles » ; le site supprime « telles que » et « toutes ». Sur des honoraires, cela change la portée. Correction : « Les honoraires couvrent des prestations telles que : … ainsi que toutes les démarches habituelles… ».

**F2-6 · FAQ « Interjeter appel » : « Le Code judiciaire prévoit le délai ».** `src/pages/faq.astro:7`. Preuve : repris du cabinet, mais l'appel en matière pénale (matière pratiquée par trois avocats) relève du Code d'instruction criminelle ; déontologie § 1 (texte du cabinet douteux : ne pas reprendre). Correction : « La loi prévoit le délai… » et « les mentions et la forme prévus », et noter `a_verifier`.

**F2-7 · Aucun JSON-LD.** `src/layouts/Base.astro`. Preuve : `grep ld+json` sur `dist/bouvier-avocats/legacy/` : 0 page sur 15. Correction : `LegalService` avec nom, adresse, téléphone, e-mail et horaires du dossier, rien d'autre.

### F3 finition

- **F3-1** `src/pages/le-cabinet.astro:27` : `aria-label="L’équipe devant le cabinet"` sur une photo de cinq personnes pour six avocats ; `photos/index.json` demande « sans légende de composition ». Mettre « Devant le cabinet ».
- **F3-2** Fiches : la citation de Justine et de Lise paraît, pas celle de Thibault (présente dans `donnees.json` et sur sa fiche source) ; la reprendre.
- **F3-3** Accueil à 1440 : les entrées sur deux lignes (« … et des contrats », « … dommage corporel ») touchent les filets (`cible/home-reduced.png`) ; ajouter un `padding-block` à `.colonnes li`.
- **F3-4** `/privacy/` à 900 px et plus : lien « Politique de confidentialité complète du cabinet » haut de 25 px.
- **F3-5** `facade-1536.webp` 330 Ko (> 300 Ko) ; pas de `canonical` ni `twitter:card` (audit) ; favicon en pastille ocre générique.
- **F3-6** 184 à 200 px de vide sous les têtes de page à 1440 (gates 79 et 44c levés) ; cinq waivers sloplint au lieu de trois au plus, dont 49b rejeté par l'outil.

## Ce qui est bien (à ne pas casser)

1. Aucun contenu inventé : pas de chiffre, de « spécialiste » ni de tarif ; aide juridique limitée aux trois avocats que l'annuaire désigne.
2. Téléphone et adresse dans l'en-tête de chaque page dès 320 px, rendez-vous répété simplement.
3. Accessibilité de base solide : 17 px partout, pied KYW compris, formulaire étiqueté et inerte sans JS, ancres et retour arrière justes.
