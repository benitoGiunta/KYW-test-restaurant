# ETAT (phase 3 sur 3, terminé, 25/12/2026)

## Fait (phase 1)
- Gabarit d07 copié et adapté (DESIGN.md), contenu dans `src/data/site.ts` (faits de data/avocats/huet-duvivier/). 12 pages + 404.

## Fait (phase 2)
- Motion et signature : roue bouclée (entrée, glisser, clavier), panneau qui arrive dans le sens du cran, repère qui cliquette, arc à crans sur les bandeaux des pages intérieures (bureau), blocs sous le premier écran en opacité seule, rideau aux couleurs du cabinet.
- Navigation : ancre `/avocats/#id` rejouée après la transition, position gardée au retour arrière (`engine/astro.ts`).
- États : formulaire (invalide, survol, message après préparation avec repli téléphone et e-mail), bouton désactivé, sélection en mouvement réduit.
- Mobile et écrans bas : nav à 4 entrées (« Situations » masquée, la marque ramène à l'accueil), en-tête et barre non collants sous 500 px de haut, titre compact sous 760 px.
- `public/og.jpg` refait aux polices du site.
- Contrôles : build OK ; largeurs 320 à 1440 sans débordement ; Tab et Maj+Tab (390, 900, 1440) sans focus masqué ; audit 0 FAIL (WARN : phrases répétées des panneaux, robots/sitemap à la racine) ; contrôle métier : 1 ALERTE « préférentiel » justifiée (fiche annuaire de Me Duvivier) ; « expert » = « expertises ». axe : la seule règle relevée (`region` sur le bandeau de coordonnées) a été corrigée par un `<aside>` après la mesure, non remesurée.

## Fait (phase 3)
- QA des 12 pages et de la 404, trois corrections (portrait recadré, alignement des colonnes de texte, boutons soulignés), RAPPORT.md, build et contrôle métier relancés.

## Reste
- Rien pour la construction ; points ouverts dans RAPPORT.md (revue).

## Décisions et hypothèses
- « Matières » partout ; « préférentielles » seulement dans la fiche de Me Duvivier avec les libellés de l'annuaire.
- Responsabilité médicale attribuée aux deux avocates (méta description du site) : a_verifier.
- Barreau : libellé annuaire « Barreau de Namur-Dinant » ; « Barreau de Namur » reste dans les faits datés du site.
- Aide juridique : annuaire (les deux). Comptes bancaires, avis Google, citation, rue des Campagnes : non repris.
- Permanence téléphonique non publiée comme horaire d'ouverture (JSON-LD).
- `data/avocats/UTILISATION-gabarits.md` : ligne ajoutée, non commitée (fichier partagé).
