# Anti-slop · paermentier-avocate portfolio (24/12/2026)

## Mesures (Impeccable 4.13.20, dist/paermentier-avocate/portfolio/)
- Avant : 0 signalement (slop 0, quality 0, 0 défaut distinct). Après : 0.
- Passe manuelle (grep src/) : ni capitales espacées, ni flèches, ni boucle CSS, ni rebond utilisé, ni ombre décorative.

## Changements (3 textes)
- Accueil : surtitre au-dessus du h1 retiré ; « Avocates à Malonne (Namur) » passe dans le texte de l'affiche.
- Accueil : « Un appel, un rendez-vous » (formule slogan) devient « Rendez-vous par téléphone ».
- Pages matières : « chaque situation est différente, parlez-en en consultation » devient
  « Ceci est une information générale. Pour votre situation, prenez rendez-vous. »
- UI, faux contenu, faits : rien à changer.

## Gardé
- Marques géantes « & » et 01 à 06 (affiches et sommaire) : signature d13 (DESIGN.md), pas une numérotation décorative.
- Lamelles d'entrée et rideau : signature, mouvement réduit respecté.
- Mention et « Réalisé par » à 12 px : pied KYW partagé (packages/), hors périmètre.
- `spring: back.out` dans engine/env.ts (socle) : aucun appel relevé dans src/motion/.

## Contrôle
- Build OK ; accueil et matière « Droit pénal » à 1440 et 390 : aucun débordement, 0 erreur console.
- Grep déontologie § 9 : seuls des encodages d'URL (« %20 ») sur la page contact ; noindex et mention KYW présents.
