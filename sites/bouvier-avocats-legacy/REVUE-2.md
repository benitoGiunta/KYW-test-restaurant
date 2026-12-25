# Revue legacy · Cabinet d’avocats Bouvier · passe 2

Verdict : PUBLIABLE (F0 : 0 · F1 : 0 · F2 : 0 · F3 : 8)

Lecture en une ligne de l'idée du site : un cabinet de famille installé dans sa maison de Beez, présenté par sa façade, ses trois adresses depuis 1967, ses matières et ses six avocats, le téléphone et l'adresse sur chaque page.

## Scores /10

- Design 7 : sobre et cohérent (encre, ocre, façade et portraits du cabinet) ; de grands vides restent sous les têtes de page (mentions, frais, fiche Thibault à 1440).
- Usabilité 8 : téléphone et adresse au premier écran des 15 pages à 320x640, 390x844, 844x390, 1024x700 et 1440x900 ; 23 rubriques, liens soulignés, liens d'avocats à 44 px.
- Créativité 5 : hors la frise des adresses, listes et grille attendues.
- Contenu 8 : couples avocat et matière concordants, aucun chiffre ni titre inventé ; une citation d'avocat sur trois manque.
- Technique 9 : 0 erreur console, 0 requête en échec, 0 débordement, 0 violation axe (15 pages à 1440 et 390), 53 liens internes et ancres sans mort, JSON-LD présent.

## Corrections de REVISION-1 (vérifiées)

| id | verdict | preuve |
|---|---|---|
| F1-1 | tenu | Rubrique unique « Droit familial » : Geoffroy, Justine, Claire ; « Droit de la famille » : Lise. Lien de la fiche de Lise vers `#droit-familial`, clic réel à 320, 390, 1440 (cible à 24 px). Listes comparées à `domaines-expertise.txt` : seul écart « Droit du travail » (Henri Lesne, fiche annuaire). |
| F1-2 | tenu | 42 liens `.rang__avocats a`, minimum 44 px à 320, 390, 1440. |
| F2-1 | tenu | 23 entrées, 23 rubriques ; circulation et responsabilité civile regroupées, chaque nom sous le libellé de sa fiche. |
| F2-2 | tenu | `text-decoration: underline` calculé sur `.colonnes a` ; planches domaines et fiches. |
| F2-3 | tenu | Envoi réel à 320, 390, 1440 : message `role="status"` affiché (18 px), URL inchangée ; JS coupé : bouton désactivé, rien ne part. Reste F3-7. |
| F2-4 | tenu | Sept droits et réserve conformes à `privacy.txt` l. 68-76. |
| F2-5 | tenu | « telles que … ainsi que toutes les démarches » conforme à la source. |
| F2-6 | tenu | « La loi prévoit le délai » ; point noté dans `donnees.json` (`a_verifier`). |
| F2-7 | tenu | Un seul bloc `LegalService` : nom, adresse, téléphone, e-mail, horaires du dossier. |

## Contrôles

- Contrôle métier (QA-revue2) : 0 ALERTE ; les lignes « § 9 » sont des intitulés de diplômes des fiches, aucun titre de spécialiste.
- Aucun montant publié ; Mentions conformes au § 7 (BCE de la SRL, six avocats, Ordre, code de déontologie, protection des données).
- Photos : `14-bureau-dossiers.jpg` non publiée ; aucun crédit sans auteur.
- sloplint `--render`, 15 URL : 0 FAIL, 2 WARN (F15, F3), 52 waived, 3 rejected.
- Captures complémentaires des 15 pages : `.shots-bouvier-avocats-legacy-revue2b/`.
- Non vérifié : `https://kyngroup.be` (lien du paquet de pied, sans réponse depuis le conteneur) ; fiches de l'annuaire non relues en ligne. Le logo KYW absent de certaines captures pleine page est une image paresseuse, sans requête en échec.

## Findings

### F3 finition

- **F3-1** (passe 1, non traité) `src/pages/le-cabinet.astro` : `aria-label="L’équipe devant le cabinet"` sur une photo de cinq personnes pour six avocats, alors que `photos/index.json` demande « sans légende de composition ». Mettre « Devant le cabinet ».
- **F3-2** (passe 1) La citation de Justine et de Lise paraît, pas celle de Thibault (`donnees.json` l. 107). La reprendre.
- **F3-3** (passe 1) `src/styles/page.css:75-76` : aucun `padding-block` sur `.colonnes li` ; « Droit de la santé et du dommage corporel », sur deux lignes à 1440, touche ses filets (`p-domaines.png`).
- **F3-4** (passe 1) `/privacy/` et `/mentions-legales/` à 320 et 390 px : liens de prose hauts de 25 px (admis par WCAG 2.5.8, sous les 44 px du § 8), dont « Politique de confidentialité complète du cabinet », seul dans son paragraphe.
- **F3-5** (passe 1) `facade-1536.webp` 330 Ko (> 300 Ko) ; ni `canonical` ni `twitter:card` ; favicon en pastille ocre.
- **F3-6** (passe 1) Vides sous les têtes de page à 1440 ; fiches : le nom flotte à mi-hauteur du portrait ; cinq waivers sloplint au lieu de trois au plus, 49b toujours rejeté.
- **F3-7** (nouveau) `src/pages/contact.astro`, script : `.etat` n'est pas vidé quand un nouvel envoi est invalide ; « Votre messagerie doit s’ouvrir » reste alors à côté des erreurs. Vider `.etat` au début du `submit`.
- **F3-8** (nouveau) `src/pages/privacy.astro` : « (BOUVIER Thibault ; BOUVIER Geoffroy ; BOUVIER Justine) » recopié en format de registre, et « Dernière modification : 20 février 2024 » en chapô d'un résumé alors que la date est celle du texte complet. Écrire les noms en clair et rattacher la date au lien.

## Ce qui est bien (à ne pas casser)

1. Aucun contenu inventé : ni chiffre, ni « spécialiste », ni tarif ; aide juridique limitée aux trois avocats que l'annuaire désigne.
2. Rubriques à deux libellés : chaque avocat reste sous les mots de sa fiche et se retrouve au même endroit.
3. Accessibilité : texte à 17 px au moins, formulaire étiqueté et inerte sans JS, ancres justes, 0 violation axe.
