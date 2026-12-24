Anti-slop : avant 3/2 → après 3/2 (Impeccable 4.13.20)

# CORRECTION-1 · evrard-avocat portfolio (24/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | deontologie | corrige | lien du code : https://avocats.be/deontologie (pied et Mentions) | grep dist : 19 liens, tous vers /deontologie |
| P2 | contenu | corrige | images de banque retirées (accueil, victimes) et fichiers supprimés (route, casque-velo, vehicule) ; vue de Namur (lieu réel) gardée | dist/…/photos : logo et namur-nuit ; capture après (accueil, victimes, desktop et mobile, plus section « Deux côtés ») regardée dans .shots-a4-apres-evrard-avocat-portfolio/planche.png, supprimée ensuite |
| P3 | contenu | corrige | Mentions : « Barreau et Ordre » devient « Ordre » | src/pages/mentions.astro |

## a_verifier
- Titre de spécialiste : repris du site du cabinet, pas de l'annuaire de l'Ordre.
- « Reconnu par l'Ordre […] depuis le 01/10/2004 » : source BCE (donnees.json) ; barreau local non prouvé.
- RPM : le site du cabinet écrit « RPM Namur » et ailleurs « RPM Liège (Division de Namur) ».
- Droit de la famille : mentionné par le site satellite infractions-routieres.be.
- Structure : SRL 1026.794.983 et numéro 0816.320.425 affiché par le site.

## Signalements restants
- Impeccable : low-contrast ×2 (faux positif, déjà dans ANTISLOP.md), monotonous-spacing ×1 (gardé).
- scan-brouillon : 3 phrases signalées parce que « démontrer » contient « démo » (faux positifs, texte de droit sourcé).
- Contrôle des bords (13) : barre d'appel mobile pleine largeur et h1 masqué (sr-only), voulus.
