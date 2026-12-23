# ANTISLOP : La Cittadella, awwwards « Les anneaux » (23/12/2026)

DA protégée et inchangée : palette, Rozha One + Schibsted Grotesk, mise en page, disque aux trois anneaux.

## Mesures (Impeccable 4.13.20)
| | total | slop | défauts distincts |
|---|---|---|---|
| Avant | 2 | 0 | 2 |
| Après | 1 | 0 | 1 |

## Changements
- Texte (11 passages) : chute à deux-points, triade « Réserver, commander, venir », répétition « avenue des Combattants » dans deux descriptions, 404 et transitions reformulées.
- Produits frais : attribués à la maison (« La maison annonce… »), comme dans donnees.json > valeurs (« dit le site »).
- UI : libellés de la page Histoire passés en casse de phrase ; interligne 1,2 → 1,3.
- Mouvement : la dérive de repos des anneaux s'arrête après 4,5 s (pointeur toujours actif) ; DESIGN.md mis à jour. Tracé au défilement intact.
- Jours fériés : aucun état « ouvert / fermé » en direct sur ce site. Note ajoutée sous les deux tableaux d'horaires (pied et Réserver) : appeler avant de venir.

## Signalement gardé
- `tight-leading` 0,98 sur l'accueil : titre display (`.statement__texte`, balisé en `<p>`), faux positif.

## À savoir
- Les données ne disent rien des jours fériés (25/12 et 01/01/2027 tombent un vendredi) ; rien n'a été inventé.
- Horaires : page /contact du site client ; dossier.md relève des sources divergentes, à vérifier auprès du restaurant.
- JSON-LD : horaires hebdomadaires seuls, sans exception pour les fériés.
