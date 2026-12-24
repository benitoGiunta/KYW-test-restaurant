# REVISION-1 · consultants-gestion-d01 (24/12/2026)

Entrée : JURY-1.md (verdict A_REVISER calculé, note stricte 7). Preuves : script Playwright
`<scratchpad>/consultants-gestion-d01-rev/preuves.mjs` (1440 / 768 / 390 + reduced motion), journal
`.logs/consultants-gestion-rev1-preuves.log`, captures dans le même sous-dossier (non versionnées).
Contrôle final : `controle-gabarit` **0 FAIL**, 3 WARN (`qa/controle-revision.json`, recopié dans `controle.json`).

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 | Repères montage / transmission (faits non publiés) | **fait** : export `reperes` supprimé de `voix.ts`, section retirée des fiches | evaluation 1440/768/390 : `/Repères\|Ce qui en sort/` absent |
| 2 | F1 | Repères évaluation, reporting, conseil (livrables simulés) | **fait** (même retrait) ; remplacés par le bloc « Au registre du cabinet » (texte publié de la famille + comptes par type) | idem ; 5 liens `registre-types` |
| 3, 14 | F2/F1 | /proposition : avertissement jaune au-dessus du h1 | **fait** : note sobre (filet gauche, sans aplat) juste au-dessus du formulaire, qui renvoie au champ « Votre message » | h1 → note : 184 px (1440), 159 px (390) ; `.tete-reg__alerte` absent |
| 4 | F3 | 404 : h1 collé au bandeau | **fait** : `.vide--404` marge 1,5 u, sans aplat | écart 19 / 15 / 12 px |
| 5, 13 | F3/F1 | f° 01 : « 23 » petit, sans lien avec 28 | **fait** : 23 composé en très grand (240 px à 1440, 120 px à 390), rubrique « Classement extérieur », ligne « 23 : classement FUSACQ 2025, établi hors du cabinet. 28 : les opérations que le cabinet publie lui-même, datées de 2026, inscrites au registre ci-dessus » (années calculées sur les données) | f01-1440.png |
| 6 | F3 | /proposition : bandeau « lignes à remplir » | **fait** : écritures retirées | `.tete-reg__ligne` absent |
| 7 | F3 | /cabinet : « 05 Bouclage » vide | **fait** : la clé fr() (espaces insécables des guillemets) ne correspondait plus ; repli par rang | texte de 119 car. |
| 8 | F3 | Cartes 390 sans rôle | **fait** : le rôle s'écrit sous l'intitulé à toutes les largeurs | 3 rôles visibles dans les 10 lignes à 390 |
| 9, 27 | F3 | canonical de la 404 | **fait** : `type="404"` (SEO du socle l'omet) | canonical absent ; WARN canonical-404 disparu |
| 10 | F0 | Fiche cession « cas racontés 6 » / 4 dépliables | **fait** : compteur = lignes dépliables du registre de la fiche (sinon cas de l'expertise) ; même source que /etudes-de-cas | cession : « cas racontés 4 », 4 lignes `data-cas` |
| 11 | F1 | Filtres hors champ à 390 / 768 | **fait** : filtres à la ligne à toutes les largeurs | 0 bouton hors champ à 1440 / 768 / 390, 0 débord |
| 12 | F1 | Registre sans année | **fait** : colonne « année » (28 cellules, toutes 2026 dans les données) ; en carte : « opération · année · secteur ». Ordre chronologique : non applicable (une seule année publiée, l'ordre source est gardé) | accueil-1440/390 |
| 15 | F2 | Idée réduite hors accueil | **fait** : `?operation=…` ouvre le registre de l'accueil filtré (sans animation) ; liens depuis /expertises (colonne « au registre »), les fiches sans registre (comptes par type) et les cas (« au registre n° xx ») | `/?operation=cession` → 15 lignes, « cession 15 » pressé, à 3 largeurs |
| 16 | F2 | Intervention en une phrase | **non fait** (donnée absente) : le texte publié tient en une phrase, durée et point dur ne sont pas publiés ; aucun récit inventé. Bloc recomposé (récit à gauche, signalétique à droite) ; demande ajoutée à `client/a-demander-au-client.md` (14, 15) | — |
| 17 | F2 | Premier cas ouvert d'office | **fait** : tout fermé à l'arrivée, seule l'ancre visée s'ouvre | 0 `details[open]` à 3 largeurs |
| 18 | F2 | Deux axes (H1 au tiers, sections au bord) | **fait** : sections de /cabinet et des fiches en `folio` (titre en marge, contenu au tiers, comme l'accueil) | cession 1440 : h1 528, h2 40 (marge) / contenu 528 |
| 19 | F2 | Jaune partout, bandeaux vides | **fait** : la ligne d'écritures des pages intérieures passe au filet (sans aplat ni trait animé) ; bandeau « famille » retiré des fiches (les fiches conseil n'en ont plus) ; aplat jaune retiré de la 404 ; jaune gardé pour boutons principaux, ligne active, filtre et cas ouverts | evaluation : `bandeau: null` |
| 20 | F2 | Signe de lien des lignes | **fait** : intitulé souligné + « le cas + » / « fermer – » ; cas racontés de l'accueil : client souligné + « lire le cas → » ; ligne entière cliquable (déjà) avec curseur | 9 « lire le cas » |
| 21 | F2 | Récit étroit, moitié vide | **fait** : fiche dépliée et cas en grille 7/4, à droite opération, rôle, secteur, année, n° de registre. Associé référent : non publié, non affiché (demandé au client) | fiche-ouverte-1440.png, cas-ouvert-1440.png |
| 22 | F2 | Colonne « rôle » vide | **fait** : colonne retirée ; rôle sous l'intitulé quand il est publié (non complété : ce serait inventer) | `th.reg__role` = 0 |
| 23 | F2 | Même bloc « Comment nous travaillons », boutons au trait | **fait** : bloc final propre à chaque fiche (« Votre dossier : … », question du dirigeant, phrase de la famille, premier entretien « sans engagement ») ; bouton « Décrire votre besoin… » plein | evaluation : « Comment nous travaillons » absent |
| 24 | F3 | 404 : bande sous le pied | **vérifié sans changement** : `body` est déjà en colonne `min-height: 100dvh` ; scrollHeight = hauteur de fenêtre à 1440 et 768 | basPied 0 |
| 25 | F3 | Menu 390 pousse la page | **non fait** (déjà en place) : le panneau est `position: absolute` et prend `100dvh - en-tête` (EnTete.astro) ; non recapturé | — |
| 26 | F3 | Parcours vides /cabinet | **fait** : 3 personnes sans parcours en liste compacte « Aussi au cabinet » sous le tableau | 0 ligne vide |

Autres effets : 5 fiches tombaient sous 300 mots après le retrait des Repères ; une seconde question de la FAQ
existante (`voix.ts`, matière d'exemples.json) a été ajoutée à 4 fiches. WARN restants : page-pauvre 2
(évaluation 295 mots, transmission familiale 299), phrases-copiees-accueil 1 (registre pré-filtré de la fiche cession,
inchangé). 0 erreur console (reduced motion, 6 pages). `apercu.png` recopié (filtres à la ligne, colonne année).
