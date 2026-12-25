# Revue legacy · Proesmans Avocats · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 10 F3)

Lecture en une ligne de l'idée du site : la one-page d'origine remise au propre autour de la devise « avant / après », de la citadelle entière et du bordeaux du logo, avec les huit matières de l'avocat désormais visibles sous « Domaines d'intervention ».

Scores /10
- Design : 6,5. Hiérarchie nette et palette tirée du logo ; la composition « titre à gauche, texte à droite » revient à presque toutes les sections.
- Usabilité : 8. Matières, honoraires et aide juridique accessibles depuis la barre ; téléphone visible dès le premier écran de 320x568 à 1366x768.
- Créativité : 4,5. Un seul geste (surligneur sous « avant » et « après »), inchangé.
- Contenu : 7,5. Rien d'inventé, huit matières sur huit ; restent un doublon sous le formulaire et une phrase sans verbe dans les Mentions.
- Technique : 9. 0 erreur console, 0 violation axe (320, 390, 961, 1440), 0 débordement de 320 à 1920, CLS 0, LCP mobile 1 344 ms, aucune requête tierce, sloplint 0 FAIL.

Preuves : `QA-revue2.md` et ses trois planches (`dist/` postérieur à `src/`, captures postérieures à `dist/`), journaux `.logs/proesmans-avocat-legacy-rev2.log`, `-metier.log`, `-ext.log`, `-hover.log`.

## Vérification des corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| F1-1 matières | tient | rangée « Matières de Me Jean Proesmans » 8/8, aucune en trop ; fiche 8/8 ; 15 options au formulaire ; meta description complétée ; famille et entreprise rattachées à personne |
| F2-1 PRJ | tient | information générale exacte (continuité de tout ou partie des actifs ou des activités, sous contrôle du tribunal) ; sigle développé ; ancienne phrase absente |
| F2-2 médiation | tient | « insatisfaction » absent, pas de « médiateur agréé » |
| F2-3 aide juridique | tient | « son intervention est gratuite ou partiellement gratuite selon les revenus » ; BAJ de Namur ; lien 200 |
| F2-4 honoraires | tient | entrée « Honoraires » dans la barre (une ligne à 961, 1024, 1100, 1280, 1440, 1920) et le menu ; titre à y = 104 (390) et 159 (1440) après clic depuis les Mentions ; menu refermé ; `og.jpg` refaite avec la nouvelle barre |
| F2-5 numéros du pied | tient | retirés du pied, présents et nommés dans les Mentions ; question consignée dans `RAPPORT.md` § 5 (annoncé par la révision, non relu) |
| F2-6 JSON-LD | tient | un bloc `LegalService` sur l'accueil, lu par le navigateur : nom, URL, téléphone, e-mail, adresse, aucun horaire |

## Déontologie et contrôles croisés (deontologie.md § 9)

- Contrôle métier (relancé) : aucune ligne ALERTE, « à juger » ni « montant ». Trois liens avocats.be en 200, code de déontologie lié, 0 police tierce, 404 du site présente.
- Grep § 9 sur `dist/` : seules occurrences = valeurs CSS et code postal (« 45% », « 54% », « 201% », « 205020% »). Aucun avis, chiffre, promesse, « spécialiste », « expert », montant ni valeur fictive de formulaire. « Maquette » et « illustratives » viennent du seul pied KYW.
- Couples avocat ↔ matière (script) : 0 écart avec `donnees.json`.
- Honoraires : la source (`site-actuel/textes/accueil.txt`) ne publie que le mandat écrit ; reprise fidèle. Aide juridique : indiquée par l'annuaire (v2 l'admet), source non affichée.
- Mentions contre § 7 (script) : aucun élément manquant (dénomination, SRL, avocat et barreau, adresse, deux BCE, `tel:`, deux `mailto:`, Ordres, code, responsable du traitement). Assureur et TVA non publiés.
- Formulaire : mise en garde présente ; JS coupé, bouton `disabled`, Entrée n'émet aucune requête, `noscript` avec téléphone et e-mail ; JS actif, champs vides et « a@b » refusés, « Zoé & fils » bien encodé, aucun message « envoyé ».

## Autres mesures

- Liens internes (accueil, Mentions, 404) : 3 cibles en 200, 0 ancre morte. Liens externes hors avocats.be (OpenStreetMap, Creative Commons, lucnix.be) : 200.
- Cibles : tout ≥ 44 px sauf un lien (F3-8). Aucun texte du site sous 17 px (pied KYW exclu). `noindex`, un `h1`, une mention et un logo KYW sur les 3 pages.
- Focus : jamais entièrement masqué. À 1440, en Maj+Tab, le haut du champ « Objet » passe de 12 px sous la barre (reste visible, conforme AA).
- Les deux « survols sans réaction » du QA (« Écrire au cabinet », « CC BY-ND 3.0 ») sont des faux positifs : fond et couleur changent au survol réel.

## Findings

Aucun F0, F1 ni F2. Les sept F3 de la passe 1 restent ouverts (hors périmètre de la révision ciblée) ; trois s'ajoutent. Aucun n'empêche la publication.

- **F3-1** `src/pages/index.astro:65` : « Avocat associé, Barreau de Namur-Dinant, avocat depuis 2002. » (« avocat » répété, majuscule en milieu de phrase). Attendu : « Avocat associé au barreau de Namur-Dinant. Avocat depuis 2002. »
- **F3-2** `index.astro:101` et `:129` : « Ce formulaire prépare … dans votre messagerie » deux fois dans la même vue. Attendu : un chapô qui ne répète pas la mise en garde.
- **F3-3** `src/pages/mentions-legales/index.astro:18` : « Ordre des avocats …, Ordre des barreaux … (AVOCATS.BE). » sans verbe. Attendu : préfixe « Ordres de rattachement : ».
- **F3-4** `src/styles/page.css:120` : identification du pied en grand serif (`--text-xl`), plus lourde que le contenu à 390 px (planche 404). Attendu : `--text-md`.
- **F3-5** `src/data/site.ts:91,94` : « Nous pratiquons », « Nous assurons » au milieu d'un texte à la troisième personne (mots du cabinet : harmoniser ou assumer).
- **F3-6** `src/layouts/Base.astro` : ni `rel="canonical"` ni `twitter:card` (audit, 2 WARN par page).
- **F3-7** `index.astro:60-65` : à 390x844, le lien « Avocat » montre d'abord le portrait, le nom arrive à y = 696. Attendu : portrait moins haut sur mobile.
- **F3-8** (nouveau) `index.astro:71` : lien `jean.proesmans@proesavo.com` de la fiche haut de 26 px à toutes les largeurs (AA respecté, règle métier 44 px non). Attendu : `min-height: 44px` en ligne propre.
- **F3-9** (nouveau) `index.astro:6` : meta description de 167 caractères (tronquée en résultat de recherche), commençant par « Avocats à Namur » alors qu'un seul avocat est présenté. Attendu : moins de 160 caractères, « Cabinet d'avocats à Namur (Vedrin) … ».
- **F3-10** (nouveau) `index.astro:119` : la liste « Matière (facultatif) » mêle groupes, matières et solutions, dont « Service de remplacement pour les confrères » qui n'est pas une matière. Attendu : retirer cette option ou la ranger sous un `optgroup`.

## Ce qui est bien

1. Le premier écran donne nom, devise, adresse, « Appeler » et « Écrire », avec le téléphone dans la barre à toutes les largeurs mesurées.
2. Discipline des sources : matières du site et matières préférentielles de l'annuaire séparées, famille rattachée à personne, texte périmé de 2009 et citation latine écartés.
3. Formulaire honnête et robuste (mise en garde, rien sans JS, erreurs claires, brouillon `mailto:` bien encodé).
