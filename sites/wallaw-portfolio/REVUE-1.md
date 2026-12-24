# Revue portfolio · Wallaw · passe 1

Verdict : BLOQUANT (F0 : 2 · F1 : 1 · F2 : 5 · F3 : 5)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : les quatre verbes de l'accroche du cabinet (Conseiller, Négocier, Défendre, Plaider), empilés en grand sur fond brun du logo, s'ouvrent un à un au défilement sur la phrase qui les prouve.

Scores /10
- design : 7. Typographie et couleur du logo tenues sur les 8 pages (`p1440a.png`, `p1440b.png`) ; la page Avocats n'est qu'une longue liste.
- usabilité : 7. Téléphone et adresse au premier écran de 320x640 à 1366x768 (`q-ecrans.png`), ancres justes après navigation (top 72 = bas d'en-tête) ; focus masqué et cibles basses au téléphone.
- créativité : 7. La pile des verbes est propre à ce cabinet ; au bureau, ses phrases disparaissent entre deux états.
- contenu : 6. Tout vient du site ou de l'annuaire, sauf deux libellés de matière attribués au-delà de la source.
- technique : 8. axe 0 violation sur 16 cas (8 pages, 1440 et 390), 0 erreur console, 0 débordement, sans JS rien ne part.

Captures de la revue : `.shots-wallaw-portfolio-relecture/`. Mesures : `.logs/wallaw-portfolio-mesure.log`, `.logs/wallaw-portfolio-cible.log`, `.logs/wallaw-portfolio-scrub.log`.

## Findings

### F0 (bloquants)

**F0-1 · deontologie · « procédure pénale » attribuée à Charline Bothy et Alix Embrechts.**
- Preuve : `site-actuel/textes/equipe.txt` donne « Droit pénal » seul pour les deux (« Droit pénal (…) et procédure pénale » pour Karl Steinier seulement). La fiche annuaire de C. Bothy, relue ce jour, dit « Droit pénal ». Le site écrit « Droit pénal et procédure pénale » sur leurs deux fiches (`avocats/`) et sous leurs noms (`matieres/`), avec en plus le détail « Droit commun, droit pénal des affaires », qui vient de la seule fiche Steinier.
- Où : `src/data/site.ts:129`. Le libellé composé vient de `donnees.json` (déontologie § 3, « libellé composé dont la source ne prouve qu'une partie »).
- Correction : deux lignes. « Droit pénal » (Steinier, Bothy, Embrechts), sans le détail ; « Procédure pénale et droit pénal des affaires » (Steinier). Vérifier accueil, Matières et Avocats.

**F0-2 · deontologie · « droit des personnes » attribué à Charline Bothy.**
- Preuve : sa liste (`equipe.txt`) dit « Droit de la famille (séparation, divorce, hébergement, filiation, …) », puis jeunesse, malades mentaux, pénal, biens, judiciaire. Pas de droit des personnes. L'annuaire dit « Droit de la famille ». Karl Steinier, Céline Leblanc et Alix Embrechts ont bien les deux.
- Où : `src/data/site.ts:120`.
- Correction : « Droit de la famille » (les quatre) et « Droit des personnes » (Steinier, Leblanc, Embrechts).

### F1 (majeur)

**F1-1 · ton et déontologie § 5 · le pourcentage se lit comme une mise en garde sur le cabinet.**
- Preuve : `honoraires/` (`p1440a.png`) : « Un pourcentage sur l'enjeu du litige, tenant compte du résultat obtenu, est aussi pratiqué. La loi belge ne l'admet qu'en complément d'honoraires de base, jamais seul. » La seconde phrase est une note de relecteur, pas la voix du cabinet.
- Où : `src/pages/honoraires.astro`, bloc « Comment ils se calculent ».
- Correction : une seule phrase, dans le même bloc : « En complément d'honoraires de base, un pourcentage sur l'enjeu du litige, tenant compte du résultat obtenu. » Noter `a_verifier` dans le rapport, pas sur le site.

### F2 (mineurs)

**F2-1 · phrases du hero absentes ou pâles au repos (bureau).**
- Preuve : à 1440x900, 4,2 s après chaque cran de molette : opacité 0,31 à y=360, aucune phrase visible à y=720, 0,18 à y=1260 (`wallaw-portfolio-scrub.log`, `q-s1440.png`). La section reste épinglée environ 1 450 px pour quatre phrases courtes.
- Correction : garder chaque phrase visible une fois révélée, ou aimanter le défilement sur les quatre états.

**F2-2 · focus clavier entièrement sous l'en-tête à 390 px.**
- Preuve : `matieres/`, Maj+Tab : « Alix Embrechts » et « Charline Bothy » reçoivent le focus à y=30, sous l'en-tête de 72 px (`elementFromPoint` rend l'en-tête). WCAG 2.2 AA 2.4.11.
- Correction : `html { scroll-padding-top: var(--header-h) }` (le `scroll-margin-top` de `base.css:8` ne vise que les `[id]`).

**F2-3 · cibles sous 44 px au téléphone.**
- Preuve : à 390 px, liens téléphone et e-mail à 33 px de haut (fiches, contact, mentions), « Voir le cabinet sur une carte » 33 px, lignes de matières des fiches 42 px.
- Correction : `min-height: 44px` sur les liens seuls sur leur ligne et sur les lignes de liste.

**F2-4 · page Avocats : une liste d'une ligne par matière.**
- Preuve : 17 lignes pour Karl Steinier avant sa formation, page d'environ 8 400 px à 390 (`p390.png`) ; au bureau, petit portrait à gauche et grand vide sous lui (`p1440a.png`).
- Correction : matières groupées par famille (les cinq familles de la page Matières) ou en deux colonnes.

**F2-5 · « Négocier » : le droit collaboratif n'est expliqué nulle part.**
- Preuve : la phrase est « Karl Steinier et Céline Leblanc sont agréés en droit collaboratif. » (déontologie § 8, vocabulaire expliqué une fois). L'accueil du cabinet dit aussi « Nous cherchons, ensemble, le meilleur mode de résolution des conflits par la voie judiciaire ou au moyen de techniques alternatives. », absente du site.
- Correction : reprendre cette phrase sans « meilleur », puis l'agrément, avec une explication générale d'une ligne du droit collaboratif, sans engagement de résultat.

### F3 (finitions)
- F3-1 : au téléphone, la trame de points reste sur les visages (retrait au survol seulement, `base.css:96` et `221-224`) ; photos déjà petites et sombres (`q-portraits.png`). La retirer des portraits.
- F3-2 : accueil, seuls les titres de famille sont des liens ; les 19 lignes de matières ne réagissent pas.
- F3-3 : la charte est présentée comme un texte repris, mais ses temps sont changés (« sera empreinte » devenu « est empreinte », « privilégiera » devenu « privilégie »). Reprendre mot pour mot.
- F3-4 : « Surendettement et règlement collectif de dettes » suivi du détail « Surendettement, insolvabilité » : redite.
- F3-5 : `og.jpg` est à jour mais sa moitié droite est vide.

## Contrôles passés
- Contrôle métier : aucune ligne ALERTE. Liens `avocats.be/deontologie` et `aide-juridique` en 200, polices tierces 0.
- Grep § 9 : « spécialis » (intitulé d'un diplôme), « garanti » (texte de la charte du cabinet), « 21 % » (TVA publiée) : admis. Le caractère « � » de la sortie du contrôle est une coupe d'affichage, absent de `dist/`.
- Couples avocat ↔ matière : toutes les lignes comparées à `equipe.txt` ; seuls écarts F0-1 et F0-2.
- Tarifs : aucun montant ; méthodes, provisions et TVA conformes à `honoraires.txt` ; « article 459 » non repris.
- Mentions contre § 7 : structure, quatre avocats et barreau, trois BCE, adresse, `tel:` et `mailto:`, Ordre, code, vie privée : présents. TVA et assureur non publiés. Aucun stockage navigateur.
- Formulaire : mise en garde présente ; JS coupé, bouton désactivé, rien ne part, repli téléphone et e-mail affiché ; « Zoé & fils » correctement encodé ; envoi vide bloqué.
- Pied KYW et `noindex` sur les 8 pages ; 404 du site correcte.

## À vérifier hors site (avant envoi au cabinet)
- Lien actuel de C. Bothy et A. Embrechts avec Wallaw : l'annuaire leur donne un cabinet propre (bte 22) ; le site actuel les dit « stagiaires ».

## Ce qui est bien (à ne pas casser)
1. La pile des quatre verbes, lisible en entier au téléphone et en mouvement réduit, avec des phrases du cabinet.
2. Téléphones des deux associés et adresse visibles dès le premier écran à toutes les largeurs, puis dans l'en-tête de chaque page.
3. Matières rangées en cinq familles avec les avocats en liens vers leur fiche, et aucune information inventée ailleurs (accès, honoraires sans montant, aide juridique).
