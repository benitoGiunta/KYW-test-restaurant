# `_socle-entreprise-generale` : socle des gabarits du métier « entreprise générale »

Dérivé de `gabarits/_socle` : même moteur de motion, même layout, même pied de page KYW, `noindex`, zéro design. Seuls
changent le modèle de données, le JSON-LD (`GeneralContractor`) et les pages. Le socle ne se publie pas (ne pas commiter
`dist/gabarits/_socle-entreprise-generale/`).

## Démarrer un gabarit

```bash
cp -r gabarits/_socle-entreprise-generale gabarits/<id>     # depuis la racine du dépôt
sed -i 's/"name": "gabarit-socle-entreprise-generale"/"name": "gabarit-<id>"/' gabarits/<id>/package.json
scripts/q.sh install pnpm install
scripts/q.sh <id> node scripts/build-site.mjs gabarits/<id>  # → dist/gabarits/<id>/ ; contrôle noindex + pied de page KYW
```

## Données (`src/data/site.ts`)

Types = `modele_donnees` de `data/portfolio-entreprise-generale/fiche-metier.json` (export `site: Donnees`) ; contenu =
`data/portfolio-entreprise-generale/client/donnees.json` (Entreprise Depasse, Malonne).

- Champ non prouvé : `null` (le composant ne rend rien) ou `placeholder: true` (avec `illustratif: true` : textes des
  réalisations, étapes 1, 3 et 5 de la méthode, aides). Les titres, textes et paires avant/après des réalisations sont à
  confirmer par le client.
- `experience_annees` est l'expérience du fondateur, pas l'âge de l'entreprise (fondée en 2010).
- Photos : `public/photos/` (1600 px au plus), chemins relatifs `photos/x.webp` dans les données, dimensions dans
  l'export `dimensions` ; les afficher avec `components/Photo.astro`. Droits : accord du client à demander avant toute
  mise en ligne hors maquette (`client/photos/index.json`).
- Pour adapter à une autre entreprise : remplacer données, photos, `dimensions` et `og.jpg` ; ne pas réduire les types.

## Pages

`index` (accueil), `services` (et aides), `realisations`, `a-propos` (équipe, engagements, garanties, zone), `devis`
(parcours principal et contact : téléphone, e-mail, formulaire `mailto:` sans serveur, FAQ), `404`.

## Ce qu'un gabarit personnalise

`tokens.css` (toutes les valeurs), `base.css`, les polices (`public/fonts/`, liste `polices` de `Base.astro`),
`favicon.svg`, `og.jpg`, `motion/setup.ts`, `Loader`/`Header`/`Footer` (garder les crochets `data-loader-*`, `#main`,
`KywFooter`) et la composition des pages.

## Ce qui ne se touche pas

`src/engine/*`, `src/styles/engine.css` ; les invariants du layout (`lang="fr"`, `noindex, nofollow`, lien d'évitement,
`transition:persist`, `KywFooter`, `u()` / `asset()` pour tout lien interne, `width`/`height` sur chaque image).

## Pièges connus (Astro 5.18, `base`, moteur)

- **Tout lien ou asset doit passer par `u()` / `asset()`** : le site vit sous `/gabarits/<id>/` (ou
  `/<slug>/<variante>/`), jamais à la racine. Un `href="/carte/"` en dur casse. `Astro.url.pathname` contient déjà la
  base au build (le canonical le reprend tel quel). `import.meta.env.BASE_URL` peut arriver avec ou sans `/` final selon
  la version d'Astro : `url.ts` normalise.
- Le logo du pied de page KYW est copié dans `public/kyw/` par `scripts/build-site.mjs` : en `astro dev` lancé à la
  main, copier `packages/kyw-footer/kyw-signature-720.webp` dans `public/kyw/` pour le voir.
- `<script>` Astro : bundlé et exécuté **une seule fois** par site. Tout code DOM passe par `onPage()` (voir
  `pages/devis.astro`), avec un test de présence puisque la fonction tourne sur chaque page.
- `data-split` uniquement sur du texte statique (SplitText réécrit le DOM). Les éléments `[data-split]` et
  `[data-reveal]` sont `visibility: hidden` sous `html.motion` : si un élément reste invisible, c'est qu'il n'a pas
  été initialisé (il est hors de `document` au moment d'`initPage`, ou ajouté après coup).
- Le loader joue au premier chargement seulement (l'adaptateur le retire après chaque swap). Il relève le LCP d'environ
  2,5 s (plancher 1,1 s + sortie) : c'est voulu par le moteur ; ne pas le « corriger » en supprimant le `#loader`.
- `shoot.mjs --crawl` classe les pages par premier segment de chemin : sous `base`, toutes les pages internes sont
  « gabarits-item » et une seule est capturée. Capturer les autres une par une (`shoot.mjs <url de la page>`), et la
  404 via `<base>/404` (la 404 de l'origine est celle de `dist/`, pas du gabarit).
- `shoot.mjs` note `skipLinkFirst: false` parce qu'il cherche « skip » ou « #main » dans le libellé : le lien
  « Aller au contenu » est bien le premier arrêt clavier (voir `keyboard.stops`).
- `audit.mjs` cherche `robots.txt` et le sitemap à la racine de l'origine : sous `base`, ces deux WARN sont normaux ;
  les fichiers existent sous `/gabarits/<id>/`.
- Le lien « Réalisé par » du pied de page KYW fait 22 px de haut (`smallTargets`) : composant partagé, à ne pas modifier
  dans un gabarit.
