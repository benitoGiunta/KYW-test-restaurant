# Derenne & Associés · variante legacy · 24/12/2026

## Approche conservée
Refonte « full » d'un site multipage qui reste multipage : couleurs de marque, contenus et liens conservés ; en-tête collant au bureau, menu popover sous 76rem, héro « ledge ». `/actualites/` est fusionnée dans `/blog/`. 15 pages et une 404.

## QA (phase 3)
- Captures : accueil, Domaines et 404 par l'agent « captures » ; les 13 autres pages à 390 et 1440 (statut 200, aucun débordement, aucune image cassée, aucune erreur console).
- Audit (agent « captures », 3 pages) : axe 0 violation, CLS 0, 0 FAIL.
- Corrigé : demi-cadratins dans les titres de publications et les diplômes (gate 19, trait d'union) ; `text-wrap: balance` sur les titres ; aperçu de partage `og.jpg` et méta `og:*` ajoutés.
- sloplint `--render` sur les pages servies (avant la retouche `balance`) : 0 FAIL, 1 WARN (F3, traité par `balance`, non relancé), 34 dérogations appliquées, 2 refusées (44c et 77, « reason shares no word with the page », sur une partie des pages), 12 NOTE (dont 58 : titre d'accueil de 8 mots). Aucun REFLEX ouvert signalé.
- Build final : OK (`pnpm build:site`). `pnpm index` non lancé (fichier partagé, laissé à la publication).

## Contrôle métier
- ALERTE « préférentiel » (2 lignes, Me Potelle et Me Vanhooland) : justifiée, la fiche annuaire de chacune emploie « Matières préférentielles » (`donnees.json`).
- Montants : seulement sur la page Honoraires, avec HTVA et frais. Le pourcentage sur les sommes récupérées est présenté comme complément de l'honoraire de base.
- « Spécialiste » (Me Lefèvre, Me Cataldo) : titre confirmé par l'annuaire. « spécialisée » : intitulés de diplômes.
- « garantie », « succès », « résultat » : phrases du cabinet sur la couverture d'assurance, les frais récupérables et les critères d'honoraires, sans promesse.
- Liens avocats.be : 200 ; polices tierces : 0 ; pied KYW à 17 px ; noindex sur chaque page.

## Placeholders
Aucun placeholder ni contenu illustratif, hors la mention du pied KYW.

## Faits manquants, à vérifier avec le cabinet
- Statut actuel de Me Michel Derenne (absent de l'annuaire consulté et des administrateurs BCE).
- Forme : SRL (BCE) contre « SNC » (pied du site actuel).
- Honoraire en pourcentage publié par le cabinet sans mention de sa base.
- Téléphone 081 25 75 94 des fiches annuaire, absent du site : non repris.
- Adresse : « 15/5 » (site) contre « 15 » (BCE).
- Non repris : délais juridiques du site à relire, « plus de 70 ans », « experts », « spécialisés ».

## Limites de la phase
Revue finale par sous-agent frais, gates jugées une à une et checklist des 72 points de DESIGN.md : non faites (pas d'outil Agent, budget de la passe centré sur la QA).

## Matériel à demander
Une photo du cabinet (lieu, entrée) ; la confirmation des statuts ci-dessus.
