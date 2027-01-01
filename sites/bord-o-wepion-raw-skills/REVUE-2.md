# Revue raw-skills · Bord’O · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1 ; 4 F2 courts à corriger si une retouche est possible, dont une régression à 320 px)

Lecture en une ligne de l'idée du site : l'assiette à double filet bordeaux de la maison devient le cadre du site (disques, lettrage circulaire, vagues « berge »).

## Scores /10
- Design : 8. Identité tenue sur les 5 pages ; anneau du héros lisible sous 900 px (captures 320 à 899) ; bouton rogné à 320.
- Usabilité : 7. 0 débordement, filtres et ancres fonctionnels, en-tête mobile à 58 px ; bandeau des familles transparent à droite.
- Créativité : 7. Motif tiré d'un objet réel du restaurant, inchangé.
- Contenu : 8. Inventions retirées, heures affichées ; un paragraphe mal placé sous « dimanche ».
- Technique : 8. 0 erreur console, 0 violation axe (5 pages à 390, 768, 1440), 18 liens internes OK, LCP mobile 884 à 1076 ms, CLS 0 (QA-revue2).

## Corrections annoncées par REVISION-1 : vérification
| id | état | preuve |
|---|---|---|
| F0-1 | confirmé | 0 occurrence des formules dans `dist/` |
| F1-1 | confirmé | `scrollWidth` = largeur, 5 pages à 320, 360, 390, 768, 1024, 1440, mobile avec défilement (effet de bord : F2-1) |
| F1-2 | confirmé | Végétarien : 4 familles ouvertes (1, 2, 1, 1), compteurs exacts, 5 liens d'index ; « Tout » restaure les 8 |
| F1-3 | confirmé | filtre « Poisson » absent |
| F1-4 | confirmé | disque porcelaine et lettres bordeaux à 320, 360, 390, 768, 899, 900 ; lettres blanches à 1024 et 1440 |
| F1-5 | confirmé | horloge au 20/12 et au 01/01 : offre visible ; au 02/01 : masquée |
| F2-1 | confirmé | index, pastilles, vignette et chargement direct ouvrent la famille, titre sous les barres (390 et 1440) |
| F2-2 | partiel | bouton entier à 360, 390, 768 ; encore rogné à 320 (F2-1) |
| F2-3 | confirmé | logo 168 px (bureau), 86 à 94 px (mobile) |
| F2-4 | confirmé | 58 px à 360 et 390, 104 px à 320 ; avec pastilles 115 px |
| F2-5 | confirmé, à retoucher | heures présentes (F2-3) |
| F2-6 | confirmé | anneau « Semih » retiré |

## Findings

### F0
Aucun.

### F1
Aucun.

### F2
- **F2-1 · bouton principal rogné à 320 px** (régression du correctif F1-1) · `global.css:64` (`.marli { overflow: clip }`). Le rognage suit le `border-radius: 50%` du disque : « Réserver une table » sur l'accueil (bouton x 48 à 272, y 563 à 611 ; disque de rayon 140) et « Retour à l'accueil » sur la 404 perdent leurs coins et leur bas. Texte lisible, forme visiblement cassée. Attendu : sous 360 px, réduire le bouton et la marge, ou ne rogner que l'enveloppe du `svg.lettrage`.
- **F2-2 · bandeau des familles transparent à droite (mobile)** · `carte.astro:207` (présent avant la révision, non vu en passe 1). `mask-image` est posé sur `.index` entier, fond compris : les 15 % de droite laissent voir le contenu qui défile (chevron, filet bordeaux, fin de « plats » par-dessus les pastilles ; planche carte `m-03`, capture ciblée à 390). Attendu : masque et défilement sur `.index ol`, fond opaque sur `.index`.
- **F2-3 · « La brasserie reste ouverte pour un verre ou un petit dessert » rangé sous le dimanche** · `index.astro:53`. Cette information concerne tous les jours (site client : « Brasserie : tous les jours 12h00 - 22h30 ») et surtout l'après-midi en semaine ; ici elle laisse croire que la maison ferme entre les services du lundi au samedi. La page Venir le dit correctement. Attendu : sortir la phrase de la liste, « Tous les jours, la brasserie reste ouverte… ».
- **F2-4 · filtre « Végétarien » sans dessert** · `carte.astro:45-49`. Il masque Terre, Mer, Petits et Desserts (15 plats), faute d'étiquettes sur le site client ; le visiteur croit qu'aucun dessert ne lui convient (même mécanique que F1-3). Attendu : une ligne sous le filtre, « Plats signalés végétariens par la maison ; les desserts ne sont pas étiquetés ».

### F3
- **F3-1** · Héros 1440 x 900 : bas du disque coupé par la vague (`hero` 1440 : disque jusqu'à y 871, vague au-dessus) ; à droite, quelques lettres blanches passent sur l'assiette claire. Non traité (F3-1 de la passe 1).
- **F3-2** · `/maison/` : double filet ovale décalé de la photo ; légende « La maison, à propos de son fondateur » lourde. Non traité.
- **F3-3** · `carte.astro:23` : « dans l'assiette au double filet », terme de vaisselle. Non traité sur la carte.
- **F3-4** · Filtre végétarien : l'encadré « Avec les plats de la terre » reste affiché alors que Terre est masquée.

## À confirmer avec le client (pas un défaut du site)
Le site actuel de Bord’O se contredit sur le dimanche (consulté ce jour) : « Le dimanche et jours fériés : 12h à 22h30 » à un endroit, « Cuisines : tous les jours 12h00 - 14h30 // 18h30 - 22h30 » à un autre. La maquette suit `donnees.json` (dimanche en continu) ; `dossier.md` (« Matière à site », point 3) ne retient que la seconde version.

## Ce qui est bien (à ne pas casser)
1. Carte complète (64 plats, 8 familles, boissons), accordéons, ancres et filtre désormais cohérents.
2. Page Venir : tableau des horaires clair, téléphone en grand, 404 propre au site.
3. Contenu entier sans JavaScript et en mouvement réduit (0 élément masqué sur 5 pages) ; mention, logo KYW et `noindex` partout.

## Méthode et limites
Planches accueil, carte et 404 du QA-revue2 ; maison, infos et `404.html` capturées en plus (le QA montre la 404 racine, hors site : ses 2 nœuds de contraste ne concernent pas cette variante). Scripts ciblés sur le `dist/` existant, sans rebuild. Non revus : survols image par image, liens externes, navigateurs autres que Chromium. Aucune source modifiée.
