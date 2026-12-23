# Anti-slop : escale-en-vue · legacy (23/12/2026)

## Mesure (Impeccable 4.13.20, sur dist/)
Avant : 0 signalement (slop 0, distincts 0). Après : 0. Passe manuelle sur les textes et les CSS.

## Changements
- Formules retirées : « sans chichi », « a pris le large », « à deux pas de », « de qualité » (Softs).
- Redites retirées : jours répétés dans le héro, « Saison 2026 » deux fois, variante végé deux fois, numéro deux fois dans la fiche.
- « Fermé le lundi, mardi et le mercredi » corrigé en « le lundi, le mardi et le mercredi ».
- Pied : « Voir les horaires » ne menait nulle part depuis la 404 (ancre préfixée par la base).
- UI : aucun changement (ni capitales espacées, ni flèches, ni dégradé de texte, ni boucle).

## Faits
- « Le plat maison se réserve dès le vendredi soir » : « est servi sur réservation à partir du vendredi soir » (data/restaurants/escale-en-vue/dossier.md).
- Plat du jour : parmigiana, tagliatelles fraîches, poulet mariné cités comme exemples (donnees.json, carte).

## Gardés
- « Cuisine fraîcheur, créative et locale » et la baseline du pied : voix du client (R-37).
- Titre « Du jeudi soir au dimanche après-midi » et tuiles des jours : signature (DESIGN.md).
- Pastille « Aujourd’hui » : état réel, affiché en saison seulement.
- Pied KYW en 12 px, lien logo de 24 px de haut : packages/kyw-footer, hors périmètre.

## Contrôle
1440, 390, 320 px (accueil et 404) : aucun débordement, mention « Maquette KYW » présente ; captures relues en 1440 et 390 (accueil).
