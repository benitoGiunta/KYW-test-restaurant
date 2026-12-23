# Anti-slop : PhilFa legacy (23/12/2026)

Impeccable 4.13.20 : avant 0 (slop 0, distincts 0), après 0 (slop 0, distincts 0).
DA protégée (inchangée) : papier olive, encre crème, or, bande crème ; Prata et Manrope ; one-page, hero à comptoir ;
signature « prix du menu du moment en Prata, premier chiffre en or ».

## Changements
- Texte : titre de la réservation (« Une table, midi ou soir. » devient « Réservez pour le midi ou le soir. »).
- Texte : la 404 annonçait trois retours pour un seul bouton ; chapeau et méta-description réécrits.
- Fait : « 12/20 depuis 2025 » devient « 12/20 en 2025 » (`data/restaurants/philfa/donnees.json`, `histoire`).
- Qualité : liens de navigation et marque à 44 px de haut à la souris aussi (39 px avant).
- UI et faux contenu : passe manuelle (capitales espacées, flèches, ombres, boucles, avis) : rien à retirer.

## Gardés
- « cadre feutré », « épices du monde » : mots du site actuel (donnees.json, `positionnement`).
- « Rénovée et repensée en 2020 » : formule de la source (`histoire`).
- Titres avec point final : ton déjà établi sur la page.
- Téléphone en ligne à 24 px à la souris (44 px au tactile) : lien dans le texte ou le bandeau.
- Mention à 12 px dans le pied KYW : composant partagé `packages/kyw-footer`, hors périmètre.
