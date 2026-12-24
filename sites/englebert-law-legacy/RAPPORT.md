# Englebert · variante legacy · 2026-12-24

## 1. Approche conservée vs site d'origine
| Type | Origine | Legacy |
|---|---|---|
| Structure | multi-pages | multi-pages conservées, plus une page Honoraires (conditions générales publiées) |
| Hero | slider plein écran, Index sur photo | Index sur photo, image fixe (carte orange) ; slider retiré (gate 18) |
| Nav | menu plein écran caché | liens visibles, téléphone ; menu Popover sous 76rem |
| Matières | colonnes, éclipsées par les causes | rangs en tête |
| Avocat | cabinet | fiche unique sur /le-cabinet/ |
| Animations | Swiper, OGL | entrée de la carte, un reveal, reduced motion respecté |

## 2. Axes (AUDIT.md)
Typographie et contraste (sloplint), matières en tête (accueil), dossiers nommés retirés, carrousel remplacé, menu visible : faits. Aucun axe laissé.

## 3. Sloplint
Avant : 37 FAIL, 26 REFLEX, 13 WARN. Après : 0 FAIL, 0 REFLEX (13 routes, puis pages légales après correction, `.logs/eng-sloplint*.log`). Waivers : 44c, 49b, 59, 77 (motifs en tête de `page.css`). WARN restants : 77 (pages courtes) et « kept » non comparable (l'enregistrement avant porte sur d'autres URL : comparaison liens/champs non faite automatiquement ; `.hallmark/compare.html` non produit). Retraits et reformulations consignés en tête de `page.css`. Render : .hallmark/shots. Build : 14 pages, passe.

## 4. Reviews
Hero review : self, 3/3 résolus. Finish review : self (pas d'outil Agent), 2/2 (intertitres juridiques trop grands ; motifs « dropped » trop courts). L'ancien site avait une image plus immersive au premier écran. Jury non lancé. preflight.json non produit.

## QA
- Captures : accueil (agent captures), puis les 13 autres pages à 1440 et 390 : aucun débordement horizontal, aucune image cassée.
- Signalement axe de la 404 dans QA-build.md : la sonde ne visait pas 404.html (leçon connue) ; la vraie `404.html` est correcte à l'œil, axe non relancé.
- « Lien d'évitement en premier : non » : faux positif (lien français « Aller au contenu »).
- WARN audit : polices TTF (pas de woff2), non corrigé, pages sous 400 Ko.
- noindex et pied KYW présents sur les 14 pages.

## 5. Faits manquants, sections retirées, déontologie
Placeholders : aucun. Pas d'horaires ni de formulaire (non publiés). Retirés : « Mes causes », « À la Une », honoraire de résultat, intérêts de retard, concert sponsorisé, « plus de 20 ans ». Élodie De Backer et Audrey Adam absentes (lien au cabinet non prouvé) : à vérifier avant démarchage. Charte RGPD liée depuis la page vie privée. À signaler au cabinet : les URL article par article des publications ne sont pas dans la source, Doctrine, Opinions et Actualité renvoient au site actuel.
Grep § 9 sur dist : seules les occurrences « spécialisation / spécialisé » (titre reconnu par l'Ordre selon le CV publié par le cabinet, conservées ; non recoupées avec l'annuaire, à vérifier).

## 6. Demande de matériel
Photo du cabinet ou de Me Englebert en grand format (au moins 1800 px) : le portrait actuel (600 px) ne peut pas être agrandi. C'est la photo qui améliorerait le plus le site. Aussi : URL de la politique RGPD.

## 7. Leçons structurelles
Voir data/usage/avocats-1/lecons-proposees/englebert-law.md.
