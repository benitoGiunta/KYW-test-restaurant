# Revue legacy · Cabinet d’avocats STUBLA · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 0 F2, 9 F3)

Lecture en une ligne de l’idée du site : un cabinet de fiscalistes présenté comme ses bureaux, blanc cassé, bleu pétrole, serif, et un cadre mouluré double qui reprend les boiseries.

Scores /10 :
- design 7 : hero sur la vraie pièce et cadre mouluré cohérents, pages intérieures sages (planches accueil et matières).
- usabilité 8 : téléphone et adresse au premier écran des 11 pages à 320, 390, 1024x700 et 1440x900 ; ancre `#responsabilite-fiscale` atteinte à 72 px sous l’en-tête par clic réel.
- créativité 6 : un seul motif (la moulure), le reste est une liste à deux colonnes.
- contenu 8 : le bloc honoraires reprend désormais l’assiette, la majoration d’urgence et le contenu du forfait ; restent des redites et des listes aplaties.
- technique 9 : axe 0 violation (11 pages à 390 et 1440), 0 débordement (320, 390, 1024, 1440), 0 erreur console, 0 réponse ≥ 400, CLS 0, LCP mobile 1016 ms (QA), sloplint 0 FAIL.

## Corrections de REVISION-1 vérifiées

| Finding | État | Preuve |
|---|---|---|
| F0-1 assiette de l’honoraire de résultat | corrigé | `contact.astro:57` identique à CG 6.6 ; captures contact 1440 et 390 |
| F0-2 majoration d’urgence et contenu du forfait | corrigé | `contact.astro:56` et `:58` conformes à CG 6.3 et 6.4 |
| F1-1 « Expertises » | corrigé | 0 « Expertises » en texte visible, title ou méta ; menu, bouton, H1, H2 en « Matières » ; URL inchangée |
| F2-1 « Rgpd » | corrigé | 0 « Rgpd » dans `dist/stubla/legacy/` |
| F2-2 titre doublé | corrigé | groupe « Autres matières » sur l’accueil et la page des matières (reste F3-9) |
| F2-3 matière de Me Stubla | corrigé | entrée présente sur l’accueil et la page des matières, Me Fatmir Stubla seul, conforme à sa fiche (`equipe.txt`) |

## Findings

### F0, F1, F2

Aucun.

### F3 (de la passe 1, hors périmètre de la révision, toujours présents)

- **F3-1** « nous vous conseillons, assistons, négocions et défendons » (`src/data/site.ts:42`).
- **F3-2** Chèques-entreprises : « peuvent financer l’assistance » reste un peu plus affirmatif que la source ; garder en `a_verifier`.
- **F3-3** Formulaire de contact : le H2 « Écrire au cabinet » touche le premier libellé, grands blancs entre les champs (captures contact 1440 et 390).
- **F3-4** `og.jpg` montre nettement la statuette à balance et le mur de reliures.
- **F3-5** `twitter:card` absent ; description de Cookies de 31 caractères.
- **F3-6** Lien « Réalisé par » du pied KYW : `min-height: 24px` non surchargé (cible 44 px).
- **F3-7** À confirmer par le cabinet : « barreau de Namur » (CG) contre « Namur-Dinant » ; titres 5 et 6 identiques dans la politique de vie privée.

### F3 (nouveaux)

- **F3-8** Politique de vie privée, sections 3 et 5 (`src/data/vie-privee.txt:51` et `:65`) : les listes à puces du cabinet sont aplaties en un seul paragraphe avec des « ➢ » en plein texte (capture vie privée 1440). Correction : une `ul` par liste, mêmes mots.
- **F3-9** Accueil et page des matières, « Matières civiles et commerciales » : « Maître Urbain accompagne… » suivi aussitôt de « Me Florence Urbain » (planche accueil, m-04). Correction : ne pas afficher la ligne des avocats quand le texte nomme déjà la personne.

## Alertes jugées

- Titres en question (vie privée 2, 7, 8) : intertitres juridiques neutres du cabinet, pas de défaut.
- « Matières préférentielles » : Me Stubla seul, confirmé à l’annuaire AVOCATS.BE en passe 1.
- « Pied KYW » : la surcharge à 17 px est bien présente.
- « expert agréé » (Me Stubla) : mots exacts du cabinet. « succès » : honoraire de résultat en complément, dans le bloc de la méthode de base.
- « spécialisés », « experts », « meilleurs », « garanties », « par exemple » : texte intégral des conditions générales et de la politique de vie privée, sans publicité ; « avocat spécialisé en droit fiscal » du texte source a bien été retiré.
- sloplint REFLEX 44c (4) : en-tête de navigation pris pour le hero, faux positif.
- QA : phrases répétées (noms des avocats, texte légal) et robots.txt/sitemap sous `base`, sans objet.

## Contrôles passés

- Couples avocat ↔ matière conformes aux deux fiches et à `donnees.json`, sur l’accueil, la page des matières et l’équipe.
- Honoraires : aucun montant en euros ; 50 % et 10 % avec leurs conditions, identiques aux conditions générales.
- Formulaire : mise en garde présente ; bouton désactivé sans JavaScript ; envoi vide refusé (3 messages, focus sur le nom) ; « Zoé & fils » correctement encodé dans le `mailto:`.
- 11 pages : un seul `h1`, `noindex`, mention maquette, un logo KYW, aucun texte sous 17 px dans `main` et le pied ; lien d’évitement premier arrêt clavier.
- Photos : aucun dossier, écran, courrier ni nom de client lisible (seuls des titres de revues juridiques).
- Liens : avocats.be, cheques-entreprises.be et RTL en 200. Larcier (405), LinkedIn (999), Google Maps (429) et kyngroup.be (pas de réponse) refusent le contrôle automatique : non vérifiés. Les adresses `kyw-test-restaurant.vercel.app/stubla/…` répondent 404 tant que le site n’est pas publié.

## Note pour la publication

`dist/stubla/legacy/` apparaît modifié dans l’arbre de travail : le build de QA a repris une modification non commitée de `packages/kyw-footer/kyw-footer.css`, qui n’appartient pas à ce site. Le `dist/` commité (9cb2d8785) reste correct (pied à 17 px par la surcharge du site). Cette revue a mesuré le `dist/` de travail et ne le commite pas.

## Ce qui est bien (à ne pas casser)

1. Le cadre mouluré et la vraie photo du bureau.
2. Le premier écran à toutes les largeurs et les ancres réglées sous l’en-tête.
3. Le bloc honoraires, maintenant fidèle aux conditions générales.
