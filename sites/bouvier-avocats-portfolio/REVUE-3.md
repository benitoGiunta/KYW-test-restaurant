# Revue portfolio · Cabinet d'avocats Bouvier · passe 3

Verdict : **PUBLIABLE** (F0 : 0 · F1 : 0 · F2 : 0 · F3 : 9)

Lecture en une ligne de l'idée du site : on fait tourner une roue de questions et de situations, et la fiche en face dit qui s'en occupe et comment appeler.

## Scores /10
- Design 8 : la roue reste entière de 801x700 à 1920x1080, voisines lisibles des deux côtés ; les phrases longues y sont abrégées par « … ».
- Usabilité 8,5 : clic, clavier, glisser et boutons changent la fiche ; 57 liens internes, 0 mort.
- Créativité 7,5 : la roue bouclée se lit de nouveau comme une roue (2 ou 3 voisines de chaque côté).
- Contenu 8,5 : 38 crans sur 38 retrouvés mot pour mot dans la source, texte des 9 pages identique à la passe 2.
- Technique 9 : axe 0 violation sur 9 pages à 390 et 1440, 0 erreur, 0 débordement à 320, 390 et 1440, aucun texte sous 17 px.

## Corrections annoncées par REVISION-2

| Finding passe 2 | État | Preuve (mesure maison, 38 positions) |
|---|---|---|
| F1-1 voisines coupées ou dans le fondu | corrigé | 0 caractère hors roue ou dans le fondu à 801x700, 1024x700, 1100x800, 1280x720, 1366x768, 1440x900, 1920x1080 ; 0 chevauchement ; voisines à 17,2 px au moins, phrase choisie à 20 px au moins. Hors liste annoncée, à 1024x600 : un seul cran (position 33) mord de 2 px sur le fondu |
| F2-1 roue réduite à trois phrases | corrigé | au moins 2 voisines de chaque côté (5 à 7 phrases) ; 3 de chaque côté dès 1366x768 |

Régressions cherchées, aucune : clic réel sur les voisines (32 sur 32 à 801, 1024, 1280, 1440), flèches, Début et Fin avec focus visible, glisser à la souris, bascule 390, 800, 801, 1440 et 1280 px, mouvement réduit, sans JavaScript.

## Contrôle métier (`QA-revue3.md`), chaque ALERTE jugée
- « préférentiel » (3) : **justifié**, matières préférentielles de l'annuaire (rapprochement fait en passes 1 et 2, texte inchangé).
- « spécialisation » (§ 9) : intitulés de diplômes. « 40% » et « 5000% » : adresse encodée d'un lien.
- Liens avocats.be 200, code de déontologie lié sur les 9 pages, 0 police tierce, protection des données présente, pied KYW à 17 px, aucun montant, aucune valeur fictive de formulaire.
- Mentions : les six avocats, barreau seulement quand il est prouvé (Lise Roiseux sans barreau), BCE, adresse, téléphone, e-mail.

## Findings

Aucun F0, F1 ni F2.

### F3
- F3-1 Sans JavaScript au bureau : colonne droite vide au premier écran (`1280`).
- F3-2 Mouvement réduit au bureau : la liste défile dans un cadre sans indice de défilement.
- F3-3 Le compteur `aria-live` n'annonce qu'un nombre (`Roue.astro:32`).
- F3-4 404 : un titre et deux boutons, aucune phrase (« Cette adresse ne mène à aucune page. »).
- F3-5 `/avocats/` : matières répétées dans la même carte (« Droit fiscal » et « Droit commercial » de Thibault, « Droit pénal » de Geoffroy, « Droit social » de Henri).
- F3-6 `/mentions/` : « l’Ordre de leur barreau », nommer l'Ordre (déontologie § 7).
- F3-7 Accueil : « Un conseil juridique constructif ne peut être donné… » deux fois (fiche « J'ai besoin d'un conseil » et étape 2).
- F3-8 À 801 px, le compteur « 38 / 38 » passe seul à la ligne sous les boutons.
- F3-9 Voisines abrégées par « … » (`base.css:98`) : 25 phrases sur 38 à 801x700, 15 à 1024x700, 6 à 1280x720, 4 à 1440x900. La phrase entière s'affiche dès qu'on la choisit.

## Ce qui est bien (à ne pas casser)
1. La géométrie de la roue : lignes peu inclinées, aucune coupée par le bord.
2. Rigueur des faits : libellés de matières par fiche, barreau seulement quand il est prouvé, aucun montant.
3. Formulaire avec mise en garde, rien ne part vers le serveur.

## Hypothèses et limites
- Pages autres que la roue : texte HTML identique à la passe 2 (comparaison des 9 pages avant et après la révision) ; l'annuaire n'a pas été relu à cette passe.
- `dist/` commité et inchangé ; captures de `QA-revue3.md` et mesures maison. LCP et CLS repris du QA (1,1 s en mobile, 0,001).
