# Revue legacy · Proesmans Avocats · passe 1

Verdict : A_CORRIGER (0 F0, 1 F1, 6 F2, 7 F3)

Lecture en une ligne de l'idée du site (avant lecture de DESIGN.md) : la one-page d'origine remise au propre autour de la devise « avant / après », de la citadelle entière et du bordeaux du logo.

Scores /10
- Design : 6,5. Hiérarchie nette et palette tirée du logo ; la composition « titre à gauche, texte à droite » revient à presque toutes les sections (`cibles/accueil-1440.png`).
- Usabilité : 7. Téléphone visible dans la barre à 320, 360, 390, 961, 1024, 1100, 1280 et 1366 px ; « Matières » ne montre aucune des huit matières de l'avocat.
- Créativité : 4,5. Un seul geste (surligneur sous « avant » et « après »).
- Contenu : 6. Rien d'inventé ; doublons dans les solutions et une phrase d'aide juridique mal construite.
- Technique : 9. Build OK (QA), 0 erreur console, 0 violation axe, CLS 0, LCP mobile 1 328 ms, aucune requête tierce, sloplint `--render` sur 3 URL : 0 FAIL, 3 WARN.

## Déontologie et contrôles croisés (deontologie.md § 9)

- Contrôle métier (`QA-revue1.md`) : aucune ligne ALERTE, ni « à juger », ni « montant ». Trois liens avocats.be en 200, code lié, 0 police tierce, 404 du site présente. Rien à requalifier en F0.
- Grep § 9 sur `dist/` : seules occurrences = valeurs CSS et le code postal (« 45% », « 54% », « 205020% »). Aucun avis, chiffre, promesse, « spécialiste » ni « expert ».
- Couples avocat ↔ matière (script) : fiche 8, `donnees.json` 8, aucune en trop, aucune manquante ; « Matières préférentielles » = les 5 de l'annuaire. La famille et l'entreprise ne sont rattachées à personne.
- Tarifs : 0 « € » sur le site ; la source complète (accueil, ancienne page) ne publie que le mandat écrit. Reprise fidèle.
- Mentions contre § 7 (script) : dénomination, SRL, avocat et barreau, adresse, deux BCE, `tel:`, deux `mailto:`, Ordres, `https://avocats.be/deontologie` présents. Assureur et TVA non publiés. Réserve sur la SRL en F2-5.
- Formulaire : mise en garde présente ; sans JS, bouton `disabled` et Entrée ne quitte pas la page ; avec JS, « Zoé & fils » correctement encodé dans le `mailto:` ; « a@b » refusé ; aucun message « envoyé ».
- Jugé acceptable : la devise « ... pour éviter les ennuis après ! » (mot du cabinet, adage général) et « Confiez-nous vos impayés » (mot du cabinet, ne vise pas une personne en difficulté).

## Findings

### F1

**F1-1 · contenu et parcours · « Domaines d'intervention » et le formulaire ignorent les huit matières de l'avocat.** `src/pages/index.astro:36-49` et `:110-113`, `src/data/site.ts:32-66`.
- Preuve (script) : droit commercial, travail et social, RGPD, construction, sociétés, concurrence et consommation, droits intellectuels, informatique : 8 sur 8 absentes de la section `#matieres` et des options du `select`. Elles ne figurent que dans la fiche, sous le portrait. La meta description ne cite que les deux groupes.
- Effet : le lien « Matières » ne permet pas de savoir si le cabinet traite un litige de construction ou de travail.
- Correction : ajouter dans `#matieres` une rangée « Matières de Me Jean Proesmans » avec les huit intitulés (mots des sources, sans description ajoutée) et un lien vers la fiche ; les ajouter aux options du formulaire ; compléter la meta description. Ne rattacher ni la famille ni la liste « entreprise » à l'avocat.

### F2

**F2-1 · contenu · carte « Réorganisation judiciaire » vide et redondante ; « PRJ » jamais expliqué.** `src/data/site.ts:43,89`.
- Preuve : « Les réorganisations judiciaires (PRJ) font partie des missions du cabinet auprès des entreprises » répète la puce de la liste entreprise (`cibles/accueil-1440.png`).
- Correction : supprimer la carte (et son option du formulaire), ou la remplacer par une information générale exacte, sans chiffre : « La procédure de réorganisation judiciaire (PRJ) vise à préserver, sous le contrôle du tribunal, la continuité de tout ou partie d'une entreprise en difficulté. » Écrire le sigle en toutes lettres à sa première occurrence.

**F2-2 · contenu · le bloc « Médiation » ne dit rien de ce que fait le cabinet.** `src/data/site.ts:88`.
- Preuve : « Devant l'insatisfaction grandissante quant au fonctionnement de la machine judiciaire, des « techniques » pour résoudre les conflits sont remises au goût du jour. » Phrase reprise de l'ancien texte, guillemets ironiques sur « techniques », ton peu sobre envers la justice (art. 5.3 : dignité, discrétion).
- Correction : « La médiation fait partie des solutions proposées par le cabinet. Un tiers indépendant et neutre aide les parties à chercher elles-mêmes un accord. » Jamais « médiateur agréé ».

**F2-3 · exactitude · phrase d'aide juridique mal construite.** `src/pages/index.astro:85`.
- Preuve : « un avocat est désigné par le Bureau d'aide juridique (BAJ) de Namur, gratuitement ou partiellement gratuitement selon les revenus » : c'est la désignation qui paraît gratuite.
- Correction : « En deuxième ligne, un avocat est désigné par le Bureau d'aide juridique (BAJ) de Namur ; son intervention est gratuite ou partiellement gratuite selon les revenus. »

**F2-4 · parcours · honoraires et aide juridique introuvables.** `src/pages/index.astro:81`, `src/data/site.ts:24-30`.
- Preuve : la section `#honoraires` s'intitule « Un mandat écrit », n'a aucune entrée dans la barre ni dans le menu mobile (`cibles/menu-390.png`), et l'aide juridique est au troisième paragraphe.
- Correction : titre « Honoraires et aide juridique » (le mandat écrit en chapô) et entrée « Honoraires » dans `nav`, en vérifiant la barre sur une ligne à 961 px (sinon entrée dans le menu et lien depuis « Le cabinet »).

**F2-5 · Mentions et pied · deux numéros d'entreprise sans rôle expliqué.** `src/components/Pied.astro:6`, `src/pages/mentions-legales/index.astro:15-18`.
- Preuve : chaque page affiche « Numéros d'entreprise : 0831.822.312 et 0835.333.316 » sans les nommer. La SRL ne vient que de la BCE (absente du site du cabinet et de la base KYN) et le dossier la marque « à vérifier » comme responsable.
- Correction : retirer les deux numéros du pied (ils restent nommés dans les Mentions) ; ne pas affirmer de lien non prouvé ; consigner en `a_verifier` (données ou RAPPORT) la question « quelle structure édite le site ».

**F2-6 · SEO · aucun JSON-LD.** `src/layouts/Base.astro`.
- Preuve : `grep -c ld+json` = 0 sur l'accueil et les Mentions.
- Correction : `LegalService` avec nom, adresse, téléphone, e-mail, URL ; aucun horaire ni donnée absente du dossier.

### F3

- **F3-1** `src/pages/index.astro:58` : « Avocat associé, Barreau de Namur-Dinant, avocat depuis 2002. » (« avocat » répété, majuscule en milieu de phrase). Proposer « Avocat associé au barreau de Namur-Dinant. Avocat depuis 2002. »
- **F3-2** `index.astro:94` et `:122` : « Ce formulaire prépare ... dans votre messagerie » dit deux fois dans la même vue (`cibles/accueil-1440.png`). Garder la mise en garde, remplacer le chapô par une phrase qui ne la répète pas.
- **F3-3** `mentions-legales/index.astro:21` : « Ordre des avocats ..., Ordre des barreaux ... (AVOCATS.BE). » sans verbe. Ajouter « Ordres de rattachement : ».
- **F3-4** `Pied.astro:5-7`, `src/styles/page.css:119` : l'identification du pied est composée en grand serif (`--text-xl`) et pèse plus que le contenu à 390 px (`404-site/planche.png`) ; elle répète adresse, téléphone et e-mail affichés juste au-dessus. Passer en `--text-md`.
- **F3-5** `site.ts:87,90` : « Nous pratiquons », « Nous assurons » au milieu d'un texte à la troisième personne (« Le cabinet ... »). Mots du cabinet : harmoniser ou assumer.
- **F3-6** `Base.astro` : ni `rel="canonical"` ni `twitter:card` (audit, 2 WARN par page).
- **F3-7** `index.astro:52-57` : à 390 px, l'ancre « Avocat » montre d'abord le portrait ; le nom arrive à y = 696 px sur 844, donc sous la ligne de flottaison sur un écran plus court. Réduire la hauteur du portrait sur mobile.

## Vérifications sans défaut (pour la révision)

- Aucun débordement ni texte coupé de 320 à 1440 px, y compris 844x390 et 640x400.
- Ancres depuis les Mentions à 390 et 1440 px : titres sous la barre (sauf F3-7) ; menu mobile fermé après clic ; menu utilisable sans JS.
- Focus jamais masqué à 320 et 390 px (attente de 1,2 s après Tab, défilement doux) ni à 1440 px ; le « focus invisible » de `QA-revue1.md` est un faux positif (contour plein 2 px).
- Survols « couleur seule » et « contraste à revoir » (2) du QA : sans violation axe, non retenus.
- Photos : portrait et deux vues de Namur conformes à `photos/index.json`, route écartée, citadelle au ratio d'origine (CC BY-ND), crédits présents ; `og.jpg` à jour. À la correction, refaire `og.jpg` seulement si le premier écran change.
- Hors portée de la variante : mention KYW en 12 px et lien `kyngroup.be` (connexion coupée depuis ce conteneur) appartiennent à `packages/kyw-footer`.

## Ce qui est bien

1. Le premier écran donne nom, devise, adresse, « Appeler » et « Écrire », avec le téléphone dans la barre à toutes les largeurs mesurées.
2. Discipline des sources : matières du site et matières préférentielles de l'annuaire séparées, famille rattachée à personne, texte périmé de 2009 et citation latine écartés.
3. Formulaire honnête et robuste (mise en garde, rien sans JS, erreurs claires, brouillon `mailto:` bien encodé).
