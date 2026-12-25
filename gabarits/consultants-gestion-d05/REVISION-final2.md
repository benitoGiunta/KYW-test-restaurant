# Révision final 2 : consultants-gestion-d05 « Trois associés »

Verdict traité : A_REVISER, note stricte 6,65 (voir `JURY-final2.md`). Build OK (23 pages). `controle-gabarit` : **0 FAIL**,
14 WARN page-pauvre (`qa/controle-revision.json`). Mesures : script Playwright du réviseur (1440×900, 1920×1080, 1366×768,
768, 390, 360). apercu.png recopié.

| # | Niv. | Correction | Fait / non fait | Preuve |
|---|---|---|---|---|
| 1, 8 | F1/F2 | Portraits d'ouverture de hauteurs inégales | **fait** : la phrase de parcours réserve trois lignes (`min-height: 3lh`), donc les trois légendes ont la même hauteur | cadres (haut, hauteur) 1440×900 : 559/342 ×3 ; 1920×1080 : 583/498 ×3 ; 1366×768 : 305 ×3 |
| 2 | F1 | « 23 » plus grand que le h1 ; h1 de 34 px à 390 | **fait** : chiffre en `clamp(2rem, 1rem + 2.4vw, 3rem)`, h1 en `clamp(2.125rem, …)` | 1440 : h1 56 px, chiffre 48 px ; 390 : h1 34 px, chiffre 32 px |
| 7 | F1 | Omega Group et Solidfog étiquetés « Cession » | **fait** : `typeCas` (voix.ts) affiche le type du récit et du registre dans les listes de l'accueil et de /etudes-de-cas | listes : « Rachat par la direction », « Rapprochement » |
| 9 | F1 | Fiches d'expertise sans visage ni contact | **fait** : sous « Demander une proposition », « Les trois associés du cabinet » (bande, 4:5, aucun désigné pour l'expertise : consignes 17 et 20 tenues) et « Appeler le cabinet au … » ; ça remplit aussi la colonne gauche vide (n° 4). **Non fait** : cas ou questions fréquentes pour la transmission familiale, rien au dossier (demandé au client) | cession 1440 : colonnes 728/728 px, cadres 218×272 ; 0 débordement à 390 |
| 3, 17 | F2 | /cabinet « sur ce site », énumération en pavé | **fait** : trois listes courtes (secteurs « secteur, cas client », bureaux, partenaires), sans parler du site | `sur ce site` : 0 ; 19 lignes de liste |
| 10 | F2 | Profils : trois blocs communs | **fait en partie** : « Un premier échange » retiré comme section, ramené à une phrase sous le bouton ; seul reste un rappel court (`LeCabinet`). Le retirer aussi faisait tomber cinq profils sous la moitié du minimum (102 à 156 mots, FAIL page-pauvre) ; aucun cas ni publication n'est attribué à une personne au dossier (consigne 17) | De Roo 180, Claes 211, Templier 213 mots (WARN) |
| 11 | F2 | Bande des associés en bandeau bas à 390/360 | **fait** : bande et vignettes en 4:5 sous 900 px, `object-position: 50% 28%` | /contact et /cabinet/thierry-dehout à 390 : cadres 129×162 (au lieu de 129×103) |
| 12 | F2 | Profil : colonne vide sous le portrait (1440), blanc à droite (768) ; idem /proposition à 768 | **fait** : portrait jusqu'à 640 px, repères et contacts sous lui ; deux colonnes dès 640 px (portrait 2fr, texte 3fr) ; /proposition : portrait et légende côte à côte sous 900 px | Franeau 1440 : portrait 560×747 + repères dessous ; 768 : portrait 283 px, texte 425 px ; /proposition 768 : figure 728 px |
| 13 | F2 | Aucun moment signature visible | **déjà en place, non refait** : survol et focus élargissent la colonne (PREUVES : 719/360/360), transition de vue vers le profil coupée en mouvement réduit (révision collection). Les preuves statiques du jury ne les montrent pas | PREUVES.md, « Signature : tenue » |
| 14 | F2 | Publications sans lien | **fait** : chaque publication mène à son texte sur closing.be (pages relevées dans `client/site-actuel/pages/`, adresse d'« invests régionaux » citée dans `dossier.md`) ; aussi sur la fiche d'expertise | 4 liens sur /cabinet |
| 15 | F2 | /etudes-de-cas en mosaïque irrégulière | **fait** : liste régulière à une ligne par cas (client, type et secteur, phrase d'issue, « Lire le cas »), le cas se déplie sous sa ligne | 9 lignes, 0 débordement à 390 |
| 16 | F2 | Grand vide sous la navigation | **fait** : premier bloc des pages intérieures resserré et `.tete` alignée en haut | h1 à 178 px (au lieu de 240 sur /etudes-de-cas, 276 sur /contact) à 1440 |
| 18 | F2 | /proposition : onze champs | **fait** : obligatoires, puis « Préciser les 4 champs facultatifs » (bouton aria-expanded, script de page, socle intact), message en dernier | 6 champs visibles au chargement |
| 4 | F3 | Colonne gauche vide /expertises/cession ; paragraphe dense /cabinet | **fait** (n° 9 et 17) | — |
| 5, 22 | F3 | « 0476767600 », « linkedin » | **fait** : numéros mis en forme (« 0476 76 76 00 », « +32 478 26 36 86 ») ; « LinkedIn » au pied | grep dist |
| 6 | F3 | /proposition montre Thierry Dehout | **non fait** : il porte la labellisation chèques-entreprises citée à côté ; qui lit les demandes n'est pas au dossier (consigne 20) | — |
| 19 | F3 | Cartes cliquables de l'équipe | **fait** : flèche verte après le nom des cartes avec fiche (accueil, /cabinet) | — |
| 20 | F3 | Notices en petit gris | **fait** : rôle et phrase en `--t-texte`, couleur du texte ; « Premier entretien sans engagement » idem | capture accueil 1440 |
| 21 | F3 | Actions d'en-tête collées à 360 | **fait** : 8 px | écarts 8/8 px à 360, scrollWidth 360 |

WARN page-pauvre restants : fiches de personne (180 à 319 mots) et fiches minces (191 à 283), /proposition 192 : pas d'autre donnée réelle au dossier.
