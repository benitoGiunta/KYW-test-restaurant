# Révision finale d14 « Vous avez » (section d14 de REVUE-COLLECTION.md, 26/12/2026)

Entrées : section d14 de `data/portfolio-entreprise-generale-v3/REVUE-COLLECTION.md`, plus les défauts communs n° 2 (mots
coupés) et n° 4 (formulaire `mailto`). Port 6386. Mesures : scripts du scratchpad (`mesure.mjs`, `verif.mjs`,
`hier.mjs`, `doublons.mjs`), journaux `.logs/entreprise-generale-v3-d14r-*.log`.

## Arbitrages

- **R12 contre le cahier** : le cahier d14 ouvrait sur `sanitaire-04` (chantier `salle-de-bain-sous-toiture`). La revue
  (F1, R12) demande que la rotation parte d'une situation large. F1 et règles v3 passent avant le cahier, donc la
  rotation part de l'annexe. La photo d'ouverture reste opposable (défaut commun n° 1), d'où ce choix :
  - `annexe-05` est exclue : son chantier `annexe-bois-terrasse` ouvre déjà d05 et d08, la limite de 2.
  - `neuf-07` (maison) est exclue pour la même raison : `maison-brique-baie-cintree` ouvre déjà d04 et d10.
  - Retenue : **`annexe-02`** (annexe en U en brique foncée, gros œuvre terminé). Son chantier `annexe-brique-foncee`
    n'ouvre que d11, avec une autre vue (`annexe-07`).
  - Cahier mis à jour dans `directions.json` (`photo_ouverture`, `chantier_ouverture`), puis
    `matrice-diversite.py` : **0 FAIL**, 2 WARN qui ne concernent pas d14 (d05, d12).
- **Légendes (R11) contre le F1 contenu** : la révision 1 avait réduit les légendes à l'état (F2 du jury). La revue
  autorise nommément « les légendes de actifs.json » pour étoffer les fiches. Ordre retenu : F1 d'abord. Le sujet
  revient donc sous l'état, mais filtré : les segments qui ne parlent que de la prise de vue (premier plan,
  contre-jour, vue du jardin, de dos, big bag…) sont retirés. Ce qui reste dit l'ouvrage.
- **Formulaire** : le défaut est au socle (`Formulaire.astro`) et le rôle interdit une version maison du composant. Le
  composant n'est pas modifié. On applique l'option « limite de maquette » du défaut commun n° 4, par ses seules props
  et par un ajout du gabarit (voir n° 2).

## Corrections

| n° | Niveau | Correction | Statut | Preuve |
| --- | --- | --- | --- | --- |
| 1 | F0 design | H1 coupés en plein mot (59 à 72 px) | **Fait.** `base.css` du gabarit : `h1, h2, h3, [class*=titre] { overflow-wrap: normal; hyphens: manual }`. Le corps garde `break-word` pour les e-mails. H1 des pages intérieures fluide sur sa colonne : `.tete > .pile` en `container-type: inline-size`, h1 en `max(1.75rem, min(var(--t-xxl), 10.5cqi))`. Entre 900 et 1199 px, colonnes égales : sinon ce h1 tomberait sous les intertitres `--t-xl` (règle « aucun texte plus grand que le h1 »). | Mots coupés mesurés par `Range.getClientRects` (h1, h2, h3, titres, noms, choix) sur les 19 pages, à 1440, 1366, 1024, 768, 390 et 360 : **5 → 0** (avant : rénovation à 1440 et 1024, intérieur, extérieur, bâtiment en pierre à 1024). scrollWidth égal à la largeur d'écran partout. Taille du h1 / plus grand autre texte de `main`, sur 6 services et 4 fiches : 42/37 à 900, 48/39 à 1024, 57/42 à 1199, 53/44 à 1440. |
| 2 | F1 usabilité (socle) | Formulaire « il reste à l'envoyer » | **Fait en partie** (l'envoi réel reste une décision de la session mère, défaut commun n° 4). Le bouton « Envoyer ma demande de devis » n'envoyait rien : il devient « Préparer ma demande de devis ». Le titre de succès « Votre e-mail est prêt : il reste à l'envoyer » devient « Votre demande est prête » (prop `titreSucces`). « Copier ma demande » est ajouté (`CopierDemande.astro`, repris de d05, sur l'événement `formulaire:succes`) : la demande part au presse-papiers et l'adresse s'affiche. « Ouvrir l'e-mail », « Appeler le … » et la phrase honnête « Rien ne part avant que vous envoyiez cet e-mail… » sont gardés. | Contact, envoi au navigateur. Bouton : « Préparer ma demande de devis ». Succès visible, titre « Votre demande est prête ». Clic sur « Copier ma demande » : « Demande copiée : collez-la dans un message à info@… », 5 lignes dans le presse-papiers. Accueil et contact (même composant `Devis`). |
| 3 | F1 usabilité (R12) | Phrase de départ « salle de bain », services en petites puces | **Fait.** Nouvel ordre de `SITUATIONS` : annexe, maison, mur à ouvrir, toiture, terrasse, salle de bain. La phrase de départ devient « J'ai une annexe à construire », avec la photo `annexe-02` (cadrage 38 % 50 %). Boutons : fond teinté et bord rose au repos (au lieu de transparent et filet discret), corps 16 px au lieu de 15 au-dessus de 900 px, donc visiblement cliquables. Grille de 3 × 2 compacte. La rangée de réalisations de l'accueil prend `annexe-bois-terrasse` au lieu de `annexe-brique-foncee`, dont la couverture est désormais la photo du héros. Le segment extensions reste représenté. Méta-description réordonnée. | Premier écran, mouvement normal et réduit : **6 choix sur 6 visibles** à 1440×900, 1366×768, 390×844 et 360×740 (à 390 : y 610 et 661, hauteur 44 px). Fin « une annexe à construire », bouton pressé « Extensions et annexes », photo `annexe-02`. Bouton de devis dans l'écran (390 : 765-814). Aucune photo en double sur l'accueil, /services/, /realisations/ et les 6 services (comparaison par nom de fichier). `apercu.png` recopié. |
| 4 | F1 contenu | Fiches de 167 à 218 mots | **Fait** avec les seules sources permises. (a) Légende de chaque vue de galerie : l'état sûr (`etatLegende`), puis le sujet d'`actifs.json` sans les notes de prise de vue. (b) Dans l'appel final, une phrase « Le service « … » comprend : … » tirée des `inclus` de `donnees.json` pour le service lié, items séparés par « ; », car certains contiennent des virgules. **Non écrits** : commune, durée et contrainte, null pour les 9 réalisations (les écrire serait un F0 d'invention). `type` non affiché : extension, neuf, renovation ou interieur redit le service lié, et il contredit parfois le classement (abords en « renovation », service extérieur). | Mots de `main` à 1440, avant → après : abords 189 → 256, annexe bois 223 → 258, annexe brique 218 → 271, pierre 172 → 213, combles 174 → 227, garage 225 → 263, baie cintrée 207 → 296, salle de bain 172 → 250, terrasses 188 → 268. Contrôle : WARN `page-pauvre` de 14 à 8 (aucune page sous 100 mots). |

## Contrôle final

Rebuild : `node scripts/build-site.mjs gabarits/entreprise-generale-v3-d14`, puis `elaguer-dist.sh` (17 Mo → 9 Mo).
`controle-gabarit` → `qa/controle-revision.json` : **20 pages, 0 FAIL, 8 WARN** (`page-pauvre` 8, sous le seuil de la fiche sans être sous 100 mots ; le remplissage s'arrête aux données permises), 168 s.

## Fichiers touchés

- `src/styles/base.css` : titres sans coupure.
- `src/styles/d14.css` : h1 fluide en cqi, colonnes égales entre 900 et 1199, boutons de choix teintés.
- `src/data/choix.ts` : ordre des situations, photo de l'annexe, rangée de l'accueil.
- `src/pages/index.astro` : méta-description.
- `src/components/Devis.astro` : libellé « Préparer… », titre de succès, `CopierDemande`.
- `src/components/CopierDemande.astro` : nouveau, repris de d05.
- `src/pages/realisations/[slug].astro` : légendes avec le sujet, phrase des inclus.
- `apercu.png`.
- Hors gabarit : `data/portfolio-entreprise-generale-v3/directions.json` (cahier d14) et `matrice-diversite.json`.
