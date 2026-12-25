# Révision final3 · consultants-gestion-d08 (25/12/2026)

Verdict recopié dans `JURY-final3.md` (A_REVISER, note stricte 6,95). Mesures : script Playwright maison
(`scratchpad/consultants-gestion-d08-final3/mesure.mjs`, journal `.logs/consultants-gestion-final3-mesure.log`), port 5494.

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 11 | F0 | Phrase annoncée en tête des 8 fiches ≠ option du formulaire | fait | L'en-tête reprend `VERBES` (le libellé exact de l'option) : « Je souhaite céder mon entreprise » ; option cochée mesurée « céder mon entreprise » (cession, 1440 et 390). `VERBES_FICHE` n'est plus utilisé. |
| 12, 3 | F0/F2 | « Rachat par la direction conclue », « Rapprochement conclue » ; suffixe « · Cession » | fait | Accord sur le genre (rachat, rapprochement : « conclu ») ; l'expertise ne s'ajoute plus quand l'opération est connue. Issues mesurées : « Rapprochement conclu en 2026 », « Rachat par la direction conclu en 2026 ». |
| 13 | F1 | Trois fiches sans contenu propre ; « Comment la mission avance » identique sur 5 fiches | fait | `LIVRABLES` (voix.ts) : deux livrables et « Une situation fréquente » par fiche (conseil financier stratégique, montage financier, reporting, et évaluation, tombée à 266 mots sans la section des cinq temps), repris des listes du résumé de donnees.json ; la section des cinq temps est retirée des fiches, remplacée par une ligne qui renvoie vers `/cabinet/#methode`. Mots : 375 et 348 (pas de page pauvre). Exemples non attribués à un client (aucun cas au dossier) ; question au client ajoutée. |
| 14 | F1 | « Votre demande est arrivée au cabinet » sans envoi | fait (sans délai) | `signee.ts` : « Ce site n'envoie rien : votre demande est prête, mais elle n'est pas transmise au cabinet Closing. Pour la faire suivre, appelez-le. » Le délai de réponse est `null` : non annoncé, ajouté à `a-demander-au-client.md`. |
| 15 | F1 | Données personnelles sans confidentialité ni mentions légales | fait | Nouvelle page `/confidentialite/` (éditeur Closing SRL, BCE 0600.960.629, adresse, téléphone ; données recueillies, finalité, droits ; « ce site n'envoie aucune demande »), liée sous chaque formulaire (`MentionDonnees`) et dans chaque pied (avec « SRL, BCE … »). Durée de conservation non inventée (question au client). |
| 1 | F2 design | /contact : phrase plus grande que le h1 | fait | `.phrase--courte { --t-phrase }` : phrase 34 px contre h1 44 à 1440, 34/44 à 1366, 20/30 à 390. |
| 2 | F2 design | /etudes-de-cas : « 28 » plus grand que le h1 | fait | `0,8 × --t-xxl` : 57,6 contre 72 à 1440, 24 contre 30 à 390. |
| 4, 26 | F2/F3 | « Thierry est expert labellisé » | fait | « Thierry Dehout, fondateur, est expert labellisé… » (nom et rôle tirés de la fiche consultant). |
| 5, 22 | F2 créa./usab. | Accueil 390 : résumé absent, bloc qui coupe la phrase | fait | La règle `< 640 px` qui remettait la réponse en `order: 1` et masquait `.reponse__texte` est remplacée : réponse après le bouton (y 849 contre bouton 769 à 390 ; 908/828 à 360), résumé affiché (« Une vente préparée avec vous… »). |
| 16 | F2 usab. | Radios en disques pleins | fait | `appearance: none`, cercle vide (fond transparent mesuré), point lavande au `:checked`, focus visible. |
| 17 | F2 usab. | Champ projet sur une ligne à 390 | fait | Zone pleine largeur sur ~3 lignes : 339 × 106 px à 390, 309 × 106 à 360 ; le point final orphelin est masqué sous 640 px. |
| 18 | F2 usab. | Fiche cession 390 : demande après les cas et 11 opérations | fait | La section de la phrase vient juste après « Ce que nous faisons » (y 1550 sur 5710 px à 390, avant cas et opérations). |
| 19 | F2 design | Signature absente du haut des pages internes | fait en partie | Chaque fiche s'ouvre sur « Je souhaite <besoin> » en grand corps (50 px à 1440, sous le h1 de 55 ; 22/36 à 390), le trou souligné lavande menant à `#phrase` ; « Ce que nous faisons » varie (livrables à filet lavande) sur trois fiches. /cabinet/ non recomposé (plafond de réponses). |
| 20 | F2 contenu | « Notre rôle » répète le titre (Fidusud) | fait en partie | « Notre rôle » s'ouvre sur le rôle du registre (« Conseil du cédant. ») avant le récit ; contexte et « Et ensuite » donnent l'enjeu et la suite. Un enjeu et une difficulté propres à chaque cas restent à obtenir du client (déjà demandé). |
| 8, 21 | F2/F3 design | Virgule seule à la ligne à 360 | fait | Le `span.colle` en `nowrap` est retiré : la virgule suit le lien (pas de coupure avant « , ») ; mesuré même ligne à 390 et 360. |
| 7, 23 | F2/F3 contenu | Deux listes d'opérations aux styles différents | fait | Une seule liste `lignes--fines` : cas racontés puis levées du registre, chacun avec « Type · secteur » (R-Medic et Houppe : « Levée de fonds »). |
| 24 | F2 usab. | « Nous joindre » sans e-mail | fait | Le cabinet n'a pas d'adresse générale (`email` null) : « Par e-mail, David Franeau, associé : david.franeau@closing.be » (donnée du dossier) ; adresse générale demandée au client. |
| 6 | F3 usab. | /expertises/ : liens vers le haut de la fiche | fait | Liens de la phrase vers `/expertises/<id>/#phrase`. |
| 25 | F3 contenu | 404 bancale | fait | « Je voulais plutôt voir les expertises, les études de cas, le cabinet, demander un premier entretien ou décrire mon projet. » |
| 29 | F3 design | /proposition 1440 : titre sur trois lignes | fait | Colonne du titre 19 → 25 rem : h1 sur 2 lignes. |
| 30 | F3 technique | Bande lavande sous le pied KYW | sans objet | Bas du dernier `footer` = hauteur du document (1024 et 768, accueil et /cabinet) : artefact de capture. |
| 9 | F3 design | /cabinet : vide de « Parcours », portrait Demeyer 320 px à 390 | non fait | Plafond de réponses ; reste dans ETAT.md. |
| 10 | F3 design | Pas de bouton collant à 390 | non fait | Retiré volontairement (il couvrait l'e-mail, révision 1) ; « Proposition » reste dans la barre d'en-tête collante. |
| 27 | F3 usab. | Publications sans lien | non fait | URL absentes du dossier (déjà à demander au client). |
| 28 | F3 design | /cabinet 1024 : portrait seul (5 + 5 + 1) | non fait | Plafond de réponses. |

## Contrôle
controle-gabarit (16 pages, `qa/controle-revision.json`) : **0 FAIL**, 9 WARN `phrases-copiees-accueil` (phrase-formulaire reprise, voulue). Un premier passage avait relevé 3 « exemple » (intertitre renommé « Une situation fréquente »), « maquette » sur /confidentialite (reformulé) et /expertises/evaluation en page pauvre (266 mots, livrables ajoutés). Haut de l'accueil inchangé : `apercu.png` non recopié.
