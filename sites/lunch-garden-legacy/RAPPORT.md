# Lunch Garden · variante legacy · 18/12/2026 (phase 3, QA)

Périmètre de cette passe : QA après construction (captures déjà faites par l'agent « captures », lues par planche). Le sweep sloplint, la finish review, l'entrée de log Hallmark et la checklist de 72 points n'ont pas été refaits ici (voir ETAT.md, « Reste »).

## QA

| Constat (QA-build.md) | Décision | Preuve après correction |
|---|---|---|
| axe `label-content-name-mismatch` sur `.marque` (accueil, carte) : `aria-label` ne contenait pas le texte visible | corrigé : `aria-label` retiré, le nom accessible est le texte visible (Nav.astro) | axe sur dist servi : 0 violation |
| axe `color-contrast` sur la note du pied KYW (404, 4,36:1) | non reproduit : le composant donne `#55646a` sur `#F3F2EF` ; artefact de capture (couleur et fond mesurés `#6b787d` / `#fbfaf8`). Composant partagé, non modifié | axe à 1440 sur 404.html : 0 violation |
| axe `heading-order` (h4 sans h3 visible dans le switcher d'accueil) et `region` (bandeau) | corrigé : `h4` devient `h3` (même classe, même rendu), bandeau en `role="region"` nommé | axe 1440 et 375 sur accueil, carte, 404 : 0 violation |
| `skipLinkFirst: false` | faux positif : le premier arrêt clavier est « Aller au contenu » (liste des arrêts du report.json) | aucun changement |
| Cibles tactiles petites (liens texte en ligne : téléphone, mail, Itinéraire) | conservé : liens dans une phrase, boutons et barre du bas à 48 px | non corrigé |
| Alertes audit : 33 WARN « ttf/otf font shipped » | non corrigé : conversion WOFF2 hors de cette passe | à faire |
| Captures : 3 pages sur 10 seulement (accueil, carte, 404) | 7 pages non vues en capture (kids, deals, groupes, carte-client, jambes, a-propos, contact) ; axe non lancé dessus non plus | à faire |

Lu sur planche (accueil, 1440 et 375) : hero, switcher, bons plans, Kids, horaires, pied de page et barre du bas lisibles, aucun débordement, dernière rangée du pied non masquée par la barre à 375. Build : 10 pages, noindex et KywFooter présents sur toutes les routes de `dist/lunch-garden/legacy/`, aucun tiret long dans `src/`, `pnpm index` passé.

## Placeholders et faits manquants

| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Prix des plats | la-carte.astro, slot `.fill` (`data-fill="prix"`) | texte « à compléter » | prix réels fournis par le client |
| Fonctionnement de la carte client | carte-client.astro, slot `.fill` (`data-fill="carte-client"`) | texte « à compléter » | règles d'inscription et d'avantages du client |
| Itinéraire | barre du bas, bouton « Itinéraire » | lien OpenStreetMap du dossier (hypothèse) | lien Google Maps validé par le client |

Aucun `data-placeholder` fictif ; avis, chiffres et témoignages : aucun repris ni inventé.
