# Anti-slop · brasserie-francois legacy (23/12/2026)

## Mesures (Impeccable 4.13.20)
| | total | slop | distincts |
|---|---|---|---|
| avant | 6 | 0 | 5 |
| après | 2 | 0 | 1 |

## Changements
- Texte (16) : salle de réceptions (formules creuses, chute à deux-points), titres « formule tout compris » et « foule d'événements »,
  triade « une table, un brunch, un verre », contact, accueil, 404.
- Faux contenu : le formulaire annonce avant saisie qu'il n'envoie rien ; promesses « confirme tout de suite » et « confirmation écrite » retirées.
- Qualité : texte indicatif des champs passé à l'opacité 1 (contraste 4,1:1 auparavant).
- UI : DA inchangée ; capitales hairline sans interlettrage, aucune flèche ni boucle à retirer.

## Gardés
- `cramped-padding` sur `.figure-cell` (2 pages) : faux positif (mesuré : 24 px à gauche des cellules à filet ; aucun filet à 390 px).
- Capitales hairline et filet d'or : signature du DESIGN.md. Badge « Aujourd'hui » : état réel.
- Accroche « L'âme et le décor… » et « la seule salle de ce genre » : texte du client (site-actuel).

## Faits corrigés
- Dimanche : le service de 12 h 00 à 15 h 00 manquait (source : data/restaurants/brasserie-francois/donnees.json, horaires.dimanche).

## À surveiller
- Au 01/01/2027, les prix du brunch changent (75/50 € → 80/55 €) ; la carte affiche des gibiers « saison automnale 2026 ».
