# Révision 1 · Avocats Evrard, portfolio (révision ciblée F0, F1, F2)

| Finding | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F0-1 | corrigé | Condition « Lorsqu’un véhicule automoteur est impliqué » (data/site.ts) | grep dist : phrase conditionnée présente |
| F0-2 | corrigé | Phrase sur les démarches couvertes supprimée (honoraires.astro) | grep dist : 0 |
| F0-3 | corrigé | Consigne avant rendez-vous supprimée (honoraires.astro) | grep dist : 0 |
| F0-4 | corrigé | 9 messages et situations en intitulés neutres (data/site.ts), H1/description victimes, H2 accueil « Victimes », lien assureur (victimes.astro, index.astro) | grep dist des anciennes questions : 0 ; capture panneau 390 |
| F1-1 | corrigé | Attributions et notes de maquette retirées, ligne Images supprimée (site.ts, honoraires, matieres, mentions) | grep dist : 0 |
| F1-2 | corrigé | Ligne métier et deux adresses sous le panneau (Panneau.astro) | visible au premier écran : y 590-619 sur 900, 316-367 sur 844, 438-465 sur 768 |
| F2-1 | corrigé | Liens isolés et liens du pied KYW à 44 px (base.css) | 0 a/summary/button < 44 px à 390 et 360 sur 11 pages |
| F2-2 | corrigé | Mise en garde, aide, pied, navigation à `--t-body` (base.css, Panneau.astro) | 17 px à 390 ; en-tête 72 px à 1440, inchangé en mobile (66 px) |
| F2-3 | corrigé | Mention KYW en #5f6b70 par surcharge locale (base.css) | couleur calculée rgb(95,107,112) ; axe non relancé |
| F2-4 | corrigé | « Accueil » (Header.astro) | capture 1440 |

Mesures : 11 pages à 1440, 1024, 390, 360 : 0 débordement horizontal, 0 titre hors écran. Build OK (18 pages). F3 non traités (hors consigne). og.jpg contrôlé : logo seul, aucune question.

Hypothèses : slugs d’URL `/message/…` inchangés ; les `situation` reformulées en phrases nominales sans fait ajouté.
