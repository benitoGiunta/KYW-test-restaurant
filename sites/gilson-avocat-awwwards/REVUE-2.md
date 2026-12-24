# Revue awwwards · Van de Laer, Gilson & Associés · passe 2

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site : un standard téléphonique, où le numéro des nouveaux clients ouvre la page et où chaque matière est reliée par un cordon à la ligne directe de l'avocat.

Décompte : 0 F0, 0 F1, 1 F2, 5 F3.

## Scores /10

- Design : 7,5. Numéro en très grand corps et palette sans cliché du métier ; titres et sous-titres du tableau alignés (écart 0 px à 390, 1024 et 1440).
- Usabilité : 8. Téléphone et adresse au premier écran à 9 fenêtres, ancres à top 0 sur 7 clics réels ; quelques liens seuls restent sous 44 px (F2-1).
- Créativité : 7. Les cordons vers les lignes directes portent une idée propre à ce cabinet.
- Contenu : 8. Couples avocat et matière tous prouvés (script, 8 matières), aucun montant, avis ni « spécialiste ».
- Technique : 9. 0 erreur console, 0 requête en échec, 0 violation axe (6 pages, 390 et 1440), 0 débordement de 320 à 1440, CLS 0.

## Vérification des corrections de REVISION-1

| id passe 1 | état | preuve |
|---|---|---|
| F0-1 précision sous « contrats et commercial » | tenu | `registre-1440.png` : Guillaume Van de Laer « droit des contrats, droit du bail » ; aussi sur `/matieres/` |
| F1-1 adresse au premier écran | tenu | bas de l'adresse : 351 (320x640), 375 (360x740), 349 (390x844), 243 (900x700), 252 (1024x700), 257 (1100x700), 272 (1280x720), 278 (1366x768), 284 (1440x900) px |
| F1-2 « compétences particulières » | tenu | 0 occurrence dans `dist/` |
| F2-1 « Nouveaux clients » en en-tête | tenu | 6 pages ; en-tête 149 px de 320 à 390, 61 px dès 900 |
| F2-2 « vous oriente » | tenu | « vous répond » : 0 |
| F2-3 lien du pied vers les lignes | tenu | clic depuis `/cabinet/` et `/mentions/` : `#lignes` à top 0 |
| F2-4 mise en garde e-mail | tenu | 0 occurrence |
| F2-5 mentions, mode d'exercice | tenu | « pour son propre compte ou par sa société » ; « titre personnel » : 0 |
| F2-6 sous-titre « droit pénal » | tenu | non rendu |
| F2-7 rang « Droit social » | tenu | écart titre et sous-titre 0 px sur les 7 rangs |
| F2-8 « Portrait d’Olivier » | tenu | « Portrait de Olivier » : 0 |
| F2-9 liens de titre du tableau | tenu | 44 à 57 px à 390, 1024, 1440 |
| F3-1, F3-2 | tenus | apostrophes droites : 0 ; `og.png` relue, plus de coupure |

## Findings

### F2 (mineur)

**F2-1 · accessibilité (§ 8, cibles 44 px) · liens seuls sur leur ligne, à 390 px**
- `cabinet.astro:25-26` : les 7 numéros directs font 34 px de haut et les 7 adresses e-mail 25 px. Ce sont les actions « appeler » et « écrire » de chaque avocat.
- `index.astro:73` et `:92` (« Voir les lignes directes », « Venir au cabinet »), `rendez-vous.astro` (« Conditions de l'aide juridique »), `mentions.astro` (téléphone et e-mail de chaque avocat) : 25 px.
- Au-dessus du minimum WCAG 2.2 AA (24 px), sous la règle du projet.
- Correction : `display: inline-flex; min-height: 44px; align-items: center` sur ces liens seulement, pas sur les liens de prose.

### F3 (finition)

- **F3-1** · accueil, hero : l'adresse s'intercale entre « Nouveaux clients : un avocat vous oriente. » et le numéro qu'il annonce ; à 320 elle commence en milieu de ligne (`fold-320.png`). Passer `.affiche__adresse` en bloc, ou la placer sous le numéro.
- **F3-2** · en-tête à 390 px : trois étages (nom sur 2 lignes, numéro libellé, navigation), 149 px. Nom et numéro côte à côte en rendraient une partie.
- **F3-3** (reste du F3-3 de la passe 1) · à 900 px, la bande de portraits montre moins de 3 vignettes sur 7, très grandes (`fold-900.png`, `site.css:72`).
- **F3-4** · `site.ts:154` : « Votre dossier n’est pas un numéro traité par un collaborateur de l’avocat que vous avez choisi » est une phrase du cabinet, mais elle compare en creux à d'autres pratiques (§ 2.5). La seconde phrase seule suffit.
- **F3-5** · `mentions.astro`, protection des données : « à l’adresse ci-dessus » suit la liste de quatre adresses. Écrire « Place d’Hastedon 4/1, 5000 Namur ».

## Contrôle métier et contrôles croisés (§ 9)

- **Contrôle métier** (`QA-revue2.md`) : aucune ligne ALERTE ; liens `avocats.be/deontologie` et `aide-juridique` en 200 ; 0 police tierce.
- **Grep § 9** : « 30 ans » (titre d'ouvrage), « spécialisées » (diplôme), « meilleurs délais », « revenu garanti » (nom de prestation), « 204% » et « 205000% » (URL du plan). Tout légitime.
- **Couples avocat et matière** : script sur les 8 matières contre `donnees.json`, 0 non prouvé, 0 omis, accueil identique à `/matieres/`. « Préférentielle » est le terme de l'annuaire pour Olivier Van de Laer et Steve Gilson.
- **Tarifs** : aucun montant publié.
- **Mentions (§ 7)** : 7 avocats avec barreau, 4 BCE disponibles, téléphones et e-mails liés, 4 adresses, Ordre, code, RGPD.

## Mesures fonctionnelles

- Pages `/cabinet/`, `/mentions/`, `/rendez-vous/` (non couvertes par le crawl) capturées à 1440 et 390 : rien de cassé (`.shots-gilson-avocat-awwwards-revue2-cible/`).
- Clavier : « Aller au contenu » en premier, 0 focus masqué ou sans contour (accueil à 1280 et 390, rendez-vous, cabinet).
- Mouvement réduit et sans JavaScript : aucun texte masqué sur les 6 pages ; aucun formulaire.
- La violation `color-contrast` de la 404 notée dans `QA-revue2.md` ne se reproduit pas au repos (axe : 0 ; note du pied en rgb(85,100,106) sur rgb(243,242,239)). La mesure a été prise pendant un fondu : pas un défaut.

## À vérifier (hors site, rien à afficher)

- BCE de la SRL « Avocat Olivier VAN de LAER », de Rita D'Ortona, Guillaume Van de Laer et Clara Degueldre.
- Assureur RC (ETHIAS) publié dans des fiches PDF anciennes, omis du site : à confirmer par le cabinet.
- Coordonnées divergentes de Guillaume Van de Laer.

## Ce qui est bien (à ne pas casser)

1. Le premier écran : numéro, adresse et les deux actions visibles à toutes les largeurs mesurées.
2. Le tableau des matières, précis sur qui pratique quoi, lisible au téléphone et sans mouvement.
3. La sobriété déontologique : rien d'illustratif, aucun montant, avis ni titre non prouvé.
