# REVISION-1 — Les Grignoux portfolio (révision ciblée F0-F2)

F0 : aucun. Rebuild final OK (7 pages) via scripts/q.sh.

| Point | Correction | Preuve |
|---|---|---|
| F1-1 | Phrase « Prix non communiqué dans le dossier » retirée de `cinema.astro` (carte sans prix). | grep `dist/` : 0 occurrence de « dossier », « cette maquette », « à confirmer » |
| F2-1 | `terrasse.astro` : phrase remplacée par « Pour une date ou une question, écrivez à … » ; `site.ts` horairesNote : « Horaires du 1er avril au 31 décembre. » | idem |
| F2-2 | Signature d'accueil réduite à 5 tirages de la Sauvenière ; les 3 vues du Caféo déplacées sous « Les autres maisons » de `/histoire/` ; tirage « projecteurs » repositionné (x 38, y 58). | grep `dist/` |
| F2-3 | Terrasse : une seule photo, légendée « photo illustrative, pas une vue de la terrasse ». | source |
| F2-4 | `<title>` de `/histoire/` : « La maison ». | grep : « La maison \| Brasserie Sauvenière » |
| F2-5 | Bandeau : jours fériés belges (fixes, Pâques+1, +39, +50) pris en compte avec l'horaire de bar des fériés (`site.horaireFerie`, 12h à 23h) ; « Ouvert 7 jours sur 7 » devient « Ouvert tous les jours ». | Sondes d'horloge : 25/12 11:30 fermé, ouverture 12:00 ; 12:30 ouvert jusqu'à 23:00 ; 23:30 fermé ; 24/12 23:30 ouvert jusqu'à 00:00 |

Hypothèses : la note « Jours fériés : bar 12h à 23h » vaut pour les fériés légaux belges (le 24/12 n'en est pas un) ; le bandeau suit l'horaire du bar. Non vérifié : capture visuelle de la table d'accueil à 5 tirages et de la grille Caféo (révision ciblée, pas de QA complète). F3 non traités (hors périmètre).
