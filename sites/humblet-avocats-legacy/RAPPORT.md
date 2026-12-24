# RAPPORT · Cabinet d’avocats Humblet · variante legacy (avocat-v1)

Date : 2026-12-24. Build : `scripts/q.sh build pnpm build:site sites/humblet-avocats-legacy` (exit 0, 12 pages).

## QA
- sloplint `src --render --kept`, 10 URL : 0 FAIL, 0 REFLEX. 3 WARN à la dernière mesure : 2 « not compared » (le relevé d’avant porte sur la page HTML sauvegardée, non rendue ici), 1 « reworded » sur la phrase d’approche du cabinet (promesse retirée) dont la raison a été allongée ensuite, sans nouvelle mesure. Waivers : 44c, 59, 77, 78, 79, 49b.
- Audit du crawl (passe build) : 0 FAIL, 124 WARN (surtout polices Google mesurées en ttf et poids des polices) ; non traités.
- Playwright 1440 et 390, toutes les routes : aucun débordement, aucune image cassée, un h1 par page, lien d’évitement en premier au clavier. Grep déontologie relu : encodages d’URL, « expert » (frais d’expert), « réussite » (prime de réussite, mots du cabinet), TVA 21 % (tarifs publiés).
- Corrigé en phase 3 : favicon (absent, 404 en console), image Open Graph, lien « X » de 8 px de large, espace titre et chapeau sur Rendez-vous.
- Laissés : lien « protection des données » de 22 px (lien dans une phrase, exception WCAG 2.5.8) ; contraste de la note du pied KYW signalé par axe sur la 404 brute du serveur de capture et lien « Réalisé par » de 24 px (composant partagé, non modifié) ; erreur ViewTransition vue sous capture (transition abandonnée, sans effet).
- Revue de finition : auto-notée (`self`, aucun sous-agent disponible) sur les captures bureau et mobile : ship. Plus grand écart avec le stamp : titre à 68 px au lieu des 84 px du comp.

## Placeholders
Aucun. Seule mention illustrative : celle du pied KYW.

## Faits absents (rien n’est affiché)
Numéro de TVA, assureur de responsabilité civile professionnelle.

## Demande de matériel
- Photo qui améliorerait le plus le site : la façade du cabinet, rue de Gembloux 136 (paysage, 1800 px de large au moins), pour aider à le trouver.
- Portraits et photos de bureau en plus haute définition si le cabinet en dispose.

## Non fait ici
`pnpm index`, publication.
