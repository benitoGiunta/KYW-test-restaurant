# Revue portfolio · Arcis Avocats · passe 1

Verdict : BLOQUANT (un seul F0, correction d'une ligne ; le reste du fond déontologique est propre).

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le nom ARCIS est bâti en pavés qui portent les matières et les publications, puis les pavés se détachent au défilement pour former la mosaïque de l'accueil.

Scores /10 :
- design 5 : typographie et mosaïque tenues, mais des blocs noirs vides restent posés sur les visages en cours de défilement (`cibles/scrub-1440-075.png`).
- usabilité 5 : adresse et deux téléphones au premier écran de 320 à 1366 px, mais 30 tuiles de publications passent avant « Le cabinet » et le focus clavier disparaît sous la barre d'appel.
- créativité 7 : le nom en pavés est une idée propre au cabinet, nette à 390 px (`home/m-01-hero.png`), moins à 1024 px.
- contenu 6 : tout est sourcé, couples avocate et matière exacts (12 matières, 0 écart), mais titres de publications tronqués et une phrase bancale.
- technique 7 : build OK, 0 erreur console, 0 débordement, 0 violation axe sérieuse ; LCP mobile 2,7 s.

## Contrôle métier et contrôles croisés (§ 9)

- Aucune ligne ALERTE. Les 4 lignes « §9 » sont justifiées : titre d'ouvrage « Expertise… », titre de spécialiste (fiche du cabinet et annuaire), diplôme « à finalité spécialisée ».
- Couples avocate et matière (`/matieres/` et `/avocates/` contre `donnees.json`) : 0 écart. Fonction publique et pénal social sans avocate : conforme à la source.
- Tarifs : aucun montant sur le site, rien n'est publié par le cabinet.
- Mentions contre § 7 : dénomination, forme, deux avocates avec barreau et BCE, adresse, téléphones, e-mails, Ordres, lien du code (200), vie privée : présents. Assureur et TVA non publiés par le cabinet. Aucun `sessionStorage` ni cookie trouvé dans les scripts.
- Publications : les 30 références de `/publications/` sont identiques à la source.
- Formulaire : JS coupé, rien ne part (bouton désactivé) ; `mailto:` encodé (« Zoé & fils » correct) ; mise en garde conforme. Seul écart : F0-1.
- Pied KYW, mention et `noindex` sur les 8 pages.
- À vérifier (pas un défaut du site) : le cabinet écrit « barreau de Namur », l'annuaire « Namur-Dinant ».

## Findings

### F0 bloquant

- **F0-1 · deontologie · § 4 · `src/pages/rendez-vous.astro:15`.** Le `<noscript>` donne les deux e-mails mais aucun téléphone, alors que la règle v2 exige « téléphone et e-mail ». Preuve : `cibles/rdv-sansjs.png` (« Appelez le cabinet ou écrivez à h.preumont@… c.devies@… »). Les numéros restent visibles plus haut sur la page ; classé F0 par application littérale du § 9. Correction : ajouter les deux liens `tel:` avec le nom de chaque avocate dans le `<noscript>`, avec une séparation entre les deux e-mails.

### F1 majeur

- **F1-1 · Au bureau, les pavés vides couvrent les visages (`src/scripts/noms.ts`).** À mi-course du premier écran, des rectangles noirs sans texte restent posés sur la photo des associées, sur le portrait de Me Devies et sur les légendes. L'état persiste après 4 s d'arrêt : on dirait des bandeaux de censure. Preuves : `cibles/scrub-1440-075.png`, `scrub-1366-075.png`, `scrub-1440-050.png`, `home/d-03-scroll.png`. Au clavier, la tuile focalisée « Coralie Devies » est aussi recouverte par un pavé en vol à 1440 px. Correction : faire voler les pavés derrière les photos et les légendes (z-index), ou les effacer en vol, ou terminer la course avant que la mosaïque entre dans l'écran.
- **F1-2 · Au téléphone, la chute des pavés rend le h1 illisible.** À 390x844, défilement de 211 px et arrêt de 4 s : des blocs noirs barrent « Arcis Avocats, avocates à Namur ». Preuve : `cibles/scrub-390-025.png`. Correction : limiter la chute à la zone des lettres ou la faire passer sous le texte.
- **F1-3 · L'accueil est dominé par la bibliographie d'une seule avocate (`src/pages/index.astro:16-20`).** 30 tuiles « Publication, 2014…2020 » (avec la page `/publications/` en double) repoussent « Le cabinet », « Notre nom » et la façon de travailler tout en bas ; au téléphone, plus de trois écrans de publications (`home/m-03-scroll.png` à `m-05-scroll.png`, page de 6243 px). Me Devies n'a rien d'équivalent : le cabinet à deux paraît celui d'une seule. Correction : garder sur l'accueil les matières, les associées, le cabinet et la tuile « Publications » (au plus 3 ou 4 titres), la liste restant sur sa page.
- **F1-4 · Focus clavier masqué par la barre d'appel mobile (WCAG 2.4.11).** À 390x844, sur `/matieres/` (4 cas) et `/rendez-vous/` (2 cas), le lien focalisé arrive à y = 793 à 800 px alors que la barre commence à 787 px : « Maître Coralie Devies », « 0472.86.72.04 », « h.preumont@avocat.be », « c.devies@avocat.be » ne sont plus visibles. Preuve partielle : `cibles/focus-barre-390.png`. Correction : `scroll-padding-bottom` sur `html` (hauteur de la barre plus une marge) sous le point de rupture mobile.

### F2 mineur

- **F2-1 · Titres de publications tronqués sur l'accueil (`src/data/site.ts:81-112`).** « La lésion subie à la suite d'un accident de vie privée » coupe « … causé par une lésion précédente… » sans points de suspension, ce qui change le sujet ; même coupe pour « Le règlement provisoire… », « Allocation pour les aidants… », « Rupture du contrat… ». Les co-auteurs disparaissent, et « Se préparer aux élections sociales » (collaboration) passe pour un titre de Me Preumont seule. Correction : ajouter « … » à chaque titre coupé ; se règle en grande partie avec F1-3.
- **F2-2 · Le nom se lit mal entre 900 et 1100 px.** À 900x700 et 1024x700, le mot est cassé en « ARC » puis « IS » et le texte des pavés brouille les lettres (`cibles/ecran-1024x700.png`). Correction : garder les cinq lettres sur une ligne avec des pavés sans texte sous 1100 px.
- **F2-3 · La liste A R C I S du téléphone se lit comme un acronyme.** « R · Droit de la fonction publique », « C · Droit pénal social » : la lettre ne veut rien dire, et les deux matières sans avocate nommée arrivent au premier écran (`home/m-01-hero.png`). Correction : retirer les lettres de la liste ou montrer des matières rattachées.
- **F2-4 · Pavés d'initiale des pages intérieures.** Au téléphone, la grille de matières prises au hasard ne se lit pas comme une lettre (`arcis-avocats-item/m-01-hero.png`, `manquantes/avocates-390-00.png`) et repousse le titre d'environ 200 px. Correction : la réduire fortement ou la retirer sous 600 px.
- **F2-5 · Page Avocates au téléphone : deux photos avant le nom.** Près de deux écrans d'images précèdent « Maître Hélène Preumont » (`manquantes/avocates-390-00.png` à `-02.png`), de même pour Me Devies. Correction : portrait, nom et texte, puis la photo de travail.
- **F2-6 · Phrase bancale (`src/data/site.ts:51`).** « …comme stagiaire puis comme collaboratrice, ensuite comme collaboratrice dans un cabinet pratiquant toutes les matières du droit civil. » Correction : « …comme collaboratrice. Elle a ensuite travaillé, comme collaboratrice, dans un cabinet pratiquant toutes les matières du droit civil. »
- **F2-7 · Cibles sous 44 px (§ 8).** À 390 px, téléphones, e-mails, WhatsApp, « Voir sur une carte » et « Les conditions sur avocats.be » mesurent 31 px (Contact, Mentions, Rendez-vous, Avocates). Correction : `min-height: 44px` sur ces liens seuls sur leur ligne.
- **F2-8 · LCP mobile de l'accueil.** 2,65 s (`home/report.json`), 2,74 et 2,79 s en CPU x4 et réseau lent ; l'élément est une photo sous le nom. Correction : `srcset` mobile et préchargement, ou `fetchpriority="high"`.

### F3 finition

- **F3-1** À 1440 px, après défilement, le h1 passe en `visibility: hidden` et sort de l'arbre d'accessibilité (axe `page-has-heading-one`) : utiliser l'opacité.
- **F3-2** `.coordonnees` est hors repère sur les 8 pages (axe `region`, modéré) : la placer dans `<header>`.
- **F3-3** Le mot « Matière » répété sur 12 tuiles n'apporte rien.
- **F3-4** « Avocate, associée fondatrice. Avocate au barreau de Namur » : répétition sur les deux fiches.
- **F3-5** « Posez la question à ce moment-là » (Rendez-vous, Honoraires) contredit la phrase précédente ; la supprimer.
- **F3-6** « Contact et accès » ne donne aucune information d'accès hors l'adresse et la citadelle : titrer « Contact ».
- **F3-7** La 404 reprend la méta description de l'accueil.

## Ce qui est bien (à ne pas casser)

1. Adresse et téléphones des deux avocates au premier écran à 320, 360, 390, 900, 1000, 1024, 1100, 1280 et 1366 px ; barre d'appel nominative au téléphone.
2. Rigueur des données : titre de spécialiste cité exactement, couples exacts, aucune trace des témoignages ni du « 100+ clients » du site actuel, aide juridique formulée juste.
3. Ancres justes après navigation réelle (rien sous l'en-tête à 390 et 1440), corps de texte à 17 px au moins, menu fermé par Échap, formulaire qui ne part pas sans JavaScript.

## Mesures

Pages non couvertes par le crawl capturées à 1440 et 390 dans `.shots-arcis-avocats-portfolio-revue1/manquantes/` ; preuves ciblées dans `.shots-arcis-avocats-portfolio-revue1/cibles/`. Serveur sur 4935, arrêté après chaque mesure.
