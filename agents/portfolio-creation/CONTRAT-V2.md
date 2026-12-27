# Contrat de la version 2 de l'agent portfolio-creation (23/12/2026)

Source : `data/revue-portfolios/RAPPORT.md` et `synthese.json` (revue de 60 gabarits, 1 183 constats, 23 problèmes généraux G01 à G23).
Ce fichier fixe les interfaces partagées entre les chantiers de la v2. Chaque chantier s'y tient ; un changement d'interface s'écrit ici d'abord.

## Chantiers et propriété des fichiers

| Chantier | Fichiers dont il est seul propriétaire |
|---|---|
| A. Contrôles | `scripts/capture-gabarit.mjs`, `scripts/controle-gabarit.mjs`, `scripts/scan-brouillon.py` (extension `--gabarit`), `scripts/serve-gabarit.sh`, `scripts/planche-heros.mjs` |
| B. Socle commun | `gabarits/_socle-portfolio/` (nouveau) |
| C. Rôles et workflow | `agents/portfolio-creation/` (README, taxonomie, workflow.js, roles/*), `agents/lecons/portfolio-*.md` (dédoublonnage) |
| D. Galerie | `scripts/portfolio.mjs`, `scripts/galerie.mjs` |

Personne ne modifie les gabarits existants, `dist/`, `vercel.json`, `scripts/publier.sh`. Aucun commit : la session mère commite.

## Interfaces

### A. Scripts de contrôle

- `scripts/serve-gabarit.sh <port>` : sert `dist/` à la racine sur le port, écrit le PID dans `.serve-<port>.pid`, idempotent ; `scripts/serve-gabarit.sh stop <port>` l'arrête.
- `node scripts/capture-gabarit.mjs <id-gabarit> --port <p> --out <dossier> [--pages toutes|accueil] [--positions 3]`
  - sert lui-même `dist/` si rien n'écoute sur le port ;
  - lit toutes les routes HTML de `dist/gabarits/<id>/` (+ 404) ;
  - capture à 1440, 1024, 768, 390, 360, mouvement normal et réduit, fenêtre aux positions 0/50/100 % et pleine page, plus 5 positions de chaque section épinglée ;
  - écrit des planches (PNG) et `<dossier>/captures.json` (liste des fichiers par page × largeur × état) ;
  - lancement via `scripts/q.sh <nom> node scripts/capture-gabarit.mjs …` ; navigateur importé de `.claude/skills/awwwards/scripts/browser.mjs` (`launch`).
- `node scripts/controle-gabarit.mjs <id-gabarit> --port <p> --data <data/portfolio-<slug>/> --json <fichier.json>`
  - code de sortie 1 s'il y a au moins un FAIL ;
  - JSON : `{ gabarit, date, fail: [{regle, page, largeur, detail, preuve}], warn: [...], mesures: {...} }` ;
  - règles (G-xx = problème du rapport) : lexique interdit visible hors pied KYW (G02, via `scan-brouillon.py --gabarit`), lignes de `client/interdits.txt` présentes (G04), phrase visible finissant par « : » sans suite (G04), nombres/années/prix/communes visibles absents de `client/donnees.json` et de `client/exemples.json` (G01, WARN si ambigu), clichés de `fiche-metier.json` (G16), débordement horizontal et éléments de `main` hors écran à 360/390/768 même sous overflow clip (G07), boîtes de texte qui se chevauchent (G07), pied KYW visible et non couvert (elementFromPoint) à 1440 et 390 (G07), contraste calculé sur le fond réel (G17), cibles < 24 px (G17), texte < 12 px (G18), letter-spacing < −0,02 em sous 24 px (G18), h1 visible ≥ 28 px et ≥ 80 % du plus grand texte, contenant le métier ou la ville (G16), `tel:` dans l'en-tête si V1 ou V3 sont essentiels (G16), typographie française : apostrophes droites, espace ordinaire avant `: ; ? !`, « de » + voyelle, `text-transform: capitalize` (G05), images : ratio pixels servis / affichés ≤ 2 à 390 et 1440, poids de l'accueil mobile ≤ 900 Ko (G12), JS par page selon le code M (G11), hauteur des sections épinglées ≤ 150 vh (G15), mots visibles par page intérieure ≥ seuil du type et phrases copiées de l'accueil (G10), substituts visibles (initiales seules dans une case d'image, « photo à venir ») (G23), méta : description unique 70–160 car., title spécifique, noindex, mention de maquette, 404.html (G22), formulaire : envoi vide → messages d'erreur, envoi rempli → succès visible (G13), menu mobile : Échap ferme, liens hors écran, éléments fixes ≤ 15 % de la hauteur (G14).
- `node scripts/planche-heros.mjs <slug> --port <p> --out <dossier>` : capture l'accueil de chaque gabarit `<slug>-*` à 1440×900 et 390×844, compose deux planches (bureau, mobile) et `heros.json` (couleur de fond moyenne, teinte d'accent dominante, présence d'une photo, photo d'ouverture par nom de fichier).

### B. Socle commun `gabarits/_socle-portfolio/`

Paquet Astro qui build tel quel avec des données de démonstration neutres. L'étape « socle » du workflow le copie en `gabarits/_socle-<slug>/` et remplit `src/data/site.ts` depuis `client/donnees.json`.
Composants et bibliothèques garantis (noms fixes) :
- `src/lib/fr.ts` : `fr(texte)` (apostrophes courbes, insécables avant `: ; ? ! »` et après `«`, entre nombre et unité, ellipse) appliqué à toutes les chaînes de `site.ts` au build ; `de(nom)`, `du(nom)`.
- `src/lib/horaires.ts` : statut d'ouverture au fuseau Europe/Brussels, jours fériés belges.
- `src/components/Photo.astro` : variantes 480/800/1200/1600 générées (jamais au-delà de la source ni de `largeur_max` d'`actifs.json`), prop `sizes` obligatoire, `loading=lazy` sauf `prioritaire`.
- `src/components/EnTete.astro` : une rangée de 64 à 72 px sous 1024 px (logo, action principale, Appeler si V1/V3 essentiel, Menu), panneau accessible (aria-expanded, Échap, piège et retour du focus), collant ; apparence modifiable par le gabarit, garanties non.
- `src/components/Formulaire.astro` : piloté par `parcours[].formulaire` de la fiche métier ; validation en français sous chaque champ (aria-invalid, aria-describedby), écran de succès qui résume la demande et propose l'appel, aucun champ fichier, select avec option vide.
- `src/components/Personne.astro` : portrait si une photo existe dans `actifs.json`, sinon une ligne de texte ; jamais d'initiales ni d'icône.
- `src/components/SEO.astro` : `description` obligatoire par page (erreur de build sinon), og:image par page, JSON-LD par type de page, pas de canonical sur la 404 ; noindex toujours.
- `src/layouts/Base.astro` : pied KYW (`packages/kyw-footer`), mention « Maquette KYW, certaines données sont illustratives », noindex ; mouvement chargé à la demande (`data-motion` sur les sections) selon le code M (M0 aucun JS d'animation, M1 CSS + IntersectionObserver, M2+ GSAP chargé dynamiquement) ; pas de loader, pas de rideau, pas de ClientRouter par défaut.
- Styles par défaut neutres : aucun rayon, aucune ombre, listes sans puces, summary sans marqueur natif, tokens de focus par fond (clair, sombre, accent).
- Plus aucun composant `Exemple.astro` ni badge « exemple » dans les titres.

### C. Nouvelles données produites par les étapes amont

Dans `data/portfolio-<slug>/client/` :
- `donnees.json` normalisé par l'étape 01b (relu, corrigé, voix unifiée, champs inconnus à `null`) ;
- `VERIFICATION.md` (ce qui a été corrigé, retiré, et pourquoi) ;
- `interdits.txt` (une phrase ou une formule par ligne qui ne doit jamais apparaître) ;
- `exemples.json` (seuls contenus de démonstration autorisés : texte rédactionnel générique du métier, jamais de chiffre, date, nom, prix, avis, certification) ;
- `a-demander-au-client.md` ;
- `actifs.json` (étape 01c) : par photo `{fichier, chantier, sujet, services[], phase: fini|en_cours, nettete, cadre: ok|a_recadrer|exclure_grand_format, largeur_source, largeur_max, visage, droits}` ; recadrages dans `photos/recadrages/`.

Dans `fiche-metier.json` : `segments[].demontrable` (bool + champs), `parcours[].formulaire` (champs obligatoires et facultatifs), `parcours[].libelle_court`, `segments[].libelle_court`.

Dans `directions.json`, par direction : `donnees_consommees` (remplace `donnees_exemple_necessaires`), `pages_interieures` (par type de page : composition, variante de signature, contenu, longueur cible), `consignes_construction`, `pitch_galerie` (≤ 18 mots), `profil`, `code_M`, et la matrice de diversité (`chantier_ouverture`, `fond_percu`, `accent_hue`, `type_heros`, `sujet_premier_ecran`).

### D. Galerie

`scripts/portfolio.mjs` lit les libellés de segments et parcours dans `fiche-metier.json` (plus de table en dur), `pitch_galerie` et `profil` dans `directions.json` (repli sur `pitch`), accepte plusieurs collections pour une même `categorie_id` (ex. `entreprise-generale` et `entreprise-generale-v2`), et l'entrée `cdm.json` garde le format existant (une entrée par collection, `slug` distinct).

## Paramètres du workflow v2

- `seuil_strict` (7,2 par défaut) remplace `seuil_jury` + offset : le verdict ACCEPTE est calculé par le script (note stricte ≥ seuil_strict, 0 F0/F1, ≤ 2 F2 de nature design/usabilité, controle-gabarit à 0 FAIL).
- Phases : `cadrage, client, verification, imagerie, collecte, evaluation, directions, socle, construction, interieures, heros, jury, collection, cloture` (une reprise `phase: 'verification'` réutilise fiche, collecte et évaluation présentes dans le dossier).
- Ports : dérivés du slug (hash) pour que deux collections tournent en même temps sans collision.
- La clôture rend `pret_a_publier` et ne lance jamais `scripts/publier.sh` : la session mère publie.

## Précisions et ajouts du chantier C (23/12/2026)

Compatibles avec ce qui précède (ajouts de champs, aucun renommage) :
- `client/actifs.json` est un **tableau JSON** d'objets ; aux champs ci-dessus s'ajoutent `id`, `type`
  (`realisation|chantier|personne|lieu|objet|document`), `original` (si recadré), `hauteur_source`, `personne` (nom,
  pour un portrait). Pour un métier sans chantier (conseil), `chantier` et `phase` valent `null`. `nettete` vaut la
  variance du laplacien (nombre) ou `"floue"`.
- `client/donnees-brut.json` : copie intacte du dossier avant la vérification 1b. `client/exemples.json` :
  `[{id, usage, matiere, interdit_d_ajouter}]`, sans aucun chiffre.
- `fiche-metier.json` reçoit aussi : `arborescence: [{type, route, obligatoire, mots_min, regroupe_dans?}]` (seuil
  de mots par type de page pour la règle G10 de `controle-gabarit.mjs`, arborescence du socle), `schema_org`,
  `horaires_publics`, `cliches_visuels`, et à la clôture `categorie_id` / `categorie`. `segments[].demontrable` =
  `{valeur, champs, photos, manque}`. `parcours[].formulaire` = `{obligatoires, facultatifs, apres_envoi}` ou `null`
  avec `outil_externe`.
- `directions.json` : en tête `blocs_pauvres: []` ; par direction en plus de la liste ci-dessus `premier_ecran: {h1,
  sous_titre, action_principale, telephone_en_tete}`, `centre_personne`, `actifs_contenu`, `photo_ouverture`. Les
  valeurs de la matrice sont fermées (voir `roles/04-directions.md`) et contrôlées par
  `agents/portfolio-creation/outils/matrice-diversite.py <slug>` (écrit `matrice-diversite.json`, code 1 si FAIL).
- Dossiers produits par le jury : `gabarits/<slug>-<id>/jury/<passe>/` (`captures/` de capture-gabarit,
  `controle.json`, `planches/` + `INDEX.md` pour le critique, `aveugle/site-1|site-2/`, `PREUVES.md`, `CRITIQUE.md`).
  QA : `gabarits/<slug>-<id>/qa/controle-<étape>.json`.
- `controle-gabarit.mjs` et `capture-gabarit.mjs` sont aussi appelés sur `_socle-<slug>` (id de gabarit = nom du
  dossier sous `dist/gabarits/`).
- Paramètres du workflow en plus : `source_donnees`, `f2_max` (2), `modele_critique` (`sonnet`), `port_base`,
  `tours_directions` (3 par défaut). Ports : `4600 + (hash(slug) mod 60) × 40`, 2 par gabarit, +36 à +39 pour la
  collection.
- `data/portfolio-indicateurs.json` : `{collections: [{slug, date, version_agent, nb_gabarits, acceptes, escalades,
  note_stricte_moyenne, note_stricte_min, note_stricte_max, f0_ouverts, f1_ouverts, f2_ouverts, fails_cloture,
  poids_moyen_accueil_mobile_ko, passes_jury_total, cout: {agents, jetons_sortie}}]}` (une entrée par slug, remplacée).
- Socle (info du chantier B, 23/12) : l'étape socle copie `_socle-portfolio` en `_socle-<slug>` et dépose dans
  `src/data/client/` `donnees.json`, `actifs.json` (indexé par `fichier`, chemin relatif à `client/` :
  `photos/x.webp`, photos copiées dans `src/photos/` au même chemin) et `fiche.json` = `{schemaType, metier, motion,
  parcours, options_champs}` produit depuis `fiche-metier.json` ; `site.ts` les charge (sinon `demo.ts`) et applique
  `fr()` en profondeur. `parcours[].formulaire` : `{obligatoires: [...], facultatifs: [...]}` (ou liste de champs) ;
  un champ = nom du dictionnaire `CHAMPS_CONNUS` de `charger.ts` ou `{nom, libelle, type}` (texte, email, tel, commune,
  nombre, date, select, radio, cases, message) ; options des listes dans `fiche-metier.json` → `options_champs`.
  Les textes en dur d'un gabarit passent par `fr()`. Composants en plus : `Horaires`, `Faq`, `FilAriane`, `PiedSite`,
  `mouvement/M1`, `mouvement/M2`. `code_M` d'une direction ∈ `M0` (aucun JS), `M1` (CSS + IntersectionObserver), `M2`
  (GSAP à la demande), `M3` (M2 + Lenis, si demandé et V3 non essentiel) : moteur chargé, distinct de `codes.M` de la
  taxonomie ; il va dans `fiche.json` → `motion` du gabarit. `dist/gabarits/_socle-*` est supprimé après chaque build.

## Version 3 (25/12/2026)

Le fichier garde son nom (cité par `README.md` et `scripts/CONTROLES.md`) ; ce qui suit s'ajoute au contrat v2 sans en
retirer de garantie. Règles : `agents/portfolio-creation/REGLES.md` (R1 à R12).

- **Cahier** : `directions.json` porte `"version": "v3"` ; chaque direction a un bloc `v3` = `{services: {ecran: 1|2,
  presentation, categories: [{nom, segments}]}, signature: {majeure, echos: []}, interactions: [{procede, information,
  declencheur_visuel}], segments_montres: []}`. `matrice-diversite.py` l'exige (FAIL `v3*`) et vérifie le segment
  principal (≤ N/3 de la collection) ; sans `"version": "v3"`, rien ne change pour les collections v2.
- **Socle commun** : composants `Services` (R1), `RangeeRealisations` (R7), `Sequence` et `Deroule` (R5) ; pages
  `services/[id]`, `realisations/[slug]` (R6) et `realisations/` (registre R7) ; correctifs des défauts communs v2
  (README du socle, « Corrections v3 »). L'étape socle écrit `src/data/categories.ts`.
- **Contrôle** (`scripts/controle-gabarit.mjs`) : `tel-coupe` (FAIL) ; WARN `premier-ecran-images`,
  `premier-ecran-titres`, `premier-ecran-petit-texte`, `h1-multiple`, `numeros-decoratifs`, `compteur-decoratif`,
  `nav-sans-services`, `accueil-liens-services`, `meta-discours`, `formule-communique` ; mesures
  `mesures.premier_ecran` et `mesures.services_lies_accueil` dans le JSON.
- **Critique du jury** : rend en plus `lecture_5s` `{que_fait, services, contact, effort: []}` et `grille`
  `{services_visibles, hierarchie, interaction_utile, pages_structurees, finition_pro, segment_equilibre}` (`ok` ou
  `defaut`). Le workflow ajoute un F1 par question du test de 5 s qui demande un effort et par défaut de
  `services_visibles`, `pages_structurees` ou `finition_pro` ; un F2 pour les trois autres critères.
- **Indicateurs** : `version_agent: "v3"` et `v3: {lecture_5s_f1, grille_f1, warn_v3}` par collection.

## Version 4 (27/12/2026)

Règles G01 à G14 (`REGLES.md`, retours sur EG v3). Interfaces ajoutées, toutes rétrocompatibles :
- **`directions.json`** : `"version": "v4"` ; dans le bloc `v3` de chaque cahier, `signature.premier_ecran {bureau,
  mobile}` (G01) et `echelle {h1_1440, h2_1440, h1_390, h2_390, logotype}` (G03), assertés par `matrice-diversite.py`
  (`v4_G01`, `v4_G03`). Un `directions.json` en `"v3"` reste valide (contrôles v3 seuls).
- **`donnees.json`** (1b) : `services[].etapes` `[{titre, texte, duree}]` ou `null` : étapes propres au service.
- **Socle commun** : `Service.etapes`, `Realisation.service` (service principal), `Actif.nettete` et
  `Actif.hauteur_source` gardés par le chargeur ; `lib/sections.ts` (`assez`, `sansRedite`) ; `Deroule` sans
  variante réduite ni méthode générale sur une fiche ; `Photo` (`data-lmax`, `data-floue`, `borne`) ;
  `RangeeRealisations` (`exclure`, `data-n`) ; `Horaires` sur une ligne (`liste` pour la forme longue) ; `.fleche` ;
  404 nommée ; `body[data-page]`.
- **`controle-gabarit.mjs`** : WARN `echelle-titres`, `paragraphe-sous-16px`, `section-creuse`, `image-agrandie`,
  `photo-repetee`, `phrase-double`, `motif-repete`, `entete-mobile-deux-lignes`, `section-mobile-longue`,
  `404-sans-nom`, `deroule-generique` ; mesure `page_404` (`scripts/CONTROLES.md`).
- **Critique du jury** : `grille.beaute_premier_ecran` (`ok` ou `defaut`) ; un défaut donne un F1 design calculé (G14).
