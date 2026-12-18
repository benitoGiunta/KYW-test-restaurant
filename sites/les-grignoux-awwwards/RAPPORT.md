# RAPPORT : les-grignoux, variante awwwards (phase 3, QA)

Auto-notation : aucun critique neuf (pas d'outil Agent). Self-score, non indépendant : pas de carte jury produite ; QA sur preuves mesurées (report.json, audit.txt).

## Corrigé en phase 3 (preuve par capture ciblée de l'accueil, 18/12/2026)
- axe `label-content-name-mismatch` (marque de l'en-tête) : aria-label recontient le texte visible (« Sauvenière Les Grignoux, accueil »). Accueil : 0 violation axe.
- `idleMotion` false : dérive de la tache du hero amplifiée (32 % / 16 %, plus rapide, opacité 0,42). Mesuré : `idleMotion` true.
- `noHoverChange` sur la marque de l'en-tête : soulignement accent au survol et au focus.
- Audit : phrases répétées sur `/reservation/` (note d'horaires dans le pied et dans la page) : le pied n'affiche plus que la première phrase. Meta description de `/a-propos/` ramenée sous 160 caractères.
- 404 : les violations axe (contraste du pied) et la cible de 20 px venaient de la 404 brute de serve.mjs ; la vraie `404.html` mesurée à 390 : 0 violation, 0 cible petite.

## Mesures finales
- audit.mjs : 0 FAIL ; 1 WARN « no sitemap » (faux positif sous base : `sitemap-index.xml` présent dans dist). 0 erreur console, 0 requête en échec, pas de débordement, réduit : 0 texte caché, aucun mouvement.
- LCP mobile ~0,9 s (texte), CLS 0, pas de loader, scroll 60 fps (GPU logiciel), JS 61 Ko gz, page la plus lourde 233 Ko.
- `skipLinkFirst: false` : faux positif connu (premier arrêt réel : « Aller au contenu »).

## Reste / limites
- Pas de passe jury indépendante : scores non établis.
- Hero bureau : vide à droite du titre, à juger.
- Pied KYW : nom « Réalisé par » et lien du paquet non retouchés.

## Placeholders et fictif
- Aucun contenu fictif : carte générée depuis donnees.json (aucun `placeholder: true`). Aucun avis, note, distinction.
- Photos : une seule photo du restaurant (hero) réutilisée dans « Au comptoir » ; aucune photo de plat. Donnée à vérifier : le dossier mêle « Les Grignoux » (cinémas, Liège) et la brasserie Sauvenière ; horaires annoncés du 1er avril au 31 décembre, laissés tels quels.
