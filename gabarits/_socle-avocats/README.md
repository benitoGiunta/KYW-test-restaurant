# `_socle-avocats` : socle des gabarits du métier « avocats »

Dérivé de `gabarits/_socle` : même moteur de motion, même layout, même pied de page KYW, `noindex`, zéro design. Seuls
changent le modèle de données, le JSON-LD (`LegalService`) et les pages. Le socle ne se publie pas (ne pas commiter
`dist/gabarits/_socle-avocats/`).

## Démarrer un gabarit

```bash
cp -r gabarits/_socle-avocats gabarits/<id>     # depuis la racine du dépôt
sed -i 's/"name": "gabarit-socle-avocats"/"name": "gabarit-<id>"/' gabarits/<id>/package.json
scripts/q.sh install pnpm install
scripts/q.sh <id> node scripts/build-site.mjs gabarits/<id>  # → dist/gabarits/<id>/ ; contrôle noindex + pied de page KYW
```

## Données (`src/data/site.ts`)

Types = `modele_donnees` de `data/portfolio-avocats/fiche-metier.json` (export `site: Donnees`) ; contenu =
`data/portfolio-avocats/client/donnees.json` (HEGER Association d'avocats, Namur). Ajouts hors modèle :
`equipe_administrative`, `services`, `sous_matieres`, honoraires proportionnels. Les `memos` (liens) ne sont pas repris.

- Champ non prouvé : `null` / liste vide (le composant ne rend rien). L'export `placeholders` liste chaque chemin avec
  `placeholder: true`. Seuls contenus illustratifs : `rendez_vous.documents` et `rendez_vous.etapes`
  (`illustratif: true`), à confirmer par le cabinet.
- Interdits : titre de spécialiste non prouvé, nom de client, témoignage, promesse de résultat.
- Photos : `public/photos/`, dimensions dans l'export `dimensions` ; les afficher avec `components/Photo.astro`.
  Droits non vérifiés (`client/photos/index.json`) : usage maquette seulement. Portraits au format 1200x520 ; celui de
  Me van Helleputte ne fait que 172 px (vignette seulement).

## Pages

`index` (accueil), `services` (9 matières, FAQ, honoraires), `publications` (équivalent des réalisations), `a-propos`
(équipe, valeurs, accès), `contact` (parcours principal : rendez-vous, téléphone, e-mail, formulaire `mailto:` sans
serveur), `404`.

## Ce qu'un gabarit personnalise

`tokens.css` (toutes les valeurs), `base.css`, les polices (`public/fonts/`, liste `polices` de `Base.astro`),
`favicon.svg`, `og.jpg`, `motion/setup.ts`, `Loader`/`Header`/`Footer` (garder les crochets `data-loader-*`, `#main`,
`KywFooter`) et la composition des pages.

## Ce qui ne se touche pas, pièges

Comme `gabarits/_socle/README.md` et `gabarits/_socle-entreprise-generale/README.md` : moteur et `engine.css` intacts,
invariants du layout, tout lien ou asset par `u()` / `asset()`, scripts de page via `onPage()`.
