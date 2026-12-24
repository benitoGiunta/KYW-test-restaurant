# `_socle-entreprise-generale-v2` : socle des gabarits « entreprise générale » (collection v2)

Copie de `gabarits/_socle-portfolio/` (contrat des composants et garanties : voir son `README.md`), remplie avec les
données vérifiées d'Entreprise Depasse (Malonne) depuis `data/portfolio-entreprise-generale-v2/client/`.
Un socle **ne se publie pas** : après un build, supprimer `dist/gabarits/_socle-entreprise-generale-v2/`.

```bash
cp -r gabarits/_socle-entreprise-generale-v2 gabarits/<id>    # sans dist/ ni node_modules/
# package.json : "name": "gabarit-<id>" et description propre, puis installation à la racine
scripts/q.sh <id>-build node scripts/build-site.mjs gabarits/<id>
```

## Données (`src/data/`)

- `client/donnees.json`, `client/actifs.json`, `client/exemples.json` : copies à l'identique. `exemples.json` n'est pas
  fusionné aux données et aucune page du socle ne l'affiche.
- `client/fiche.json` (produit par script) : `schemaType` `GeneralContractor` et `metier` « entreprise générale »
  (`schema_org` est null dans la fiche métier), motion M1, parcours de la fiche. La fiche ne porte ni `libelle_court`,
  ni `formulaire`, ni `options_champs` : V2 « Demander un devis » (obligatoires : type de travaux, commune, nom,
  téléphone ; facultatifs : e-mail, surface, budget, échéance, message), V5 « Voir les réalisations », et les options
  de « Type de travaux » reprennent les six noms de `services[]` plus « Plusieurs travaux ou autre demande ».
- `metier.ts` : libellés des types, statut d'une photo (lu dans `actifs.json`, `phase`), légende, vignette (photo
  terminée de préférence), liens service ↔ réalisations (`actifs.json` → `services`), expérience du fondateur.
- `charger.ts` (complété) : un chemin de `donnees.json` qui désigne l'original d'une photo recadrée est remplacé par le
  `fichier` d'`actifs.json` (17 photos sur 39 référencées). `src/photos/` ne contient que les 64 `fichier`.

## Pages produites (21)

| Route | Contenu |
|---|---|
| `/` | ouverture avec photo terminée légendée, six services (`#services`), six réalisations, méthode, contact, FAQ |
| `/realisations/` | les 9 fiches groupées par type, ancres par type |
| `/realisations/[slug]/` (9) | texte, photos légendées, services concernés et leur contenu |
| `/services/[id]/` (6) | résumé, inclus, photo, réalisations liées, méthode |
| `/devis/` | formulaire V2, téléphone, e-mail, adresse, horaires, méthode |
| `/entreprise/` | fondateur, équipe, engagements, forme, BCE, TVA, début 2010, capacités enregistrées, méthode |
| `/zone/` | zones publiées, siège, services, horaires, deux questions de la FAQ |
| `/404` | page introuvable du socle commun |

La fiche métier n'a pas d'`arborescence` : les types de pages sont ceux de `directions.json` (`pages`). Pas d'index
`/services/` : le lien « Services » de la navigation mène à `/#services`.

## Champs `null` et blocs masqués

- Réalisations : `commune`, `annee`, `surface_m2`, `duree_mois`, `budget_fourchette`, `architecte`, `contrainte` sont
  null : ni lieu, ni date, ni bloc de caractéristiques ; index groupé par type, sans filtre par commune.
- `avis`, `partenaires`, `chantiers_en_cours`, `recrutement` : aucune section ; `aides` est vide : idem.
- `zone.rayon_km`, `zone.siege` : ni rayon ni carte. `devis.delai_reponse`, `devis.visite_gratuite` : rien de promis.
- `entreprise.reseaux`, photos de l'équipe : aucun lien social, personnes en lignes de texte.
- `devis.champs` contient `pieces_jointes` : aucun champ fichier (phrase du composant `Formulaire`).

## Clés en `extras`

`experience_annees` (25 ans d'expérience d'Eric Depasse, jamais de l'entreprise ; affiché sur `/entreprise/`),
`equipe` et `methode` sont lus par le chargeur ; `partenaires`, `chantiers_en_cours`, `recrutement` (null) et `devis`
(contrat de champs) restent dans `site.extras`.

## Contrôle

`controle.json` : 0 FAIL, 36 WARN (pages sous 250 mots, « devis gratuit » présent dans les données du client, phrases de
méthode et de FAQ partagées avec l'accueil) ; contrôle `js-code-m` sauté.

## Défauts du socle commun (non corrigés dans `_socle-portfolio/`)

- `charger.ts` ignore `actifs.json` → `original` : une photo recadrée citée par son original disparaît sans erreur.
- `pages/index.astro` écrit « Nous intervenons à » + liste de `zone.communes` : agrammatical quand une entrée est une
  province ou « X et environs » ; il écrit aussi en dur « rénove maisons et appartements… un seul responsable de
  chantier », non prouvé par les données.
- Titres de vignette liés d'une ligne : cible de 23 px à 390 (règle `cible-trop-petite`) ; corrigé ici dans
  `CarteRealisation.astro`.
- `realisations[].texte` porte `illustratif: true` dans les données : textes à confirmer par le client.
