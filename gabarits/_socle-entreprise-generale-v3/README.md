# `_socle-entreprise-generale-v3` : socle des gabarits « entreprise générale » (collection v3)

Copie de `gabarits/_socle-portfolio/` (contrat des composants et garanties : voir son `README.md`), remplie avec les
données vérifiées d'Entreprise Depasse (Malonne) depuis `data/portfolio-entreprise-generale-v3/client/`.
Un socle **ne se publie pas** : après un build, supprimer `dist/gabarits/_socle-entreprise-generale-v3/`.

```bash
cp -r gabarits/_socle-entreprise-generale-v3 gabarits/<id>    # sans dist/ ni node_modules/
# package.json : "name": "gabarit-<id>" et description propre, puis installation à la racine
scripts/q.sh <id>-build node scripts/build-site.mjs gabarits/<id>
```

## Données et aides (`src/data/`)

- `client/donnees.json`, `actifs.json`, `exemples.json` : copies à l'identique. `exemples.json` n'est affiché par aucune page.
- `client/fiche.json` (script `jq`) : `GeneralContractor`, « entreprise générale », M1, parcours V2 (« Demander un devis » ;
  obligatoires : type de travaux, commune, nom, téléphone ; facultatifs : e-mail, surface, budget, échéance, message),
  V5, V6, V3. Retirés faute de matière : V1 (aucun créneau), V7 (ni portes ouvertes ni recrutement), V4 (sans objet).
  Options de « Type de travaux » : les six services du client et « Plusieurs travaux ou autre demande ».
- `categories.ts` (R1), à passer à `<Services categories={categories} />` : « Construire et agrandir » (construction
  neuve, extensions), « Rénover et isoler » (rénovation, toiture, intérieur), « Aménager les abords » (extérieurs, sans segment).
- `charger.ts` (complété) : photos d'une réalisation triées, la vue la plus aboutie d'abord (chronologie : `phase`
  d'`actifs.json`, `avant` de `donnees.json`) ; `realisations[].type` = libellé court du service principal (affichable) ;
  « bâché » retiré des sujets.
- `metier.ts` : `serviceDe(r)`, `enCours(src)`, `experienceFondateur` (25 ans d'Eric Depasse, **jamais** l'âge de
  l'entreprise, fondée en 2010), `fondateur`.
- Photos : les 64 `fichier` d'`actifs.json` dans `src/photos/`. Plusieurs sont petites (`largeur_max` 200 à 700) ou
  floues (`nettete`) : vérifier avant un grand format (dont les vignettes de service `renovation`, 500 px).

## Pages produites (20)

| Route | Contenu |
|---|---|
| `/` | ouverture (annexe bardée de bois, terminée), services par catégories, rangée de 6 réalisations, déroulé, l'entreprise, contact et zone, FAQ |
| `/services/` | les six services par catégories, contenu et photo, déroulé, appel |
| `/services/[id]/` (6) | résumé, contenu, déroulé, réalisations liées, zone et appel |
| `/realisations/` | registre des 9 réalisations, filtre par service |
| `/realisations/[slug]/` (9) | photo, texte, galerie, contenu du service, déroulé, réalisations liées, appel |
| `/contact/` | formulaire V2, téléphone, e-mail, adresse, horaires |
| `/404` | page introuvable |

Types de pages : ceux de `directions.json` (la fiche n'a pas d'`arborescence`). Entreprise, équipe, capacités et zone
sont sur l'accueil.

## Champs `null` et blocs masqués

- Réalisations : `commune`, `annee`, `surface_m2`, `duree_mois`, `budget_fourchette`, `architecte`, `contrainte` : ni
  lieu, ni date, ni bloc de caractéristiques, ni colonne « Commune ».
- `avis`, `partenaires`, `chantiers_en_cours`, `recrutement` : aucune section ; `aides` vide : idem.
- `zone.rayon_km`, `zone.siege`, `devis.delai_reponse`, `devis.visite_gratuite` : ni rayon, ni délai, ni visite promis.
- `entreprise.reseaux`, photos de l'équipe : aucun lien social, personnes en lignes de texte.
- `devis.champs` contient `pieces_jointes` : aucun champ fichier.

## Clés en `extras`

`experience_annees` (accueil, section « L'entreprise »), `partenaires`, `chantiers_en_cours`, `recrutement` (null),
`devis` (contrat de champs, non affiché).

## Contrôle

`controle.json` : 0 FAIL, 51 WARN (19 `cliche-metier` sur des faits présents dans les données ; 16 `page-pauvre`
entre le seuil d'échec et le seuil conseillé ; 16 `phrases-copiees-accueil`, surtout le déroulé répété).
Le grep « sur son site » ne touche que `actifs.json → droits`, jamais affiché.

## Défauts du socle commun (signalés, non corrigés dans `_socle-portfolio/`)

- `realisations/[slug]` : avec des données réelles (un texte d'une ligne, aucune caractéristique), `page-pauvre` FAIL sur
  les 9 pages et le registre ; corrigé ici par le contenu du service, le déroulé et un chapeau.
- `RangeeRealisations` affiche `realisation.type` brut (`neuf`, `interieur`) ; corrigé ici dans `charger.ts`.
- Service d'une réalisation = premier service de la première photo qui en cite un (faux pour « Garage et piscine ») ;
  remplacé ici par `serviceDe()`.
- `services/[id]` à contenu court : `page-pauvre` FAIL (extensions, 95 mots) ; ligne de zone ajoutée ici.
- `index` : « Nous intervenons à … » mal formé quand `zone.communes` cite des provinces ; descriptions de `services`,
  `contact` et `index` écrites pour un rénovateur, avec une visite non prouvée.
