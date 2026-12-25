# Revue awwwards · Avocats Huet-Duvivier · passe 2

Verdict : PUBLIABLE (F0 : 0 · F1 : 0 · F2 : 1 · F3 : 7)

Idée du site en une ligne : un cabinet transmis de main en main, qu'un fil lilas relie du nom au fondateur puis aux deux
avocates.

## Corrections annoncées par REVISION-1 (toutes vérifiées)

| id | constat | preuve |
|---|---|---|
| F1-1 | tenu | légende « Me Nathalie Duvivier » sous le portrait du hero (y 775 à 1440x900, 1027 à 390, sous le portrait) ; `og.jpg` porte la même légende ; `extra/pl-fs.png` |
| F2-1 | tenu | `scrollWidth` égal à la largeur et `scrollX` 0 à 100 ms et 2,7 s, sans défiler, 7 pages à 320, 360, 390, 640, 844, 900, 1024, 1280 et 1440 |
| F2-2 | tenu | « Prendre rendez-vous » mène à `rendez-vous/` (390 et 1440) |
| F2-3 | tenu | page Matières sans cases : une phrase par matière (planche `huet-duvivier-item`) |
| F2-4 | tenu | montants verticaux au bureau ; liste centrée : `--fil` = 1 et 3 points visibles, accueil et cabinet à 320, 390, 844, 900, 1440 ; `extra/pl-fil.png` |

## Scores /10

- Design : 7. Le fil est continu au bureau et au téléphone (`pl-fil.png`) ; entre 640 et 959 px le portrait du hero
  écrase la page (F2-1).
- Usabilité : 8. Téléphone et adresse au premier écran à toutes les largeurs mesurées ; Tab et Maj+Tab sans focus masqué
  (4 pages à 390, 900 et 1440) ; ancres exactes (87 px bureau, 16 px à 390).
- Créativité : 6. La transmission se lit dans le fil ; les pages intérieures restent des colonnes de texte sobres.
- Contenu : 7. Tout vient du cabinet ; les matières restent dites trois fois à l'accueil.
- Technique : 9. 0 erreur console, 0 requête en échec, 0 violation axe (7 pages à 9 largeurs, `404.html` compris),
  205 liens et ancres internes sans lien mort, liens avocats.be en 200, LCP mobile 1,9 s et CLS 0 (QA).

## Déontologie et contrôles croisés (aucun F0)

- ALERTE « préférentiel » (cabinet) : justifiée. « Matières préférentielles » figure sur la seule fiche de Me Duvivier,
  avec les deux libellés de sa fiche AVOCATS.BE (`textes/annuaire-duvivier.txt`). Pas un défaut.
- Grep § 9 : « préférenti » (ci-dessus) et « expert » dans « expertises » (texte de la matière Préjudice corporel).
- Avocat ↔ matière (accueil, Matières, Cabinet, méta) : 5 matières pour les deux, comme `donnees.json` et la méta
  description du site actuel. La responsabilité médicale de Me Huet ne repose que sur cette méta description (déjà en
  `a_verifier`).
- Honoraires : aucun montant, trois paragraphes mot pour mot. Aide juridique conforme au § 6.
- Mentions contre le § 7 : SRL, 2 BCE, 2 TVA, barreau, adresse, 2 téléphones, 2 e-mails, responsable RGPD, contact,
  deux Ordres, lien `/deontologie`, protection des données. Complet (aucun assureur publié).
- Aucun formulaire ; mise en garde près de chaque « Écrire au cabinet ». Aucun avis, chiffre, promesse, comparaison ni
  note de travail. Mention KYW, `noindex` et `lang="fr"` sur les 7 pages ; pied à 17 px.
- Sans JavaScript et en mouvement réduit : aucun texte caché (accueil, Matières, Cabinet, Rendez-vous). Menu mobile :
  Échap ferme et rend le focus. Nœud de repos arrêté après 4,2 s (`fil.ts:11`).
- La 404 « page inconnue » du QA (contraste 4,36:1) est celle de la racine de `dist/`, pas celle du site.

## Findings

### F2 mineur

- **F2-1 · Portrait du hero démesuré entre 640 et 959 px** (`src/styles/site.css:49-50`). Sous 60rem la colonne est
  unique et le portrait prend 100 % de la largeur en 4/5 : 592x740 à 640x400, 712x890 à 768x1024, 836x1046 à 900x700,
  784x980 à 844x390 (2,5 écrans). À 900x700 le premier écran ne montre de la photo qu'un mur et un store, sans visage
  (`extra/pl-fs.png`). Correction : sous 60rem, borner `.hero__photo` (par exemple `max-width: 28rem`) ; à 390 px rien
  ne change. Vérifier à 640, 768, 844 et 900.

### F3 finition

- **F3-1** Lien dans une phrase qui écarte l'interligne : `matieres.astro:10` (« Les connaître », 390) et
  `rendez-vous.astro` (« Honoraires et aide juridique »). Reste de la passe 1.
- **F3-2** Accueil : les matières sont dites trois fois (chapô du hero, registre, « Les avocates »). Reste.
- **F3-3** `cabinet.astro` : les matières sont dans des cadres qui ressemblent à des boutons sans rien faire (même motif
  que l'ancien F2-3 ; `extra/pl-bureau.png`). Une liste simple suffit.
- **F3-4** Hero : le nœud foncé sur le trait lilas se lit comme une barre de chargement (`pl-fs.png`). Reste.
- **F3-5** Typographie : « Langue : Français. » (`cabinet.astro`) ; « E-mail » coupé en fin de ligne sur Mentions à
  390 px (`extra/pl-mobile.png`) : trait d'union insécable.
- **F3-6** Pas de `og:image:alt` sur les 7 pages (`src/layouts/Base.astro`). Reste.
- **F3-7** Lien « Réalisé par » du pied KYW haut de 25 px (cible 44 px demandée au § 8) : surcharge `min-height` dans la
  feuille du site, sans toucher au paquet.

## Ce qui est bien

1. Premier écran : nom, téléphone, adresse et les deux actions lisibles sur chaque route, sans recouvrement d'en-tête.
2. Accessibilité : axe à 0, clavier sans écart, état statique complet, aucune cible du site sous 44 px.
3. Contenu fidèle et sobre : Honoraires, Mentions et aide juridique exacts, aucun remplissage inventé.
