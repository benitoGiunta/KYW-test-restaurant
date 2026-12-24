# Revue legacy · Cabinet d'avocat Yves Printz · passe 2

Verdict : PUBLIABLE (F0 : 0 · F1 : 0 · F2 : 0 · F3 : 9)

Lecture en une ligne de l'idée du site : le bureau réel de l'avocat sur fond bleu nuit, puis un index sobre des matières, la personne et les honoraires publiés.

Scores /10
- design : 7. Photo réelle, Spectral et filets cohérents ; pages intérieures très typographiques et uniformes, deux blocs bleu nuit qui fusionnent au bas de l'accueil.
- usabilité : 9. Téléphone au premier écran, matières soulignées au repos, formulaire avec mise en garde.
- créativité : 5. La lampe qui s'allume reste la seule idée propre.
- contenu : 8. Honoraires complets, matières entières sur l'accueil ; quelques répétitions.
- technique : 9. 0 erreur console, 0 requête externe au chargement, 0 débordement sur 9 pages à 1440, 1024, 390 et 320 px.

## Vérification des corrections de REVISION-1
| Finding | État | Preuve |
|---|---|---|
| F0-1 majoration d'urgence | vérifié | `/nos-honoraires/` : « majoré de 25 % », délai de 48 heures, conforme aux conditions générales ; fait dans `donnees.json` (`majoration_urgence`) |
| F1-1 matières coupées | vérifié | accueil 1440 et 390 : les six matières avec toutes leurs situations |
| F1-2 lien déontologie | vérifié | `https://avocats.be/deontologie`, répond 200 |
| F2-1 lignes non cliquables | vérifié | `h3` souligné bronze au repos (1 px), 2 px au survol |
| F2-2 Google Fonts | vérifié | 0 requête externe sur 36 chargements ; Lato 400/700 et Spectral 400/600 chargées |
| F2-3 JSON-LD | vérifié | `LegalService` sur les 9 pages ; adresse et géolocalisation conformes à `donnees.json` |
| F2-4 « en droit et en droit » | vérifié | « titulaire d'une licence en droit (1986) et d'une licence en droit et économie des assurances (1987) » |

Aucune régression constatée.

## Mesures
- Build : exit 0 (QA-revue2) ; `dist/` (10:26) postérieur à `src/`.
- Script Playwright ciblé (serveur port 4611, arrêté par son PID) : les 9 pages, dont les 6 non capturées dans QA-revue2. Aucune erreur console ni réponse >= 400, liens internes 200. axe à 1440 et 390 : seulement `landmark-no-duplicate-contentinfo` (modéré). Le `color-contrast` « 404 » de QA-revue2 n'apparaît pas sur le vrai `404.html`.
- LCP mobile 924 ms, CLS 0 (accueil, QA-revue2).
- Formulaire : envoi vide, trois messages d'erreur, focus sur le premier champ.
- Grep déontologie § 9 : « expert » (« frais d'expertise », débours) et « % » (TVA, majoration, CSS) seulement. `noindex`, mention KYW et un seul `h1` sur les 9 pages.
- sloplint sur `src` (genre editorial) : 0 FAIL.
- Liens externes LinkedIn et kyngroup.be : non revérifiés (voir passe 1).

## Findings (F3 seulement, non bloquants)
Restants de la passe 1, non traités par la révision :
- **F3-1** `h1` sur trois lignes à 1024 px (mesuré).
- **F3-2** `contact.astro` : un e-mail vide affiche « Cette adresse semble incomplète » ; prévoir « Indiquez votre adresse e-mail. ».
- **F3-3** Deux `<footer>` de premier niveau (axe modéré, 9 pages).
- **F3-4** « à visage humain » et le paragraphe « Le cabinet contrôle sa taille… » répétés entre l'accueil et Nos valeurs.
- **F3-5** « Dévoués à notre vocation » : remplissage repris du client, « notre » détonne.
- **F3-6** `/consultation-en-ligne/` n'est liée depuis aucune page.
- **F3-7** Logo à 44 px : la ligne incluse dans le SVG est illisible.

Nouveaux :
- **F3-8** `src/styles/page.css:53` et `:105` : à 390 px, 88 px entre le titre « Honoraires, frais et débours » et son texte sur l'accueil (marge du `h2` 24 px + `gap` `--space-2xl` de `.duo` empilé). Réduire le `gap` en une colonne.
- **F3-9** Accueil : le bloc Honoraires (`section--nuit`) et le pied du site ont le même fond, sans séparation (captures 1440 et 390). Ajouter un filet ou changer le fond du bloc.

À poser au cabinet (pas un finding) : « Avocat fondateur et associé » (repris de `donnees.json`) alors que les mentions disent « avocat en personne physique ».

## Ce qui est bien (à ne pas casser)
1. Honoraires repris fidèlement, avec frais, débours, majoration et conditions en PDF.
2. Index des matières complet et lisible au téléphone, liens soulignés.
3. Formulaire sans envoi réel, mise en garde de confidentialité au-dessus du bouton.
