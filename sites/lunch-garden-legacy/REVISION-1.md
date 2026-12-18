# Révision 1 · Lunch Garden · legacy (18/12/2026)
Hypothèses : les traductions de noms néerlandais sont des gloses de langue, pas des faits nouveaux ; carte-client et jambes n'ont plus de phrase de pied de page propre (rien plutôt que du remplissage).

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | notes retirées de `la-carte`, `carte-client`, `jambes` ; phrase CIM Capital supprimée de `a-propos` (non confirmée) | grep `dist/` : « à compléter », « à confirmer », « seul établissement » = 0 |
| F2-1 | corrigé | `index.astro` : point final retiré avant ajout | `dist/index.html` : un seul point, `..<` = 0 |
| F2-2 | corrigé | `Footer.astro` reçoit `page` ; colonnes Venir/Horaires/Suivre absentes sur `contact` et `404` | `close__cols` absent de contact et 404, présent ailleurs |
| F2-3 | corrigé | `site.ts` (champ `fr`, « Ontbijtkoek (pain d'épices belge) »), `Carte`, `index`, `deals`, `kids`, `page.css` (`.row__fr`) | capture carte 1440 (« Suggesties / Suggestions du moment »), `row__fr` x12 dans dist |
| F2-4 | corrigé | `page.css` : `.close a, .link, .bandeau__in a` en inline-flex, min-height 24 px | Playwright 6 pages : 0 lien < 24 px à 1440 et 390 ; scrollWidth = fenêtre |
| F2-5 | corrigé | `Footer.astro` : phrase propre par page, aucune sur contact, 404, jambes, carte-client | « Cher visiteur » = 0 dans dist |

F3 non traités (hors consigne). Build OK (10 pages), sloplint statique lancé. Serveur arrêté.
