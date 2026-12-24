# Boplaw Avocats · variante legacy · 24/12/2026

## 1. Approche conservée et site d'origine
| | Origine | Legacy |
|---|---|---|
| Couleur | bleu foncé, blanc, anthracite | bleu #004175 du logo, blanc, encre |
| Hero | montage à texte incrusté | photo des quatre associés, titre sur aplat bleu |
| Routes | accueil, cabinet, 4 fiches, 10 matières | mêmes slugs, plus mentions, confidentialité, cookies, 404 |
| Animation | carrousel | une entrée CSS, coupée en mouvement réduit |

## 2. QA de la phase 3
- Pages non prises par le crawl capturées à 390 et 1440 ; accueil à 320, 360, 1024x700, 1280x800. Aucun débordement ni image cassée ; aucune erreur console relevée.
- Corrigé : chapô du hero (tournure et « rue »), `og.jpg` recomposé ; section mince « Ses pages de compétences » des fiches (REFLEX 77) intégrée à la colonne de la fiche ; meta description des cookies (42 caractères).
- Formulaire sans JavaScript : bouton désactivé, Entrée ne soumet rien (URL inchangée), `noscript` présent dans le HTML.
- Contrôle métier : aucune ALERTE ; trois lignes « montant » (page Honoraires seule) jugées conformes : tarifs tels que publiés, dans le bloc qui porte leurs conditions.
- Restent : la note du pied KYW est sous 17 px (paquet partagé, non modifié) ; audit 0 FAIL, avec des WARN canonical, twitter:card, sitemap et robots (maquette noindex).

## 3. Sloplint
- Avant : 6 FAIL, 2 REFLEX. Après (23 routes, rendu) : 0 FAIL, 0 REFLEX, 15 WARN, 57 WAIVED (waivers 23, 44c, 49b comptés par route), 2 REJECTED (44c sur une route où la porte n'est pas ouverte), 15 NOTE.
- WARN écartés : 77 (pages courtes par nature), 28a (portraits différés), F15, F3 ; F20 (fiches) disparaît avec la liste verticale ; « kept » non comparé.
- Kept : `--kept` ne compare rien (« nothing recorded ») ; liens et champs conservés vérifiés à la main en phases 1 et 2.
- Journal Hallmark partagé : l'entrée `boplaw-legacy` existe (mode « build », `waived` vide) ; non réécrite.

## 4. Revues
Auto-notation (pas d'outil Agent), sur les captures ; pas de relecture indépendante. L'ancien site donnait une photo de Namur dès le premier écran : le montage reste sur la page cabinet.

## 5. Faits manquants et déontologie
- Aucun placeholder. Non publiés, donc absents : horaires, accès, PMR, déroulé du rendez-vous, documents, FAQ, équipe non associée, assureur RC.
- Grep § 9 sur `dist/boplaw/legacy/` : aucune occurrence.
- À vérifier avec le cabinet (jamais affiché) : unité horaire, TVA, frais et date du barème ; mandat de médiateur de dettes non daté ; droit pénal rattaché à Me Dassonville par l'annuaire seul (absent de sa liste « Matières pratiquées ») ; barreau « Namur » (site) ou « Namur-Dinant » (annuaire, retenu).

## 6. Matériel à demander
La photo qui améliorerait le plus la page : les quatre associés au cabinet, en paysage, 2400 px au moins. Ensuite : la façade rue Rogier.

## 7. Leçon
Proposée dans `data/usage/avocats-2/lecons-proposees/boplaw.md`.
