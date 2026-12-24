# Revue awwwards · Wallaw · passe 1 (24/12/2026)

Verdict : BLOQUANT (F0 : 3 · F1 : 1 · F2 : 3 · F3 : 6)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le carré et le sourire du logo deviennent le cadre du
portrait des associés, sur un fond clair et un brun brique, avec « Wallonie + Law = Wallaw » en signature de pied.

Scores /10 :
- design 7 : palette et grotesque tenues, loin des clichés du métier (planches home, `cabinet-1440.png`) ; l'accueil reste
  une suite de blocs assez sages après le premier écran.
- usabilité 6 : téléphone au premier écran de 320 à 1366 px, mais au téléphone le clic sur Me Bothy ou Me Embrechts
  arrive sur la fiche d'un autre avocat (F1-1).
- créativité 6 : la signature carré et sourire et les « trois verbes » portent l'ensemble ; matières et honoraires sont
  des listes simples.
- contenu 6 : textes propres au cabinet, sans chiffre inventé ni promesse ; libellés de matières élargis et terme
  « préférentielles » à corriger (F0-1, F0-2).
- technique 8 : 0 erreur console, 0 requête en échec, axe 0 violation à 390 et 1440 sur 7 pages, CLS ≤ 0,007, repos sans
  mouvement ; reste l'ancre après navigation et 2 px de débordement sur la 404 à 768.

## Contrôle métier et contrôles croisés (§ 9)

- Contrôle métier (`QA-revue1.md`) : aucune ligne ALERTE, aucun montant. La ligne « à juger » (« Diplôme d'études
  spécialisées en droit international et européen ») est le nom d'un diplôme publié (`equipe.txt`) : conservée.
- Grep § 9 sur `dist/` : une seule occurrence (ce diplôme).
- Couples avocat ↔ matière : les listes suivent `donnees.json` sauf « jeunesse » (F2-1) ; les libellés dépassent la
  source (F0-1).
- Honoraires contre `honoraires.txt` : taux horaire, forfait, pourcentage en complément, provisions, TVA 21 % ;
  « article 459 » non repris. Conforme.
- Mentions contre le § 7 : société, BCE (3), barreau des 4, adresse, `tel:` et `mailto:`, Ordres, lien
  `https://avocats.be/deontologie`, RGPD. Complet (TVA et assureur non publiés par le cabinet). Aucun cookie ni stockage.
- Formulaire : JS coupé, bouton `disabled` et rien ne part ; JS actif, `mailto:` encodé (« Zoé & fils » intact) ; mise
  en garde au-dessus du bouton ; aucun placeholder.

## Findings

### F0-1 · deontologie · libellés de matières attribués au-delà de la source (§ 3, v2)
`src/data/site.ts:66, 82, 90, 99-114, 118-120` ; pages `/cabinet/` (fiches) et `/matieres/`. Preuve :
`site-actuel/textes/equipe.txt` lignes 54-58 et 72-87.

| Avocat | Ce que dit la source | Ce que le site affiche |
|---|---|---|
| Me Bothy | « Droit pénal » | Droit pénal et procédure pénale |
| Me Embrechts | « Droit pénal » | Droit pénal et procédure pénale |
| Me Bothy | « Droit de la famille (…) » | Droit de la famille et des personnes |
| Me Leblanc | « Successions » | Successions et indivisions |
| Me Leblanc | « Faillites et entreprises en difficultés » | Faillites, réorganisation judiciaire, liquidations et entreprises en difficulté |

Correction : préciser la partie prouvée, comme c'est déjà fait pour « droit judiciaire » : libellé par personne dans les
fiches (« Droit pénal », « Droit de la famille », « Successions », « Faillites et entreprises en difficulté ») et mention
entre parenthèses sous le titre de la page Matières. Me Embrechts cite « Droit des personnes » : son libellé complet
famille et personnes reste.

### F0-2 · deontologie · « matières préférentielles » (§ 3, v2)
`src/pages/matieres.astro:9` : « Chaque matière est suivie des avocats qui la citent parmi leurs matières
préférentielles. » Le terme n'est permis que si l'annuaire l'emploie pour la personne. Or `donnees.json` donne à
l'annuaire 4 matières préférentielles pour Me Steinier, contre 13 matières sur sa fiche du site.
Correction : « Chaque matière est suivie des avocats qui la citent parmi leurs matières. »

### F0-3 · deontologie · crédit « Photos : Wallaw. » (§ 1, v2)
`src/layouts/Base.astro:97`, pied de toutes les pages. La source ne nomme aucun auteur (`photos/index.json`) ; c'est un
crédit de reprise du site actuel. Correction : supprimer la ligne.

### F1-1 · fonctionnel · ancre fausse après navigation
`src/engine/scroll.ts:64-68` (`jumpTo`), appelé par `engine/index.ts` (`enter`). Clic réel depuis l'accueil sur une
carte d'avocat, puis mesure du haut de la fiche visée (attendu 16 px) :

| Largeur | Steinier | Leblanc | Bothy | Embrechts |
|---|---|---|---|---|
| 1440x900 | 16 | 16 | 16 | 214 |
| 390x844 | 16 | 16 | 1259 | 2528 |

Au téléphone, Me Bothy et Me Embrechts restent sous l'écran : on lit la fiche d'un autre avocat. Le chargement direct de
`/cabinet/#alix-embrechts` est juste (16 px). Cause probable : la limite de défilement de Lenis est encore celle de la
page quittée. Correction : `lenis.resize()` avant `lenis.scrollTo` dans `jumpTo` ; revérifier les 4 cartes à 390 et 1440,
puis les liens matières vers fiches et « Venir au cabinet ».

### F2-1 · contenu · « Droit de la jeunesse » : deux avocats manquent
`/matieres/#jeunesse` ne liste que Me Bothy, alors que Me Steinier (« …filiation, droit de la jeunesse ») et Me Leblanc
(« …filiation, jeunesse ») la citent (`equipe.txt` 41 et 54 ; `donnees.json` les liste tous les trois). L'intro de la
page annonce tous ceux qui la citent. Correction : les ajouter avec la précision « (au sein du droit de la famille) ».

### F2-2 · français · phrase d'aide juridique bancale
`src/pages/rendez-vous.astro:42` : « Celle de deuxième ligne désigne un avocat par le Bureau d'aide juridique… ».
Correction : « En deuxième ligne, le Bureau d'aide juridique (BAJ) de Namur désigne un avocat ; cette aide est gratuite
ou partiellement gratuite selon les revenus. »

### F2-3 · français · « Portrait de Alix Embrechts »
`src/pages/cabinet.astro:37` et `src/pages/index.astro:65` (attribut `alt`). Correction : « Portrait d'Alix Embrechts »
(élision devant voyelle).

### F3
1. « rue Thémis 10/32 » commence une phrase ou un bloc sans majuscule (hero, pied, Mentions, Rendez-vous) : « Rue ».
2. `404.html` à 768 px : `scrollWidth` 770 pour 768 (le sourire dépasse) ; `overflow-x: clip` sur la section.
3. Pied KYW à 12 px (`.kyw-footer__note`, « Réalisé par »), sous les 17 px du § 8 ; surcharger depuis le site si le
   paquet le permet, sans le modifier.
4. JSON-LD (`src/layouts/Base.astro:19`) : `jobTitle: 'Avocat'` pour les trois avocates.
5. Texte `noscript` du formulaire : téléphone sans lien `tel:`.
6. À 320 et 360 px, l'en-tête passe sur deux lignes (97 px au lieu de 76) : réduire l'écart logo, numéro, Menu
   (`ecran-320x568.png`).

## Non-défauts vérifiés
- Lien d'évitement et portraits vides sur les captures pleine page : artefacts (lien à -63 px de la fenêtre ; portraits à
  opacité 1 en mouvement réduit après défilement).
- Titre `h2` « coupé » à l'accueil : titre `sr-only`. Cartes hors cadre à l'accueil mobile : rail horizontal voulu.
- Aide juridique pour Steinier, Bothy, Embrechts : annuaire (`donnees.json.aide_juridique`), permis.

## À signaler au cabinet (hors site, `a_verifier`)
- « vous représentons devant toutes les juridictions » est la phrase du cabinet (`index.txt` 23) ; à faire confirmer (la
  Cour de cassation en matière civile est réservée à ses avocats).
- Lien actuel de Me Bothy et Me Embrechts avec Wallaw (dossier, « Base KYN »).

## Ce qui est bien (à ne pas casser)
1. Le cadre carré et sourire autour du portrait des associés, repris par `og.jpg` : la signature est propre au cabinet.
2. Premier écran mobile complet : téléphone, adresse, « Appeler » et « Prendre rendez-vous » dès 320 px.
3. Honoraires et formulaire sobres et conformes : pourcentage en complément seulement, mise en garde, rien ne part sans JS.

## Preuves
`.shots-wallaw-awwwards-revue1/` (captures QA) et `.shots-wallaw-awwwards-revue1-cible/` (pages hors crawl, 10 premiers
écrans, ancres) ; journaux `.logs/wallaw-awwwards-revue1-mesure*.log` et `-texte.log`.
