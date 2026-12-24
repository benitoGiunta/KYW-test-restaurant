# Revue awwwards · Julien Buy, avocat fiscaliste · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 2 F2, 3 F3)

Lecture en une ligne de l'idée du site : le cabinet fiscal se lit comme un registre, une règle jaune surligne la ligne en cours.

Base : `QA-revue2.md` et ses planches (build exit 0, `dist/` de 07:39, aucun `src/` ni `public/` plus récent). Contrôles ciblés sur les 7 pages (dont le vrai `404.html`) à 1440, 768, 390, 360 et 320 px : axe complet, console, requêtes, débordement, liens, ancres par clic et au clavier, mouvement réduit, sans JS. Texte des 7 pages confronté à `donnees.json` et `site-actuel/textes/`.

## Corrections de REVISION-1 (12 sur 12 vérifiées)

| id | état | preuve |
|---|---|---|
| F0-1 tarif isolé | corrigé | accueil, rendez-vous et honoraires : 125 € suivi de « TVA de 21 % en sus. Les frais et débours sont comptés séparément. » ; bloc géant absent |
| F1-1 ancres | corrigé | 3 entrées cliquées à 1440, 390, 360, 320 : hash posé, cible à top = 0 ; idem Entrée au clavier, mouvement réduit, sans JS |
| F1-2 adresse au premier écran | corrigé | bas de l'adresse : 643 px sur 844, 624 sur 800 |
| F1-3 h1 rogné à 320 px | corrigé | scrollWidth 320 sur les 7 pages, aucun nœud texte hors fenêtre |
| F1-4 liens invisibles | corrigé | `underline` calculé sur mentions et rendez-vous |
| F2-1 citation | corrigé | coupes « […] » dans `dist/index.html` |
| F2-2 petits textes | corrigé | à 1440 et 390, rien sous 16 px hors pied KYW |
| F2-3 redites | corrigé | une occurrence par page ; master retiré de la liste ; chapeau supprimé |
| F2-4 deux `contentinfo` | corrigé | un seul `footer` de premier niveau, axe 0 violation sur 35 cas |
| F2-5 photo d'entretien | corrigé | remplacée par la photo au téléphone |
| F2-6 « Cette maquette » | corrigé | « Ce site n'envoie… » |
| F2-7 concept au premier écran | corrigé | 1440 × 900 : première ligne surlignée de 778 à 848 px |

## Scores /10
- Design : 7,5. Palette sapin et jaune sans cliché ; la première ligne du registre entre maintenant dans le premier écran bureau.
- Usabilité : 8. Ancres, téléphone et adresse immédiats, aucune cible sous 44 px à 390 et 320 ; le retour arrière perd la position.
- Créativité : 6. La règle de lecture et le volet surligneur tiennent l'idée, discrètement.
- Contenu : 8. Faits conformes, aucune invention ; une condition omise sur la convention d'honoraires.
- Technique : 9. 0 erreur console, 0 violation axe, 25 liens sans lien interne mort, CLS 0, LCP mobile 0,95 s, 288 Ko (QA).

## Findings

### F2
**F2-1 · Convention d'honoraires : condition omise** (`src/pages/index.astro:42`, `src/pages/rendez-vous.astro:34`). Placée sous « La première réunion », la phrase « Une convention d'honoraires … précède toute prestation » laisse croire qu'elle précède aussi cette réunion payante. La source (`honoraires.txt`) dit : « Si à l'issue de la première réunion, nous décidons de traiter ensemble votre dossier, une convention d'honoraires […] vous sera envoyée avant toute prestation ». Correction : « Si nous traitons ensuite votre dossier, une convention d'honoraires vous est envoyée avant toute prestation. »

**F2-2 · Retour arrière en haut de page** (`src/engine/index.ts:99`). Accueil à 390 px, défilement à y = 872, clic sur « Entreprises… », retour du navigateur : y = 0 (à 1440 : 46 puis 0). Sur mobile le registre est sous le premier écran (y = 1129), il faut le retrouver. Correction : mémoriser la position par entrée d'historique et la restaurer au `popstate`.

### F3
- F3-1 (reste de la passe 1) · `/rendez-vous/` à 1440 : en haut de page, la règle surligne « Appeler le GSM » et non « Appeler ».
- F3-2 (reste de la passe 1) · `src/pages/mentions.astro` : le lien du code de déontologie mène à la racine d'avocats.be.
- F3-3 · Mentions : la SRL « BUY AVOCATS » (BCE 0759.984.607, siège au cabinet secondaire, `dossier.md`) n'est pas citée, comme sur le site du cabinet. Rien à changer sans confirmation ; à demander au cabinet (déontologie § 7).

## Contrôles conformes
- Grep § 9 : seules occurrences « % » dans les URL encodées de `/rendez-vous/`. Aucun avis, résultat, comparaison, « spécialiste » ni cas client.
- Formulaire `mailto:` étiqueté avec la mise en garde ; mention et logo KYW, `noindex`, `lang="fr"`, un seul h1, JSON-LD `LegalService` sur les 7 pages.
- La violation de contraste du QA sur la « 404 » vient de la réponse brute du serveur : `404.html` n'en a aucune. Les WARN robots et sitemap sont des faux positifs sous `base`.

## Ce qui est bien (à ne pas casser)
1. Le registre surligné au jaune, lisible de 320 à 1440 px.
2. Uniquement des photos et des mots du cabinet.
3. Parcours appeler / écrire court, talon à deux adresses sur chaque page.
