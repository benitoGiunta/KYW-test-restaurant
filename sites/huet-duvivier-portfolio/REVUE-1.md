# Revue portfolio · Avocats Huet-Duvivier · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 1 · F2 : 5 · F3 : 6)

Lecture en une ligne de l'idée du site : une roue de 17 sujets tirés des matières du cabinet, où chaque cran ouvre un
panneau avec la matière, les deux avocates et le rendez-vous.

## Scores /10

- Design : 7. Lilas du logo, slab et cartes à filet forment un ensemble net ; portraits de tailles très inégales.
- Usabilité : 7. Téléphone et adresse au premier écran à toutes les largeurs mesurées ; crans voisins de la roue peu lisibles.
- Créativité : 7. La roue est un vrai parti pris au bureau ; au téléphone elle devient un bandeau de cartes presque vides.
- Contenu : 8. Aucun fait inventé trouvé ; le panneau redit la même phrase pour 4 ou 5 crans d'une matière.
- Technique : 8. 0 erreur console, 0 requête en échec, 446 liens et ressources internes sans mort, axe 0 à 1440.

## Déontologie et contrôles croisés (aucun F0)

- ALERTE « préférentiel » : jugée conforme. `/avocats/` reprend les deux matières préférentielles de la fiche annuaire
  de Me Duvivier, mot pour mot (`annuaire-duvivier.txt`) ; rien de tel pour Me Huet, dont la fiche n'en a pas.
- Grep § 9 : « expert » = « expertises » (matière), « préférenti » = le cas ci-dessus. Aucune autre occurrence.
- Avocat et matière, dans les deux sens (roue, pages matières, `/avocats/`, méta, JSON-LD) : 5 matières pour chacune,
  identiques à `donnees.json`. Seule réserve : F3-01.
- Tarifs : aucun montant ; honoraires et provision mot pour mot (`accueil.txt`).
- Mentions contre § 7 : dénomination, forme, adresse, 2 téléphones, 2 e-mails, 2 BCE/TVA, barreaux, Ordres, code,
  responsable du traitement présents et liés. Assureur non publié, non cité.
- Formulaire : mise en garde au-dessus du bouton ; JS coupé, bouton désactivé, Entrée n'envoie rien ; avec JS,
  préselection `?matiere=` juste après navigation.
- Pas de crédit photo, d'avis, d'étoiles ni de compte bancaire. Liens `avocats.be` en 200 (contrôle métier).
- Mention KYW, logo, `noindex`, un seul `h1`, `lang` : sur toutes les pages. Pied KYW sous 17 px : 0 nœud.

## Mesures (scripts ciblés)

- 320x640 à 1440x900 et 844x390, 9 routes : pas de débordement, aucun texte en `font-size` sous 17 px.
- Tab et Maj+Tab sur `/`, `/avocats/`, `/rendez-vous/` à 390, 900, 1440 : 0 focus masqué, 0 focus sans contour.
- Ancre « Parcours de Me Hélène Huet » par clic : cible sous l'en-tête aux 3 largeurs.
- Mouvement réduit 1440 : liste défilante, panneau visible après un clic. Aucune animation au repos.

## Findings

### F1-01 · Crans voisins de la roue : contraste sous AA et texte réduit de moitié
- Où : `src/components/Roue.astro:79-86` ; preuve `.shots-huet-duvivier-portfolio-revue1/home/d-01-hero.png`
  (« Biens », « Permis » presque effacés).
- Mesure (calcul depuis le code) : `opacity` 0,75 / 0,57 / 0,38 / 0,20 selon l'écart, soit sur lilas 4,96 / 3,16 /
  2,08 / 1,42 : 1. `scale(0.5)` sur un corps de `clamp(1.5rem, 0.6rem + 1.7vw, 2.5rem)` : environ 12 px rendus à 900,
  13,5 px à 1024, 17 px à 1440. Ces crans sont cliquables (`role="option"`). La mesure des `font-size` ne le voit pas.
- Correction : taille rendue d'au moins 17 px (borner `s` par `17 / font-size`) ; `opacity` d'au moins 0,75 pour les
  crans visibles et `visibility: hidden` au-delà de l'écart où ce seuil ne tient pas. Vérifier qu'à 900 et 1024 les
  libellés longs ne sont pas tronqués.

### F2-01 · « Choisissez une situation » : des rubriques, un texte répété, « Assurances » perdue pour la RC
- Où : `src/components/Roue.astro:14`, `src/data/site.ts:45-55`.
- « Biens », « Négociation », « Expertises », « Assurances » ne sont pas des situations. Le panneau de 5 crans affiche
  la même phrase (WARN « répétée 5x »). La source liste « Assurances » aussi sous Responsabilité civile ; la roue ne
  l'offre que sous Circulation routière.
- Correction : « Choisissez un sujet » (consigne, `aria-label`, lien de nav « Situations ») ; dans le panneau, montrer
  la matière avec ses sujets et marquer le sujet choisi ; garder « Assurances » pour les deux matières (un seul cran à
  deux liens, ou libellé distinct fait des seuls mots de la source).

### F2-02 · Au téléphone, la roue devient un bandeau de cartes presque vides
- Preuve : `m-01-hero.png`, capture 390x844 : carte « Infractions » avec seulement son titre, répété juste dessous par
  le panneau ; voisine « Acc… » coupée et penchée. À 320, le compteur « 1 / 17 » passe sous la barre fixe.
- Correction : à 800 px et moins, puces ou cartes compactes (2 ou 3 visibles, hauteur au contenu), sans le titre en
  double dans le panneau ; le panneau doit commencer dans le premier écran à 390x844.

### F2-03 · Les deux avocates n'ont pas le même traitement visuel
- Où : `src/styles/base.css:200-201` ; preuve : `/avocats/` à 1440, portrait Duvivier 547x410, portrait Huet 272x344,
  grand vide à droite de ce dernier ; même écart sur l'accueil (`d-05-scroll.png`).
- Correction : même cadre pour les deux (par exemple 272x344, `object-position` réglé sur le visage de Me Duvivier),
  la source de Me Huet ne permettant que le petit format.

### F2-04 · Retour arrière à 390 px : la position est perdue
- Mesure : accueil, clic sur « Parcours de Me Hélène Huet » puis retour : `scrollY` 2335 puis 1765 (3 essais sur 3,
  hauteur de page identique 4213). À 900 et 1440, position restaurée exactement.
- Correction : chercher ce qui change la hauteur au-dessus du point au moment de la restauration (`src/engine/astro.ts`,
  classe `js` et roue mobile après `swap`) ; remesurer après correction.

### F2-05 · Faute de français dans la méta des Mentions
- Où : `src/pages/mentions.astro:6` : « protection des données de Avocats Huet-Duvivier ».
- Correction : « d'Avocats Huet-Duvivier » (apostrophe courbe).

### F3-01 · Responsabilité médicale attribuée à Me Huet sur la seule méta du site
- La méta description de l'accueil actuel nomme les deux avocates (`page.html`), donc pas un manquement ; la phrase
  visible « Maîtres… accompagnent » ne cite pas cette matière et l'annuaire ne la donne qu'à Me Duvivier.
- Correction : aucune obligatoire ; le point reste en `a_verifier` avec le cabinet.

### F3-02 · Reste d'une personne tierce sur le portrait de Me Huet
- `dist/huet-duvivier/portfolio/photos/helene-huet.webp` : masse sombre floue en bas à gauche (environ 110x70 px).
- Correction : recadrer le coin (retirer le bas de l'image) ou l'estomper ; personne n'y est reconnaissable.

### F3-03 · Deux e-mails collés dans le `noscript`
- `src/pages/rendez-vous.astro:34` : « écrivez à n.duvivier@… h.huet@… ». Correction : les séparer par « ou ».

### F3-04 · Barre mobile hors repère
- axe `region` (modéré) sur les 9 routes à 390 : `.barre`. Correction : en faire un `<nav aria-label="Actions">`.

### F3-05 · Navigation serrée à 320 px
- « Matières Cabinet Honoraires Contact » se touchent presque. Correction : `gap` d'au moins 0,75rem ou deux rangées.

### F3-06 · Pages matière très maigres
- `/matieres/<id>/` : une phrase, les deux avocates, les autres matières. Correction possible sans rien inventer :
  lister les sujets de la source et reprendre la phrase d'approche du cabinet.

## Ce qui est bien (à ne pas casser)

1. Coordonnées au premier écran de chaque route, en-tête et ancres bien réglés, aucun focus masqué.
2. Contenu strictement tiré des sources : pas de chiffre, d'avis ni de tarif ; Mentions complètes.
3. Formulaire honnête (prépare un e-mail, mise en garde, rien ne part sans JS) et mouvement réduit traité en liste.
