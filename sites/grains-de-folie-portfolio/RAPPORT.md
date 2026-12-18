# RAPPORT : grains-de-folie / portfolio (QA, phase 3, 18/12/2026)

## Gabarit
Collage (voir DESIGN.md). Traiteur événementiel : pas de carte, pas de réservation ; page « Un devis » à formulaire de démonstration.

## Placeholders (aucun élément marqué `placeholder: true` dans les données)
Éléments non prouvés, signalés « à confirmer » ou « illustratif » à l'écran :
- Adresse : siège BCE Namur affiché ; site de Ciney « à confirmer ».
- Second numéro de téléphone (fiche entreprise) : affiché « à confirmer » sur /devis/.
- Formulaire de devis : démonstration, n'envoie rien.
- Prix : tous « sur devis » (`null`).
- Équipe : fiches sans portrait (« photo à venir ») ; noms et fonctions du site actuel.
- Photos de salles : non attribuées à une salle précise (note affichée) ; photo du « Cocon d'Hiver » = ambiance de table (note affichée).
- Références clients : noms lus sur les logos du site actuel (mention affichée).
- Pas d'avis, pas de réseaux sociaux, pas d'horaires (`null`, rien rendu).

## QA (captures de l'agent « captures » : home, /formules/, 404 ; audit 6 pages)
- Console 0 erreur, 0 requête en échec, CLS 0, aucun débordement horizontal, 0 FAIL audit.
- LCP desktop < 100 ms ; mobile 1016 ms (hero, loader ~2 s). Page la plus lourde : /salles/ ~747 Ko.
- Corrigé : contraste du texte `.muted` du pied de page (#4a4a46 sur #0b0b0b, 2,21:1) -> couleur écrue (`.footer .muted`, ~15:1) ; `label-content-name-mismatch` du logo (aria-label remplacé par un texte `sr-only` « Grains de Folie, accueil »). Vérifié par capture et lecture du style calculé sur /formules/ après rebuild.
- Non corrigé, hors périmètre : 404 des captures = réponse brute de `serve.mjs` (contraste du pied KYW `packages/kyw-footer`, paquet commun ; cible tactile du lien « la page d'accueil » appartient à cette 404 serveur). La vraie `404.html` est construite.
- Faux positifs (leçons communes) : `skipLinkFirst`, `stuck` sur le formulaire, WARN robots/sitemap.
- « A vérifier » contraste (3 sur home) : non tranchés, à contrôler à la revue (orange + encre, rose).

## Points ouverts
- Activité (traiteur sans offre publique) à arbitrer par l'orchestrateur ; `gabarits/UTILISATION.md` à compléter par la session mère.
- LCP mobile du hero (parallaxe `scale`) et loader non optimisés plus.
