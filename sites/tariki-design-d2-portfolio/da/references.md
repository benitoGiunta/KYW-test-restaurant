# Références et verrou de direction (Refero, sans MCP : références embarquées + objets du lieu)

Brief : site vitrine pour Tariki (cuisine levantine au feu de bois, Namur), web, clients du soir et du midi.
But : lire la carte, voir les horaires, réserver. Ton : chaleur du feu, rigueur d'une carte imprimée.
Risque : ressembler à n'importe quel « levantin chaleureux » (terre cuite, serif italique, arches).

## Sources examinées
- **Carte-affiche du soir du lieu** (`photos/06-carte-soir-la-carte.jpg`, matière visuelle) : feuille blanche, grotesque, nom gras / description romaine / prix aligné, filets fins, étiquette verticale « Soir », petite flamme noire en pied.
- **Logo** (`photos/04-logo-fond-noir.png`) : flamme ocre déchirée (bande diagonale arrachée), « طريقي » en naskh, « TARIKI » à empattements.
- **Photos de braises et de feu** (`01`, `02`) : seules images de matière ; les arcades (`03`, rendu non réel, pas le lieu) sont écartées.
- **Craft embarqué Refero** : `anti-ai-slop.md` (pas de sombre par défaut, pas de cartes, pas de mot italique coloré, pas d'ivoire/terre cuite automatique), `typography.md`, `color.md`.
- **Tradition d'imprimerie suisse** (grille, filets, repères de coupe) pour la structure, et épreuve d'imprimerie à repérage décalé pour le seul effet de profondeur.

## Verrou
- **Direction principale** : la carte imprimée de Tariki, devenue feuille web.
- **À préserver** : fond papier blanc ; grotesque unique en graisses contrastées ; cellule nom | description | prix ; filets 1 px ; étiquette verticale.
- **Emprunt 1** : la flamme déchirée du logo, extraite en masque, seule forme organique, porte toutes les photos.
- **Emprunt 2** : repérage décalé (plaque ocre sous la flamme et sous les lignes survolées).
- **Rôles** : ocre = marque et plaque, jamais texte sur papier ; braise = action ; encre = texte et filets.
- **Médias** : photos réelles du dossier, toujours découpées par la flamme ; aucune image générée.
- **Rejets** : cartes arrondies à ombre, dégradés, sombre par défaut, serif éditorial, arches orientalistes, mot de titre en italique coloré.

## Registre de décisions
| Décision | Source | Rôle préservé | Pourquoi |
|---|---|---|---|
| Fond papier, sections nuit ponctuelles | carte-affiche ; anti-slop « dark by default » | papier = 60 % | le lieu imprime sa carte sur blanc |
| Schibsted Grotesk seule | carte-affiche (grotesque) ; web-typography (une famille, contraste de graisse) | gras = noms, romain = descriptions | fidélité à l'objet, pas de seconde famille décorative |
| Naskh pour طريقي uniquement | logo | mot du nom | le sens « mon chemin » porte la page Chemin |
| Flamme-masque | logo | seule forme organique | signature impossible à transposer à un autre restaurant |
| Plaque ocre décalée | épreuve d'imprimerie ; ocre du logo | profondeur sans ombre | remplace ombres et cartes |
| Liste d'étapes Syrie → Belgique en cellules de carte | donnees.json (histoire) + carte-affiche | rythme de liste | le récit raconté avec la grammaire de la carte |
| Prix des formules à taille d'affiche | philosophie (un seul chiffre monte à l'échelle d'une affiche) | braise = mis en avant | 17 € midi est l'argument du déjeuner |
