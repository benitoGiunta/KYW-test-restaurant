# RAPPORT : Brasserie Entre Nous (awwwards), phase 1

## Données douteuses (non corrigées)
- **Horaires** : le site actuel donne lun à mer 9 h à 15 h 30, jeu 9 h à 16 h 30, ven et sam 9 h à 21 h, dimanche fermé ; Rankeat et Schlouk donnent 8 h à 20 h (lun, mar, jeu) et jusqu'à 22 h 30 (ven, sam). Retenu : le site du client.
- **Adresse** : Rue des Carmes 83 (site, BCE) retenue ; Rankeat et Schlouk indiquent Rue de l'Inquiétude (même téléphone). Les coordonnées GPS du JSON-LD viennent de Rankeat (rue de l'Inquiétude) : à confirmer.
- **Prix** : entrecôte irlandaise 23,00 € (deux lignes « 2300 » et « 23.00 » dans la source, signalée « Prix à confirmer ») ; tagliatelles pesto et roquette sans prix lisible (« prix à confirmer ») et classées sous « Les poissons » comme dans la source ; penne Tartufatta à confirmer (description et prix). La carte est transcrite à l'œil depuis des images.
- Note Google 4,4 sur 301 avis (Rankeat) : non affichée, source tierce non vérifiée.

## Contenu fictif ou illustratif
- Photo : l'unique visuel (`viande-grillee.jpg`) est une image de banque d'images tirée du site actuel, pas une photo du restaurant, créditée « visuel illustratif » à chaque usage ; `placeholder: true` dans `src/lib/photos.ts`. À remplacer.
- Histoire : trois courts paragraphes composés uniquement de faits du dossier (adresse, horaires, chapitres de la carte, accompagnements, sauces) et d'une lecture du nom ; aucune date, aucun fondateur, aucune anecdote inventés. Équipe : vide (`equipe = []`).
- Aucun avis, note, distinction, logo de presse ni faux prix.

## Écarts à la consigne
- Page `/a-propos/` (« La maison ») choisie plutôt que `/histoire/` : l'histoire du lieu est inconnue.
- Pas de formulaire de réservation : actions `tel:`, `mailto:` et lien externe du restaurant.
