# Anti-slop · wallaw-legacy (avocat-v2, 24/12/2026)

## Mesures Impeccable 4.13.20 (dist/wallaw/legacy/, --no-config)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 10 | 0 | 10 | 2 |
| Après | 0 | 0 | 0 | 0 |

## Changements
- Texte : titre, title, og:alt « au cœur de Namur » devient « au centre de Namur » (formule creuse ; la source dit aussi « centre-ville », site-actuel/textes). `og.jpg` recapturé.
- Texte : « Et, pour chacune, les avocats… » devient « Pour chaque matière, les avocats qui la pratiquent. ».
- Qualité : le survol du bouton plein ne s'applique plus à un bouton désactivé (formulaire sans script : texte gris sur brun) ; le bouton « Fermer » du menu garde son texte clair au survol.
- UI, faux contenu : rien à retirer (ni eyebrow, ni flèche, ni capitales espacées, ni section d'avis ou chiffre).

## Gardés
- Carré du logo, quatre verbes, esperluette du pied : signatures (DESIGN.md).
- « Une étude à taille humaine », « approche pluridisciplinaire et approfondie », charte : mots du cabinet, voix conservée.
- « garantissent », « grande distinction » (grep § 9) : charte citée et diplôme, aucune promesse.

## Contrôles
- Boucles (ticker, repeat -1, wrap, setInterval, infinite, rAF) : aucune ; un seul reveal, joué une fois.
- Aucune question à une personne en difficulté (seule question : mode de rappel du formulaire).
- Contrôle métier : 0 ALERTE. Débordement : 0 à 320, 390, 1440 (accueil, contact). Captures accueil et contact 1440/390 relues.
