# Révision 1 — entreprise-generale-v2-d10 (jury p1, A_REVISER, note stricte 6,3)

Build OK (22 pages : ajout de `/services/`). `controle-gabarit` → `qa/controle-revision.json` : **0 FAIL**, 18 WARN
(page-pauvre 15, cliche-metier 3). Captures de preuve (hors dépôt) : `<scratchpad>/entreprise-generale-v2-d10/cap/`
(accueil 1440 / 390 / 390 réduit, réalisations 390, devis 390 avec une option choisie, entreprise 1440, fiche combles
1440, service toiture 1440), 0 erreur console. `apercu.png` recopié (le haut de l'accueil a changé).

## F1
| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | Légendes des fiches en étiquettes à tirets | Fait : `legendeCourte()` (première proposition du sujet, « (chantier en cours) » si la phase le dit, règle du cahier) ; le sujet entier reste dans l'alt. Plus aucune liste `.etiquettes`. | grep `class="etiquettes"` : 0 page ; figcaptions des fiches : « Façade de la grange en cours d'isolation », « Abords côté rue : muret en blocs noirs »… |
| 2 | Notes de recherche (KBO, ONSS, « Ce qui est enregistré ») | Fait : bloc et capacité retirés des 6 services ; entreprise : source et ONSS retirés, statut retiré, fiche (capacités + forme, numéro, TVA, début) descendue après l'équipe et les engagements. Numéro et TVA restent au pied de page. | grep `KBO|ONSS|Ce qui est enregistr` dans dist : 0 page |
| 3 | Signature absente au téléphone, doublon en réduit | Fait : sous 1024 px et sur la fiche, les rangs avancent au défilement (scrub, sans épinglage, du 1er rang au repos à la photo entière quand le bas du dessin atteint 40 % de l'écran) ; mouvement réduit / sans JS : la photo annotée seule, posée sur le dessin (même pile de grille). | accueil 390 : `--haut` 41,9 au repos, dessin et photo partagés à l'écran ; 390 réduit : une seule image annotée |
| 4 | Type de travaux sans apparence de contrôle | Fait : boutons radio visibles, bordés, 2 × 2 au téléphone, 4 en ligne dès 640 px, état choisi plein lichen avec point. | devis-390 (« Isolation » choisie) ; débordement horizontal 390/360 corrigé (input `inset: 0`) |
| 5 | Paragraphes en serif d'affichage | Fait : `.citation` en linéale (et retirée des conseils de devis, services, fiches) ; le serif reste aux titres. | grep `class="citation"` : 0 page |
| 6 | Photo du héros répétée dans « La grange en pierre » | Fait : le bloc ne montre plus qu'avant travaux et grange rénovée. | accueil : `transformation-02` absente de `.paire` |
| 7 | Réalisations : une seule photo pour 9 chantiers | Fait : grille de 9 vignettes (vue d'ensemble : `couvertureDe` écarte les « Détail… », d'où la fin de la sous-face en première image), type, nombre de photos et texte. Onglets retirés. | réalisations-390 : 9 images |
| 8 | Entreprise sans image | Fait en partie : photo réelle pleine largeur sous le titre (exterieur-08, un ouvrier de dos sur un chantier). Aucun portrait d'Eric Depasse ni photo d'équipe au dossier : ajouté à `client/a-demander-au-client.md`. | entreprise-1440 |

## F2
| Correction | État |
|---|---|
| Héros répété (grange) | Fait (= F1 6). |
| Grange à 1024+ : 3 photos dans la colonne droite, gauche vide | Fait : texte puis avant / après côte à côte (`.grange`, `.paire`) ; hauteur du bloc 1034 px à 1440. |
| Menu « Enveloppe » | Fait : « Travaux » → nouvelle page `/services/` (6 métiers en vignettes, résumé et postes compris). |
| /zone/ « Votre commune est dans la liste ? » | Fait : « Votre maison est dans la zone ? ». |
| Galeries trouées, portraits à 70 % | Fait : `.galerie` 2 colonnes, dernière photo seule en pleine ligne et centrée ; les portraits restent bornés à leur `largeur_max` (jamais agrandis). |
| Pages intérieures au même rythme | Fait en partie : vignettes photo sur réalisations, services, fiches (chantiers voisins), photo pleine largeur sur l'entreprise ; « Services liés » retiré des fiches. |
| Services : « Sur nos chantiers » en texte | Fait : une vignette par chantier. |
| Fiches : blocs répétés, TVA sur les abords | Fait : « Services liés » retiré (les travaux restent liés dans le relevé), « La fin d'un chantier » n'est plus doublée, la TVA ne s'affiche que si le chantier touche la rénovation ou l'intérieur ; la note de métier du service rejoint le conseil. |
| Longère sans fiche, EPDM sans toit visible | Non fait : la photo de la longère n'appartient à aucune réalisation du dossier (lien posé automatiquement si une fiche la contient) ; aucune photo de toiture plate au dossier : demandé au client. |
| Zone en faux sélecteur | Fait : liste simple à filets avec un intertitre ; pas de carte ni de communes (absentes du dossier : demandées au client). |
| Accueil 390 : liens en vrac collés au bouton | Fait : lien écarté du bouton, autres travaux groupés sous « Les autres travaux » avec un lien vers `/services/`. |
| Position 0 : tracé maigre | Fait : le premier rang de photo est découvert au repos (`--haut` 72,28 à 1440, 0 % de course). |
| Avant / après gris et bouchés | Non fait : retoucher les fichiers du client demande un traitement d'image vérifié à part ; à reprendre en finition. |

## F3
- 404 : dessin réduit (40 rem) et annotations retirées — fait (une ligne de CSS).
- Les autres F3 (filets sur la photo du héros, métadonnées de l'onglet actif disparues avec les onglets — de fait corrigé) : non traitées.

## Reste
- WARN page-pauvre passé de 1 à 15 : le retrait des blocs répétés (services liés, registre) fait descendre fiches et services sous 250 mots, sans FAIL ; à recompter en finition avec des données réelles déjà au dossier.
