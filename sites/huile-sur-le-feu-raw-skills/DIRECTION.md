# Direction : L'Huile sur le Feu (raw-skills)

Skill suivie : `website-art-direction` (cadrage, inventaire, audit, 3 directions, comparaison). L'étape « stop for approval » est remplacée par la consigne du workflow (aucune question : décider et noter).

## 1. Cadre
- Site vitrine 4 pages + 404 : accueil, carte, maison (histoire, huile, boutique), infos.
- Public : Namurois et visiteurs du centre qui cherchent une table italienne soignée, midi ou soir ; décision = réserver (Barestho) ou appeler.
- Contraintes : faits seulement depuis `donnees.json` ; photos du dossier seulement ; Astro statique sans JS obligatoire.

## 2. Inventaire des preuves (visuel seulement)
| Fichier | Ce qu'on y voit |
|---|---|
| `photos/15-boutique-flacons-oco.webp` | Flacons d'huile bouchés de liège, **étiquette ronde nouée au goulot par une ficelle**, coffrets noirs Oliviers & Co |
| `photos/02-facade.webp` | Façade en pierre, **grande arche** vitrée, enseigne noire « Oliviers & Co » en capitales romaines |
| `photos/14-boutique-etageres.webp` | Étagères de bois, rangées de flacons et conserves |
| `photos/06-lustre-huiles.webp` | Lustre de flacons d'huile dorée |
| `photos/04-flambage-poele.webp` | Poêle flambée, cuisine ouverte (meilleure photo, qualité 5) |
| `photos/18-logo-negatif.svg` | Logo script, goutte orange-rouge dans le F, olive dans le L |
| `site-actuel/` | Bordeaux #3f1420, olive #aaab3d, flamme #f08a32 ; Marcellus, Bebas Neue, Nunito Sans |

Manques : pas de photo d'équipe nommable (05 non identifié), authenticité de plusieurs photos incertaine (rendu lisse) → traitement commun et formats modérés.

## 3. Audit du site actuel
Observations : héros photo sous voile bordeaux, trois « atouts » en colonnes, boutique vide, aucune présence de l'objet huile hors des photos ; logo script fort ; palette bordeaux / olive / flamme cohérente.
Hypothèses : le voile bordeaux éteint la meilleure photo ; la structure en trois atouts est interchangeable avec n'importe quel italien ; la boutique (la vraie singularité du lieu) est sous-exploitée.

## 4. Trois directions (chacune sur un objet réel)
1. **Le flacon étiqueté** (objet : flacon Oliviers & Co à étiquette ronde nouée, `15-boutique-flacons-oco.webp`, arche de vitrine `02-facade.webp`). Fait du lieu : le restaurant est logé dans une boutique d'huiles et chaque plat reçoit son huile. Système : étiquette ronde nouée (prix, huile du plat), masque d'arche (photos), niveau d'huile (transitions), étagère (rubriques de la carte). Risque : rester décoratif si l'étiquette ne porte pas de vrais contenus → elle porte uniquement des plats et prix réels.
2. **Le lustre de flacons** (`06-lustre-huiles.webp`). Système : grappes de cercles dorés, lumière chaude, carte « suspendue ». Risque : photo lisse, ornement sans fonction, lisibilité de la carte faible.
3. **La poêle au feu** (`04-flambage-poele.webp`). Système : flamme, dégradé orange-rouge du logo. Éliminée : valable pour n'importe quelle cuisine ouverte (échec du test « autre restaurant »).

## 5. Choix motivé
| Critère | 1 Flacon étiqueté | 2 Lustre | 3 Poêle |
|---|---|---|---|
| Singularité (seul ici) | forte : boutique d'huiles + huile par plat | moyenne | faible (éliminée) |
| Faisabilité photos | 02, 14, 15, 06 + plats | 06 seule | 04 seule |
| Lisibilité de la carte | étagères = rubriques nettes | faible | moyenne |
| Système de composants (R1) | 4 composants à fonction | 1 motif | 1 motif |

**Retenue : 1, le flacon étiqueté.** Concept en une phrase : « Un restaurant logé dans une boutique d'huiles : chaque plat a son huile, et le site se lit comme une étagère de flacons étiquetés. »
La poêle (04) reste la photo héros d'accueil (R6 : produit en couleur, meilleure photo), posée dans l'arche.

Refero : non téléchargé dans cette phase (voir ETAT.md) ; l'exécution s'appuie sur les références internes ci-dessus.
