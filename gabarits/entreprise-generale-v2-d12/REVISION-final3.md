# Révision finale 3 · entreprise-generale-v2-d12 (25/12/2026)

Verdict recopié dans `JURY-final3.md` (A_REVISER, note stricte 6,61). Fin : `controle-gabarit --pages toutes` → **0 FAIL**, 19 WARN (page-pauvre 17, cliche-metier 2), `qa/controle-revision.json`. Preuves de mesure : script Playwright du scratchpad (`verif.mjs`, port 6342), captures 1440 / 1024 / 768 / 390, mouvement normal et réduit.

| # | Niv. | Correction | État | Comment / preuve |
|---|---|---|---|---|
| 13 | F1 | Grille des réalisations cassée | fait | Index refait : dès 1024, rangées à ouverture (moitié gauche en haut, photo 4/3 de taille fixe, moitié droite en bas) ; dessous, grille régulière 1 puis 2 colonnes, photo 4/3. Mesuré : image 349 × 262 à x 546 sur les trois premières rangées à 1440 (257 × 193 à 1024), haut de la moitié gauche = haut de l'image, bas de la moitié droite = bas de l'image ; 351 px partout à 768, 357 px à 390 ; scrollWidth = largeur. |
| 5 | F2 | Variante de signature de l'index disparue | fait | Même correction : titre aux deux bords, image en fenêtre ancrée en bas à gauche qui s'ouvre au cadre au survol et au focus (`clip-path`, hors mouvement réduit). |
| 14 / 2 | F1 / F2 | Séquence absente en mouvement réduit ≥ 768 | fait | Les trois vues légendées restent visibles sans mouvement : rangée de miniatures (109 px à 1440, 315 à 1024, 232 à 768) ; le héros sans mouvement prend sa hauteur naturelle (`overflow: clip`, scrollWidth 768 à 768). |
| 15 | F1 | Trait actif sur la vue 1 alors que l'image montre la façade | fait | Sans mouvement, le trait actif est sur la vue 3 (couleurs mesurées : transparent, transparent, crème) à 1440, 1024, 768 et 390 ; en mouvement, l'état suit `data-etape` du script. |
| 16 | F1 | Le chantier qui avance s'arrête à l'accueil | non fait | Aucune autre série vérifiée « même cadrage, états successifs » dans actifs.json (pas de champ vue ; leçon « faux avant/après ») et plafond de réponses atteint. La rangée à ouverture de l'index reprend la mécanique de la fenêtre ; une série par fiche demande un contrôle à l'œil des photos (à faire en finition). |
| 17 | F1 | Valeurs génériques sur /entreprise/ | fait | Bloc des engagements retiré ; remplacé par des faits du dossier : l'équipe en liste (Personne.astro du socle, « L'équipe, 3 personnes »), les travaux qu'elle fait (services liés), données légales en pied. |
| 18 | F1 | Fiches sans commune, année, durée, demande | non fait | Champs `null` dans donnees.json (consigne 4 du cahier) : rien inventé ; demandes ajoutées à `a-demander-au-client.md`. |
| 19 | F2 | Services : fin de page sans appel, nuit sur nuit | fait | Nouveau `Relance.astro` (titre « Parlons de votre maison », téléphone, bouton, liens) sur l'aplat outremer, distinct du pied bleu nuit, en fin des six services. |
| 20 | F2 | Entreprise : bande finale avec un bouton seul | fait | Même `Relance` (sans le lien vers l'entreprise). |
| 21 | F2 | Entreprise : photo désaxée, équipe nue, BCE au même rang | fait | Photo sous son titre, marge nulle ; équipe en liste à filets ; forme, BCE et début reliés en ligne discrète en pied de section. |
| 24 | F2 | Bloc « Échange, devis, chantier » répété | fait | Méthode gardée sur /devis/ seulement (retirée des six services et de /entreprise/). |
| 27 | F2 | « Noël (jour férié) » sans dire si l'on répond | fait | `horaires.ts` : « Fermé aujourd'hui (Noël, jour férié), ouvre lundi à 8 h » (mesuré sur /zone/ le 25/12). Règle du socle (`fermeJoursFeries` vrai par défaut) ; question posée au client. |
| 29 | F2 | Devis : vide bleu à côté du formulaire | fait | Dès 1100 px, le contact direct est collant à côté du formulaire. |
| 31 | F2 | Accueil 390 : huit vignettes empilées | fait | Deux colonnes sous 700 px (titres à 17 px, coupure autorisée). |
| 3 | F2 | Sous-titre du héros hors données | fait | Remplacé par le sous-titre exact du cahier (« Maçonnerie en briques, pierre bleue et arche coffrée et armée : une maison en brique, du gros œuvre au clos et couvert. »). |
| 4 | F2 | 768 / 1024 : h1 sur une ligne, image centrée | fait | 768-1099 : « Construction neuve » en haut à gauche, « à Malonne » à droite dessous (diagonale), image calée à gauche (`align-self: start`). |
| 23 | F2 | Règle d'alignement des titres | fait | Une seule règle : deux bords pour tous les titres, courts compris (`.bords--court` neutralisé) ; « Votre / projet », « Garage et piscine » suivent la même diagonale. |
| 1 | F2 | Signature : pas de croissance au plein cadre à 1440 | non fait | Faire grandir la façade au plein cadre recouvre la colonne des étapes et du bouton (contraste et chevauchement à reprouver sur toute la course) : hors du plafond de cette passe. |
| 22 | F2 | Accueil 1440 / 1024 : bords non calés | partiel | 1024 : image calée à gauche sous le titre en diagonale ; 1440 inchangé (lié au point 1). |
| 25, 26, 28, 30, 32 | F2 | Légendes d'inventaire ; combles sombres ; communes de zone ; récapitulatif sans « Type de travaux » ; GSAP sur services | non fait | 28 : données absentes (demandé au client). 32 : controle.json mesure `gsap: 0` et 4 ko de JS sur ces pages (le chiffre de 119 ko n'est pas reproduit). 25, 26, 30 : plafond de réponses ; 30 à vérifier en finition (le contrôle a envoyé le formulaire sans valeur de type, qui est un `select` obligatoire). |
| 9 | F3 | Devis : « Votre » et « projet » empilés à gauche | fait | Règle des deux bords (point 23). |
| 33 | F3 | Flèche seule à la ligne | fait | Insécable avant la flèche (`'\00a0→'`). |
| 35 | F3 | Mention des coordonnées collée au bouton | fait | Marge au-dessus, corps 0,875 rem, couleur discrète. |
| 10 | F3 | Entreprise : bande finale | fait | Voir 20. |
| 12 | F3 | Services au même modèle | partiel | Méthode retirée, relance ajoutée ; pas de moment propre par métier. |
| 6, 7, 8, 11, 34, 36, 37 | F3 | Divers | non fait | Plafond de réponses. |

Fichiers touchés : `src/pages/index.astro`, `src/pages/realisations/index.astro`, `src/pages/entreprise.astro`, `src/pages/services/[id].astro`, `src/components/Relance.astro` (nouveau), `src/lib/horaires.ts`, `src/styles/gabarit.css`. `apercu.png` non recopié : le haut de l'accueil en mouvement normal à 1440 n'a pas changé (seul le sous-titre).
