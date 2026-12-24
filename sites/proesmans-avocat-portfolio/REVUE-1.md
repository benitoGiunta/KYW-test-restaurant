# Revue portfolio · Proesmans Avocats · passe 1

Verdict : **A_CORRIGER** (0 F0, 1 F1, 6 F2, 5 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : deux « portes » (famille, entreprise) se partagent l'écran en deux couleurs, et les solutions communes se font glisser d'un côté ou de l'autre sur la ligne de partage.

## Scores /10
- Design 7 : partage craie / bordeaux tenu sur les 9 pages, typographie nette ; le bas du premier écran reste vide à 1440x900 (`home/d-01-hero.png`).
- Usabilité 6,5 : téléphone et adresse au premier écran de 320 à 1366 px ; mais consigne en jargon, navigation de public doublée à 1440 px, cibles sous 44 px.
- Créativité 6 : les deux portes sont une idée lisible ; la « couture » déplace des fragments de phrase sans rien apprendre (`cible/couture-part.png`).
- Contenu 7,5 : faits rattachés au dossier, rien de chiffré ni d'inventé ; une phrase du cabinet réécrite, « l'équipe » pour un seul avocat.
- Technique 9 : axe 0 violation sur 9 pages à 1440 et 390, 0 débordement, 0 erreur console, 360 liens et ressources sans mort, CLS 0, rien ne part sans JavaScript.

## Contrôles de déontologie et croisés (passe 1)
- Grep § 9 : seuls des pourcentages de CSS et d'URL. Contrôle métier : aucune ligne ALERTE, ni « à juger », ni montant ; `https://avocats.be/deontologie` et `/aide-juridique` en 200. Rien à juger.
- Couples avocat ↔ matière : un seul avocat ; ses 3 matières et 5 matières préférentielles sont identiques à `donnees.json` et à l'annuaire. La famille n'est rattachée à personne, sur aucune page.
- Tarifs : aucun montant, ni publié ni affiché. Le mandat écrit reprend la phrase du cabinet.
- Mentions contre § 7 : dénomination, avocat et barreau, adresse, `tel:`, les deux `mailto:`, BCE, Ordre, lien du code, vie privée présents ; assureur et TVA non publiés ; aucun sessionStorage ni cookie dans `src/`. Voir F2-4 (ligne SRL).
- Formulaire : mise en garde v2 au-dessus du bouton, bouton désactivé sans JavaScript, `noscript` avec téléphone et e-mail, aucun message « envoyé ».
- Aucun avis, résultat, comparaison, « spécialiste », question à une personne en difficulté, photo de banque ni cliché.

## Findings

### F1 majeur
- **F1-1 · La « couture » est incompréhensible et n'apporte aucune information** (`src/components/Couture.astro:22`, `src/data/site.ts:88-101`).
  - Preuve (`cible/couture-part.png`, `cible/couture-ent.png`) : la consigne visible « Sur la couture : passez une solution d'un côté. » emploie le vocabulaire du concepteur ; un visiteur ne sait ni ce qu'est la couture ni ce que « passer une solution » produit.
  - Le résultat est une seule phrase coupée en deux : « Confiez-nous vos impayés. » d'un côté, « Nous pratiquons le recouvrement sur toute la Belgique. » de l'autre. Pour la médiation, le côté particulier affiche « Des « techniques » pour résoudre les conflits sont remises au goût du jour. », fragment orphelin qui commence par « Des ».
  - Rien ne distingue particulier et entreprise ; le lien « Voir » renvoie à la même phrase, plus bas. La pastille « Médiation » flotte au centre sans texte.
  - Correction attendue : retirer le mot « couture » ; écrire une consigne en clair (« Vous êtes particulier ou entreprise ? ») ou intituler le bloc « Pour les deux » ; montrer pour chaque solution la phrase entière du cabinet dès l'arrivée, quel que soit le côté ; aucun fragment.

### F2 mineur
- **F2-1 · Phrase du cabinet réécrite** (`src/data/site.ts:98`). Source : « Devant l'insatisfaction grandissante quant au fonctionnement de la machine judiciaire, des « techniques » pour résoudre les conflits sont remises au goût du jour. » Le site écrit « … quant au fonctionnement de la justice, le cabinet propose la médiation. » La seconde moitié n'est pas dans la source et lui prête un motif. Correction : la phrase source entière, ou un libellé neutre (« Médiation : une des solutions proposées par le cabinet »).
- **F2-2 · « l'équipe » alors qu'un seul avocat est présenté** (`src/data/site.ts:14`, accueil). `dossier.md` § Avocats demande le singulier ou « le cabinet ». Correction : « Situé à Namur, le cabinet œuvre dans différents domaines du droit depuis 2002. Il couvre… ».
- **F2-3 · Jargon de la métaphore dans les libellés** : « L'autre porte : entreprise », « L'autre porte : famille » (bloc plein entre le bouton et la liste à 390 px, `cible/390-particuliers_.png`), « Voir le côté entreprise » (`src/data/site.ts:68`). Correction : « Voir aussi : entreprise et vie professionnelle », « Voir le droit des entreprises ».
- **F2-4 · SRL en Mentions que ni le site du cabinet ni la base KYN ne citent** (`src/data/site.ts:40-43`, « PROESMANS Jean - Avocat, SRL : 0835.333.316 »). Déontologie § 3 (v2) et § 7 : BCE tiré de la base KYN ou du site, l'écart se note dans `dossier.md` et `a_verifier`. Source actuelle : BCE seule, rattachement non publié. Correction par défaut : retirer la ligne et garder le point en `a_verifier` (déjà dans `dossier.md`) ; à rétablir si le cabinet confirme que la SRL est la structure exploitante.
- **F2-5 · Étiquette qui répète le titre et navigation en double** : pastilles « Honoraires », « Contact », « Votre avocat » au-dessus du h1 identique (`src/components/Seuil.astro:8`, `cible/planche-1440.png`) ; à partir de 1440 px, l'en-tête des pages de parcours affiche « Famille Entreprise » puis, à côté, la bascule « Famille | Entreprise » (`cible/1440-entreprises_.png`). Correction : retirer la pastille quand elle redit le h1 ; retirer la bascule de l'en-tête ou les deux entrées de navigation qu'elle double.
- **F2-6 · Cibles sous 44 px** (déontologie § 8). Mesuré : navigation 42 px, liens de pied 33 px, « Itinéraire », code de déontologie et e-mails 33 à 37 px, marque 89x31 et bascule 32 px à 390, « Voir » de la couture 29x31. Correction : `min-height: 44px` sur les liens seuls sur leur ligne et sur les commandes (pas sur les liens de prose).

### F3 finition
- **F3-1** · Bande du nom sur l'accueil : téléphone et adresse ne partagent pas la ligne de base à 1440 et 1280 px (4 px d'écart, `home/d-01-hero.png`), et le numéro est répété 30 px sous celui de l'en-tête (`Couture.astro:10` et `:86`).
- **F3-2** · Au téléphone, « · Successions » commence la ligne par le point séparateur à 320, 360 et 390 px (`cible/fs-390.png`). Correction : lier le point au mot qui le précède par une espace insécable (`Couture.astro:16`).
- **F3-3** · Page Contact : adresse en italique par le style natif d'`<address>`, seule de tout le site (`src/pages/contact.astro:14`). Correction : `font-style: normal`.
- **F3-4** · Pied KYW à 12 px (mention et « Réalisé par »), sous les 17 px du § 8. Composant commun `packages/kyw-footer` : à surcharger dans le site ou à traiter dans le paquet, pas ici.
- **F3-5** · Accueil à 1440x900 : environ 120 px vides sous les boutons des portes et sous la pastille « Médiation » ; la composition paraît inachevée. À reprendre avec F1-1 (phrases visibles dès l'arrivée).

## Ce qui est bien
1. Aucune invention : ni montant, ni horaire, ni matière prêtée ; les sections sans matière n'existent pas.
2. Premier écran robuste : téléphone et adresse lisibles de 320x568 à 1366x768, aucun titre coupé ; focus jamais masqué (175 tabulations sur deux pages) ; ancres et navigation correctes.
3. Formulaire sobre et sûr : mise en garde en clair, rien ne part sans JavaScript, liste des matières filtrée par public.

## Preuves
QA de l'agent captures (`QA-revue1.md`) et captures ciblées dans `.shots-proesmans-avocat-portfolio-revue1/cible/` ; journaux `.logs/proesmans-avocat-portfolio-revue1-mesure.log` et `-inter.log`. Non mesuré : zoom 200 %, LCP sous CPU bridé.
