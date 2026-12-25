# Revue legacy · Derenne & Associés · passe 2

Verdict : PUBLIABLE (F0 : 0 · F1 : 0 · F2 : 0 · F3 : 8)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un document éditorial sobre, vert profond sur blanc,
qui s'ouvre sur une phrase du cabinet posée sur un bandeau d'adresse à filets, puis des listes en grille titre / contenu.

## Scores /10

- Design 7 : grille titre / contenu désormais sur Équipe, Honoraires, Mission et Assurance (captures 1440) ; les blocs
  sans titre de Mission et d'Assurance laissent la colonne gauche vide.
- Usabilité 8,5 : téléphone et adresse au premier écran sur 16 pages × 9 largeurs ; 14 noms des pages matière mènent à
  la bonne fiche à 390 et 1440.
- Créativité 5 : le bandeau à filets reste la seule signature.
- Contenu 8 : listes de l'accueil complètes, libre choix de l'avocat complété ; quelques finitions de la passe 1 ouvertes.
- Technique 9,5 : 144 vues (320 à 1440) sans débordement, texte sous 17 px, image cassée ni erreur ; 0 violation axe
  (390 et 1440) ; 482 liens et ressources internes, 0 mort ; sloplint 0 FAIL.

## Vérification des corrections de REVISION-1

| id | constat | preuve sur le rendu |
|---|---|---|
| F1-1 | tenu | Mentions : six avocats dans la liste, Me Derenne cité « cofondateur de la société » sans inscription |
| F2-1 | tenu | Équipe à 390, 1024 et 1440 : aucun « ; » en début de ligne |
| F2-2 | tenu | accueil, Matières, méta : minuscules dès le 2e élément, « RC » et « Tribunal de Police » gardés |
| F2-3 | tenu | accueil : listes complètes des cinq matières |
| F2-4 | tenu | plus de ligne « Matières » chez Me Lefèvre ; phrase « également compétent… » dans sa biographie |
| F2-5 | tenu | « plusieurs hypothèses » et clause d'objectivité, conformes au texte source, sans chiffre |
| F2-6 | tenu | chapô du Blog : « Les articles récents du cabinet. » |
| F2-7 | tenu | 14 clics vers `/equipe/#…` à 390 et 1440, cible sous l'en-tête |
| F2-8 | tenu | grille 5/7 sur les quatre pages, sans débordement de 320 à 1440 (voir F3-6) |

## Déontologie (§ 9) : aucun F0

- Contrôle métier, ALERTE « préférentiel » (Me Potelle, Me Vanhooland) : justifiées, `donnees.json` les tire de la
  fiche annuaire de chacune (relue en passe 1 le 24/12 ; non réinterrogée ici).
- Montants : tous sur la seule page Honoraires, avec leurs conditions, comparés au texte source (140 ; 120 à 160 ;
  150 à 250 ; 60 ; 10 € par page ; HTVA, TVA 21 %). Le pourcentage n'apparaît qu'en complément de l'honoraire de base.
- Liens avocats.be en 200 (contrôle métier), protection des données présente, pied KYW à 17 px, mention et `noindex`
  sur chaque page.
- Grep § 9 : « expert(ise) », « spécialis », « gagn », « garanti », « succès », « 40 ans » (titre d'une publication),
  « à partir de » (date de barreau) : reprises du cabinet ou de la source, sans promesse ni comparaison.
- Avocat ↔ matière des cinq pages matière : chaque libellé figure dans la fiche de la personne.
- Formulaire : JS coupé, bouton désactivé, Entrée n'envoie rien. Maj+Tab sur 4 pages à 390 et 1440 : aucun focus masqué.

## Findings

### F3

- **F3-1** `src/pages/equipe.astro:20` : `alt="Portrait de Andrea Cataldo"` et « de Adrien Beine » (passe 1, ouvert).
  Attendu : « d'Andrea », « d'Adrien ».
- **F3-2** Équipe et Publications : trait d'union espacé en guise de tiret (« de l'UCL - options », « … le droit - Liber
  amicorum ») (passe 1, ouvert). Attendu : virgule ou deux-points.
- **F3-3** `src/data/site.ts:34` : la liste de Me Potelle finit par « Responsabilité, assurances, circulation routière »,
  qui répète les précédentes (passe 1, ouvert).
- **F3-4** `src/pages/index.astro:25`, `domaines-dactivite/index.astro:8` : « de toute taille » sans « dans la plupart des
  domaines » (passe 1, ouvert).
- **F3-5** `src/pages/contact.astro:44` : « Objet de la demande » vaut « Assurances » par défaut (capture contact 1440 et
  390). Attendu : première option vide « Choisissez un objet ».
- **F3-6** `informations/mission-de-lavocat.astro:13`, `votre-assurance-defense-en-justice.astro:11` : au bureau et à
  1024, le premier bloc sans titre flotte en colonne droite, colonne gauche vide ; la liste de Mission n'a toujours ni
  titre ni phrase d'introduction. Attendu : un titre repris du cabinet en colonne gauche, ou le bloc aligné à gauche.
- **F3-7** `src/pages/mentions-legales.astro:12` : « Me Michel Derenne, cofondateur de la société. » est une ligne isolée
  sous l'e-mail (capture mentions 390). Attendu : la placer avec l'identité de la société, avant les coordonnées.
- **F3-8** 15 chaînes du `dist/` gardent une espace sécable avant « : ; ? » ou dans « » (Honoraires « Dactylographie : »,
  Contact « juridique ? », Mentions « 0790.478.932 ; »). Attendu : U+00A0.

## À confirmer par le cabinet (rien à afficher)

Statut actuel de Me Michel Derenne : la page Équipe garde « Avocat associé », « Avocat au Barreau de Namur depuis 1974 »
et « Juge suppléant au Tribunal de Police », repris du site actuel, alors que l'annuaire ne le donne pas.

## Ce qui est bien (à ne pas casser)

1. Chaque attribution, titre, montant et article daté se rattache à la source.
2. Nom, adresse et téléphone au premier écran de chaque page à toutes les largeurs mesurées.
3. Formulaire qui n'envoie rien seul, focus visible, police auto-hébergée, socle stable de 320 à 1440.
