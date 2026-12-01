# RAPPORT : Phở Bo awwwards (phases 1 à 3)

## Données douteuses et placeholders
- « Bœuf charale numéro 1 de France » lu comme « Bœuf Charal » ; R5 « cocasseries / perils » retiré de la description (ambigu) ; S1 « Phobo spécial petite » reformulé « Phở spécial, petite portion ». Coquilles de donnees.json corrigées (poussde, menth, legumes, boeuf, vegi).
- Catégorie « Spécialités maison » : loc-lac 14,90 € et supplément œuf 1,00 € (la fourchette de l'accueil affiche donc dès 1,00 €) à reformuler.
- Aucun contenu fictif, aucun `placeholder: true`. Pas d'e-mail (personnel dans le site actuel, non repris). Histoire limitée aux faits du dossier (BCE avril 2024). Boissons : deux eaux seulement.

## QA phase 3 (preuves : .shots/<page>/report.json, .shots/audit.txt)
Note : QA-build.md (agent « captures ») absent ; audit et shoots lancés par l'agent de phase 3 sur la production servie (racine .qa-root, port 4437).
Corrections faites, vérifiées par re-shoot :
- LCP mobile 3276 ms (img) : le bol du hero était `visibility:hidden` jusqu'à l'exécution du JS GSAP. `data-reveal` retiré, entrée du disque en CSS pur : LCP 1128 ms, CLS 0.
- `hover.noHoverChange` : le logo de l'en-tête n'avait aucun retour au survol ; bascule + pression ajoutées (survol sous `(hover: hover)`).
- Mobile : en-tête sur deux lignes collé sur le contenu (transparence, ~145 px) : `position: static` sous 48rem.
- Carte : saut h2 vers h4 corrigé (h3 pour les plats). Description meta ramenée sous 160 caractères.
Audit initial : 0 FAIL ; WARN justifiés : horaires et « 4 plats, de 16,50 € à 20,00 € » répétés (liste des horaires dans la section et le pied, usage normal), « no sitemap » (racine de QA, sitemap-index.xml présent dans dist/).

## Jury
Pas d'outil Agent en session : pas de critique neuf. Self-score, non indépendant, non réalisé faute de budget de réponses ; à faire par la revue suivante.
Accessoire à retirer : non réalisé (non évalué faute de jury).
