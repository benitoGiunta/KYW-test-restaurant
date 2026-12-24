# État : terra-law portfolio (phase 3 sur 3, 24/12/2026)

## Fait
- Phase 1 : gabarit d07 copié et adapté (DESIGN.md), 27 pages + 404. Données dans `src/data/cabinet.json` (à éditer à
  la main) et `src/data/site.ts`.
- Signature : raccourcis par famille au-dessus de la roue (saut avec rotation, repère d'avancée), `?sujet=<slug>`
  (retour à la roue), « Voir la matière » désigne le sujet choisi sur la page matière.
- Mouvement : vignettes révélées à l'accueil, titre et arc cranté des en-têtes intérieurs, survols des cartes et
  portraits (carte entière cliquable à l'accueil), rien en boucle.
- Mobile : menu en popover (17 px, 44 px), barre basse « Appeler » (`contact/#numeros`) et « Écrire » (`#ecrire`),
  raccourcis de famille courts et colorés.
- Ancres : défilement géré dans `Base.astro` (même page et après transition). Formulaire : états et message après
  préparation. Mouvement réduit : liste des sujets avec sujet choisi souligné, cibles de 44 px.
- og.jpg recomposée (nom, ville, matières), CSS mort du gabarit retiré.
- Vérifié : build vert, contrôle métier sans alerte, 0 erreur console, pas de débordement à 320, 390, 1024, 1280,
  1440 ; raccourcis, menu, ancres, sommaire, formulaire (avec « Zoé & fils ») et sans JS testés par Playwright.

## Phase 3 (QA) : terminée
- Voir RAPPORT.md. Rien à reprendre ; points ouverts de données dans RAPPORT.md.

## Pièges
- Une règle auteur `.nav { display: flex }` écrase le masquage UA d'un popover fermé : garder
  `.nav[popover]:not(:popover-open) { display: none }` sous 800 px.
- Centrer une carte de la roue mobile par `offsetLeft`, pas par `getBoundingClientRect` (cartes inclinées).
- Le `ClientRouter` ne défile pas vers les ancres : le gestionnaire de `Base.astro` s'en charge.

## Décisions et hypothèses
- Barreau « Namur-Dinant » (annuaire) ; « spécialisés » non repris.
- Aide juridique affichée sur les six fiches que l'annuaire désigne, pas au nom du cabinet.
- Circulation routière, droit social et droit des étrangers : sur la fiche de Loïc Anciaux de Faveaux seulement.
- Lucas Conroux : ni téléphone ni e-mail (non publiés par le cabinet).
- Pas de téléphone ni d'e-mail général : le formulaire prépare un e-mail à l'avocat choisi ; les numéros des trois
  associés figurent au premier écran.
- Intitulés de sujets légèrement complétés pour se lire hors de leur liste (« Voiries communales : ... »).
- `data/avocats/UTILISATION-gabarits.md` : ligne ajoutée, non commitée (fichier partagé).
- Contrôle § 9 : seules occurrences « expert » = sujet « Construction : expertise » publié par le cabinet (les « % »
  sont l'encodage de l'adresse dans le lien de carte).
