# Révision finale (revue de collection) · consultants-gestion-d06

Entrée : section « d06 » de `data/portfolio-consultants-gestion/REVUE-COLLECTION.md` et défauts communs 1 (méta-discours)
et 2 (« a eu le plaisir », R-Medic). Port 5490. Mesures : script Playwright maison (scratchpad), `controle-gabarit`.

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 contenu | Accueil : « , chiffre déclaré par le cabinet » et « (le 23 est un autre décompte…) » supprimés | fait | `src/data/chiffres.ts` : 28 = « opérations récentes : cessions, acquisitions, levées de fonds » ; 23 = « transactions M&A en 2025 · top 20 du classement FUSACQ » (libellé de la revue). grep dist/ des 13 formules d'`interdits.txt` proposées + « chaque dossier », « registre du cabinet », « eu le plaisir / est ravi / est fier » : 0 occurrence (avant : 1 + 1 + 1 + 4). |
| 2 | F1 design | Mosaïque épinglée : tailles de case stables | fait | `src/motion/signature.ts` réécrit : plus d'état B en 2 × 2 sur 7 colonnes ni de case d'action resserrée. A tenu jusqu'à 36 %, puis les cinq chiffres glissent (x/y seulement) sur la dernière rangée, chacun dans sa case de même taille ; la 28 passe au laiton en chemin (au repos elle touche la case d'action laiton : un seul aplat sinon). Mesure 0/25/50/75/100 % à 1440×900, 1366×768, 1280×720 : avant 17 cases changeaient de taille à 25-50 % (28 en 392×261 puis 279×434), phrase d'action à opacité 0 à 75-100 % ; après 0 taille changée, 0 chevauchement, phrase d'action visible partout, 0 texte hors case (la case d'action débordait déjà de 7 px à 1366×768 et 20 px à 1280×720 : resserrée sous 880 px de haut, `base.css`). Dernière rangée en C : portrait, 2009, 28 (laiton), 23, 7 (laiton), 8 : aucune paire laiton côte à côte. |
| 3 | F1 design | 768 : quart vide du damier des 8 fiches d'expertise | fait | Bandeau de `expertises/[id].astro` à 640-1023 px : la case d'action prend sa rangée (hauteur du texte), les quatre autres cases remplissent la suivante. Vide mesuré (aire non couverte de la grille) : 768 25 % → 0 %, 640 25 % → 0 % ; 1440, 1024, 390 inchangés à 0 %. |
| 4 | F1 contenu | R-Medic sans issue, promesse « pour chaque dossier » | fait | Chapeau de `/etudes-de-cas/` : « Des dossiers récents en une phrase, la situation et notre rôle à déplier, puis le registre des opérations. » La carte R-Medic titre l'opération (`references[].titre` : « Closing conseille R-Medic dans l'ouverture de son capital »), sans bloc d'issue ; rien n'est inventé (`resultat` null, déjà dans `client/a-demander-au-client.md`). |
| 5 | F1 design | `/etudes-de-cas/` : paragraphes en grand serif, cartes inégales | fait | Titre de carte = issue resserrée à 17-18 mots (table `ISSUES` de `src/data/metier.ts`, faits tirés de `resultat`, et d'`intervention` pour Synaco ; rien d'ajouté) en serif `--t-m` ; client, situation, rôle et texte complet de `resultat` en corps (dépli « La situation et notre rôle », toujours en bas de carte). Hauteurs de carte : 1440 666-846 → 283-309 px ; 768 151-379 → 186-210 ; 390 137-524 → 199-244. Textes ≥ 22 px de plus de 3 mots : avant 8 cartes (12 à 55 mots), après 0. |

Autres : registre titré « Le registre des opérations » (plus de second chiffre en titre) ; `/expertises/` « opérations récentes
de cession » au lieu de « au registre du cabinet ». Aucune année ajoutée : les années restent retirées (toutes égales, jury p1).
`apercu.png` recopié (libellés des cases 28 et 23 changés dans le premier écran). Mouvement réduit : module non chargé,
mosaïque en état A, vérifiée par capture.

## Contrôle final
`controle-gabarit` (`qa/controle-revision.json`) : 15 pages, **0 FAIL**, 3 WARN page-pauvre (inchangés : matière du
client par expertise). Un FAIL typo-espace-ponctuation apparu en cours (issues sans `fr()`) a été corrigé.
