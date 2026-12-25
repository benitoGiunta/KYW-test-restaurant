# Révision 1 — entreprise-generale-v2-d05 « Ton sur ton » (jury p1, A_REVISER, 6,4)

Build OK (21 pages). `controle-gabarit` : **0 FAIL**, 22 WARN (`qa/controle-revision.json` : page-pauvre 10, cliche-metier 9,
phrases-copiees-accueil 2, image-surdimensionnee 1). Preuves (scratchpad `entreprise-generale-v2-d05/`, non versionnées) :
`preuve.mjs` (mesures à 1440 / 390, mouvement réduit), `planche-r1.jpg`, `pierre-390.png`. `apercu.png` recopié.
Mesures après : 0 image annexe-05/neuf-01 > 320 px sur l'accueil ; 0 photo d'intérieur > 640 px (accueil, index) ;
écart fil d'Ariane → mot de matière à 390 = 20 px.

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 12 | F0 | Tuile Bois « porte à chevrons » | fait (légende) | La photo est bien le dessous d'angle du bardage (annexe-08, vue en contre-plongée) ; légende de tuile complétée : « … · détail d'angle du bardage ». annexe-05 interdite en grand sur l'accueil, donc pas de changement de photo. |
| 1 | F1 | annexe-05 / neuf-01 en grand dans le carrousel | fait | `photoAccueil()` (index.astro) prend une autre photo terminée du chantier ; mesure : 0 occurrence > 320 px. |
| 2 | F1 | Sous-titre « annexe en brique » / tuile neuve | fait | Sous-titre : « Un volume neuf en brique, des marches en pierre bleue, un bardage en bois : choisissez une matière. » (photo gardée : choix de diversité de REVISION-heros). |
| 3 | F1 | Photos sans légende ni statut | fait | En-têtes photo de l'index supprimées (cf. 14) ; vignettes de /entreprise/ légendées (`legendeVue`, statut « en cours » compris). |
| 4 | F1 | sanitaire-06 à 721 px | fait | Plafond 640 px pour toute photo d'intérieur dans `largeurMax` (+ srcset 240/400/640) ; en-tête supprimé. |
| 13 | F1 | Classements faux | fait | Catégorie neutre « Blocs et béton » (teinte #9A968E, encre 5,8:1) pour Garage et piscine ; « Pierre bleue » renommée « Pierre » (grange en moellons) ; service Aménagements extérieurs → Pierre. |
| 14 | F1 | Photo et liste d'en-tête doublées | fait | En-tête de groupe = mot géant en italique + nombre de chantiers ; plus de photo ni de sommaire. |
| 15 | F1 | Idée « matière » timide | partiel | Échelle : h1 jusqu'à 5,25 rem, intertitres jusqu'à 3,4 rem, mots de tuile 4,6 rem, mots de groupe 9 rem, tuiles 50 svh. Gros plans de texture pleine largeur non faits (pas de gros plans au dossier hors annexe-08, floue ≤ 480 px). |
| 16 | F1 | Fiches génériques | fait (sans « demande ») | Générique retiré (paragraphe commun, note de matière, conseil TVA) ; photos rangées « Pendant le chantier » / « Le résultat » juste sous la photo principale ; bloc « Le chantier » (ce qui a été fait, travaux liés, matière, photos par état). La demande du client est `null` : ajoutée à `client/a-demander-au-client.md`. |
| 5 | F2 | Signature à mi-course | fait (CSS) | Courbe des groupes en sortie rapide (photo presque à sa taille de fiche à 50 %), mot de tuile sorti en 140 ms et rentré à 460 ms : plus de superposition avec le h1. Non recapturé en vol (budget de réponses) : à vérifier par la revue suivante. |
| 6, 17 | F2 | Hiérarchie, centrage, intertitres collés | fait | `.mesure` alignée à gauche, intertitres détachés (3,5 u), listes en serif ramenées à `--t-l`, mot de matière en ligne remplacé par un vrai intertitre « La matière : … ». |
| 18 | F2 | Bloc BCE | fait | Ôté des services ; sur /entreprise/, une section « L'entreprise en bref » en petit texte en bas de page. |
| 19 | F2 | /entreprise/ sans image | fait (sans équipe) | Ouvre sur neuf-03 (maison en brique) à la place de la fiche administrative ; photo d'équipe impossible (aucune silhouette, consigne). |
| 20 | F2 | Grille trouée, portraits plus étroits | fait | Cartes 4/3 en `object-fit: cover`, texte à gauche, grille `auto-fill` 19 rem. |
| 21 | F2 | Tuile Pierre à 390 : porte | fait | Image à 150 % calée en bas : marches seules (`pierre-390.png`). |
| 22 | F2 | Listes révélées au défilement | fait | Animation `view()` des listes retirée : contenu visible par défaut. |
| 23, 9 | F2/F3 | Fil d'Ariane contre le mot | fait | `.fiche__tete` + 2,5 u ; 20 px mesurés à 390. |
| 24 | F2 | Précédent/suivant au milieu | fait | Déplacés en fin de page, sous les actions. |
| 25 | F2 | /zone/ pauvre, sans carte | non fait | Aucune commune par chantier (`commune: null`) : « chantiers par commune » impossible sans inventer, ajouté aux questions client ; carte non faite faute de réponses (plafond). |
| 7 | F3 | TVA réduite | fait | Conseil « rénovation » remplacé (« Ce qu'on trouve en ouvrant »), fiches sans conseil. |
| 8 | F3 | Tuile Pierre sans cadre | fait | Liseré crème 1 px. |
| 10 | F3 | Ouvrier de dos (tuile Brique) | fait | Nouveau recadrage `recadrages/exterieur-08-tuile.webp` (x ≥ 820 px) : ouvrier hors champ. |
| 26 | F3 | Carte des autres travaux fondue | fait | Bordure 1 px à l'encre de la carte (vignette non ajoutée). |
| 27 | F3 | 404 : trois pastilles | fait | Cinq pastilles (les quatre matières + Blocs et béton). |
| 11, 28 | F3 | WARN image combles, phrases /devis/ | non fait | Toujours WARN (srcset 240 ajouté mais `sizes` des grilles inchangé) ; phrases du Formulaire du socle. |

WARN page-pauvre : les fiches passent de 264-308 à 187-230 mots (générique retiré à la demande du jury ; seuil FAIL non atteint).
