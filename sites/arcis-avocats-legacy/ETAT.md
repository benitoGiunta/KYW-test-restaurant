# État · arcis-avocats-legacy (fin de phase 3 : QA faite)

## Fait
- Phases 1 et 2 (voir DESIGN.md) ; phase 3 : QA des 6 pages, sloplint 0 FAIL, contrôle métier sans ALERTE, RAPPORT.md, build passé.

## Reste
- Session mère : `pnpm index`, `.hallmark/log.json`, publication.

## Décisions
- « Barreau de Namur » (site du cabinet ; l'annuaire écrit Namur-Dinant).
- Numéro 081 de la BCE non repris ; TVA non citée (non publiée par le cabinet).
- Matières préférentielles : Me Preumont selon le site, Me Devies selon l'annuaire.
- « de Confiance », « expertise complète », « efficacité maximale » non repris.
- Ni formulaire ni horaires (aucun sur le site d'origine) : la prise de rendez-vous est `tel:`, `mailto:`, WhatsApp.
- Sous 22rem (352px) le bouton « Rendez-vous » de la barre est masqué (hero et menu le portent).

## Pièges
- sloplint ne suit pas l'`@import` de page.css : règles de titres doublées dans Base.astro et mentions-legales.astro.
- `.container` vient de base.css ; la safe-area est ajoutée dans page.css.
