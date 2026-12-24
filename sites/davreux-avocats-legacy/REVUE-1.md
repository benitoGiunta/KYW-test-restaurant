# Revue legacy · THALES Namur (davreux-avocats) · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 2 · F2 : 7 · F3 : 5)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la maison THALES en bandeau bleu nuit et filet or, avec pour le bureau de Namur un index « matière vers avocat ».

## Scores /10
- design 6,5 : sobre et cohérent (planches `home`, `avocats-namur`) ; l'index en deux colonnes porte la page, le reste est très typographique et les portraits sont petits.
- usabilité 7 : téléphone et adresse au premier écran à 320, 360, 390, 768, 1024x700, 1100, 1280x720, 1366x768 et 1440 (bas du bloc ≤ 110 px) ; les « Questions traitées » ne se repèrent pas (F1-2).
- créativité 5 : une seule idée (survol d'un nom qui allume ses matières, `davreux-avocats-legacy-signature.png`).
- contenu 6,5 : faits exacts, aucune invention relevée ; index incomplet (F1-1), accroche qui ne dit que les langues.
- technique 8 : 0 erreur console, 0 réponse ≥ 400, 25 liens internes et 17 des 18 externes en 200, 0 débordement sur 12 pages x 9 largeurs, axe 0 sur les pages du site capturées (accueil, avocats, 404) ; sloplint `--render` sur 10 URL : 0 FAIL, 1 WARN.

## Déontologie : aucun F0
- Grep § 9 : « Expert » = « Expertise immobilière » (intitulé repris de thales.be), « 000% » / « 067% » = encodage de l'URL Google Maps. Faux positifs.
- Contrôle métier (`QA-revue1.md`) : aucune ALERTE ; la seule ligne signalée est le même faux positif. Code de déontologie : https://avocats.be/deontologie en 200. Aucune police tierce.
- Couples avocat ↔ matière (script) : 27 couples sur 20 matières, aucun couple non prouvé ; 5 fiches identiques à `donnees.json`. Omissions en F1-1, portée d'un libellé en F2-6.
- Tarifs : aucun montant sur le site ; les taux des conditions générales de THALES Brussels ne sont pas repris.
- Mentions contre le § 7 : dénomination et SRL, BCE 0527.964.169, adresse, `tel:`, `mailto:` du cabinet et des 5 avocats, barreau des 4 avocats prouvés (aucun pour François Davreux, correct), Ordre, lien du code, RGPD : présents. TVA et assureur non publiés, donc absents.
- Aucun formulaire, témoignage, chiffre, promesse, « spécialiste », cas client ni note de travail. Pied KYW, mention et noindex sur les 12 pages.

## Findings

### F1
- **F1-1 · contenu · `src/data/contenu.json:167` (`namur`), `pages/index.astro:25`** : l'index « Les matières à Namur » annonce « Chaque matière renvoie aux avocats de Namur qui la pratiquent » mais omet 5 matières publiées sur leurs fiches : « Droit de l'immobilier » (Me Loute), « Gestion des sols et des déchets », « Droit de l'eau », « Carrières et installations industrielles », « Implantations commerciales » (Me Leprince). Un visiteur qui cherche l'immobilier à Namur ne le trouve pas dans l'index. Preuve : `.logs/davreux-avocats-legacy-revue1-couples.log`. Attendu : ajouter ces entrées à l'index (accueil et /matieres/), avec le seul avocat nommé par sa fiche.
- **F1-2 · usabilité · `src/styles/page.css:139`** : `.cabinet-mat summary { display: flex }` supprime le triangle natif. Les 6 « Questions traitées » de /matieres/ se lisent comme des intertitres gras sans contenu (planche `davreux-avocats-legacy-planche-d.png`, `…-m-matieres_.png` : « Social » cache 14 lignes sans aucun signe). Attendu : marqueur visible (chevron ou +/−) qui change à l'ouverture.

### F2
- **F2-1 · image · `pages/[slug]`, `components/Gens.astro`, `page.css:122,132`** : le portrait de Sylvianne Leprince (fichier 200x195) est affiché à 298x291 (x1,49) sur sa fiche et sur l'accueil mobile/tablette, contre `photos/index.json` (« ne pas agrandir au-delà de sa largeur ») ; `width: 100%; max-width: 298px` écrase l'attribut `width`. Attendu : `max-width` à la largeur du fichier pour ce portrait.
- **F2-2 · contenu · `pages/index.astro:12`** : sous « THALES, avocats à Namur », la seule phrase est celle des langues ; le premier écran ne dit pas ce que fait le cabinet. Attendu : une phrase reprise de `presentation` (« conseille les entreprises, les institutions publiques et privées, ainsi que les particuliers »), les langues ensuite.
- **F2-3 · image · `pages/index.astro:19`, `public/og.jpg`** : la salle 08 est de ville non précisée (`ne pas légender « Namur »`) ; posée à côté de « avocats à Namur » et, dans l'image de partage, à côté de « Rue du Lombard 67, 5000 Namur », elle passe pour le bureau de Namur. Attendu : retirer l'association avec l'adresse (OG typographique ou avec le détail de luminaires) et préférer au héros une composition qui ne localise pas la salle.
- **F2-4 · typographie · `pages/vision.astro` (h1)** : à 320 px, « pluridisciplinaire » est coupé au milieu du mot. Attendu : corps du `h1` réduit sous 360 px (ou césure `hyphens: auto` contrôlée).
- **F2-5 · parcours · `pages/contact.astro:26-30`** : la mise en garde « N'envoyez pas d'informations confidentielles dans un premier e-mail » est le 3e paragraphe de la section « Les honoraires », loin du bouton « Écrire à namur@thales.be ». Attendu : la placer sous les deux boutons de l'en-tête de page.
- **F2-6 · exactitude · `data/contenu.json:270` (« Expropriation »)** : Me Leprince figure sous « Expropriation » sans restriction, alors que sa fiche dit « expropriation des sites à réaménager et des sites contaminés ». Attendu : garder la portée (entrée distincte ou précision à côté de son nom).
- **F2-7 · SEO · `layouts/Base.astro`** : aucun JSON-LD `LegalService` (0 `ld+json` dans `dist/`). Attendu : nom, adresse, téléphone, e-mail, URL, sans horaires ni note.

### F3
- **F3-1 · rédaction** : filler repris de thales.be, à raccourcir : « Les risques […] sont omniprésents et transcendent votre activité », « vous accompagne à chaque étape de votre parcours » (`contenu.json:400,414`), « offre sur mesure […] tarifs qu'il veut raisonnables et transparents » (`vision.astro:23`) ; « Chaque dossier est traité ou supervisé… » répété accueil et « Le cabinet ».
- **F3-2 · français** : « Partner » (écrire « Associé ») ; fiche de Sylvianne Leprince : « avocat » puis « chargée ».
- **F3-3 · Mentions** (`informations-juridiques.astro:8,11,23`) : « (DAVREUX-AVOCATS-ASSOCIES) » redouble la dénomination ; « Informations légales du bureau de Namur. » n'apporte rien ; « barreau de Namur » et « Namur-Dinant » cohabitent ; le recours auprès de l'Autorité de protection des données n'est pas mentionné.
- **F3-4 · lisibilité** : sur /avocats-namur/, les 11 matières de Me Loute en un seul paragraphe à virgules (`m-03-scroll.png`) ; une liste se lit mieux.
- **F3-5 · pied KYW** (paquet partagé, non modifiable ici) : mention à 12 px, sous le seuil de 17 px de la déontologie § 8. À signaler au paquet, pas au site.

## À signaler au cabinet (pas un défaut du site)
- François Davreux est présenté par thales.be mais absent de l'annuaire AVOCATS.BE : statut (actif, honoraire) à confirmer avant tout envoi.
- « Sylvianne » (site) / « Sylviane » (annuaire).

## Faux positifs de `QA-revue1.md`
- Clavier « stuck » : 70 tabulations bouclent normalement (retour au `body`, 0 focus masqué, 0 sans contour, lien d'évitement en premier).
- `kyngroup.be` (lien du paquet KYW) : code 000 depuis ce conteneur, non vérifiable.
- « THALES Namur » dans les titres : voulu (enseigne publique, voir `dossier.md`).
- axe `color-contrast` : sur la 404 racine de `dist/`, pas sur celle du site.

## Ce qui est bien (à ne pas casser)
1. Téléphone et adresse dans le bandeau sur chaque page et à toutes les largeurs ; menu `popover` qui s'ouvre aussi sans JavaScript.
2. Index matière → avocat sans aucun rattachement inventé, avec surbrillance au survol et au focus.
3. Retenue déontologique : ni taux de Bruxelles, ni aide juridique, ni « experts » repris ; « barreau » absent quand il n'est pas prouvé.
