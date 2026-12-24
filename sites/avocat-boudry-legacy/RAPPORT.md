# Jean BOUDRY Avocats · variante legacy · 2026-12-23

## 1. Approche conservée
| | Origine | Legacy |
|---|---|---|
| Type | multipage | multipage, mêmes routes |
| Hero | texte sous bannière tournante | titre, rendez-vous, registre des matières |
| Nav | barre horizontale | bandeau sombre et barre de liens, popover sous 60rem |
| Matières | vignettes génériques | registre filtrable et 4 fiches |
| Animations | bannière tournante | aucune (thème Ink) |

## 2. Axes d'AUDIT.md
Langue, titres, contrastes, états : faits (sloplint 0 FAIL). Téléphone et adresse au premier écran : faits. Mobile : fait (375 et 320). Système typographique, registre, retrait des clichés : faits.

## 3. Sloplint
- Avant : 421 FAIL, 231 REFLEX. Après : 0 FAIL, 0 REFLEX, render tourné sur 9 routes.
- Waivers : 22 (noir Ink), 44c et 79 (en-têtes de pages de texte), 59 (pied KYW), 78 (intitulés de registre).
- WARN écartés : 49 (bouton .btn en nowrap), 77 x3 (pages légales courtes), kept x2 (l'avant est lu depuis des HTML sauvegardés, non re-rendus : comparaison des liens et champs non rejouée à cette passe).
- Dropped et reworded : voir l'en-tête de `src/styles/page.css`.
- Build : `scripts/build-site.mjs` passe, 12 pages.

## 4. QA et reviews
- QA-build.md : 0 erreur console, 0 requête en échec, CLS max 0,054, LCP mobile max 676 ms, aucun débordement.
- La violation axe `color-contrast` relevée sur la 404 vient de la sonde du serveur (page racine `dist/404.html`), pas du site ; non touchée.
- Les WARN « ttf » de l'audit venaient de Google Fonts. Épilogue est maintenant auto-hébergée en woff2 (aucune requête tierce ; page vie privée mise à jour). Audit non rejoué.
- Corrections de cette passe : polices auto-hébergées, h2 à `--text-section`, e-mail et lien APD sans repli.
- Finish review : auto-notation `self` (pas d'outil de sous-agent). Jury non lancé.

## 5. Faits absents et contrôle déontologique
Aucun placeholder. Absents et non affichés : photos, horaires précis, langues parlées.
Grep du § 9 sur dist : « garantie décennale » et « garantie locative » (matières, légitimes) ; « réussite » dans l'honoraire complémentaire qui s'ajoute à l'honoraire de base (art. 2 du cabinet, pas un pacte de quota litis). noindex, pied KYW et mention sur toutes les pages ; aucun tiret cadratin.

À signaler au cabinet :
- Barème : le cumul maximal publié (4.050 € à 30.000 €, 36.450 € à 300.000 €) omet les 600 € de la première tranche ; colonnes « Cumul » non reprises.
- Article 13 des conditions générales : le client « renonce au bénéfice de l'aide juridique ». Reproduit tel que publié ; à faire vérifier par le cabinet.

## 6. Matériel à demander
Portrait de Me Boudry (vertical, 1200 x 1500 px minimum) : c'est la photo qui améliorerait le plus la page. Ensuite : façade ou salle d'entretien du cabinet à Bouge.

## 7. Leçon structurelle
Voir `data/usage/avocats-1/lecons-proposees/avocat-boudry.md`.
