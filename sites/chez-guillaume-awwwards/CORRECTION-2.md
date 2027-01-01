Anti-slop : avant 14/6 → après 14/6 (Impeccable 4.13.20)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| q01 | lisibilite | corrige | état du service masqué entre 768 et 1023 px (heure gardée) | styles/site.css ; capture iPad 834 regardée |
| q02 | fonctionnel | corrige | phrase d'état (adresse, téléphone) après envoi du formulaire mailto | reservation.astro, motion/setup.ts ; capture iPad 834 ; P02 absent du parcours après |
| q03 | lisibilite | corrige | liens du pied : zone tactile ≥ 32 px | site.css ; Instagram/Facebook absents du parcours après |
| q04 | langue | corrige | espaces insécables dans « face à la crise » | data/site.ts ; capture histoire mobile |
| q05 | contenu | corrige | placeholder « 15 novembre » (date passée) retiré | reservation.astro ; capture reservation mobile |

Écarté : parcours P01 sur les boutons radio 18×18 (le libellé cliquable fait 44 px).
À vérifier auprès du client : horaires publiés 18 h à minuit les lundis et mardis, sans repas selon donnees.json (inchangés).
Les captures après correction (.shots-a4-apres-*) ont été regardées puis supprimées.
Marqueur de rectification refusé : le hook qui journalise les lectures de planches ne tourne pas dans cette session (les 4 planches ont été lues).
