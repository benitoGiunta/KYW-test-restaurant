# `_socle-installation-electrique` : socle des gabarits du métier « installation électrique »

Dérivé de `gabarits/_socle` : même moteur de motion, même layout, même pied de page KYW, `noindex`, zéro design. Seuls
changent le modèle de données, le JSON-LD (`Electrician`) et les pages. Le socle ne se publie pas (ne pas commiter
`dist/gabarits/_socle-installation-electrique/`). Pour le moteur, les invariants et les pièges : `gabarits/_socle/README.md`.

## Démarrer un gabarit

```bash
cp -r gabarits/_socle-installation-electrique gabarits/<id>     # depuis la racine du dépôt
sed -i 's/"name": "gabarit-socle-installation-electrique"/"name": "gabarit-<id>"/' gabarits/<id>/package.json
scripts/q.sh install pnpm install
scripts/q.sh <id> node scripts/build-site.mjs gabarits/<id>    # → dist/gabarits/<id>/ ; contrôle noindex + pied de page KYW
```

## Données (`src/data/site.ts`)

Types = `modele_donnees` de `data/portfolio-installation-electrique/fiche-metier.json` (export `site: Donnees`) ; contenu =
`data/portfolio-installation-electrique/client/donnees.json` (Dyvelec, Boninne).

- Champ non prouvé : `null` ou `[]` dans `site` (le composant ne rend rien) et `{ placeholder: true }` dans l'export
  `nonProuves` (clé = chemin du champ). Texte composé par KYW : export `textes`, `placeholder: true`.
- Aucune certification ni aide prouvée : ne pas en ajouter. La méthode publiée ne concerne que les bornes
  (`methode_portee`). Tarifs : uniquement ceux des données (HTVA).
- Photos : `public/photos/` (WebP, 1600 px au plus), chemins relatifs `photos/x.webp`, dimensions dans l'export
  `dimensions` ; les afficher avec `components/Photo.astro`. Droits : accord du client avant toute mise en ligne hors
  maquette (`client/photos/index.json`).
- Pour adapter à une autre entreprise : remplacer données, textes, photos, `dimensions` et `og.jpg` ; ne pas réduire les types.

## Pages

| Page | Contenu |
|---|---|
| `/` | accroche, appel et devis, dépannage, services par situation, 3 réalisations, avis, zone |
| `/services/` | services (ancre par `id`), parcours RGIE, tarifs de départ, FAQ |
| `/realisations/` | toutes les fiches (`data-type` disponible pour un filtre) |
| `/a-propos/` | engagements, méthode, certifications (si prouvées), marques, zone |
| `/devis/` | parcours principal : formulaire qualifiant de démonstration (sans envoi), téléphone, e-mail, WhatsApp, horaires |
| `/404` | page introuvable |
