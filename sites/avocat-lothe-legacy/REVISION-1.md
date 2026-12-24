# Révision 1 · Pierre Lothe (legacy)

Périmètre : F0 (aucun), F1, F2. 7 corrigés, 0 refusé, 0 impossible. F3 non traités.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | « peut prendre en charge ..., selon les conditions de votre contrat » (pages/honoraires.astro) | grep dist |
| F2-1 | corrigé | ligne « TVA : BE 0770.266.706 », source BCE dans donnees.json (mentions.astro, data/site.ts) | grep dist |
| F2-2 | corrigé | phrase placée sous le chapeau, sans « en effet » (aide-juridique.astro) | capture 1440, grep : 0 « en effet » |
| F2-3 | corrigé | description = résumé + « Pierre Lothe, avocat à Namur. » (matieres/[slug].astro) | grep des six meta |
| F2-4 | corrigé | canonical, og:*, twitter:card, JSON-LD LegalService sans téléphone ; géo = centre de la carte du site d'origine (layouts/Base.astro) | ld+json sur tous les index.html |
| F2-5 | corrigé | deux woff2 latin dans public/fonts, @font-face (styles/base.css), police du titre préchargée, liens Google retirés | Playwright : 0 requête externe, 2 polices chargées, 8 pages x 6 largeurs ; grep fonts.g : 0 |
| F2-6 | corrigé | margin-top:auto retiré ; horaires publiés ajoutés sous l'e-mail (page.css, pages/index.astro) | capture 1440 et 390 : adresse à la suite du bouton |

Contrôle : aucun débordement (360 à 1440). sloplint (src + accueil, genre editorial) : 0 FAIL, 1 REFLEX 79 à 1440 (vide sous la colonne gauche, y 558) non retenu : l'index occupe la colonne droite jusqu'au bas de l'écran ; NOTE 58 = index voulu.

À trancher avant publication : téléphone en conflit, tarif de 110 € non daté, sigles SAJ/SPJ à signaler au cabinet.
