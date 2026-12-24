# Rapport (phase 1)
- Sections retirées faute de matière : rendez-vous détaillé, documents à apporter, horaires, accès / PMR, aide juridique, FAQ, barème.
- Non repris volontairement : « Mes causes » (clients, résultats), honoraire de résultat (le PDF des conditions est lié), Me Audrey Adam (statut douteux), Élodie De Backer (lien non prouvé, à vérifier avant démarchage).
- « Spécialisation reconnue » : droit des médias (2007) et droit d'auteur (2012), Jacques Englebert seulement.
- « 20 ans » (enseignement) et « 5 % » (intérêt de retard) : faits publiés par le cabinet.
- Le texte d'origine est parfois corrigé ou condensé (fautes, phrase sur le « faire gagner » omise).

## QA (phase 3, 24/12/2026)

- 12 pages (404 comprise) à 1440 et 390 : aucune erreur console ni requête en échec, aucun débordement, un h1 par page, noindex et mention maquette partout ; clics réels des liens d'en-tête à 1440 sans échec ; bas de page vérifié par captures.
- Phase 2 (non refait) : 1280, 1024 et 320, mouvement réduit, transitions.
- Corrigé : deux repères « contentinfo » (le pied du cabinet devient une section nommée, seul le pied KYW reste un footer) ; lien de retour de la 404 porté à 44 px.
- Vérifié après correction (404 à 390, cabinet à 1440) : axe sans violation.
- `audit.mjs` : 0 FAIL, 5 WARN. Trois « phrases répétées » (intitulé de matière repris dans la page de la matière, voulu) ; robots.txt et sitemap signalés absents à tort (présents dans dist).
- Grep déontologie § 9 : 5 occurrences, toutes sourcées (« spécialisation reconnue » de Me Englebert, « 20 ans » d'enseignement, « 5 % » d'intérêt de retard).

## Placeholders

Aucun contenu inventé ni illustratif. Seule la mention du pied KYW.

## Points ouverts

- `public/og.jpg` : recadrage simple de la carte orange.
- Lien avec Élodie De Backer non prouvé : à vérifier avant démarchage.
