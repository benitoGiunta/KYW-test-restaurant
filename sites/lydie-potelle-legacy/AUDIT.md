# Audit Hallmark · Lydie Potelle · 2026-12-25

Source : https://lydiepotelle.be (HTML sauvegardé et rendu par `--url`). Genre inféré : editorial (cabinet, texte et portraits).

## Lecture
- Pour quoi : faire connaître quatre matières à Namur et obtenir un appel ou une demande de rendez-vous.
- Reste : les vraies photos de l'avocate à Namur, le monogramme, le vert d'eau, les quatre pages de matières.
- Généré : libellés en capitales espacées (67), accent dans un titre (38iii), sections minces (77, 59), mots de titre à 36 px (78).
- Cassé : contraste (40), texte au bord au téléphone (72), BCE périmé, formulaire sans mise en garde, 988 mots sur l'accueil (58).

## Structure d'origine
Accueil (hero photo plein écran voilé, présentation, 4 domaines, FAQ, blog, formulaire), À propos, Domaines et 4 pages, FAQs, Blog, Contact, Mentions. Nav transparente et onglet latéral « Prendre RDV ». Animations GSAP au défilement. Relevé : 45 liens, 16 champs, 1 script (`.hallmark/before.json`).

## Findings (`.hallmark/before.txt` : 310 FAIL, 96 REFLEX, 52 WARN, CSS WordPress compris)
- Floor : 67, 40, 58.
- Reflex : 7b, 24b, 38iii, 59, 72, 77, 78.
- Finish : F1, F3, F15, F19, F21, F22.

## Axes, par coût
Faible : contraste, mise en garde, mentions à jour. Moyen : système typographique, registre des matières. Full seulement : composition du hero et des pages matières.
