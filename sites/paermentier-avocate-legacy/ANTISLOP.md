# ANTISLOP · paermentier-avocate-legacy (avocat v1, 24/12/2026)

## Mesures Impeccable 4.13.20 (`--no-config`, dist/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 0 | 0 | 0 | 0 |
| Après | 0 | 0 | 0 | 0 |

## Changements
- Texte, mentions : « Le responsable du traitement des données transmises au cabinet est le cabinet » devient
  « Le cabinet est responsable du traitement des données qui lui sont transmises » (tournure circulaire).
- Texte, message après envoi du formulaire : chute à deux-points et « pas encore relié » remplacés par
  « Rien n'a été envoyé, car ce formulaire n'envoie pas encore de message. »
- UI, faux contenu, qualité : rien à changer. Aucun eyebrow, capitales espacées, flèche, ombre, boucle ou texte sous 13 px repéré.

## Gardé
- Aplats turquoise et prune (dégradé à arrêts nets), esperluette sur la couture et son entrée unique : signature (DESIGN.md).
- Mise en garde du formulaire : texte imposé par la déontologie § 4.
- Mention « Ce formulaire n'envoie pas encore de message » : formulaire non relié, étiqueté honnêtement.

## Contrôle
- Build OK. Grep déontologie (§ 9) sur dist/ : 0 occurrence.
- Accueil et mentions à 1440 et 390 : aucun débordement, 0 erreur de script, message du formulaire affiché.
- Faits, palette, polices, mise en page : inchangés. Non commité.
