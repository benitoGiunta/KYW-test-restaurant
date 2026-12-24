# Jury 1 : gabarits/avocats-d02 (direction d02 « Phrase et réponse »)

Estimation, sans lien avec Awwwards. **Auto-évaluation** (pas d'outil Agent dans cette session : aucun sous-agent neuf
n'a pu être lancé ; notation faite sous le critic brief, sur preuves seules, sans lire le code ni DESIGN.md ni les jurys
précédents). 10 types de page, 23/12/2026.

Preuves : `.shots-avocats-d02-jury1/` (home, matieres, 404 racine), `QA-jury1.md`, et captures ciblées du jury
(serveur `serve.mjs dist --port 4503`, arrêté) : pages Matière (circulation), Avocats, fiches Bayet et Colot,
Honoraires, Rendez-vous, Contact, Mentions, 404 du gabarit, bureau 1440 et mobile 390, plus 5 cadres de la descente du
hero. Planches gardées dans `gabarits/avocats-d02/jury1-preuves/` (`pl-hero.png`, `pl-dtop.png`, `pl-mtop.png`,
`pl-hover.png`, `etalon.png`).

**L'idée, telle que lue :** chaque page s'ouvre sur la phrase du visiteur à la première personne, en capitales
condensées vertes avec un mot-clé cerclé, et la phrase s'écarte à la descente pour laisser monter le portrait de
l'avocat qui répond.

**Note critique (stricte) : 6,55** (0,4 × 6,5 + 0,3 × 6,5 + 0,2 × 7,0 + 0,1 × 6,0)
**Estimation jury : environ 7,7** (stricte + 1,1)
**Bande :** Site of the Day range (7,2 et plus) selon l'échelle de la skill ; sous le seuil de 8 du run.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,5 | Système typographique tenu et identifiable : capitales condensées, mot-clé en pilule, palette sable / vert forêt / crème (d-01-hero, pl-dtop). Mais le sujet du hero est un monogramme « HA » sur arche vide sur 5 pages (Honoraires, Rendez-vous, Contact, Mentions, 404 : pl-dtop, pl-mtop) ; sections au corps bloqué sur la moitié gauche, moitié droite vide à 1440 (d-03, d-06, d-07, hon-d-full) ; portraits en noir et blanc de type photo d'identité, pixelisés en 390 (pl-mtop, mat-m-top) ; puces décalées sur la dernière ligne des items repliés (mat-part1). |
| Usabilité (30 %) | 6,5 | « Rendez-vous » fixe sur chaque page, téléphone dans chaque bloc réponse, formulaire en 3 étapes qualifiant (rdv-d-full). Mais logo et navigation disparaissent à la descente, il ne reste qu'un bouton flottant (d-02 à d-07) ; la page Matière fait 11 366 px parce qu'elle répète toute la liste des ~20 situations (« Ou bien une autre phrase », mat-part1) ; hero épinglé qui occupe un écran plein avant tout contenu sur chaque page intérieure (hon-d-full, rdv-d-full). |
| Créativité (20 %) | 7,0 | Une vraie idée, déclinée page par page : « Je voudrais savoir combien cela va me coûter », « Je cherche à vous joindre », 404 « Cette phrase-là, on ne l'a pas encore entendue » (pl-dtop) ; la phrase s'ouvre et le portrait passe dans la brèche (pl-hero, s450 à s900). Affaiblie là où l'arche est vide. |
| Contenu (10 %) | 6,0 | Données réelles du cabinet (barème proportionnel, frais, FAQ par matière, fiches avocats, BCE), étapes marquées « exemple ». Mais phrases tronquées ou orphelines : « … devant le Tribunal de Police : » sans suite (d-02, mat-part0), « Si tel est le cas, il vous suffit… » sans antécédent (d-07, Honoraires « Protection juridique ») ; « Marie-Luce Bayet · collaborateur » (pl-mtop) ; lien FAQ en double (mat-part1) ; 7 phrases répétées (audit). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | Un h1 par page, titres « Page · HEGER », noindex (journal jury-d02-cap) ; audit 0 FAIL, 9 WARN. |
| Animations/Transitions | 7 | Descente du hero scénarisée (pl-hero) ; survols pleins sur CTA et mot-clé (pl-hover h-01, h-04) ; items de situation en couleur seule (h-05) ; « Heger Association » sans survol. |
| Accessibilité | 7 | Axe 0 violation sur le gabarit, 0 focus invisible, lien d'évitement présent (keyboard.stops) ; 23 contrastes à vérifier. |
| WPO | 8 | LCP bureau 216 ms, mobile 1 332 ms, CLS 0, page max ~238 Ko (QA-jury1). |
| Responsive | 7 | Aucun débordement 390 et 1440 ; titres bien recomposés en 390 (pl-mtop) ; portraits flous en 390. |
| Markup/Méta | 7 | robots noindex, og.jpg, sitemap dans le build ; pas de robots.txt servi à la racine (audit, hors gabarit). |

## Lecture étalon (leandra-isler.ch)

Planche : `jury1-preuves/etalon.png` (cadre le plus fort du gabarit à 650 px de descente / étalon desktop-haut /
Honoraires à l'arrêt).

- **Composition** : l'étalon fait se croiser mots géants et un sujet photographique large, net, détouré, sans cadre ;
  le gabarit écarte la phrase et fait monter un portrait **dans une arche** (un cadre), large d'environ 310 px sur
  1440, qui touche à peine les mots. À l'arrêt (d-01) le portrait est coupé en bas et ne dialogue pas avec le texte.
- **Typographie** : proche. Capitales condensées bien serrées, interlignage tenu, pilule du mot-clé soignée.
- **Soin du détail** : en dessous. Photos d'identité grises et pixelisées contre une photo studio sur fond chaud ;
  arche crème « HA » sur 5 pages ; moitiés droites vides ; puces décalées.

**Réponse : `en_dessous`** (typographie proche, mais sujet photographique et détail nettement sous l'étalon).

## Lecture métier

- **Parcours V1 (prendre rendez-vous)** : trouvable en 3 s et à 1 clic depuis chaque page (bouton « Rendez-vous » fixe,
  plus « Prendre rendez-vous avec Me X » dans chaque bloc réponse). Formulaire : matière, avocat, situation, partie
  adverse (conflit d'intérêts), urgence, date d'audience, cabinet ou visio, disponibilités, particulier/entreprise,
  protection juridique ; avertissement de confidentialité ; documents à apporter. Durée « environ 45 minutes » et coût
  « calculé au taux horaire » marqués « exemple ». Délai de réponse non annoncé.
- **Parcours V2 (honoraires)** : page présente (taux horaire 125 € HTVA, TVA 21 %, barème proportionnel, forfaits,
  frais et débours). Manquent : provision, indemnité de procédure, aide juridique / BAJ, contestation devant l'Ordre ;
  le bloc « Protection juridique » est une phrase orpheline.
- **V3** : téléphone présent sur chaque page (blocs réponse, pied de page), pas dans l'en-tête.
- **Contenus obligatoires** : Matières oui (situations, avocats référents, FAQ) ; Avocats oui (année d'inscription,
  matières, publications ; langues absentes) ; Honoraires partiel ; Premier rendez-vous oui ; Contact et accès oui ;
  Mentions oui (barreau, TVA/BCE).
- **Marquage des données d'exemple** : pastilles « exemple » sur les étapes, la durée, le coût, la visio, les
  disponibilités ; mention KYW en pied de chaque page.

## Corrections, les plus rentables d'abord

1. **F1 · design** — pl-dtop, pl-mtop : sur Honoraires, Rendez-vous, Contact, Mentions et 404, le sujet du hero est une
   arche crème vide « HA ». La signature de la direction perd son sujet. Mettre un vrai portrait (associé, ou avocat
   référent de la page) ou une photo réelle du cabinet, jamais le monogramme.
2. **F1 · contenu** — d-02 et mat-part0 : « Le Procureur du Roi poursuit … devant le Tribunal de Police : » s'arrête sur
   deux-points ; d-07 et Honoraires « Protection juridique » : « Si tel est le cas, il vous suffit… » sans antécédent.
   Compléter la phrase source ou couper proprement (et vérifier les autres extraits de matières).
3. **F2 · design** — d-03, d-06, d-07, hon-d-full : le contenu tient dans les 55 % de gauche, la moitié droite reste
   vide à 1440. Passer en deux colonnes (liste / portrait ou chiffre-clé épinglé) ou élargir la mesure des titres.
4. **F2 · design** — pl-hero, pl-mtop : portrait petit (~310 px) dans un cadre en arche et pixelisé en 390. Pour tenir
   l'étalon : sujet plus grand, détouré ou plein cadre, source nette, traitement chaud cohérent avec le fond.
5. **F2 · usabilité** — d-02 à d-07 : logo et navigation disparaissent à la descente, seul le bouton reste. Garder un
   en-tête fin ou le faire réapparaître à la remontée.
6. **F2 · usabilité** — mat-part1 : chaque page Matière répète toute la liste des situations (11 366 px). Ne garder que
   les situations voisines (3 à 5) et un lien vers la liste.
7. **F2 · contenu** — Honoraires : ajouter provision, indemnité de procédure, aide juridique (BAJ Namur, pro deo oui ou
   non), contestation (Ordre) ; marquer « exemple » ce qui n'est pas sourcé.
8. **F2 · contenu** — pl-mtop, bayet-d-full : « Marie-Luce Bayet · collaborateur » (et Perrine Colot) : accorder
   « collaboratrice » ; la fiche avocat s'ouvre sur une situation de client au lieu de présenter l'avocate, le lier
   explicitement (« Me Bayet répond à : … »).
9. **F3 · design** — h-05 : survol des situations en couleur seule ; ajouter un déplacement de la flèche ou un
   soulignement qui se trace.
10. **F3 · design** — mat-part1 : puces de « À lire sur le site du cabinet » alignées sur la dernière ligne des items
    repliés ; aligner en haut (`list-style-position` / grille).
11. **F3 · contenu** — mat-part1 : lien « Vous avez été impliqué dans un accident de la circulation ? » en double ;
    7 phrases répétées relevées par l'audit.
12. **F3 · design** — d-07 : horaires « Mercredi | à bureau fermé » ; écrire « Mercredi : bureau fermé ».

## Mesuré

LCP mobile 1 332 ms (accueil), 1 200 ms (Matières) ; CLS 0 ; hero posé à 2 902 ms ; FPS bureau 58-59, mobile 48-54 ;
axe 0 violation sérieuse sur le gabarit (la violation de la 404 vient de la 404 racine du dépôt, pas du gabarit) ;
débordement 0 sur les 10 pages ciblées (1440 et 390) ; `noHoverChange` 1, `colorOnly` 6 (accueil) ; pas de mouvement
au repos ; audit 0 FAIL, 9 WARN. Non noté : la sensation du mouvement de descente.

## Verdict

**A_REVISER** — estimation jury environ 7,7 < 8 ; étalon `en_dessous` ; 2 F1 (arche vide « HA », phrases tronquées).
