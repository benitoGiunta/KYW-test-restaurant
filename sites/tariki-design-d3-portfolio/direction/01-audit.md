# Website art direction : Tariki (D3), étape 1 — cadrage, preuves, audit

Méthode : skill `website-art-direction` (étapes 1 à 3), avant toute recherche Refero.

## 1. Cadrage

- Site : vitrine de Tariki, cuisine levantine au feu de bois, Rue de l'Ouvrage 2, Namur.
- Pages : accueil, carte (soir + midi, prix réels), chemin (histoire et esprit), infos pratiques (horaires, adresse, contact, réservation).
- Public : clients namurois qui cherchent où dîner ou déjeuner, regardent la carte et les prix sur téléphone, puis appellent ou réservent.
- Décision : choisir une direction visuelle ancrée dans un objet réel du lieu, pour un site qui ne pourrait appartenir qu'à Tariki.
- Contraintes : faits uniquement depuis `donnees.json` ; photos, site actuel et dossier = matière visuelle seulement ; Astro statique, vanilla ; AA, 390 et 1440 px, reduced-motion ; pas de banque d'images.
- Décideur : l'agent (l'étape « stop for approval » est remplacée par un choix motivé, voir `02-directions.md`).

## 2. Inventaire des preuves et limites

| Pièce | Ce qu'elle montre | Confiance | Limite |
|---|---|---|---|
| `photos/06-carte-soir-la-carte.jpg` (1056×1468) | Affiche de la carte du soir : papier blanc, repères de coupe aux quatre coins, logo en haut à gauche, colonne d'intro à gauche, grille nom (gras) / description / prix (aligné à droite), filets noirs fins entre rubriques, rubriques en romain bas de casse, mot « Soir » vertical en ocre en haut à droite, pictogramme flamme noir en bas à gauche | Haute (objet du client) | Basse résolution, sert d'objet et de transcription, pas de photo |
| `photos/07-carte-midi.jpg` (988×1404) | Même système, « Midi » vertical ocre, « ou » soulignés en ocre dans la formule, signes « + » entre les étapes de la formule, ligne de contact en ocre en pied (site, Instagram, téléphone, adresse) | Haute | Idem |
| `photos/05-carte-soir-accueil.jpg` | Autre version de la carte du soir, prix différents | Moyenne | Écartée : prix divergents de `donnees.json` |
| `photos/04-logo-fond-noir.png` (1320×537, fond transparent) | Flamme ocre déchirée (#D1A973 échantillonné), deux entailles blanches en diagonale, calligraphie طريقي, TARIKI en capitales à empattements triangulaires, baseline en capitales espacées | Haute | Le logo n'existe qu'en noir sur fond clair (pas de version claire) |
| `photos/01-braises.jpg` (1920×1080) | Braises et bûche incandescente, rouge-orangé sur noir, flou de flamme en haut | Moyenne (visuel d'ambiance du site actuel, origine incertaine) | Seule photo exploitable en grand |
| `photos/02-feu-de-camp.jpg` (1024×1024) | Feu de bois dans un brasero, fond noir total | Faible (aspect banque d'images) | 1024 px : jamais en pleine largeur |
| `photos/03-arcades.jpg` | Couloir d'arcades ocre, rendu de synthèse | Nulle pour le lieu | Ce n'est pas le restaurant : écartée |
| `site-actuel/carte/orig-0e2eb1_35e2…png` | Ancien logotype fin avec arabe | Faible | Pas l'identité en vigueur (absent des affiches) : écarté |
| `site-actuel/desktop-haut.png` | Hero : logo sur pavé crème sur fond de braises ; affiches posées sur arcades | Haute (état actuel) | — |
| Manques | Aucune photo de plat, de salle, de façade, d'équipe | — | La direction doit tenir sans elles |

## 3. Audit de l'état actuel

### Observations
- L'identité imprimée (affiches de carte) est cohérente et précise : une seule famille sans empattements, trois graisses au plus, un noir, un ocre, du blanc ; l'ocre ne sert qu'à signaler (Soir, Midi, « ou », contact).
- Le site actuel ne reprend pas ce système : pavé crème, baseline en italique grasse d'une autre police, bouton gris, fond d'arcades de synthèse.
- La carte n'existe qu'en images (aucun texte indexable, illisible sur 390 px).
- Le logo porte deux registres : la flamme (feu, matière, déchirure) et la double écriture (arabe et latin).
- Les deux photos de feu sont des visuels d'ambiance ; aucune image ne montre la cuisine, la salle ni les plats.
- Le mobile du site actuel déborde horizontalement (capture `mobile-haut.png`).

### Hypothèses de design
- L'objet le plus propre au lieu, et le plus complet, est l'affiche de carte : c'est déjà un système typographique et une mise en page, avec des signes que nul autre restaurant n'a exactement (repères de coupe, mot vertical ocre, « ou » ocre, flamme noire).
- Le registre « feu sur fond noir » est le défaut de catégorie des grills ; seul, il ne distingue pas Tariki.
- Le récit Syrie → Belgique est partagé avec Bayti et Bayti le Comptoir : il ne suffit pas à fonder une direction propre à Tariki.
- Faute de photos de plats, la carte écrite doit porter l'appétit : sa typographie et sa lisibilité sont la première image du site.
