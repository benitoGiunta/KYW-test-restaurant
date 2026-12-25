# Revue portfolio · Avocats Huet-Duvivier · passe 2

Verdict : **PUBLIABLE** (F0 : 0 · F1 : 0 · F2 : 2 · F3 : 5). Les deux F2, apparus avec la révision, sont à corriger à
l'étape de correction.

Lecture en une ligne de l'idée du site : une roue de 17 sujets tirés des matières du cabinet (puces au téléphone), dont
le panneau donne la matière, les deux avocates et le rendez-vous.

## Scores /10

- Design : 7. Lilas, slab et cartes à filet cohérents, portraits désormais au même cadre.
- Usabilité : 7. Coordonnées au premier écran à 12 tailles ; les sujets du panneau imitent des boutons (F2-02).
- Créativité : 7. La roue reste lisible au bureau (17 px et opacité 0,75 au minimum) ; au téléphone, des puces sobres.
- Contenu : 8. Aucun fait sans source trouvé ; pages matière courtes.
- Technique : 8. 0 erreur console, 446 liens et ressources internes sans mort, pas de débordement ; Origine et Fin de la
  roue perdent le focus (F2-01).

## Vérification de REVISION-1

| Id | Résultat | Preuve |
|---|---|---|
| F1-01 | tenu (effet de bord : F2-01) | 17 crans à 801, 900, 1024, 1280, 1440, 1920 : corps rendu ≥ 17,04 px, opacité ≥ 0,75, 0 tronqué |
| F2-01 | tenu (effet de bord : F2-02) | « Choisissez un sujet », nav « Sujets », « Responsabilité civile et assurances » |
| F2-02 | tenu | panneau à 516 px à 390x844 (barre à 777), 543 à 320x640 ; puce choisie toujours dans l'écran |
| F2-03 | tenu | même cadre pour les deux portraits (`/avocats/` à 1440 et 390) |
| F2-04 | tenu | retour arrière : 390 2417 > 2417, 1440 1734 > 1734 ; roue active après retour |
| F2-05 | tenu | « d’Avocats Huet-Duvivier » |

## Déontologie et contrôles croisés (aucun F0)

- ALERTE « préférentiel » : conforme. La fiche annuaire de Me Duvivier emploie « Matière préférentielle » pour les deux
  libellés repris mot pour mot ; rien pour Me Huet. Le « lien Famille et patrimoine » cité par le contrôle n'est que le
  voisin de la phrase.
- ALERTE pied KYW : la surcharge est là ; 0 nœud de texte sous 17 px sur 13 pages × 12 tailles.
- Grep § 9 sur `dist/` : « expertises » (matière) et « préférentielles » (ci-dessus), rien d'autre.
- Avocat et matière : 5 matières par avocate, identiques à `donnees.json` (fiches, pages matière, JSON-LD).
- Aucun montant. Mentions complètes au § 7 (assureur non publié). Liens `avocats.be` en 200.
- Formulaire : mise en garde au-dessus du bouton ; JS coupé, 0 requête et bouton désactivé ; `?matiere=` présélectionne.
- Mention KYW, `noindex`, un seul `h1` sur les 13 pages.

## Mesures

- 13 pages × 320, 360, 390, 800, 801, 900, 1024x700, 1100, 1280x720, 1366x768, 1440x900, 844x390 : 0 erreur, pas de
  défilement horizontal, téléphone et adresse au premier écran, axe (320, 390, 1440) sans violation grave.
- Tab et Maj+Tab sur `/`, `/avocats/`, `/rendez-vous/` à 390 et 1440 : 0 focus masqué ni sans contour.
- Mouvement réduit 390 et 1440 : aucun texte caché, aucune animation ; sans JS : 17 liens de sujets visibles.

## Findings

### F2-01 · Roue : Origine et Fin font perdre le focus clavier
- Où : `src/components/Roue.astro:134-136` (`focus()` avant la rotation) et `:99` (`visibility: hidden`).
- Preuve (1440x900, 1280x720, 1024x700) : depuis « Accidents », Fin choisit « Conflits civils du quotidien » mais le
  focus ne suit pas (reste sur l'ancien cran ou tombe sur `body`) ; de même Origine depuis le 6e cran. Les flèches ne
  répondent plus ensuite. Flèches seules (17 fois dans chaque sens), puces à 390 et mouvement réduit : sans défaut.
- Correction : rendre le cran visé visible avant `focus()` (`lis[actif].style.visibility = 'visible'` quand
  `focus` est vrai), puis retester Origine et Fin depuis les crans 3, 6 et 12.

### F2-02 · Les sujets du panneau ressemblent à des boutons et ne font rien
- Où : `src/styles/base.css:109-111`, `src/components/Panneau.astro:14-18`.
- Preuve : à 320, 390 et 800 px, deux rangées de pastilles identiques (choix, puis liste du panneau, choisie en plein) ;
  toucher une pastille du panneau ne change rien. Au bureau, mêmes cadres à côté des boutons.
- Correction : liste en texte simple (sans cadre ni aplat ; sujet choisi en gras), ou masquée à 800 px et moins, ou de
  vrais boutons qui choisissent le sujet.

### F3 (reliquats de la passe 1, hors périmètre de la révision)
- F3-01 · `src/pages/rendez-vous.astro:34` : dans le `noscript`, deux e-mails à la suite ; les séparer par « ou ».
- F3-02 · `.barre` hors repère (axe `region`, modéré, pages à 320 et 390) : `<nav aria-label="Actions">`.
- F3-03 · À 320 px, « Matières Cabinet Honoraires Contact » se touchent presque : `gap` d'au moins 0,75rem.
- F3-04 · Pages `/matieres/<id>/` maigres : lister les sujets de la source.
- F3-05 · Responsabilité médicale pour Me Huet : reste en `a_verifier` avec le cabinet (aucun changement du site).

## Ce qui est bien (à ne pas casser)

1. Coordonnées au premier écran partout, aucun focus masqué, retour arrière exact.
2. Contenu tiré des sources, Mentions complètes, formulaire honnête.
3. Roue lisible à toutes les largeurs de bureau et repli en puces au téléphone.
