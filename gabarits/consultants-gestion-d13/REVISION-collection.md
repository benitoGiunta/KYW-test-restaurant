# Révision finale · consultants-gestion-d13 (section « d13 » de REVUE-COLLECTION.md)

Rebuild OK (`scripts/build-site.mjs`, `dist/gabarits/consultants-gestion-d13/`). `controle-gabarit` complet (port 5504) :
**0 FAIL**, 11 WARN (`qa/controle-revision.json`) : page-pauvre 8 (fiches courtes, inchangé), phrases-copiees-accueil 2
(titres du carnet repris par /etudes-de-cas et la fiche acquisition, voulu), lexique-interdit 1 (faux positif « provisoire »).
Plus d'`erreur-controle` : l'accueil est contrôlé à toutes les largeurs, envoi du formulaire compris (succès sur `/`).
Preuves : `<scratchpad>/consultants-gestion-d13-final/` (`outil.mjs`, `shoot.mjs`, planches `planche-avant.png`,
`planche-apres.png`, `planche-outil.png`, `planche-apres2.png`, `planche-fin.png`) ; journaux `.logs/consultants-gestion-d13f-*.log`.
`apercu.png` recopié (haut de l'accueil changé).

| # | Niv. | Correction | Statut | Preuve |
|---|---|---|---|---|
| 1 | F0 contenu | Supprimer les notes « N° : rang… registre public », « Source : annonces publiques… », « Chiffre déclaré par le cabinet » | **Fait** : retirées de l'accueil, de /etudes-de-cas et de /cabinet ; consigne FUSACQ de DESIGN.md mise à jour (la revue prime sur le cahier). | `grep` dans dist : 0 occurrence |
| 2 | F1 design (diversité) | Formulaire avec onglets céder/reprendre en premier écran dans l'aplat bicolore, registre sous le pli, « 29 Votre opération » titre de l'outil | **Fait** : `.outil` = aplat encre (h1, lien « 28 opérations au registre du cabinet ») \| violet `#3B2FB8` (outil : « 29 Votre opération », onglets Vous reprenez / Vous cédez, question, promesse, nom + e-mail + bouton, mention). Registre (carnet des 5 reprises ou des cessions) dans `#registre`, sous le pli, titre en marge ; il suit l'onglet choisi (`body:has(...)`, sans script). « 29 » retiré du pied de l'accueil (plus de doublon). Le premier écran ne montre plus de registre numéroté : il ne se confond plus avec d01. | 1440×900 : outil 77-901, champ e-mail 618-674, registre dès 901 ; 1280×720 : e-mail 496-552 ; 390 : titre de l'outil à 343, bouton 813-869 (sous le pli de 25 px) |
| 3 | F1 usabilité | Aplat vide puis redirection vers /expertises/acquisition/ | **Fait** : plus de redirection ni de calque plein écran ni de transition de vue (code et CSS retirés, confirmation d'arrivée retirée de la fiche). Le succès du formulaire s'affiche sur place (titre focalisé, résumé, appel, « Modifier ») ; l'encre monte dans le panneau violet (clip-path, 500 ms ; immédiat en mouvement réduit) ; liens proposés, non imposés : registre et démarche d'acquisition. | 1440, 390, 1280, 1440 réduit : URL inchangée, `est-inscrite`, focus `.formulaire__titre`, 0 erreur de page |
| 4 | F1 contenu | La question suit l'onglet | **Fait** : question, promesse, mention RGPD (CSS `:has`), libellé du bouton et titre de succès (script) suivent l'onglet. Côté cédant : « Vous souhaitez céder votre entreprise ? », promesse et succès bâtis sur le premier entretien sans engagement du dossier (`cederOutil`, d13.ts), aucune offre inventée. | « Vous cédez » : question « …céder votre entreprise ? », bouton « Être recontacté », succès « …premier entretien, sans engagement » ; retour à « Vous reprenez » : « Vous souhaitez reprendre une PME ? » |
| 5 | F1 design | Blocs calés à gauche à 1440 sur toutes les pages | **Fait** : têtes de page `.tete` en deux colonnes (titre 7/12 \| chapô, texte et actions 5/12) sur /cabinet, /expertises, les 8 fiches, /etudes-de-cas, /contact, /proposition, 404 ; sections de liste `.marge` (titre 4/12 \| contenu 8/12) : accueil (registre, lecture, entretien), /cabinet (atouts, bureaux, publications), fiches (cas racontés, à lire, à côté), /etudes-de-cas (appel final) ; fiche sans opérations (évaluation…) : bloc propre en marge. | planches avant/après à 1440 ; scrollWidth = largeur à 1440 et 390 sur les pages capturées |
| 6 | F2 technique | controle-gabarit plante sur l'accueil à 1440 (sonde perdue) | **Fait** par la correction 3 : la page ne navigue plus après l'envoi, la sonde `window.__cg` reste en place. | contrôle complet : `formulaires` → `/` succès en 1 étape ; aucun `erreur-controle` |

Ajustement induit : WARN `h1-accueil` à 390 (le « 29 » de l'outil à 44,6 px dépassait le h1 de 34 px) corrigé par un
numéro à 1,45 em sous 1024 px.

Non fait : rien dans la liste. L'outil `controle-gabarit.mjs` ne réinstalle toujours pas sa sonde après une navigation
(défaut d'outil signalé par la revue, hors gabarit) : d13 n'en dépend plus.
