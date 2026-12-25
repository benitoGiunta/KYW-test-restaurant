# Revue awwwards · Cabinet d’avocats STUBLA · passe 1

Verdict : BLOQUANT (deux rattachements avocat ↔ matière par parenté). La correction F0 tient en deux lignes de `site.ts`.

Lecture en une ligne de l’idée du site : les matières sont des panneaux de lambris moulurés, repris des moulures du cabinet, sous une lumière rasante.

## Scores /10

- Design 6,5 : palette pétrole et ocre, Marcellus et moulures cohérents ; sous le hero, la frise blanche occupe environ un tiers du premier écran à 1440x900 (`home/d-01-hero.png`).
- Usabilité 8 : téléphone et adresse au premier écran à 320, 360, 390, 844x390, 1024x700, 1120x700, 1280x720 et 1366x768 ; ancres et formulaire corrects.
- Créativité 6 : la moulure sert d’unité de composition partout, avec peu de variation d’une page à l’autre.
- Contenu 6,5 : honoraires et mentions fidèles ; phrase d’introduction bancale sur trois pages et vocabulaire de conception visible.
- Technique 9 : aucune erreur console, aucun débordement (390, 900, 1440), aucune violation axe (7 pages à 390 et 1440), LCP mobile 884 ms, CLS 0.

## Findings

### F0 (déontologie § 3, rattachement avocat ↔ matière « jamais par parenté »)

- **F0-1** `src/data/site.ts:76` (page Matières, panneau « TVA ») : Fatmir Stubla et Florence Urbain sont listés sous TVA avec « impôts indirects ». Aucune source ne les nomme pour la TVA : la page Expertises ne nomme personne, `/equipe/` et l’annuaire disent « impôts indirects », une catégorie plus large. Preuve : `stubla-item/planche.png`, `donnees.json` > `matieres[TVA].avocats = []`. Correction : `avocats: []` ; les deux fiches gardent leurs mots.
- **F0-2** `src/data/site.ts:70` (panneau « Planification patrimoniale et successorale ») : Fatmir Stubla est lié à la matière par « droit patrimonial de la famille » (annuaire). Ni sa fiche ni la page Expertises ne le nomment pour la planification ou la succession. Correction : `avocats: []` ; la mention reste dans ses matières préférentielles.

### F1

- **F1-1** `src/data/site.ts:14`, affiché par `cabinet.astro:13`, `matieres.astro:10`, `index.astro:41` : « Offrir des solutions juridiques personnalisées dans les domaines… » est une phrase sans verbe conjugué, qui se lit comme une coupe. La source écrit « Notre mission : offrir… ». Sur Cabinet elle suit directement « …avocats fiscalistes. ». Correction : reprendre « Notre mission : offrir… ».

### F2

- **F2-1** `index.astro:29` « Choisissez le panneau qui correspond à votre question. » et `404.astro:8` « Ce panneau est vide. » : « panneau » est le vocabulaire de la conception, pas celui d’un visiteur. Correction : « Choisissez la matière… » et « Page introuvable ».
- **F2-2** `index.astro:16` et `:41` : la liste « entreprises, actionnaires, dirigeants d’entreprise, investisseurs, héritiers et légataires » paraît deux fois sur l’accueil (hero et chapô « Les avocats »), puis sur Matières et Cabinet. Le chapô « Les avocats » ne parle pas des avocats : le retirer ou le remplacer par la phrase sur les avocats fiscalistes, sans la répéter.
- **F2-3** `index.astro:33` : les tuiles joignent les situations par des virgules en gardant les majuscules (« Transaction immobilière, Structuration de projets immobiliers », « Contrôle fiscal, Procédure administrative ») ; capture `home/planche.png`, `m-02`. Correction : minuscule après la virgule ou une situation par ligne.
- **F2-4** Hiérarchie des titres : `matieres.astro:18` met chaque matière en `h2`, au même niveau que son groupe (`:15`) ; `cabinet.astro:26-34` met « Matières » et « Formation » en `h3`, au même niveau que le nom de l’avocat. Correction : `h3` pour les matières, `h4` sous les noms (adapter les sélecteurs `.matiere h2` et `.fiche h3 + …`).
- **F2-5** La matière « Responsabilité civile professionnelle en matière fiscale » (fiche Stubla, `/equipe/`) n’apparaît que sur Cabinet : absente des tuiles de l’accueil, de l’index et de la page Matières (contrôle « dans les deux sens » du § 9). La création d’entreprises est dans le même cas, hors ligne de Me Urbain. Correction : un panneau RC professionnelle en matière fiscale attribué au seul Me Stubla, avec les seuls mots de la source.
- **F2-6** `mentions.astro:25` : résumé infidèle des durées de conservation. « Une demande précontractuelle sans suite est supprimée » ajoute « sans suite » (la politique dit « immédiatement supprimées, à l’exception des C.V. ») ; les durées fournisseurs (7 ans), communication et lettre d’information (2 ans) et contentieux manquent, alors que `:24` cite l’information des clients. Correction : reprendre la liste complète de `site-actuel/textes/vie-privee.txt` § 4.

### F3

- **F3-1** `site.ts:42` : « contentieux en matières fiscales, en impôts directs et indirects » fusionne deux membres ; `/equipe/` rattache les impôts directs et indirects à « l’analyse et la gestion de problématiques fiscales ». Reprendre la phrase de la source.
- **F3-2** `honoraires.astro:21` : « éventuellement les débours » perd la condition « s’il en fait l’avance » (conditions générales 6.7).
- **F3-3** `site.ts:132` : le titre de la Semaine de la transmission est raccourci et perd « exploration des outils mis à disposition par le législateur ».
- **F3-4** `mentions.astro:28` : « Ce site ne transmet rien par lui-même » sonne comme une note de maquette ; garder « Le formulaire prépare un e-mail dans votre messagerie. ».
- **F3-5** `cabinet.astro:17` : alt « un homme en costume » pour la photo du cabinet. Le document n’est pas lisible (recadrage agrandi trois fois), la photo reste publiable ; le signaler `a_verifier` au cabinet. Alt plus simple : « Lecture d’un document à un bureau du cabinet ».
- **F3-6** En-tête haut : 171 px à 320x640, 146 px à 844x390 et 1024x700 (trois rangées) ; à 844x390 les boutons du hero sortent du premier écran. Resserrer les rangées entre 40 et 70 rem et l’adresse à 320 px.
- **F3-7** Honoraires à 1440 : un panneau unique de 42 rem à gauche, le reste vide (capture ciblée). Une composition en deux colonnes (intertitres à gauche, texte à droite) remplirait la page.

## Alertes du contrôle métier, jugées

- « préférentiel » : justifié. L’annuaire (relu ce jour) affiche « Matière préférentielle » cinq fois pour Fatmir Stubla, aucune pour Florence Urbain.
- « expert » (grep § 9) : « expert agréé » (mots exacts de `/equipe/`, déjà en `a_verifier`), « expert-conseil » (débours). « succès », 10 % et 50 % : honoraire de résultat dans le bloc de la méthode de base, frais et coefficient conformes aux conditions générales. Aucun montant en euros.
- Mentions § 7 : deux BCE, barreau, adresse, téléphone, e-mails, Ordre, code de déontologie, protection des données présents.
- Liens : avocats.be (deux), APD, chèques-entreprises, OpenStreetMap en 200 ; LinkedIn en 999 (refus des robots) ; aucune ancre interne morte.

## Vérifié sans défaut

- Clic réel à 390 et 1440 vers `matieres/#tva`, `#civil-commercial`, `cabinet/#florence-urbain`, index et lignes d’avocats : cible à 16 px (mobile) ou 16 px sous l’en-tête (bureau) ; retour arrière à la position (44 px d’écart à 390).
- Maj+Tab depuis le pied : rien sous l’en-tête collant à 1440 ; en-tête non collant à 390 et 900.
- Formulaire après navigation : `mailto:` encodé (« Zoé & fils ») ; sans JavaScript, bouton désactivé et rien ne part.
- Menu mobile : focus gardé dans le menu, Échap le ferme et rend le focus au bouton.
- Corps et pied KYW à 17 px au moins.

## Ce qui est bien

1. La page Honoraires : conditions complètes, honoraire de résultat présenté en complément dans le même bloc.
2. L’accès au contact : téléphone et adresse dans l’en-tête à toutes les largeurs mesurées.
3. Les fiches avocats et la page Mentions, sourcées, sans chiffre ni superlatif ajouté.

Captures : `.shots-stubla-awwwards-revue1/` (agent captures) ; mesures ciblées : `.logs/stubla-awwwards-revue-{pages,ecrans,nav,liens}.log`.
