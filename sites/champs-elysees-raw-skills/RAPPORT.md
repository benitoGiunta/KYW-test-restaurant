# Rapport · champs-elysees raw-skills

5 pages (accueil, carte, maison, infos, 404). Direction « boiserie à médaillons » (`DIRECTION.md`, `DESIGN.md`).

## QA
- Contrôle R1 à R20 (`CONTROLE.md`, socle_d5) : tenu, sauf R15 partiel.
- Audit du build précédent (`QA-build.md`) : 0 échec. Répétition d'adresse sur Infos retirée. Restent signalés : tirets dans les horaires et plages, pas de `robots.txt` (maquette en noindex).
- axe sur la 404 (réponse du build précédent) : contraste 4,36:1 du pied KYW (`packages/kyw-footer`, non surchargeable depuis le site).
- Photos : aucune agrandie, points focaux vérifiés à 390 et 1440.
- Build final : passe ; `verifier-livraison.mjs` : 0 écart.

## Placeholders et éléments non affichés
- Aucun placeholder visible.
- Sole : « Prix du jour ».
- Non publiés : Instagram, note d'avis, menu des fêtes patronales (période passée).
- Code postal « 5000 Namur » et « 7/7 » déduit des horaires.
- Mention « Maquette KYW, certaines données sont illustratives » sur chaque page.
