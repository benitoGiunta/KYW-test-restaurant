# Révision final2 · consultants-gestion d08 (25/12/2026)

Entrée : JURY-final2.md (A_REVISER, note stricte 7). Build OK (`pnpm build:site gabarits/consultants-gestion-d08`).
`controle-gabarit` (`qa/controle-revision.json`) : **0 FAIL, 9 WARN** (phrases-copiees-accueil 9 : la phrase-formulaire,
signature reprise par le cahier). page-pauvre levée-de-fonds : disparu. `apercu.png` recopié (sous-titre de l'accueil changé).
Mesures : script Playwright maison (`mesure.mjs`, scratchpad), captures 1440 relues en planche.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 | « 23 » plus grand que le h1 | **Fait** : trois comptes en `--t-xl` (`.comptes`) | plus grand texte hors h1 : 50 px (phrase) pour h1 72 à 1440 ; 26 px pour h1 30 à 390 |
| 8 | F1 | Fiches : formulaire sur tout le premier écran | **Fait** : en tête, le résumé propre au besoin (`RESUMES` ou `resume`) et une amorce « Votre demande commence par « Je souhaite … » » (lien vers #phrase) ; la phrase passe dans une section outremer « Votre demande, en une phrase », après le contenu et avant les besoins voisins | h2 « Ce que nous faisons » à y = 591 (1440) et 729 (390, écran 844) ; formulaire à 3331 / 3664 |
| 2 | F2 | Section « Ce que contient une demande » absente | **Fait** : bande foncée, cinq champs obligatoires de V2 (fiche.json) dits comme des trous soulignés, 5 colonnes ≥ 1200 ; la demande longue renvoie à /proposition. Aucun délai ni promesse | capture a-demande |
| 3 | F2 | h2 des fiches | **Fait** : « Études de cas » et « Opérations 2026 » | grep dist |
| 4 | F2 | /etudes-de-cas/ moitié droite vide | **Fait** : rangée en grille 8/3/auto (phrase, issue, « + »), détail en trois colonnes Contexte / Notre rôle / Et ensuite | bord droit du résumé 1224 px à 1440 (était ~760) |
| 9 | F2 | Doublons des fiches (liens « questions » de /expertises/ repointés vers la fiche, sans `#phrase`) | **Fait** : « Opérations 2026 » exclut les opérations déjà racontées en études de cas (égalité de titre) ; paragraphe d'approche « Vendre, acheter ou ouvrir le capital… » retiré des fiches et de /expertises/ (gardé sur /cabinet/) ; résumé non répété dans « Ce que nous faisons » | 0 FAIL page-pauvre, plus de WARN levée-de-fonds |
| 10 | F2 | Trois comptes sans lien | **Fait** : accueil « 28 opérations accompagnées en 2026 · 9 dossiers détaillés parmi ces 28 · 23 transactions M&A, classement FUSACQ 2025 » au même endroit ; chapeau de /etudes-de-cas/ « 9 dossiers détaillés sur 28 opérations accompagnées en 2026 ». Dates des 28 recoupées dans `client/dossier.md` (toutes 2026) | capture a-comptes |
| 11 | F2 | Rangées cliquables indistinctes | **Fait** : flèche « → » après `.lignes__q` de toute rangée-lien (accueil, fiches, expertises), et sur les lignes du registre liées à un cas ; les rangées non cliquables n'en ont pas | captures |
| 12 | F2 | Soulignés des études de cas | **Fait** : noms en graisse 700 sans souligné (`.cas-phrase__rempli`), « + » dans un carré de 48 px (40 px sous 1024) ; sur les fiches, phrase de cas + flèche, souligné au survol seulement | capture cas |
| 13 | F2 | /contact bouton coupé à 1440 | **Fait** : h1 en `--t-xl`, interligne 1,5 et padding haut réduits ≥ 1024 | bas du bouton 814 px pour 900 (était 913) |
| 14 | F2 | 390 : « Selon votre besoin » hors écran | **Fait** : à 390, nom du besoin + « Lire la fiche » juste sous la phrase (titre et résumé masqués) ; l'envoi reste d'un tenant (consigne de la revue de collection tenue en version courte) | après choix : réponse y = 577, bouton 764 (écran 844) |
| 15 | F2 | Pages intérieures toutes « titre / filets » | **Fait en partie** : /cabinet/ méthode en phrase + piste de cinq temps numérotés pleine largeur ; /etudes-de-cas/ en trois colonnes ; fiches avec bande-phrase outremer. /expertises/ et le reste de /cabinet/ (bureaux, publications) gardent le schéma | capture cabinet |
| 16 | F2 | La phrase disparaît sur /cabinet/ et les fiches | **Fait** : « Une mission avance en cinq temps : **premier contact**, **réflexion**, … puis **bouclage**. » au corps de la phrase ; fiches : amorce + phrase en section propre. Équipe non reprise | capture cabinet |
| 17 | F2 | Dossiers sans année ni issue | **Fait** : issue sous chaque phrase de cas (« Cession conclue en 2026 », opération du registre au même titre) ; registre : les opérations racontées mènent au cas (lien + flèche). **Durée et résultat chiffré non appliqués** : absents du dossier (`null`), rien d'inventé | dist |
| 5 | F3 | Intros qui commentent le procédé | **Fait** : /etudes-de-cas/, /expertises/, 404, /proposition réécrits | grep dist |
| 21 | F3 | Redite « décrivez » | **Fait** : sous-titre « Une phrase suffit : c'est le début… » ; liste des besoins en marge gardée (signature) | — |
| 7 | F3 | levée-de-fonds 298 mots | **Fait** (par le n° 8) | plus de WARN page-pauvre |
| 6, 18-20, 22-25 | F3 | bouton collant 390, délai de confirmation, point final, jauge, /proposition, « (facultatif) », 5+5+1, retours à la ligne | **Non faits** : F3 qui coûtent plus d'une ligne. Bouton collant retiré en révision 1 (il couvrait l'e-mail) ; délai de réponse : `null` au dossier, déjà dans `a-demander-au-client.md` | — |
