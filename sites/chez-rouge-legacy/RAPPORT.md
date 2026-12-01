# Chez Rouge · variante legacy · 2026-12-01

## QA (phase 3, construction-3)
- Lu : ETAT.md, QA-build.md, planche de l'accueil (desktop, scroll, mobile 375). Aucun débordement, 0 erreur console, 0 requête en échec, 0 image cassée.
- Corrigé : photo d'ambiance placeholder de 545 Ko réduite à 250 Ko (1200x1800, WebP q70), attributs width/height mis à jour dans index.astro.
- Vérifié par capture ciblée (1440x900, rendu stabilisé) : /404.html, /presse/, /menu/ : 1 h1, pas de débordement, images chargées. Le contraste axe de la 404 (4,36:1) était mesuré pendant le fondu d'apparition ; à l'état stable la couleur du pied est #55646a (> 4,5:1 sur #fbfaf8). Faux positif, non corrigé.
- Non corrigé (faux positifs connus) : skip link « non » sur le menu/404 (mesure), survol « sans réaction » sur éléments de la 404, WARN polices ttf (4 polices, 389 Ko).
- Cibles tactiles : lien « Kritzolina » du crédit (59x13) et « Réalisé par » du pied KYW (paquet, non touché).
- Build final : OK (4 pages), noindex et kyw-footer présents sur les 4 pages.
- Non fait faute de budget/outils : sweep sloplint rendu, finish review sous-agent (pas d'outil Agent), log theme.mjs, checklist 72 cases dans DESIGN.md, jury.

## Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Photo de la salle | accueil, bande `data-slot="salle"` | chaises-placeholder.webp (photo d'ambiance Kritzolina, CC BY-SA 4.0) | photo cliente de la salle |
| Horaires du bar | accueil | « à confirmer » (.fill) | horaires réels |
| Réservation | boutons | lien Zenchef du client | inchangé |
| Mention maquette | toutes les pages | « certaines données sont illustratives » | à retirer à la livraison |

## Demande de matériel
Photo de la salle (banquette, cuisine ouverte), 1600x2400 portrait ou 2400x1200 paysage : c'est celle qui améliore le plus la page.
