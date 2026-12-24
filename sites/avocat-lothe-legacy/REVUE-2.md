# Revue legacy · Pierre Lothe, avocat · passe 2

Verdict : **PUBLIABLE** (F0 : 0, F1 : 0, F2 : 0, F3 : 7). Publication à faire précéder des points « À trancher ».

Lecture en une ligne de l'idée du site : la carte de visite sobre d'un avocat généraliste namurois, où l'index des six matières est le héros et mène à ses textes à la première personne.

## Scores /10
- Design 7,5 : adresse, e-mail et horaires suivent le bouton ; le vide de la colonne gauche passe sous le contenu (1440 : y 558 au pli).
- Usabilité 8 : matières au premier écran, menu et formulaire vérifiés ; toujours pas de téléphone.
- Créativité 6 : composition typographique juste mais calme.
- Contenu 8 : texte sourcé, aucune invention ni affirmation trop ferme trouvée.
- Technique 9 : 0 erreur console, 0 requête en échec ou externe, 18 liens sans lien mort, 0 débordement (320 à 1920), LCP mobile 708 ms, CLS <= 0,009.

## Corrections de REVISION-1 vérifiées (7 sur 7)
| id | état | preuve (dist) |
|---|---|---|
| F1-1 | fait | honoraires : « peut prendre en charge ..., selon les conditions de votre contrat » |
| F2-1 | fait | mentions : ligne « TVA BE 0770.266.706 » |
| F2-2 | fait | aide juridique : phrase sous le chapeau, avant « Deux niveaux », sans « en effet » |
| F2-3 | fait | six descriptions « résumé + Pierre Lothe, avocat à Namur. » |
| F2-4 | fait | canonical, og:*, twitter:card, JSON-LD LegalService sur les 14 pages ; sans téléphone ; og:image en 200 (voir F3-7) |
| F2-5 | fait | 0 requête externe sur 14 pages x 6 largeurs, 0 `fonts.g` dans dist, police du titre préchargée |
| F2-6 | fait | héros : bouton puis adresse à 24 px (390, 1024, 1440) |

## Contrôles
- Grep déontologie (§ 9) : « expertises » (mot du cabinet) et des « 6% » dans l'encodage de l'URL de carte. Aucun avis, chiffre de résultat, « spécialiste », comparaison, promesse ni cas client.
- Formulaire : mise en garde avant le bouton, `mailto:`, `data-endpoint=""`, 4 champs signalés à vide, « Rien n'a été envoyé par ce site » après remplissage.
- Mention maquette, logo KYW, `noindex`, un `h1` sur les 14 pages ; lien d'évitement au premier Tab (390, 1440) ; menu ouvert puis fermé par Échap.
- axe (14 pages, 390 et 1440) : 0 sérieuse ou critique, 1 modérée (F3-1).
- sloplint (src + 5 URL servies, editorial) : 0 FAIL, 1 REFLEX 79 (vide sous la colonne gauche, voulu : l'index porte la hauteur).
- Captures : planches `QA-revue2.md` (accueil, à propos) et captures ciblées des 14 pages à 390 et 1440.

## Findings (F3, aucun ne bloque)
- **F3-1 · a11y** (reste de passe 1) · `src/layouts/Base.astro`, `footer.close` + pied KYW : `landmark-no-duplicate-contentinfo` sur les 14 pages. Faire de `.close` une `section`.
- **F3-2 · liens** (reste) · aide juridique et mentions : « avocats.be » mène à l'accueil, pas au code de déontologie ; le BAJ de Namur est nommé sans lien. N'ajouter que des URL vérifiées.
- **F3-3 · parcours** (reste) · `/aide-juridique/` et `/honoraires/` : pas de « Prendre contact » dans le corps (seulement en clôture).
- **F3-4 · répétition** (reste) · `/a-propos/` : la liste des trois matières préférentielles figure dans la biographie et dans « Philosophie ».
- **F3-5 · typographie** (reste) · accueil 1440 : « Besoin d'assistance ? Je / suis prêt à vous aider. » ; lier « Je suis » par une espace insécable.
- **F3-6 · image** (reste) · portrait en 255 x 236 px. L'autre fichier du dossier (04, en robe) est à éviter : tiers visible, droits non établis. Demander un original au cabinet.
- **F3-7 · SEO** (nouveau, issu de F2-4) · `src/layouts/Base.astro:35` et `:41` : la page 404 déclare canonical et `og:url` `.../legacy/404/`, adresse qui répond 404. Ne pas poser ces deux balises sur la 404.

## À trancher avant publication (cabinet, pas le réviseur)
- Téléphone en conflit (0472/43.63.43 sur le site, 0472 43 16 06 à la BCE) : aucun numéro affiché.
- Tarif de 110 € publié sans date.
- « Les pièces à réunir » : liste reprise de la page d'aide juridique du site d'origine, dont les seuils datent de 2017 ; à faire confirmer.
- SAJ et SPJ : sigles développés correctement ici, à signaler au cabinet (son site écrit « aide judiciaire » et « protection judiciaire »).

## Faux positifs de `QA-revue2.md`
- La « 404 » (contraste 4,36, lien de 128 x 20 px) est la 404 racine du dépôt ; `404.html` du site passe axe.
- Phrases répétées : deux mandats distincts (2016-2020 et 2021-2025) et titre de la matière repris dans la liste latérale.
- WARN robots.txt et sitemap : maquette en `noindex` sous un chemin de base ; `sitemap-index.xml` est bien présent.

## Ce qui est bien (à ne pas casser)
1. L'index des six matières au premier écran, avec un résumé concret par ligne.
2. Les textes à la première personne du cabinet, nettoyés.
3. Le formulaire honnête : mise en garde, e-mail préparé, « Rien n'a été envoyé par ce site ».
