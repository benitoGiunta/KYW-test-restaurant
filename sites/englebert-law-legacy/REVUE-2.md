# Revue legacy · Englebert · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 12 F3)

Lecture en une ligne de l'idée du site : le site d'un avocat de la liberté d'expression, clair et posé, porté par l'orange de sa carte et par ses écrits.

Scores /10
- Design : 7. Identité tenue (carte orange, une grotesque, traits orange) ; pages de texte plates, photos recadrées en bandeau.
- Usabilité : 8. Téléphone au premier écran, menu mobile qui se ferme à Échap, ancre « Matières » juste sous l'en-tête aux deux largeurs ; les textes ne sont pas cliquables un à un.
- Créativité : 5. La signature reste la carte et les traits orange.
- Contenu : 8. Propre à ce cabinet, sans répétition ni voix de relecteur ; aucun chiffre ni promesse inventés.
- Technique : 8. 14 pages à 390 et 1440 px : 0 erreur console, 0 requête en échec ou externe, 0 lien ou ancre interne mort ; 0 débordement de 320 à 1440 px ; LCP mobile 592 ms, CLS 0 (`QA-revue2.md`).

## Corrections de REVISION-1

| id | état | preuve (page servie, 24/12) |
|---|---|---|
| F0-1 | tenu | « Avocat : Jacques Englebert, avocat au barreau de Namur. » sur `/mentions-legales/` |
| F1-1 | tenu | assurance à la voix du cabinet, conforme aux conditions générales art. 2.1 ; ni « Glucône » ni « indique disposer » dans `dist/` |
| F1-2 | tenu | une seule liste de 13 termes sous le `h1`, identique à la source ; paragraphe supprimé |
| F2-1 | tenu (repli) | « Lire ces textes sur le site actuel (englebert.info) » sur doctrine, opinions, actualité ; voir F3-9 |
| F2-2 | tenu | lien charte RGPD (URL de `donnees.json`, réponse 200), conservation 10 ans conforme à la charte |
| F2-3 | tenu | opinion du 23 mars 2026 en tête, titre et rubrique conformes à la source |
| F2-4 | tenu | pied : « Jacques Englebert, avocat au barreau de Namur. » |
| F2-5 | tenu | section « Trois matières » absente ; `/#matieres` à 96 px du haut à 1440 et 390, menu refermé |
| F2-6 | tenu | Schibsted Grotesk servie par le site ; 0 requête hors serveur local sur les 14 pages |

## Contrôles passés
- Grep § 9 : seules occurrences « spécialisé / spécialisation » (droit des médias, droit d'auteur, prouvées) et « 10 ans » (charte).
- Aucun avis, résultat, client nommé, tarif inventé, formulaire ; ni Élodie De Backer ni Audrey Adam.
- Publications, honoraires et CV confrontés à `site-actuel/` : aucun fait faux relevé.
- `noindex`, mention maquette, logo KYW, `lang="fr"`, un seul `h1` sur les 14 pages ; JSON-LD `LegalService` avec adresse.
- Lien d'évitement au premier Tab, focus visible ; mouvement réduit : 0 texte masqué sur l'accueil.

## Findings (finition, aucun ne bloque)

- **F3-1** « Cabinet d'avocat » (`index.astro`, titre et ligne sous le `h1`) contre « cabinet d'avocats » (description, mentions).
- **F3-2** La citation d'accueil n'a toujours pas d'auteur, et depuis la révision elle est un `h2` dont les trois entrées sont les `h3` : la navigation par titres annonce une citation comme rubrique. Ajouter « Jacques Englebert » et donner à la section un titre propre (masqué au besoin).
- **F3-3** `/colloques/` : titre masqué « Publications et dates » au-dessus de colloques et de débats.
- **F3-4** Textes du pied de page à 16 px (déontologie § 8 : 17 px).
- **F3-5** Bandeaux recadrés : titres de livres coupés sur Doctrine et Opinions, robe réduite à une petite bande sur Procédure civile (`p1.png`, `p2.png` à 1440).
- **F3-6** axe (modéré) : `landmark-no-duplicate-contentinfo` sur les 14 pages (`.pied` et pied KYW) ; `region` sur `.reperes` au mobile.
- **F3-7** Ni canonical ni `twitter:card` ; titre de 73 caractères sur droit de l'information.
- **F3-8** Mentions : le lien « avocats.be » mène à l'accueil, pas au code de déontologie (§ 7). Le renvoi aux règles existe, d'où F3 ; à pointer sur la page du code.
- **F3-9** Publications non cliquables une à une. REVISION-1 dit que la source ne donne pas d'URL par article : c'est vrai de la capture (`site-actuel/textes/`), pas du site actuel, qui en a (ex. `/fr/nos-opinions/revue-de-presse/blaspheme-…-havelange.html`). Les lier, ou les demander au cabinet.
- **F3-10** Honoraires : l'honoraire de résultat complémentaire des conditions générales (art. 3.2) n'est pas mentionné (retrait noté dans `RAPPORT.md:30`, PDF lié sur la page). À faire confirmer par le cabinet : la page décrit sinon la méthode comme purement au temps.
- **F3-11** Vie privée : la durée pour les messages de contact (« pas au-delà du temps nécessaire », CGU art. 4.2 de la source) a disparu ; seule reste celle du dossier client (10 ans).
- **F3-12** Comptes rendus inexacts : `REVISION-1.md` annonce « sloplint accueil 0 FAIL, 0 REFLEX, 0 WARN » ; en `--url` : 1 FAIL (règle 58), 3 REFLEX. Sur 13 routes : 9 FAIL, 47 REFLEX, 13 WARN, contre « 0 FAIL » dans `RAPPORT.md:17`. `RAPPORT.md:34` demande encore l'URL RGPD, désormais liée.

## Ce qui est bien (à ne pas casser)
1. La carte orange et les traits sur les matières : la marque du cabinet, sans cliché juridique.
2. Honoraires en cinq lignes claires, sans montant inventé.
3. Coordonnées et mise en garde de confidentialité sur chaque page utile ; bandeau téléphone et adresse au mobile.

## Notes de contrôle
- `QA-revue2.md` ne couvre que 3 pages ; les 14 ont été reprises par un script dédié (captures et planches hors dépôt).
- La violation `color-contrast` et le texte « restaurants namurois » de la « 404 » du QA viennent de `dist/404.html` (racine), pas du site : `/englebert-law/legacy/404.html` passe.
- Au moment de la revue, les changements de la révision (`src/` et `dist/englebert-law/legacy/`) ne sont pas commités.
- Hors site : le lien entre l'entrée « De Backer » de `data/avocats.json` et ce cabinet reste à vérifier avant tout démarchage.
