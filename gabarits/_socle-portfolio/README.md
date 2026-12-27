# `_socle-portfolio` : socle commun des gabarits portfolio (v5, 27/12/2026)

Paquet Astro indépendant du métier, qui build tel quel avec des données neutres (« Atelier Socle »). Il remplace
`_socle`, `_socle-avocats`, `_socle-entreprise-generale` et `_socle-installation-electrique` pour les nouvelles
collections. Contrat : `agents/portfolio-creation/CONTRAT-V2.md` §B et § « Version 3 ». Problèmes traités : G02, G05, G11, G12, G13, G14,
G17, G18, G21, G22, G23 (`data/revue-portfolios/RAPPORT.md`).

## Composants communs : jamais recopiés pour être modifiés (v5, règle H02)

Revue complète EG v3 : le même défaut se répétait sur les 15 sites parce que chaque gabarit portait sa propre copie
modifiée des composants communs, et une correction du socle ne s'y propageait pas. Ces composants vivent au socle du
métier (`gabarits/_socle-<slug>/`, dérivé d'ici) ; un gabarit les **habille** par jetons (`tokens.css`), par classes
(prop `class`, sélecteurs doublés depuis sa feuille) ou par slots, **sans modifier leur fichier**.

| Composant commun | Fichier | Ce qu'il garantit (non modifiable) |
| --- | --- | --- |
| Déroulé | `src/components/Deroule.astro` | étapes propres au service, rien sans elles (H04, G04) |
| En-tête et logotype | `src/components/EnTete.astro` | une ligne et deux commandes au plus à 390 ; nom en logotype (graisse forte, ≥ 20 px) (H09, G03) |
| Services de l'accueil | `src/components/Services.astro` | chaque service une fois, le nom en plus grand texte, lien vers sa page (R1) |
| Page Services | `src/pages/services.astro` | sommaire en deux écrans : photo, nom, une ligne, lien ; grille au nombre de services (H08) |
| Registre et filtres | `src/pages/realisations/index.astro` | filtres sur une ligne, 6 options au plus (« Tous », noms courts, « Autres »), ligne défilante sur mobile (H08) |
| Rangée de réalisations | `src/components/RangeeRealisations.astro` | 1, 2 ou N cartes sans colonne vide ; Précédent / Suivant seulement si la piste déborde ; défilante sur mobile (H08, H09) |
| Séquence | `src/components/Sequence.astro` | 3 vraies étapes ou rangée légendée (H08, G12) |
| Appel final | `src/components/AppelFinal.astro` | titre, phrase, bouton vers contact, téléphone ; dernier bloc de la page (H11) |
| Photo | `src/components/Photo.astro` | jamais servie plus grande que son fichier ni que `largeur_max` ; vue floue à 480 px (H05) |

Une modification locale voulue d'un de ces fichiers porte en tête le commentaire `// habillage local : <raison>` (ou
`<!-- habillage local : … -->`) ; sans lui, `scripts/propager-socle.mjs <slug> --appliquer` la remplace par la version
du socle. Après toute correction du socle : `scripts/q.sh propager-<slug> node scripts/propager-socle.mjs <slug>`
(lecture), puis `--appliquer`, rebuild des gabarits touchés et `controle-gabarit.mjs` strict.

## Ce que la v5 ajoute (27/12/2026, revue complète EG v3, règles H)

| Règle | Garantie du socle | Où |
| --- | --- | --- |
| H11 appel final | composant `AppelFinal` (titre, phrase, bouton, téléphone ; slot pour zone et horaires) en dernier bloc de l'accueil, de la page Services, de chaque page service, du registre et de chaque fiche réalisation | `AppelFinal.astro`, pages |
| H08 filtres | une ligne (`nowrap`, défilement horizontal), « Tous » + 4 ou 5 services les plus représentés en forme courte (`Service.court` ← `nom_court` / `libelle_court` des données) + « Autres » | `realisations/index.astro`, `charger.ts`, `types.ts` |
| H04 nom de service | forme courte constante (`Service.court`), jamais inventée : à défaut, le nom | `charger.ts` |
| H08 page Services | 4 colonnes dès 7 services, photo en 3:2 : tous les services en deux écrans à 1440×900 | `services.astro` |
| H08 rangées | commandes masquées quand tout tient (1, 2 ou 3 cartes en bureau) | `RangeeRealisations.astro` |
| H09 galerie mobile | fiche réalisation : au-delà de 3 vues, la galerie défile en ligne à 390 (vue suivante visible) | `realisations/[slug].astro` |
| H10 échelle, H09 en-tête, logotype | inchangés depuis la v4 (h1 ≥ 1,5 × h2 par les jetons ; en-tête une ligne ; logotype) ; désormais contrôlés en FAIL | `tokens.css`, `EnTete.astro` |

## Ce que la v4 garantit (27/12/2026, règles G de `agents/portfolio-creation/REGLES.md`)

| Règle | Garantie du socle | Où |
| --- | --- | --- |
| G04 sections maigres | une section n'apparaît qu'avec un intertitre et deux lignes de contenu utile (`assez()`) | `src/lib/sections.ts`, `services/[id]`, `realisations/[slug]` |
| G04 déroulé | aucune variante réduite ni générique : sur une fiche, seules les étapes propres au service (`services[].etapes` ou `deroule` des données) ; sans elles, pas de déroulé | `Deroule.astro`, `charger.ts` (`Service.etapes`) |
| G04 appel de fin | page service : titre propre au service, une phrase, bouton, téléphone | `services/[id]` |
| G04 réalisation | service principal (`Realisation.service`) au-dessus du titre, en grand, lié à sa page ; « Dans le même service » filtré par service principal | `realisations/[slug]`, `charger.ts` |
| G06 photos | vue finie et nette d'abord ; `nettete` et `hauteur_source` gardés par le chargeur ; photo floue servie à 480 px au plus ; `data-lmax`, `data-floue`, prop `borne` ; photo de tête jamais répétée dans la galerie ni dans la rangée (`exclure`) | `charger.ts`, `Photo.astro`, `RangeeRealisations.astro` |
| G03 échelle | h1 ≥ 1,5 × h2 à toutes les largeurs ; nom en logotype (700, 20 px au moins) | `tokens.css`, `base.css` |
| G10 en-tête mobile | sous 600 px, une ligne, au plus Appeler et Menu (l'action passe dans le panneau) | `EnTete.astro` |
| G11 listes | page Services en sommaire de cartes ; grilles au nombre d'éléments (galerie, rangée, sommaire), jamais de colonne vide ; rangée : nom du service, pas le code `type` | `services.astro`, `RangeeRealisations.astro`, `realisations/[slug]` |
| G12 séquences | séquence collante seulement avec 3 étapes ou plus, chacune avec photo et phrase de 15 mots ; sinon rangée de photos légendées ; cadre au rapport médian des photos ; étape active à la position | `Sequence.astro` |
| G13 finition | horaires sur une ligne (jours abrégés) ; flèche de lien séparée (`.fleche`, `.lien__texte`) ; 404 du gabarit avec le nom de l'entreprise et les services | `Horaires.astro`, `horaires.ts`, `base.css`, `404.astro` |
| finition des fiches | « Finition commune » des images de fiche réalisation (reprise de la correction EG v3) ; `body[data-page]` | `base.css`, `Base.astro` |

Un socle **ne se publie pas** : après un build, supprimer `dist/gabarits/_socle-*` (ne jamais le commiter).

```bash
scripts/q.sh build-socle node scripts/build-site.mjs gabarits/_socle-portfolio   # → dist/gabarits/_socle-portfolio/
rm -rf dist/gabarits/_socle-portfolio
```

## Arborescence

```
src/lib/fr.ts            typographie française : fr(), frProfond(), de(), du(), a(), telAffiche(), telHref(), liste(), euros()
src/lib/horaires.ts      statut d'ouverture Europe/Brussels, jours fériés belges, regroupement, lecture d'horaires en clair
src/lib/url.ts           u() et asset() : liens sous la base du site
src/data/types.ts        modèle de données générique (Site) ; inconnu = null
src/data/charger.ts      donnees.json + actifs.json + fiche.json → Site ; contrat de champs des formulaires
src/data/demo.ts         données neutres (plusieurs champs null exprès)
src/data/site.ts         point d'entrée : choisit client/ ou demo, applique frProfond, aides (tel, parcoursPrincipal…)
src/data/navigation.ts   liens de l'en-tête et du pied, action principale
src/data/client/         reçoit donnees.json, actifs.json, fiche.json à l'étape « socle » (vide ici)
src/photos/              photos du site (traitées par sharp au build)
src/components/          Photo, EnTete, Formulaire, Personne, SEO, Horaires, Faq, FilAriane, PiedSite, mouvement/M1, mouvement/M2,
                         v3 : Services, RangeeRealisations, Sequence, Deroule ; v5 : AppelFinal
src/layouts/Base.astro   layout unique
src/motion/gsap.ts       moteur M2/M3, importé dynamiquement
src/styles/              tokens.css (valeurs neutres, noms contractuels), base.css (styles neutres + garanties)
src/pages/               index, services, services/[id] et realisations/[slug] (structures R6), realisations (registre R7),
                         contact (formulaire), 404
```

## Comment l'étape « socle » le copie et le remplit

1. `cp -r gabarits/_socle-portfolio gabarits/_socle-<slug>` ; dans `package.json`, `name` → `gabarit-socle-<slug>` et
   une `description` propre (G22) ; `scripts/q.sh install pnpm install`.
2. Copier dans `src/data/client/` :
   - `donnees.json` ← `data/portfolio-<slug>/client/donnees.json` (normalisé par 01b) ;
   - `actifs.json` ← `data/portfolio-<slug>/client/actifs.json` (01c) ;
   - `fiche.json` = `{ "schemaType": "GeneralContractor", "metier": "entreprise générale", "motion": "M1",
     "parcours": <fiche-metier.json → parcours>, "options_champs": { "type_travaux": [...] } }`.
3. Copier les photos retenues dans `src/photos/` en gardant le chemin de `fichier` (`photos/x.webp` → `src/photos/x.webp`,
   recadrages dans `src/photos/recadrages/`). Une photo référencée mais absente n'est pas rendue (avertissement au build).
4. `site.ts` détecte `client/donnees.json` et appelle `charger()`. Champs reconnus : `entreprise|cabinet|etablissement|restaurant`,
   `zone`, `horaires_bureau|horaires`, `services`, `realisations` (photos en chaînes ou en objets `{src, alt, avant}`),
   `equipe|avocats|equipe_administrative`, `avis` (liste ou note globale), `faq`, `forfaits`, `certifications|garanties`,
   `methode`, `engagements`, `aides`. Tout le reste va dans `site.extras` (urgence, honoraires, conformité…), lu par
   le gabarit. Si un nom diffère, compléter le chargeur ; ne jamais inventer de valeur.
5. Adapter `src/data/navigation.ts` aux pages du gabarit, `public/og.jpg` (repli), puis build : toutes les pages
   doivent passer ; une section dont la donnée est null disparaît, c'est attendu.

Testé : le chargeur build sans erreur avec les `donnees.json` réels d'entreprise générale, d'installation électrique
et d'avocats (horaires « lundi au vendredi / 08:00-19:00 » et « lundi, mardi, jeudi… 8h30-17h30 » lus en semaine
structurée ; champ `pieces_jointes` retiré du formulaire).

## Données : règle du null

- Inconnu = `null` (jamais `""`, `[]`, « à confirmer », « non communiqué » : `charger.nul()` les convertit en null).
- Un composant dont la donnée est null **ne rend rien** ou se recompose (Personne sans photo → ligne de texte ;
  Horaires sans semaine lisible → lignes publiées sans statut). Aucun placeholder, aucune initiale, aucun badge.
- `Realisation.illustratif` est porté par les données mais n'est jamais affiché comme badge (G02). La seule mention
  de maquette est celle du pied KYW.
- `fr()` est appliquée une fois à toutes les chaînes de `site` (sauf clés techniques : id, slug, url, email,
  telephone, photo, fichier…). Les textes en dur d'un gabarit passent par `fr('…')` ; les noms dans une phrase par
  `de(nom)` / `du(nom)` / `a(nom)`, jamais `de ${nom}`.

## Contrat des composants

| Composant | Props | Garanties (non modifiables) |
|---|---|---|
| `Photo` | `src` (chemin ou null), `sizes` **obligatoire**, `alt?` (défaut : `sujet` d'actifs.json), `prioritaire?`, `position?`, `class?` | variantes 480/800/1200/1600 en WebP, jamais au-delà de la source ni de `largeur_max` ; `exclure_grand_format` plafonné à 480 ; `loading=lazy` sauf `prioritaire` (eager + fetchpriority high) ; width/height posés ; rien si absente |
| `EnTete` | `liens`, `action?` `{href, libelle, court?}`, `appeler?`, `fond?` ; slot `logo` | une rangée 64–72 px sous 1024 px (logo, Appeler si V1/V3 essentiel, action, Menu) ; collant ; panneau aria-expanded/aria-controls, Échap ferme, focus piégé puis rendu au bouton, clic dehors ferme ; ≥ 1024 px liens en ligne |
| `Formulaire` | `champs: Champ[]` **obligatoire**, `envoyer?`, `photosEnReponse?`, `delaiReponse?`, `titreSucces?`, `id?` | `novalidate` + messages français sous chaque champ (aria-invalid, aria-describedby), focus sur la 1re erreur ; select avec « Choisir… » vide ; radio ≥ 2 options (sinon erreur de build) ; aucun champ fichier ; date : pas de passé ni de jour fermé (horaires + fériés) ; succès : résumé, « Appeler le … », « Modifier ma demande » qui garde la saisie ; événement `formulaire:succes` |
| `Personne` | `personne`, `sizes?`, `as?` (`div`/`li`) | portrait seulement si la photo existe ; sinon une ligne « Nom, rôle. détail » ; jamais d'initiales, d'icône ni de cadre |
| `SEO` | `description` **obligatoire**, `title?`, `type?`, `image?`, `ariane?`, `faq?`, `service?` | build en échec sans description, avertissement hors 70–160 caractères ; noindex ; canonical et JSON-LD sauf 404 ; og:image 1200×630 par page depuis `image` ; JSON-LD : entreprise (schemaType, horaires, priceRange, note…) + WebSite (accueil) + BreadcrumbList + FAQPage + Service |
| `Base` | props de SEO + `motion?` (défaut `site.motion`), `lenis?`, `fond?`, `liens?`, `action?` ; slot `head` | SEO, EnTete, `<main id="main">`, lien d'évitement, PiedSite + pied KYW ; M0 : aucun JS d'animation ; M1 : IntersectionObserver inline (< 1 Ko) ; M2 : GSAP importé à la demande si `[data-motion]` et pas de mouvement réduit ; M3 : + Lenis si `lenis` et V3 non essentiel ; pas de loader, rideau, ClientRouter ni curseur |
| `PiedSite` | `liens`, `fond?` | bloc entreprise en `<section>` (chaque ligne disparaît si null), suivi du pied KYW `@kyw/footer` : seul `<footer>` de la page, un logo, mention de maquette |
| `Horaires` | `statut?`, `titre?` | statut calculé dans le navigateur au fuseau Europe/Brussels (identique quel que soit le fuseau du visiteur), fériés belges, exceptions ; disparaît sans horaires |
| `Faq` | `items`, `titre?`, `niveau?` | `<details>` sans marqueur natif ; disparaît si null |
| `FilAriane` | `etapes` | nav étiquetée, `aria-current` sur la page |
| `Services` (v3, R1) | `categories?` `[{nom, services: ids}]`, `base?` (`/services/`), `titre?`, `niveau?` | chaque service une fois, dans sa catégorie (les oubliés vont dans « Autres travaux ») ; le nom est le plus grand texte du bloc, une ligne secondaire au plus ; chaque service mène à sa page ; ni numéro, ni compteur |
| `RangeeRealisations` (v3, R7) | `slugs?`, `base?`, `titre?`, `tout?`, `max?` (6) | 3 à 6 réalisations en ligne défilante (scroll-snap, Précédent / Suivant désactivés aux bouts), nombre entier de cartes en bureau ; nom en texte principal, service et commune en petit |
| `Sequence` (v3, R5) | `etapes` `[{titre, texte?, photo?}]`, `titre?`, `appel?` `{libelle, href, etape}` | ≥ 900 px et mouvement normal : cadre collant à côté des étapes, images superposées qui changent à chaque étape (IntersectionObserver, compatible M1) ; sinon chaque étape montre sa photo dans le flux ; jamais de grille 2×2 |
| `AppelFinal` (v5, H11) | `titre` **obligatoire**, `texte?`, `libelle?`, `href?` (`/contact/`), `fond?` (`sombre`), `class?` ; slot | titre, phrase, bouton principal, téléphone si publié ; dernier bloc de la page ; le slot reçoit zone et horaires, jamais un autre appel |
| `Deroule` (v3, R5) | `etapes?` (défaut `site.methode`), `titre?`, `appel?` | flux d'étapes réelles, une phrase chacune, appel posé sur l'étape de premier échange ; rien sans méthode publiée |

Mouvement : marquer `data-motion` (`monte`, `fondu`, `rideau`, `parallaxe` en M2+) sur les blocs qui s'animent ;
jamais sur le héros ni l'image LCP. Sans JS ou sous mouvement réduit, tout est visible ; filet : tout s'affiche
après 2,5 s (M1) ou 3 s (M2).

## Ce qu'un gabarit peut changer, et ce qu'il ne peut pas changer

**Peut** : `tokens.css` (couleurs, polices, échelle, espaces ; `--rayon`/`--ombre` si le cahier le justifie),
`base.css` hors règles marquées GARANTIE, apparence de l'en-tête (logo, couleurs, typographie), composition des
pages, nouveaux composants, code M de sa direction, polices préchargées dans le slot `head` (une graisse par fichier,
`font-display: swap`).

**Ne peut pas** : retirer ou contourner SEO, EnTete (une rangée, collant, panneau accessible), PiedSite/pied KYW,
la mention de maquette, noindex ; afficher un substitut pour une donnée null ; réintroduire `Exemple.astro`, un badge
« exemple » ou un lexique de vérification (à confirmer, illustratif, démonstration…) ; servir une image sans `sizes` ;
charger GSAP/Lenis hors code M2/M3 ; ajouter loader, rideau ou ClientRouter sans que le cahier le demande ;
utiliser `text-transform: capitalize` ; descendre sous 12 px de texte ou 24 px de cible ; ajouter un champ fichier ;
surcharger le pied KYW (17 px, `packages/kyw-footer`) ; couper un numéro de téléphone (`a[href^="tel:"]` en nowrap).
Ni (v5) modifier le fichier d'un composant commun (tableau plus haut) sans la marque `habillage local` : il
l'habille par jetons, classes ou slots.

## Corrections v3 (25/12/2026, défauts communs des collections consultants-gestion et entreprise-generale-v2)

- `SEO.astro` reconnaît la 404 à son adresse (`est404`) : jamais de canonical ni d'og:url sur la 404.
- `base.css` : `body` en colonne et `main { flex: 1 0 auto }` (plus de bande nue sous le pied KYW) ; titres-liens ≥ 24 px ;
  téléphone insécable.
- `EnTete.astro` : menu ouvert sous 1024 px, « Appeler » masqué (le numéro est dans le panneau), panneau pleine hauteur.
- `Formulaire.astro` : facultatifs repliés sous « Ajouter des précisions » (`replier={false}` pour un formulaire à
  étapes) ; « Photos ou plans : envoyez-les à <e-mail> » et rien sans e-mail ; **aucune réception simulée** : avec un
  e-mail publié, le succès prépare un brouillon (`mailto:` avec sujet et résumé) et dit que rien ne part avant cet envoi.
- `charger.ts` : rôle redit par le nom retiré ; forme juridique lisible ; photo citée par son original remappée vers le
  recadrage (`actifs.json` → `original`) ; notes de tri retirées des sujets ; accroche ou présentation en objet lue
  (jamais « [object Object] ») ; `methode[].description` lue ; zone en chaîne acceptée ; jours fériés inconnus (`null`).
- `horaires.ts` / `Horaires.astro` : seuls les jours publiés s'affichent (un jour absent n'est jamais « fermé ») ; le
  statut d'ouverture ne se calcule que si les sept jours et la règle des jours fériés sont publiés (`statutCalculable`).
- `fr.ts` : `telHref` retire le « (0) » d'un numéro « +32 (0)81 ».
- Sur les données de démonstration, les pages service et réalisation sont en `page-pauvre` (attendu : le socle du métier
  les remplit avec les données vérifiées ou les fond dans leur `regroupe_dans`).

## Limites connues

- Le contrat `parcours[].formulaire` de la fiche métier n'est pas encore produit par l'étape 00 : `charger.champ()`
  accepte `{obligatoires, facultatifs}` ou une liste de champs, et complète libellés et types par `CHAMPS_CONNUS` ;
  les options des listes (`type_travaux`, `matiere`…) viennent de `fiche.json → options_champs`.
- Le champ date suit la langue du navigateur pour son gabarit de saisie (jj/mm/aaaa en français).
- Les originaux des photos sont aussi copiés dans `_astro/` par Astro (non chargés par les pages).
- `fr()` traite le texte courant ; il ne réécrit pas le HTML ni les textes saisis dans le JSX sans appel explicite.
- Une capture pleine page sans défilement voit les blocs `data-motion` encore masqués (M1/M2) tant que le filet n'a pas joué.
