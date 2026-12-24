# Anti-slop : maison-des-desserts legacy (23/12/2026)

Impeccable 4.13.20 (`detect --json --no-config dist/maison-des-desserts/legacy/`) :

| | total | slop | défauts distincts |
|---|---|---|---|
| avant | 14 | 7 | 3 |
| après | 13 | 6 | 2 |

## Changements
- Texte : « au cœur de » retiré (titre d'accueil, baseline JSON-LD, histoire), « avec passion » retiré, mention crayonnée « trois générations depuis 1946 », titre « Les trois métiers de la maison », chapô contact sans promesse d'envoi.
- Faux contenu : page Jobs, promesse d'alerte et « désabonnement en un clic » remplacés par « activée à la mise en ligne » (texte et méta-description).
- UI : liseré latéral retiré (jour courant : fond clair ; onglet métier : filet bas ; index de la carte : ardoise soulignée).
- DA : palette, polices, mise en page, tirage sur passe-partout et lettrine inchangés.

## Signalements gardés
- `cream-palette` (6) : papier de chaux du thème Atelier, déclaré dans DESIGN.md.
- `tight-leading` 1,06 (7) : grandes phrases en Sentient display (pied, histoire) ; interlignage titre, échelle protégée.
- Filet avant les mentions `.pencil` : signature déclarée (édition crayonnée).

## Faits
- Aucun corrigé. Horaires conformes à donnees.json.
- À confirmer : la date limite des commandes de Noël (22/12, carte PDF) est passée.

Contrôle : captures 1440 et 390 (accueil, contact, jobs, carte), aucun débordement horizontal.
