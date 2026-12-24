Anti-slop : avant 0/0 → après 0/0 (Impeccable 4.13.20)

# Correction 1 · avocat-boudry legacy (24/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | brouillon | corrige | Vie privée : « Cette maquette n'en dépose aucun » et la phrase contradictoire sur les cookies remplacées par « Ce site ne dépose aucun cookie. » ; « Le formulaire de cette maquette » devient « Le formulaire de contact ». | data/review/avocat-boudry/captures/legacy-apres.webp |
| P2 | brouillon | corrige | Contact : « pas encore relié » retiré du message d'envoi et du noscript. | même capture (message visible après envoi, 1440 et 390) |

## À vérifier avec le cabinet (`a_verifier`, valeurs gardées car publiées)
- Cookies : l'ancien site annonce des cookies fonctionnels et de statistique ; la maquette n'en pose aucun, à réécrire si le site définitif en pose.
- Conditions, « Aide juridique » : renonciation du client à l'aide juridique et à l'assistance judiciaire (article 13 des conditions générales).

## Contrôles
- Build passé. Aucun jeton Mapbox (`pk.*`) dans `sites/avocat-boudry-legacy/` ni `dist/avocat-boudry/legacy/`.
- Scan brouillon : 7 signalements avant et après, faux positifs (texte juridique publié : « provisoires », « par exemple », « garantie », « expertise », « à titre d'exemple »…).
- Grep déontologie § 9 : « 7 ans » (conservation), « garantie » (locative, décennale), « expert » (frais), « gagne » (répétibilité), « réussite » (honoraire complémentaire) : sens juridiques.
