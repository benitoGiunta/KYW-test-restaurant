# ANTISLOP : paermentier-avocate, awwwards (24/12/2026)

## Mesures Impeccable 4.13.20 (dist, --no-config)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 5 | 0 | 5 | 2 |
| après | 5 | 0 | 5 | 2 |

## Changements
- 404 : chute à deux-points retirée (« Cette page n’existe pas. Aucune des six matières n’y mène. »).
- Rendez-vous : chute à deux-points coupée en deux phrases ; « N’hésitez pas à » retiré ; méta-description précisée.
- Matières (`site.ts`, gestion des conflits) : « plusieurs voies existent : … » réécrit en une phrase directe.
- Mouvement : la respiration sans fin de l'esperluette devient une seule respiration à l'arrivée, finie avant 5 s
  (WCAG 2.2.2) ; réaction au pointeur et au défilement conservée. DESIGN.md mis à jour.
- Faux contenu : aucun trouvé. Faits : aucun changé.

## Signalements gardés
- `low-contrast` #2a2030 sur #544a59 (5) : faux positif. C'est le remplissage prune en `::before` des boutons et lignes,
  masqué au repos (`clip-path: circle(0)`). Au navigateur (accueil, rendez-vous, 404, 1440 et 390), aucun texte encre
  sur fond prune.

## Contrôles
- Build OK ; 0 erreur console, 0 débordement (mêmes pages) ; rotation de l'esperluette immobile après 5,5 s.
- Grep déontologie § 9 : seuls les « 20% » de l'URL encodée du plan.
- Palette, polices, mise en page, concept, pied KYW et `noindex` intacts.

## Hors périmètre (REVUE-2, non traité)
- `og.png` affiche encore l'ancienne phrase « place du Malpas, à Namur » (F2 N1) : à régénérer.
- Adresse en italique sur rendez-vous (F3 R11), titre coupé à 768 (R10), précisions de droit (R12).
