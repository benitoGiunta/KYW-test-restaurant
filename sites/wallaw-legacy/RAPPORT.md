# Wallaw · variante legacy · 2026-12-24

## 1. Approche conservée et site d'origine

| Élément | Origine | Legacy |
|---|---|---|
| Structure | 7 pages HTML statiques | les 7 routes gardées, plus mentions légales et 404 |
| Type | très petit corps | Alegreya et Alegreya Sans auto-hébergées, corps 18 px |
| Hero | en-tête illustré au marteau | texte et photo des associés dans le carré brun du logo |
| Nav | menu latéral | bandeau sous le logo et les lignes directes, popover au téléphone |
| Matières | seulement dans les fiches | index sur l'accueil, rattaché aux fiches |
| Animations | aucune | une seule (les quatre verbes), rien en mouvement réduit |

Dérogations : marteau, ampoule et disclaimer anglais retirés (déontologie § 1, § 7 et § 8).

## 2. Axes traités (AUDIT.md)
Lisibilité, débordement mobile, clichés, page des matières, mise en garde du formulaire, mentions légales et vie privée. Non traités, faute de matière publiée : horaires, montants, photos des locaux.

## 3. sloplint
- Avant : 11 FAIL, 7 REFLEX. Après : 0 FAIL, 0 REFLEX, 5 WARN, 17 WAIVED, 5 NOTE (8 URL, rendu exécuté).
- WARN écartés : gate 77 sur les pages courtes (charte, contact, liens), pages d'origine courtes ; deux WARN `kept`, car le site d'origine n'est pas rendu à nouveau (le contrôle de conservation est donc manuel, voir Dropped).
- Waivers : 23 (carré brun du hero, posture committed), 44c, 59 ; motifs en tête de `src/styles/page.css`.
- Dropped : civilité et adresse du formulaire, marteau, ampoule, disclaimer anglais, liens morts, carte intégrée (lien externe), photo de la toge, albums « Martine ».
- Reworded : « garantissent », « garantie », « meilleur mode » (règles de publicité).
- Build : `dist/wallaw/legacy/` passé, 9 pages.

## 4. Reviews
Hero review et finish review : auto-notation (`self`), pas d'outil Agent. Jury non lancé.
Finish review : 1 correction, titre « Matières préférentielles » des quatre fiches devenu « Matières » (déontologie § 3 : le terme « préférentielle » est réservé à celles de l'annuaire, dont les listes diffèrent).

## QA (phase 3)
- Captures 390 et 1440 des pages hors crawl (charte, contact, honoraires, liens, mentions, plan, 404), puis équipe après correction : aucun débordement, aucune erreur console.
- Aucun texte sous 17 px hors pied KYW (9 pages, 390 et 1440).
- Audit du build (QA-build.md) : 0 FAIL ; 4 WARN (deux phrases répétées qui sont des faits communs ; robots.txt et sitemap absents, noindex par page).
- Contrôle métier : aucune ALERTE ; code de déontologie, aide juridique et racine avocats.be en 200 ; aucune police tierce.
- Liens externes : sénat, Communauté flamande et germanophone répondent 403, wallonie.org et uclouvain.be ne répondent pas depuis le conteneur. Gardés (liens du site d'origine) ; à vérifier dans un navigateur.

## 5. Faits manquants et contrôle déontologique
Aucun placeholder. Absents et non remplacés : horaires, montants, coût du premier rendez-vous, documents à apporter, TVA et assureur RC, e-mail et téléphone de C. Bothy et A. Embrechts.
Grep § 9 sur le `dist` : « spécialis » (1, intitulé du diplôme de K. Steinier, gardé) ; les « 91% », « 15% », « 10% », « 3% » viennent du CSS, du script et de l'URL de la carte, aucun chiffre affiché.

À vérifier avec le cabinet avant envoi :
- lien actuel de C. Bothy et A. Embrechts avec Wallaw (A. Embrechts est la personne de la base KYN) ;
- pourcentage sur l'enjeu, présenté ici seulement en complément d'un honoraire de base.

## 6. Demande de matériel
1. Photo récente des associés ou de l'équipe en haute définition (au moins 1600 px ; l'actuelle fait 436 px) : la plus utile.
2. Façade ou entrée du bâtiment B (1200 x 900), pour la page Localisation.
3. Horaires et, s'ils sont publiables, coût du premier rendez-vous.

## 7. Leçons structurelles
Voir `data/usage/avocats-2/lecons-proposees/wallaw.md`.
