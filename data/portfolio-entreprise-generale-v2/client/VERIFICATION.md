# Vérification des données : Entreprise Depasse (Malonne)

Rôle 01b, 24/12/2026. Sources relues : `site-actuel/pages/*.txt` (texte des 6 pages du site, téléchargées et extraites
le 23/12/2026 : `accueil`, `renovation`, `amenagement-interieur`, `amenagement-exterieur`, `galerie-photos`,
`contact-entreprise-de-renovation`), `site-actuel/pages/kbo.txt` (fiche KBO), `dossier.md`, `photos/index.json`.
Relecture par script (156 champs texte du brut : 109 retrouvés mot à mot, 47 écarts tranchés un à un ci-dessous ; les
reformulations courtes de titres et de listes dont tous les mots sont dans la source sont gardées).
`donnees-brut.json` est la copie intacte reçue.

**Totaux : 17 corrections, 6 retraits, 4 complétions, 27 lignes d'interdits.**

## Corrections (17)

| # | Champ | Avant | Après | Preuve |
| --- | --- | --- | --- | --- |
| C1 | `entreprise.slogan` | `null` | « Vos projets de construction et rénovation prennent vie, avec passion et exigence. » | accueil.txt : « Avec l'entreprise Depasse, vos projets de construction et rénovation prennent vie, avec passion et exigence. » |
| C2 | `entreprise.adresse.commune` | « Malonne (Namur) » | « Malonne » | accueil.txt : « B-5020 Malonne » (le « (Namur) » est un ajout SEO de titre, pas l'adresse) |
| C3 | `zone.communes[0]` | « Malonne » | « Malonne et environs » | renovation.txt : « Nous travaillons partout autour de Malonne et ces environs » |
| C4 | `services[*].segment` | `neuf`, `renovation`, `extension`, `energetique`, `interieur`, `exterieur` | ids de la fiche : `neuf-sur-plan`, `reno-globale`, `extension`, `renov-energetique`, `artisan-tous-travaux`, `null` | les anciens ids n'existent pas dans `fiche-metier.json` ; l'aménagement extérieur n'a pas de segment dans la fiche |
| C5 | `services.construction-neuve.inclus[1]` | « Égouttage » | « Travaux d'égouttage » | renovation.txt : « Travaux d'égouttage » |
| C6 | `services.construction-neuve.inclus[4]` | « Ossature bois » | « Ossature bois écologique » | renovation.txt : « Ossature bois écologique » |
| C7 | `services.interieur.inclus[0]` | « Carrelage » | « Pose et finitions de carrelage » | amenagement-interieur.txt : « la pose du carrelage ; travaux de finitions carrelage » |
| C8 | `services.interieur.inclus[1]` | « … et enduisage des plaques » | « … et enduit des plaques » | amenagement-interieur.txt : « l'enduis des plaques » (coquille de source corrigée : enduit) |
| C9 | `services.interieur.inclus[2]` | « Isolation des murs et des sols » | « Isolation intérieure des murs et des sols » | amenagement-interieur.txt : « l'isolation intérieure des murs et des sols » |
| C10 | `services.interieur.inclus[3]` | « Salle de bain, douche italienne, sanitaires » | « … sanitaires et WC » | amenagement-interieur.txt : « tous les travaux de sanitaires dont l'installation de wc » |
| C11 | `services.interieur.inclus[4]` | « Grenier » | « Aménagement de grenier » | amenagement-interieur.txt : « l'aménagement de pièces telles que le grenier » |
| C12 | `realisations.annexe-brique-foncee.texte` | « … blocs et acier, parement … » | « … blocs et structure métallique, parement … » | index.json annexe-07 : « blocs et structure métallique » |
| C13 | `realisations.maison-brique-baie-cintree.texte` | « … arche coffrée et armée sur place … » | « … arche coffrée et armée … » | index.json neuf-04 : « coffrage et armature d'une grande arche » (« sur place » non prouvé) |
| C14 | `realisations.batiment-en-pierre.texte` | « Bâtiment ancien : isolation de façade puis pignon vitré. » | « Bâtiment ancien en pierre : isolation de façade, pignon vitré. » | index.json transformation-01 à 03 ; dossier.md : l'ordre avant/après est « à confirmer », « puis » retiré |
| C15 | `engagements` | 5 chaînes dont 4 titres seuls et 1 texte seul (« Des échanges clairs, du devis à la fin de chantier ») | 5 objets `{titre, texte}` repris mot à mot | accueil.txt, « Nos engagements » (leçon commun.md du 22/12 : la chaîne seule tronquait « La transparence ») ; **le socle doit lire `{titre, texte}`** |
| C16 | `methode[3]` (devient `methode[2]`) | « Présence quotidienne du patron, travail contrôlé étape après étape. » | « Eric Depasse est présent chaque jour sur le chantier : un travail contrôlé et validé étape après étape. » | accueil.txt : « je suis présent chaque jour sur le chantier » ; « travail contrôlé et validé étape après étape » ; « patron » n'est pas dans la source |
| C17 | `faq` (voix) | réponses à la 3e personne (« l'entreprise annonce », « Le patron est présent ») | « nous » de l'entreprise, vouvoiement, nom du fondateur | accueil.txt, renovation.txt, contact (voir complétions F1) |

## Retraits (6)

| # | Champ | Avant | Raison et preuve |
| --- | --- | --- | --- |
| R1 | `methode[0]` « Visite sur place et écoute du projet » (illustratif) | retiré | aucune visite publiée par le client ; matière déplacée vers `exemples.json` (`visite-sur-place`). Remplacé par l'étape « Échange » : renovation.txt « Vous avez un projet en tête ? Parlez-nous en ! Nous vous conseillerons » |
| R2 | `methode[2]` « Planning et démarches préalables au chantier » (illustratif) | retiré | non publié ; matière générique dans `exemples.json` (`preparation-chantier`) |
| R3 | `methode[4]` « Réception des travaux avec le client » (illustratif) | retiré | non publié ; matière générique dans `exemples.json` (`fin-de-chantier`) |
| R4 | `aides[0]` « TVA à 6 % » (illustratif) | `aides: []` | aucune mention de TVA réduite sur le site ; dossier.md la classe « donnée d'exemple » ; matière sans taux dans `exemples.json` (`tva-renovation`) |
| R5 | `faq[0].r` « l'entreprise annonce un devis gratuit » | réécrit | formule méta (« annonce ») : remplacé par la phrase de renovation.txt |
| R6 | `garanties[1].nom` « Accès à la profession » | « Capacités entrepreneuriales » | intitulé exact de la fiche KBO (kbo.txt) ; « accès à la profession » n'y figure pas |

## Complétions (4)

| # | Champ | Ajout | Preuve |
| --- | --- | --- | --- |
| F1 | `faq` | 2 questions : « Quels travaux réalisez-vous ? », « Comment vous joindre ? » | accueil.txt « Nos services » (liste mot à mot) ; contact : « par téléphone ou par mail » (amenagement-exterieur.txt), « Du lundi au Vendredi : De 08:00 à 19:00 » |
| F2 | `garanties` (dates) | TVA depuis le 1er août 2010, employeur ONSS depuis le 29 août 2011, 10 capacités entrepreneuriales depuis le 4 août 2010 (liste complète) | kbo.txt (le brut omettait les dates et 3 capacités) |
| F3 | `realisations.terrasses-et-allees` (illustratif) | fiche ajoutée : terrasse-01, 02, 03, 07, 05 | album « Terrasse » de la galerie (galerie-photos.txt) ; sujets de index.json ; l'album n'avait aucune fiche alors que le service extérieur en est la preuve |
| F4 | `realisations.combles-amenages` (illustratif) + `garage-et-piscine.photos` | fiche ajoutée : renovation-01, 03, 05, 02 ; photo garage-piscine-07 (avant) ajoutée | album « Rénovation maison » (galerie) ; sujets de index.json. Les photos renovation-* sont basse résolution (309 x 550) |

Champs vérifiés et gardés : nom, BCE, TVA, fondée 2010 (kbo.txt « Date de début : 20 juillet 2010 »), téléphone,
`info@` (pied de page, dossier.md), horaires, équipe (accueil.txt : « deux ouvriers qualifiés et d'un apprenti »),
`experience_annees: 25` (expérience du fondateur, « Fort de 25 années d'expérience »), 7 réalisations reçues (toutes
`illustratif: true`, sans commune, année, surface, durée, budget, architecte), `devis.delai_reponse` et
`devis.visite_gratuite` à `null`, `avis`, `partenaires`, `chantiers_en_cours`, `recrutement`, `reseaux`, `rayon_km`,
`siege` à `null`. Écart de forme connu : `engagements` passe en `{titre, texte}` (C15) et `aides` vaut `[]`.

## Interdits (27 lignes, `interdits.txt`)

- Âge de l'entreprise faux : « fondée il y a 25 ans », « fondée en 1999/2000 », « 25 ans d'existence », « depuis 25 ans »
  (dossier.md : 25 ans = expérience du fondateur, entreprise de 2010).
- Second e-mail `entreprise.depasse@gmail.com` (dossier.md : retenir info@).
- Promesses non publiées : « assurance décennale », « garantie décennale », « TVA à 6 % », « TVA 6 % », « Rénopack »,
  « clé sur porte », « visite gratuite », « déplacement gratuit », « réponse sous », « devis sous ».
- Formules méta : « à confirmer », « à compléter », « à préciser », « non publié », « texte de maquette », « photo à
  fournir », « données d'exemple », « donnée d'exemple », « lorem ipsum ».
- Coquille de source à ne pas recopier : « Que se soit ».

Contrôles : `donnees.json` JSON valide, mêmes clés que le brut (et que `modele_donnees`), toutes les photos citées
existent dans `photos/index.json` ; aucune ligne d'interdits dans `donnees.json` ni `exemples.json` ; aucun chiffre dans
`exemples.json` (6 entrées).
