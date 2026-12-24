Anti-slop : avant 0/0 → après 0/0 (Impeccable 4.13.20)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | brouillon (bloquant) | corrige | Message après validation du formulaire : « Rien n’a été envoyé : ce formulaire n’est pas encore relié. » devient « Votre demande n’est pas encore envoyée. » ; lien vers la messagerie conservé (`src/pages/contact.astro`) | `.shots-a4-apres-avocat-brion-legacy/planche.png` (1440 et 390, état après envoi ; supprimée après contrôle) ; `grep` « pas encore relié » sur `dist/` : 0 |

a_verifier :
- Adresse affichée : Chaussée de Charleroi 63/002 (BCE, depuis le 01/03/2025) ; le site du cabinet dit encore Rue des Quatre Maisons 1.

Contrôles : build OK (10 pages) ; scan brouillon 0 ; lien du code de déontologie sur avocats.be : HTTP 200, PDF (curl -L, 24/12/2026) ; aucun « spécialiste ».
