# Revue portfolio · Christine Paermentier & Aline Comps · passe 1

Verdict : **BLOQUANT**. F0 : 1 (déontologie § 7, correction courte). F1 : 2. F2 : 4. F3 : 6.

Idée du site (avant lecture de DESIGN.md) : un panneau à lamelles bascule d'une matière à l'autre, sous l'esperluette des deux noms, en turquoise et prune du cabinet.

## Scores /10

- Design : 7. Typographie et deux aplats cohérents avec le cabinet ; les écrans intérieurs sont surtout du vide autour d'une marque géante.
- Usabilité : 6. Téléphone au premier écran à 390 px ; boutons inaccessibles en paysage 844 × 390, en-tête absent pendant sept écrans.
- Créativité : 7. La bascule en lamelles, pilotée par molette, sommaire et clavier, est propre à ce site.
- Contenu : 6. Aucun fait inventé relevé ; matière mince, mêmes phrases sur l'accueil et les pages matière.
- Technique : 8. 12 pages x 6 largeurs (320 à 1920) : 0 erreur, 0 débordement, 0 lien interne mort, 0 violation axe grave ; LCP mobile 868 ms, CLS 0,02 (QA).

## Contrôles passés

- Grep déontologie § 9 sur `dist/` : deux seules occurrences, faux positifs (`%20` encodés de l'URL de carte, contact).
- Noms, années 1999 et 2014, six matières et leur répartition, adresse, téléphone, fax, BCE, SRL : conformes à `donnees.json` et `dossier.md`. Pas de « spécialiste », pas de tarif, pas de formulaire, pas de cas client.
- `noindex`, mention KYW et un seul logo sur les 12 pages ; `h1` unique ; `lang="fr"` ; lien d'évitement en premier Tab.
- Menu mobile (ouverture, « Matières », Échap), « Matières » depuis une autre page, retour à l'affiche 04, mouvement réduit et sans JS : fonctionnent.

Preuves : `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-portfolio-revue1/preuves/`.

## Findings

### F0 (bloquant)

**P1 · F0 · deontologie · Mentions incomplètes** (`src/pages/mentions.astro:16-19`, `src/data/site.ts` `deontologie_url`)
- Preuve : le lien « avocats.be » pointe vers `https://avocats.be` (accueil), pas vers le code de déontologie ; aucun « Ordre de rattachement » n'est nommé.
- Règle : déontologie § 7 exige les deux ; § 9 classe en F0 tout manquement aux § 1 à 7.
- Correction : lier la page du code de déontologie d'avocats.be (URL à vérifier avant écriture) ; ajouter « Ordre de rattachement : Ordre des barreaux francophones et germanophone (AVOCATS.BE) ». N'ajouter « barreau de Namur » que si une source officielle le prouve (le dossier dit que non).

### F1 (majeur)

**P2 · F1 · Boutons cachés en écran bas** (`src/styles/signature.css`, `src/motion/panneau.ts`)
- Preuve : à 844 × 390 (téléphone en paysage), « Prendre rendez-vous », « Lire : … » et « Appeler » passent sous le sommaire sur les affiches 00 à 06 (`paerm-rev1-c-844x390-0.png`, `-1`, `-3`). Le bouton flottant recouvre « Me Paermentier, avocate ».
- Correction : sous environ 500 px de haut, abandonner la vue collante et empiler les affiches comme en mouvement réduit (même condition en CSS et dans `panneau.ts`), sans hauteur imposée.

**P3 · F1 · T-faux · Nom de procédure modifié** (`src/pages/matieres/[id].astro:18`)
- Preuve : `<title>` « Règlement de dettes | … » pour le règlement collectif de dettes, qui est le nom légal et celui de la matière.
- Correction : supprimer le `.replace(...)` et passer `m.nom`.

### F2 (mineur)

**P4 · F2 · Zoom 200 %** : à 720 × 450, l'esperluette géante passe sur le nom dans l'en-tête, qui devient illisible (`paerm-rev1-c-720x450-0.png`). Correction : la règle de P2 couvre ce cas ; vérifier ensuite l'ouverture.

**P5 · F2 · Pied de page petit** (`src/components/Footer.astro`, `base.css`) : à 390 px, adresse, téléphone, fax et mentions sont en 14 px, les liens font 32 px de haut. Déontologie § 8 : corps d'au moins 17 px, cibles de 44 px.

**P6 · F2 · Navigation absente pendant le panneau** : dès l'affiche 01, plus d'en-tête ni de menu sur les captures (`paerm-rev1-c-1440x900-1.png`, idem à 390 px) ; un cran de molette de 120 px avance d'un écran entier, sept écrans précèdent « Deux avocates ». Contact et Avocates ne sont plus directement accessibles. Correction : garder l'en-tête (ou le bouton Menu) visible dans la vue collante, dans la couleur de l'aplat.

**P7 · F2 · Texte juridique trop large** (`src/data/site.ts`, règlement collectif de dettes) : « pour une personne qui ne parvient plus à payer ses dettes » omet les conditions principales. Proposition : « pour une personne physique, hors entreprise, qui n'est durablement plus en état de payer ses dettes » (art. 1675/2 C. jud., à confirmer par le correcteur).

### F3 (finition)

- **P8 · F3** : les liens `rendez-vous/?matiere=…` ne sont lus nulle part ; retirer le paramètre ou afficher la matière.
- **P9 · F3** : axe signale `landmark-no-duplicate-contentinfo` sur les 12 pages (pied du site + `kyw-footer`) et `region` sur `.pastille` sous 390 px. Remplacer le `<footer>` du site par un `<div>` et placer la pastille dans un repère.
- **P10 · F3** : français et répétitions. « parlez-en en consultation » ; « se trouve Place du Malpas » (« place ») ; « Me Paermentier, avocate » (pléonasme) ; la phrase sur la gestion des conflits n'apprend rien ; chaque page matière reprend mot pour mot le texte de l'accueil.
- **P11 · F3** : marques géantes de remplissage (« 5020 », « RDV », « Me », « § ») et, à 390 × 844, quart supérieur vide sur les affiches (planche `home/planche.png`, vues m-02 et m-03).
- **P12 · F3** : contact, « Voir sur la carte » et « Chercher l'adresse sur OpenStreetMap » ont la même URL ; n'en garder qu'un.
- **P13 · F3** : `public/og.jpg` montre deux boutons « Appeler le 0476/53 46 94 » ; recapturer sans la pastille.

Note : la violation `color-contrast` du QA sur la 404 (pied KYW, 4,36:1) n'est pas reproduite (axe avec et sans mouvement) ; rien à corriger.

## Ce qui est bien (à ne pas casser)

1. Palette turquoise et prune et esperluette reprises du site du cabinet, en typographie seule, sans cliché du métier.
2. Contenu sobre et sourcé : rien d'inventé sur les avocates, les honoraires ou l'aide juridique.
3. Panneau navigable au clavier, au sommaire et à la molette, avec repli lisible en mouvement réduit et sans JS.
