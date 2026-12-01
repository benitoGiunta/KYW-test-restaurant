# RAPPORT QA · toque-chez-vous · legacy (construction-3)

## Corrigé
- **Lien 404 interne** (FAIL audit) : `site.salle` était défini deux fois (URL et tableau des infos de salle), le tableau écrasait l'URL, d'où un href « Capacité,Jusqu'à 40… ». Tableau renommé `salleInfos` (site.ts, Salle.astro). Vérifié : 0 réponse >= 400 sur l'accueil, capture ciblée de #salle correcte, bouton « Découvrir la salle » vers lasallesurdemande.com.
- **Titre de 75 caractères** : raccourci en « Toque & Chez Vous · Chef à domicile et traiteur à Spontin » (< 70).
- **Contraste 404** : axe color-contrast rejoué sur le build (404 et accueil) : 0 violation (le résultat précédent venait du lien cassé / de la barre de dev).

## Non corrigé (décision)
- og:*, canonical, robots.txt : sans objet pour une maquette `noindex`.
- Polices .ttf conservées (poids total ~800 Ko).
- Adresse répétée (contact + pied) : volontaire.
- Lien en ligne 404 « la page d'accueil » (20 px de haut) : non modifié.

## Placeholders / données illustratives
- Rose d'origine du logo introuvable (accent Spore approché).
- Mention « Maquette KYW, certaines données sont illustratives » présente via le pied KYW.
- Liens externes (devis Fillout, PDF, salle, matériel) repris du site d'origine, non testés hors ligne.

## Build
`scripts/build-site.mjs` : exit 0, dist/toque-chez-vous/legacy/ régénéré. Serveur de QA arrêté.
