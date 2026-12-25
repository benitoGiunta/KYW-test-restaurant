# ETAT · helius-avocats legacy · fin de phase 3

## Fait
- Phase 1 : audit, deal/draw/scaffold, DESIGN.md, comp.md ; 9 pages (accueil, notre-cabinet, nos-competences, faqs, contact, mentions-legales, vie-privee, cookies, 404).
- Phase 2 : menu popover sous 60rem ; signature (la porte s'entrouvre, CSS, coupée en mouvement réduit) ; états des boutons, liens et champs ; formulaire validé avec matière facultative ; cibles 44 px ; safe-area ; hero review (self) et comp consignées ; sloplint `--render` sur 8 routes : 0 FAIL, 0 REFLEX (waivers 44c, 77, 78).
- Build vert. Mesures 320 à 1440 : aucun débordement, téléphone et adresse au premier écran sur chaque page, Maj+Tab correct, formulaire sans JS inerte, « Zoé & fils » conservé.
- Contrôle métier : seules ALERTE = titres en question de la FAQ et de la vie privée, neutres et repris du cabinet (jugés permis).

## Phase 3 (QA) : faite
- Sloplint 0 FAIL 0 REFLEX, captures des 9 pages, corrections, og.jpg, RAPPORT.md, DESIGN.md complété, entrée de `.hallmark/log.json`, build vert.
- Reste : `pnpm index` (dist/index.html partagé, à la session mère) ; revue indépendante.

## Décisions et hypothèses
- Thème « brand » ; images de banque et de livres écartées ; logo blanc non utilisé.
- Non repris : « plus de vingt ans », « expertise », citation Saint-Simon, loi « du 11 janvier 1993 » (périmée), liens `/fr/…` d'avocats.be, barreaudenamur.be, lien Commission européenne de la vie privée, réseaux « engepar ».
- « vient de faire l'objet d'une réforme » (livre 3) devient « a été profondément réformé ».
- Aide juridique : Eve Ramaekers seule. Pas de « matières préférentielles ».
- Sommaires de la FAQ et des matières : listes nommées, plus de `<nav>` (sloplint 79 ne comptait pas leur contenu).

## A vérifier avec le cabinet (jamais affiché)
- La politique de vie privée (reprise) parle de statistiques et de pages consultées ; le nouveau site ne mesure rien (page Cookies).
- Elle demande une copie de carte d'identité pour exercer un droit ; elle nomme Gilles Vandermeeren responsable avec le BCE de la SRL.
- Barreau « Namur-Dinant » (annuaire) ; BAJ de Namur cité selon la règle du métier.
