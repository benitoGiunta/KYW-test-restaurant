# ETAT · consultants-gestion d08

## Fait (phase 1 : structure et contenu, 24/12/2026)
- Copie du socle, `name`, `motion: M0`, Switzer 400/500/700, favicon, og.jpg, DESIGN.md.
- Toutes les pages (15) : accueil, expertises + 8 fiches, études de cas, cabinet, contact, proposition, 404.
- `Trou.astro`, `Phrase.astro` (V2), `PhraseEntretien.astro` (V1), `data/voix.ts` (voix, phrases des cas, `sansAge`).
- `Formulaire.astro` : seul ajout, un slot qui remplace la liste des champs (script et écran de succès inchangés).
- Build OK ; envoi testé à 1440 et 390 (erreurs, résumé du besoin, succès), aucune erreur console.
- `controle-gabarit` : 0 FAIL, 16 WARN.

## WARN justifiés
- `page-pauvre` (5) : fiches évaluation, montage, reporting, conseil stratégique, transmission familiale ; le cahier les veut
  courtes, sans remplissage.
- `phrases-copiees-accueil` (11) : la phrase-formulaire (signature, reprise par le cahier) et les questions des besoins.

## Fait (phase 2 : signature et art direction, 24/12/2026, partielle)
- Signature « la réponse se compose » (CSS seul, M0) : à 1200 px et plus, l'ouverture passe à 88rem et `Phrase.astro`
  pose une colonne en marge `.reponse` (« Selon votre besoin », index des huit besoins) ; au choix du besoin, la ligne
  s'allume (filet blanc, nom en t-m 700) et son résumé + « Lire la fiche » se déplient (`@starting-style`). Sous 1200 px,
  la réponse suit l'envoi et n'apparaît qu'au choix, seule. Règles générées par expertise (`style is:inline`).
- États des trous : vide lavande, focus filet 5 px blanc + voile, rempli filet blanc, erreur jaune.
- Jauge `.phrase__jauge` : filet qui se remplit trou par trou (six variables `--j1..6` posées par `:has`) ; à 390 elle passe
  dans le bouton collant (fond lavande en bas du bouton).
- Bouton collant à 390 réparé (le parent `.phrase__envoi` était sous l'écran : `display: contents` sous 640 px).
- Succès relu en fiche à filets ; bande « Ce que contient votre demande » : intitulés en trous soulignés (t-l) ; besoins
  en t-l 500, survol décalé.
- Build OK, aucune erreur console ; captures d'états (vide, focus, moitié, complète, erreur, envoyé) à 1440 et 390 relues.

## Reste (phase 2, à finir par l'agent suivant)
- Relire 1440 « complète » : avec un message long la phrase passe à 5 lignes et le bouton descend à ~870 px sur 900
  (encore visible ; à surveiller à 1280×800, envisager phrase 46 px ou message plus court en placeholder).
- Vérifier 1024 et 1280 (colonne en marge dès 1200 : phrase 62rem + 15-20rem), contraste #C9D0FF sur outremer (≈ 6:1).
- Planche à deux avec l'étalon mercury ; passe « retire un accessoire » ; reduced motion (transitions coupées par le
  socle, rien de masqué) ; `controle-gabarit` non relancé depuis la phase 1.
- Phase 3 (QA) ensuite. La phase 2b a été faite avant la fin de ces points de phase 2.

## Fait (phase 2b : pages intérieures, 24/12/2026)
- `Phrase.astro` prend `variante` : `accueil` (inchangée, réponse en marge), `fiche` (« Je souhaite [besoin déjà rempli].
  Je suis [nom], à la tête de [société], [taille]. Où j'en suis : [message]. Écrivez-moi à [e-mail] »), `lettre`
  (/proposition : « Madame, Monsieur, » puis trois paragraphes avec fonction, échéance, téléphone et e-mail dans la
  lettre ; aide publique ; « Envoyer ma demande »). Textes d'options propres aux variantes (`VERBES_FICHE`,
  `TAILLES_COURTES`), avertissement de confidentialité et mention RGPD (`MentionDonnees courte`) reformulés.
- Fiches : en-tête en deux colonnes ≥ 1024 (question + h1 borné en cqi + famille | phrase à l'état fiche, plus petite) ;
  « Dossiers publiés » = la phrase du cas (`CAS`) ; « Comment la mission avance » (5 titres du dossier + une phrase par
  temps, `TEMPS_COURTS`) sur les fiches à moins de 3 dossiers/opérations ; `PREMIER_PAS` sur les fiches sans déroulé.
  `famille.texte` retiré (repris de l'accueil).
- /expertises : chaque question montre « Votre phrase commence ainsi : je souhaite [trou souligné] » vers la fiche.
- /etudes-de-cas : la phrase du cas est le titre (h2 dans `summary`), titre d'origine retiré du détail.
- Accueil (pour supprimer les reprises) : besoins en mots de la phrase (« Céder mon entreprise ») au lieu des questions ;
  cas mis en avant avec secteur · année au lieu du texte d'intervention.
- 404 : « je cherchais » + un premier entretien, texte allongé (65 mots). Contact : bouton non collant (FAIL réglé).
- Premier bloc (1440 / 390) : accueil 937 / 1018 ; fiche 601 / 1005-1041 ; /expertises 290 / 208 ; /etudes-de-cas
  323 / 239 ; /cabinet 474 / 272 ; /contact 840 / 1101 ; /proposition 968 / 1452 ; 404 675 / 630. À 390 la fiche reste
  proche de l'accueil en hauteur (un champ par ligne) : la variante s'y lit par la question, le h1 36 px et le besoin rempli.
- Mots visibles (controle) : contact 297, cabinet 1520, études 1604, expertises 426, cession 513, acquisition 329,
  levée 302, transmission 327, conseil 338, évaluation 322, montage 329, reporting 324, proposition 295, 404 65.
- Envoi testé (390) sur fiche, proposition et contact : erreurs à vide puis succès, aucune erreur console.
- `controle-gabarit` complet : 0 FAIL, 2 WARN (après les deux dernières retouches, relancé sur /, /expertises/,
  /etudes-de-cas/ seulement).

## WARN restants (justifiés)
- `phrases-copiees-accueil` /etudes-de-cas/ (3) : titres d'opérations (registre et cas) aussi listés à l'accueil.
- `contraste` /expertises/ (douteux) : boîte de texte passée en partie sous l'en-tête collant outremer pendant la mesure ;
  texte #121E78 sur bande claire en réalité.

## Pièges
- Une liste dont un libellé contient un chiffre (options d'un `<select>`) compte comme texte visible pour
  `valeur-absente-des-donnees`.
- Les captures pleine page montrent les portraits vides (chargement différé) : défiler avant de juger.
- Les sélecteurs `:has(option[value="…"])` reprennent le nom d'expertise passé par `fr()` (apostrophe typographique).
- Sous 640 px, `.colle` passe en `display: contents` et `.ponct` disparaît (un champ par ligne).
- Port utilisé en phase 1 : 4387, en phase 2 et 2b : 5494 (serveurs arrêtés).
- `phrases-copiees-accueil` lit les `sr-only` et le texte de toutes les options d'un `<select>` : une variante de la phrase
  change aussi les textes d'options. Un bouton collant sous 640 px ne tient que sur la phrase courte de l'accueil/fiche.
- `scripts/planche.py` rogne le bas des captures 390 : vérifier un élément collant par mesure (`getBoundingClientRect`).
- Script de captures d'états réutilisable : voir la leçon du rôle (Playwright, `selectOption`, `fill`, `blur`).

## Fait (phase 3 : QA, essai 1, 24/12/2026)
- Captures (`qa/captures`) et contrôle (`qa/controle-build.json`) : 0 FAIL, 2 WARN justifiés (RAPPORT.md).
- Corrigé : bouton d'envoi sous l'écran à 1280×800 ; virgule orpheline de la 404 à 360.
- `FICHE.md`, `RAPPORT.md`, `apercu.png` écrits. Reste : rien (les captures de `qa/captures` précèdent ces deux retouches).

## Fait (révision 1, 25/12/2026) — détail dans REVISION-1.md
- Ouverture sur 75rem (alignée sur l'en-tête, accueil et 404) ; une proposition par ligne, champs à largeur fixe, réponse en marge
  sans effet sur la hauteur (rangée 1fr) ; plus de bouton collant à 390, jauge au-dessus du bouton ; lettre signée après l'envoi ;
  soulignés qui se tirent au chargement + transition de vue accueil → fiche ; section « Ce que contient votre demande » retirée ;
  doublons de l'accueil retirés ; DEROULE_PHRASES ; registre filtrable, premier dossier ouvert ; portraits 2 colonnes / 3 à 768 ; menu.
- controle-gabarit : 0 FAIL, 2 WARN justifiés.
## Reste
- Recomposer les pages intérieures (expertises, cabinet) autour de la phrase (F2 n° 15, fait en partie).
- Délai de réponse et associé par besoin : questions au client.

## Fait (révision 2, 25/12/2026) — détail dans REVISION-2.md
- Phrase mère unique (accueil, fiche, lettre /proposition, entretien /contact via `Phrase.astro` variante `entretien`) ;
  confirmation en phrase signée partout (`src/lib/signee.ts`), sans promesse ; champs à la taille de leur invite ; texte
  courant au téléphone ; résumé du besoin sous la phrase sous 1200 px ; marge sans effet sur la hauteur à 1440.
- `CasPhrase.astro` (dossier en grand corps), registre ouvert par le chiffre, replié à 10 lignes ; récits resserrés ; chiffres
  FUSACQ / registre sourcés ; `RESUMES` par besoin.
- controle-gabarit : 0 FAIL, 10 WARN justifiés.
## Reste
- Recomposer /cabinet (portrait ou chiffre à grande échelle, portrait cliquable) ; résumé sous la phrase à 1440 (gardé en marge).
- Délai de réponse et associé par besoin : questions au client.

## Fait (révision de collection, 25/12/2026) — détail dans REVISION-collection.md
- F0 contenu : plus aucun méta-discours sur l'origine des chiffres (accueil, /cabinet/, /etudes-de-cas/) ; registre titré
  « 28 opérations accompagnées en 2026 », le 23 garde son libellé FUSACQ 2025.
- F0 technique : la phrase signée retire la ponctuation finale saisie avant le point de la phrase (`signee.ts`).
- F1 usabilité : à 390, la fiche du besoin vient après le bouton (`order: 4`).
- F1 design : à 1024 px et plus, huit besoins en lignes pleine grille au corps de la phrase (verbe à gauche, nom à droite),
  trois associés sur toute la largeur (373 px à 1440, `Portrait` prop `plafond`).
- controle-gabarit : 0 FAIL, 10 WARN (phrases-copiees-accueil 9, page-pauvre 1).
## Reste
- Le « 23 » à grande échelle (jury p3 n° 4, non repris par la revue) ; recomposer /cabinet.

## Fait (révision final2, 25/12/2026) — détail dans REVISION-final2.md
- Accueil : trois comptes datés côte à côte (28 en 2026, 9 détaillés, 23 FUSACQ 2025) sous la taille du h1 ; section
  « Ce que contient une demande » rétablie (cinq trous de V2) ; flèche sur toute rangée-lien ; à 390, besoin choisi sous la phrase.
- Fiches : résumé propre en tête, phrase dans une section après le contenu ; h2 « Études de cas » / « Opérations 2026 » sans doublon.
- /etudes-de-cas/ pleine largeur (issue, « + » carré, détail en 3 colonnes), registre lié aux cas ; /cabinet/ méthode en phrase
  et piste de cinq temps ; /contact bouton dans le premier écran à 1440 ; intros réécrites.
- controle-gabarit : 0 FAIL, 9 WARN (phrases-copiees-accueil).
## Reste
- /expertises/ et bureaux/publications de /cabinet/ en « titre / filets » ; équipe sans grammaire de phrase ; F3 non faits (REVISION-final2).

## Fait (révision final3, 25/12/2026) — détail dans REVISION-final3.md
- F0 : en-tête des fiches sur le libellé exact de l'option (`VERBES`) ; accords « conclu » (rachat, rapprochement), sans suffixe d'expertise.
- F1 : `LIVRABLES` (4 fiches sans déroulé), cinq temps renvoyés vers `/cabinet/#methode` ; confirmation « Ce site n'envoie rien » ;
  page `/confidentialite/` (Closing SRL, BCE) liée sous chaque formulaire et dans le pied.
- F2 : h1 dominant sur /contact et /etudes-de-cas ; radios en cercle vide ; zone projet multiligne à 390 ; réponse + résumé après
  le bouton à 390 ; phrase remontée après « Ce que nous faisons » ; fiches ouvertes sur « Je souhaite … » en grand corps ;
  une seule liste d'opérations typée ; e-mail d'un associé sur /contact ; virgule collée ; Thierry Dehout, fondateur.
## Reste
- /cabinet : recomposition autour de la phrase, vide de « Parcours » à 1440, portrait Demeyer ≤ 50 % à 390, 5 + 5 + 1 à 1024.
- Publications sans URL, délai de réponse, e-mail général, durée de conservation : questions au client.
