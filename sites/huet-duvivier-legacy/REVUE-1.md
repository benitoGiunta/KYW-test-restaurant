# Revue legacy · Avocats Huet-Duvivier · passe 1

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un cabinet familial namurois, coordonnées et permanence au premier écran, transmission racontée par une lignée de trois dates, sur le lilas du logo.

Scores /10 :
- design 7 : hiérarchie nette, serif et filets tenus, mais la page reste une longue suite de texte avec une seule pièce de signature (la lignée).
- usabilité 8 : téléphone, adresse et nom au premier écran sur 11 tailles (320x568 à 1440x900) et 4 pages ; ancres à 80 px après clic depuis 4 pages.
- créativité 6 : la lignée des serments est la seule idée propre, et elle se lit mal sans le mot « serment » (F1-2).
- contenu 7 : textes repris du site du cabinet, avis, compteurs, citation et comptes bancaires retirés ; un paragraphe en double et des fautes dans la politique.
- technique 9 : 0 erreur console, axe complet 0 violation (4 pages x 390 et 1440), CLS 0, LCP mobile 764 à 912 ms, aucun débordement.

Aucun F0. F1 : 2 · F2 : 2 · F3 : 5.

## Findings

### F1-1 · Paragraphe affiché deux fois sur la politique de confidentialité
- Fichiers : `src/pages/rgpd.astro:26` et `src/data/rgpd.json` (dernier bloc, ligne 288).
- Preuve : « Les dernières révisions et mises à jour de cette politique de confidentialité ont été faites le 17 juin 2024. » apparaît 2 fois dans `dist/huet-duvivier/legacy/rgpd/index.html` ; planche `huet-duvivier-item` vue d-07 ; audit « sentence repeated 2x ».
- Correction : supprimer la ligne 26 de `rgpd.astro` (le JSON la contient déjà).

### F1-2 · La lignée 1967 / 1998 / 2024 ne dit pas ce que sont les années
- Fichiers : `src/pages/index.astro:37-44`, `src/data/site.ts` (`serments`).
- Preuve : « Serment en » n'existe qu'en `visually-hidden` et en `aria-label`. À l'écran (captures 390 et 1440 de `#histoire`), on lit « 1967 · Me JP Huet † · fondateur du cabinet », donc « cabinet fondé en 1967 », ce qu'aucune source ne dit. « 1998 · administrateur de la société » et « 2024 · collaboratrice » induisent de même. La source écrit « A prêté serment en 1967 / 1998 / 2024 ».
- Correction : rendre la mention visible, à 17 px au moins (« Serment en » au-dessus de chaque année, ou un intitulé « Prestations de serment » au-dessus de la lignée), sans doubler le texte pour les lecteurs d'écran.

### F2-1 · Deux libellés de barreau dans la même fiche
- Fichier : `src/pages/index.astro:63-64`.
- Preuve : « Barreau de Namur-Dinant » (annuaire) puis, juste dessous, « est inscrite au Barreau de Namur depuis septembre 1998 » (bio du site, au présent).
- Correction : « Licenciée en droit de l'UCL, Maître Nathalie Duvivier est inscrite au barreau depuis septembre 1998. » (déontologie § 3 v3). La politique de confidentialité, citation du cabinet, reste telle quelle sur ce point.
- Pas classé F0 : le fait est daté et repris mot pour mot ; la ligne de titre et les Mentions portent le libellé de l'annuaire.

### F2-2 · Fautes d'accord et de ponctuation restées dans la politique
- Fichier : `src/data/rgpd.json` (la construction a déjà corrigé d'autres coquilles du texte source, celles-ci restent).
- Preuve et correction :
  - ligne 36 : « Huet-Duvivier SRL représenté par Maître Nathalie Duvivier avocate inscrite » : « représentée par Maître Nathalie Duvivier, avocate inscrite … » avec virgule fermante après « Serment d'Avocat » déjà présente.
  - ligne 60 : « rgpd@avocatshd.be nous y répondrons » : « rgpd@avocatshd.be ; nous y répondrons ».
  - ligne 68 : « notre politique […], décrit dans les points » : « décrite ».
  - ligne 92 : « nous en restons responsable » : « responsables ».

### F3-1 · Portrait d'Hélène Huet : reste d'un tiers en bas à gauche
- Fichier : `public/photos/helene-huet.webp` (395x500).
- Preuve : agrandissement x2, une forme sombre floue (épaule ou tête d'une autre personne, non identifiable) occupe le coin inférieur gauche. Le fichier est aussi agrandi à 320-360 px CSS, donc mou en DPR 2 et 3.
- Correction : recadrer un peu plus serré (bas et gauche), largeur d'affichage 320 px au plus. La demande d'un portrait seul au cabinet est déjà dans `a_verifier`.

### F3-2 · Section COVID-19 retirée de la politique, sans trace
- Preuve : `site-actuel/textes/rgpd.txt` lignes 85-87 ; absente de `rgpd.json`, alors que la date « 17 juin 2024 » est conservée. Le retrait (fiche de traçage périmée) est défendable.
- Correction : ajouter une ligne `a_verifier` dans `donnees.json` ; rien à changer à l'écran.

### F3-3 · Une phrase d'introduction rendue en titre
- Fichier : `src/data/rgpd.json:40`.
- Preuve : « Renseignements personnels doivent s'entendre comme » est un `h2` suivi de la seule citation.
- Correction : le passer en paragraphe (`"t": "p"`), avec « : ».

### F3-4 · Espaces sécables avant la ponctuation double
- Preuve : 5 espaces simples avant « : » « ? » « » » dans `dist/…/rgpd/index.html`, contre 12 insécables.
- Correction : U+00A0 dans `rgpd.json`.

### F3-5 · Téléphones du JSON-LD au format local avec espaces insécables
- Fichier : `src/layouts/Base.astro:21`.
- Preuve : `"telephone":["081 73 79 40","0472 60 29 66"]` (U+00A0 dans les valeurs).
- Correction : `+3281737940`, `+32472602966` (tirés de `tels[].href`).

## Contrôle métier : lignes jugées

| Ligne | Jugement |
|---|---|
| ALERTE titre en question (2) | Faux positif : intertitres neutres de la politique du cabinet, repris mot pour mot, sans personne en difficulté visée. |
| ALERTE préférentiel | Faux positif : la fiche de Nathalie Duvivier à l'annuaire emploie « Matière préférentielle » deux fois, avec les deux libellés affichés à l'identique. |
| §9 « garanti » (4), « expert », « à partir de » | Politique de confidentialité (sécurité des données, expert judiciaire, réseaux sociaux) et « expertises » : aucune promesse ni titre. |
| Liens avocats.be | 200 (aide juridique, déontologie). |
| Pied KYW, noindex, mention | 17 px mesurés ; `noindex`, mention et signature sur les 4 pages. |

## Contrôles croisés (§ 9)

- Avocat et matière, deux sens : seule la fiche de N. Duvivier porte des matières (les deux de l'annuaire) ; aucune page matière ni liste « avocats concernés » ; H. Huet n'en a aucune à l'écran, rien n'est attribué sans source. Le chapô « Maîtres … accompagnent … » est la phrase du site.
- Tarifs : aucun montant ; les trois paragraphes d'honoraires sont ceux de `accueil.txt` ; aide juridique attestée par les deux fiches de l'annuaire.
- Mentions § 7 : SRL, deux BCE et TVA, adresse, deux `tel:`, deux `mailto:` et rgpd@, barreau de chaque avocate, Ordre, AVOCATS.BE, lien du code, paragraphe protection des données avec les mots du cabinet : présents. Assureur non publié, non cité.
- Maj+Tab et Tab à 390, 900 et 1440 sur 4 pages : 0 écart en mouvement réduit (les écarts vus avec le défilement doux sont des positions lues en cours de course).
- Clic d'ancre depuis 4 pages : section à 80 px, lien courant juste ; retour arrière revient à la page d'origine ; retour depuis la politique : position restituée (390 et 1440). Menu sans JavaScript : s'ouvre. Aucun formulaire.
- Photos : dossiers fermés sous le bras de N. Duvivier, aucun texte lisible à x2 (déontologie § 1 respectée ; accord du cabinet à demander).
- Non vérifié : `kyngroup.be` (lien du paquet KYW) injoignable depuis le bac à sable ; lien Google Maps, identique à celui du site, répond 302. sloplint non relancé (journal de construction : 0 FAIL).

## Ce qui est bien (à ne pas casser)

1. Le bloc « Sur rendez-vous, à Namur » : deux numéros, adresse et permanence au premier écran à toutes les tailles mesurées, y compris 844x390 et 320.
2. Le tri des contenus du site actuel : avis à étoiles, « 2 avocates / 1998 », citation sans auteur, comptes bancaires et photo avec tiers ne sont pas repris.
3. La navigation : en-tête collant avec `scroll-padding-top`, menu popover qui marche sans JavaScript, ancres exactes depuis les pages intérieures.
