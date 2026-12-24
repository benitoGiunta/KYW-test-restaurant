# DESIGN : avocats-d09 « Deux portes »

## Concept Card
- Idée : la première question du formulaire (particulier ou entreprise) devient la première question du site.
- Métaphore : la double porte d'un cabinet de quartier, deux battants, un même couloir.
- Verbe de mouvement : bifurquer.
- Signature : la couture. Écran 50/50, étiquettes soufre sur la ligne de partage (assurances, responsabilité médicale,
  pénal, construction) ; passée d'un côté, l'étiquette montre le texte publié pour ce public et les avocats de la matière.
- Émotion : se sentir à sa place dès la première seconde.
- Parcours : V2 (exposer sa situation), puis V1 (rendez-vous) et V3 (téléphone).

## Références
octopuslegacy (étalon : deux options de même poids dès le premier écran), joinmidi (deux colonnes de même structure),
bcrlawllp (portes en colonnes, principe seulement). Planche : `data/portfolio-avocats/captures/`.

## Système
- Palette : craie #F5F4EF (particulier), pétrole #12464F (entreprise), soufre #E6D35A (couture et exemples), encre #151515,
  gris #5B6462 (texte doux sur craie), brume #C9D8D8 (texte doux sur pétrole). Aucun texte soufre sur craie.
- Typo : Satoshi (Fontshare) 400, 500, 700, auto-hébergée ; titres -0,02em, interligne 0,98 à 1,02.
- Grille : 6/6 à l'accueil ; 12 colonnes (4 + 8) dans les parcours ; rangées 4/5/3 pour les matières.
- Radius : 0 sur les moitiés, 12 px sur les cartes et images, 999 px sur boutons, étiquettes et pastilles.
- Imagerie : portraits N/B (pastilles et fiches) ; aucune photo au premier écran ; aucune texture.

## Langage de mouvement (phase 2)
Une courbe, cubic-bezier(.2,.8,.2,1). Entrée : les moitiés glissent depuis les bords, les étiquettes se posent sur la
couture. Geste : glisser (Draggable) ou clic, déplacement Flip, pastilles attachées. Survol ou focus d'une porte : 64 %.
Survol d'étiquette : -2 px. Repos : immobile (décision : le choix doit rester calme). Reduced motion : largeurs fixes
50/50, fondu.

## Wireframes

Accueil 1440
```
[Heger        Particuliers Entreprises Avocats Honoraires Contact     (Exposer)]
|  Vous êtes                  |                  Vous dirigez |
|  un particulier             |                une entreprise |
|  (Entrer)                   |                      (Entrer) |
|                       [< Assurances >]                      |
|                             |[< Resp. médicale >] « texte » ooo
|                          [< Pénal >]                        |
|                       [< Construction >]                    |
```
puis : parcours particulier (craie), parcours entreprise (pétrole), formulaire (4 + 8), équipe (7 en rangée), pied.

Accueil 390 : deux bandes de 50svh (particulier en haut), puis la couture en liste : nom de la matière, deux demi-boutons
côte à côte, texte du côté choisi dessous.

Parcours (/particuliers/, /entreprises/)
```
| H1 Vous êtes un particulier   (76 %)   [Côté particulier] | L'autre porte |
| rangées : matière | situations | pastilles |
| 4 + 8 : honoraires   ·   4 cartes : comment un dossier avance |
```
Matière : deux côtés (situations de chaque public) ou 72/28 si un seul ; en bref ; sous-matières ; FAQ ; avocats.
Avocats : seuil, fiches (3 + 8 colonnes), équipe administrative, cabinet (pétrole), publications.
Honoraires : seuil, règle commune, côté particulier (tableau proportionnel), côté entreprise (abonnement).
Exposer : seuil, formulaire 4 + 8, rendez-vous direct, étapes et documents (exemple).
Contact, mentions : seuil puis liste. 404 : deux portes, « Aucune des deux ne mène ici ».

## Test de généricité
Sans le nom, il reste les situations publiées par le cabinet pour chaque public et ses avocats par matière : la couture
est vide sans elles. Elles ne s'échangent pas avec celles d'un autre cabinet sans réécrire `partage`.
