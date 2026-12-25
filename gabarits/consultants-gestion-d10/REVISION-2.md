# Révision 2 · consultants-gestion-d10 (après jury p2, verdict calculé A_REVISER 6,85)

Fin : build OK ; `qa/controle-revision.json` : **0 FAIL, 0 WARN** (le WARN page-pauvre de /expertises/reporting/ a disparu). `apercu.png` recopié (chapeau de l'accueil réécrit).
Mesures : script Playwright `launch` (browser.mjs), port 5498, captures dans le scratchpad (`cap/`).

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 / 8 | F2/F1 design | Menu mobile collé au bord | fait | panneau = feuille crème dans le kraft, marge `--marge` (x des liens = 30 px à 390, avant 0), numéros rouges, souligné rouge sur `aria-current` (présent), téléphone en bouton bordé (border 1px) |
| 2 / 16 | F2 contenu | FUSACQ abrégé, « 23 / 28 » répété quatre fois | fait | mention retirée de la note 1 de l'accueil, de la note 1 du cabinet et du chapô du registre ; reste une seule fois en annexe A (note 7, libellé complet du dossier + « chiffre déclaré par le cabinet », autre période et source) |
| 3 | F2 contenu | « tient le calendrier commun » (cession) | fait | `rapport.ts` : « le cabinet organise et coordonne l'ensemble du processus, jusqu'aux conventions » (dossier : « organisation/coordination de tout le processus de cession ») |
| 4 | F3 contenu | « accorder des associés » | fait | « mettre des associés d'accord » (`preparer.evaluation`) |
| 5 / 12 | F3/F2 contenu | Note « Un cas du registre » (Trivium) répétée, note 1 recopiée | fait | notes retirées ; note 1 des fiches de conseil propre à chaque section : chiffre calculé (évaluation 24, conseil 15, montage 9) des opérations dont le déroulé publié fait appel à la section, lien vers le détail ; reporting : renvoi à la section 1 qui cite le reporting périodique |
| 6 | F3 design | Saut forcé après « (re)financement, » | non fait | le saut réserve le chemin de la flèche ancrée de la section 3 (pièges ETAT) ; le retirer ferait passer la flèche sur le texte |
| 7 / 14 | F3/F2 usabilité | Avertissement après le bouton ; note chèques sans champ | fait | avertissement en tête du formulaire : y = 481 (390) / 608 (1440), avant le message (1182 / 1364) et le bouton (1445 / 1636). La note chèques est déplacée par le script de page dans le dernier champ facultatif (repliée avec lui : `display: none` au repos) ; sans script, elle nomme la question par son libellé. Formulaire du socle intact |
| 9 | F1 design | Entourage qui coupe les lettres | fait | les entourages en phrase des pages d'expertise (« cite », « parmi », « étape ») sont retirés avec leurs notes ; `.entoure` passe d'une marge gauche négative à `margin-inline: 0.2em` (phrase 0.4em) |
| 10 | F1 contenu | Notes de construction | fait | « Pour « … » (champ de la section) » → « Elle intervient pour la valorisation, au temps « Préparation » » ; « Où cette section revient / Y figure » remplacé par la section « Au registre, les opérations qui y font appel » (phrases : « Leur déroulé publié passe par… ») |
| 11 | F2 créativité | Entourage qui ne prouve rien | fait | retiré de « Les cas », « Conseil financier » (/expertises), « Section n », « Confidentialité », « Premier entretien » (/contact). Restent : chiffres reliés à leur source (registre, annexe, note 1 de chaque fiche, équipe du cabinet) et le 404 |
| 13 | F2 design | Pas de moment fort sur les pages intérieures | fait | fiches de conseil : registre en grands chiffres (7 rem) avec lien et phrase ; fiches de transaction : registre ouvert par le chiffre en grand et liste sur deux colonnes ≥ 900 px ; reporting : tableau de bord en questions serif. Accueil inchangé (annexe A en grands chiffres déjà présente) |
| 15 | F2 usabilité | Équipe en double sur /cabinet, toute l'équipe à l'accueil | fait | tableau supprimé ; une seule liste (portrait 120, nom, rôle, téléphone ; « Parcours et coordonnées » dépliable). Hauteur /cabinet à 390 : 8934 → 5828 px. Accueil annexe B : 3 associés + lien « Les 11 personnes et leur parcours » ; note 1 du cabinet = 11 entouré (équipe, lien #equipe) |
| 17 | F2 contenu | Chapeau « quatre sections… » | fait | « Vendre ou reprendre une entreprise, la transmettre, lever des fonds, l'évaluer : Closing conduit l'opération et l'appuie de son conseil financier. Au registre : 28 opérations publiées en 2026. » |
| 18 | F3 design | Flèches / appels non unifiés | non fait | refonte des notes de l'accueil hors budget F3 |
| 19 | F3 technique | Flèches absentes en pleine page | non fait | non reproduit ici (CSS d'ancrage, pas de calcul JS) ; à revoir à la passe suivante |
| 20 | F3 contenu | Reporting 267 mots | fait | bloc « Un tableau de bord, ligne par ligne » (4 questions de direction → familles de chiffres, note sur la définition constante ; conseil rédigé, aucun chiffre ni client) ; WARN page-pauvre disparu |

Aucune donnée inventée : les chiffres nouveaux sont des comptes du registre (`transactionsDe`) et de l'équipe (`consultants`) ; le tableau de bord ne porte aucune valeur.
