# Jury 2 — entreprise-generale-d13-appareil-de-briques (passe 2)

Estimation, sans lien avec Awwwards. **Auto-évaluation sur preuves** : aucun outil de sous-agent (Agent / Task) n'est
disponible dans cette session ; la note n'est donc pas celle d'un critique indépendant au sens de la skill `jury`. Le
juge n'a pas lu le code source, ni `DESIGN.md`, ni `REVISION-1.md` ; il a noté avant de relire la direction, à partir
des captures et des mesures seulement, sur 7 types de page, le 22/12/2026.

Preuves :
- QA-jury2 (`.shots-entreprise-generale-d13-appareil-de-briques-jury2/` : home, realisations, 404 racine ; audit 0 FAIL, 2 WARN).
- Shoots complémentaires de cette passe (le crawl ne couvre que 3 pages sous `/gabarits/<nom>/`), même dossier :
  `devis/`, `entreprise/`, `matieres/`, `maison-brique-baie-cintree/` (fiche réalisation), port 4525, serveur arrêté.
- Planches de lecture : `/tmp/claude-0/s/467410499116/scratchpad/{home-d,home-m,real-d,item-d,devis-d,ent-mat,mob-autres,hover,etalon}.png`.

**L'idée, telle que lue :** un mur de briques bord à bord où chaque pierre est une photo de chantier, une matière ou
un lien (devis, téléphone, services), sur papier chaud avec un Bodoni de titrage ; l'entreprise se présente par ce
qu'elle a maçonné.

**Note pondérée du critique : 6,6** (0,4 × 6,5 Design + 0,3 × 7,0 Usabilité + 0,2 × 6,5 Créativité + 0,1 × 6,0 Contenu)
**Estimation jury : environ 7,7** (critique + 1,1, offset de `calibration.md`, mesuré sur deux sites)
**Bande, d'après l'estimation :** fourchette Site of the Day ; mais la note du critique (6,6) reste sous le
`seuil_jury` de 8.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,5 | `home/d-01-hero` : mosaïque dense, joints réguliers, Bodoni + grotesque, palette brique / ardoise / noir sur papier, tient bien. Mais `home/d-05..d-07` et `devis/d-00..d-05` : ~40 % de la fenêtre en aplats unis rouille et ardoise sans contenu, lus comme des blocs de remplissage ; les mêmes recadrages de texture (brique, chevron bois, gravier, marches) reviennent 10+ fois (`real-d` d-02..d-07). `entreprise/d-02..d-04` et `matieres/d-01..d-04` abandonnent le mur : listes éditoriales génériques avec de grands vides ; `maison-brique-baie-cintree/d-04..d-06` : moitié basse vide (deux étiquettes et un CTA). |
| Usabilité (30 %) | 7,0 | Nav à 3 entrées + « Devis » noir sur toutes les pages (`*/d-01`, `m-01`) ; filtres Matière / Travaux / Commune (`gabarits-item/d-01`) ; formulaire étiqueté, champs facultatifs dits, téléphone cliquable (`devis/d-01`) ; « Chantier suivant » sur la fiche. Contre : pas de lien d'évitement (keyboard, 6 pages) ; l'accueil fait 7 écrans et répète le formulaire entier ; rangée Commune coupée à 390 px (`gabarits-item/m-01` : « Namur F »). |
| Créativité (20 %) | 6,5 | Le mur se lit sur l'accueil et les réalisations ; le survol fait sortir la brique (`h-03`, `h-04`, `h-06` : léger décalage + ombre) mais très timidement. L'appareil « décalé d'une demi-longueur » n'est pas lisible : rangs de largeurs irrégulières (`home/d-02`, `d-03`). Le concept disparaît sur 3 types de page sur 6. |
| Contenu (10 %) | 6,0 | Photos réelles de l'entreprise, BCE et accès à la profession réels, données d'exemple marquées (`devis/d-01` « exemple », fiche « Titre, texte et données d'exemple », méthode « Étape d'exemple »). Mais fiche réalisation d'une phrase sans contrainte, architecte, budget, avant/après (`item-d` d-01) ; services en énumérations brutes à majuscules incohérentes (« nivellement, Égouttage, Dalle en béton », `home/d-03`) ; méthode sans durées (`entreprise/d-04`). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 7,0 | Un H1 par page (`report.json` h1), titres distincts ; robots.txt et sitemap absents (WARN audit), cohérent avec `noindex`. |
| Animations / Transitions | 6,0 | Transitions de page capturées (`d-90..92`) ; survol : 0 `noHoverChange` sur l'accueil mais `colorOnly` sur la nav des pages intérieures et 2 `noHoverChange` sur la fiche (« Brique », « Réalisations »). |
| Accessibilité | 7,5 | 0 violation axe sur 6 pages ; focus visible (0 invisible) ; pas de lien d'évitement ; 404 racine : contraste 4,36:1 sur `.kyw-footer__note`. |
| WPO | 8,0 | CLS 0 partout ; LCP mobile freiné 1,2 à 1,6 s (accueil, devis, entreprise), 3,0 à 3,7 s (matières, fiche) ; FPS 42 à 60 ; /realisations/ ~2,6 Mo. |
| Responsive | 7,5 | Aucun débordement horizontal (7 pages × 2 largeurs) ; mur replié proprement à 390 (`home/m-01..m-04`). |
| Markup / Métadonnées | 7,0 | `noindex, nofollow`, mention « Maquette KYW, certaines données sont illustratives » et `kyw-signature` sur chaque page vérifiée. |

## Lecture étalon (palaraiffeisen.ch, frame 6)

Planche `etalon.png` (gauche `home/d-01-hero`, droite `captures/palaraiffeisen/desktop-frame-6.png`).
Réponse : **proche**. Le héros tient la comparaison sur la densité bord à bord, la régularité des joints et la netteté
des aplats ; la typographie Bodoni a plus de finesse que le mono de l'étalon. Il reste en dessous sur deux points :
l'étalon met du contenu dans chaque cellule (photos documentaires avec des personnes, textes, chiffres géants), alors
que le mur d10 se remplit plus bas de recadrages de texture répétés et d'aplats muets ; et l'étalon a un vrai
contraste d'échelle (chiffres monumentaux contre petits textes) que le gabarit n'a qu'au titre.

## Lecture métier

- **Parcours V2 (devis)** : trouvable en moins de 3 s et à 1 clic depuis chaque page (bouton noir « Devis » dans la
  barre, desktop et mobile ; brique « Demander un devis » dans le mur et CTA de fiche). Formulaire qualifiant présent
  (type, commune, surface, budget, échéance, pièces jointes, délai annoncé marqué exemple, visite offerte), mais pas en
  étapes comme le veut la fiche métier ; envoi par messagerie dit honnêtement.
- **Parcours V5 (réalisations)** : 1 clic, filtres matière / travaux / commune (communes marquées exemple), légendes
  sur chaque photo, fiche avec commune, année, surface, durée. Manquent la contrainte résolue, l'architecte, le budget
  en fourchette et l'avant / après.
- **Contenus obligatoires** : services (6 blocs) oui ; réalisations oui (fiches minces) ; méthode oui (5 étapes, sans
  durées, sans permis ni réceptions provisoire / définitive) ; demande de devis oui ; zone d'intervention oui (Malonne,
  provinces de Namur, Hainaut, Brabant wallon) ; garanties : BCE, TVA, accès à la profession oui, rien d'inventé.
- **Données d'exemple** : marquées là où elles s'affichent (délai de réponse, communes des filtres, fiches, étapes,
  TVA 6 % de la FAQ). Faits vérifiés contre `client/` : 25 ans d'expérience, deux ouvriers qualifiés et un apprenti,
  horaires 08:00-19:00, zone : tous sourcés. Aucun F0.

## Corrections, les plus rentables d'abord

1. **F1 · design** — `devis/d-00..d-05`, `home/d-05..d-07` : les aplats unis rouille / ardoise sans contenu occupent
   le tiers ou la moitié de la fenêtre autour du formulaire et lisent comme des emplacements vides. Les remplacer par
   des briques porteuses (photos de chantier, étapes de la méthode, garanties, délai, téléphone) ou resserrer le cadre
   à une rangée de briques de chaque côté.
2. **F1 · creativite** — `entreprise/d-01..d-04`, `matieres/d-01..d-04`, `maison-brique-baie-cintree/d-04..d-06` :
   la signature disparaît (listes éditoriales, grands vides, moitié basse de fiche presque vide). Poser l'équipe, les
   engagements, la méthode et les garanties en briques de texte dans le même appareil ; sur Matières, un pan de mur par
   matière ; sur la fiche, prolonger le mur avec les données du chantier et le CTA en briques.
3. **F2 · creativite** — `home/d-02`, `d-03` ; `h-03`, `h-06` : l'appareil « décalé d'une demi-longueur » ne se lit
   pas (rangs de largeurs libres) et la brique ne sort du mur que de quelques pixels. Imposer un module de brique avec
   décalage d'une demi-longueur un rang sur deux, joints couleur mortier constants, et un survol franc (sortie nette +
   ombre portée + légende qui se révèle).
4. **F2 · design** — `real-d` d-02..d-07, `home/d-01..d-04` : les mêmes recadrages de texture (brique rose, chevron
   bois, gravier, marches en pierre bleue) reviennent plus de dix fois comme bouche-trous. Limiter chaque texture à
   une occurrence par écran et puiser dans les ~60 photos réelles disponibles.
5. **F2 · contenu** — `item-d` d-01 : fiche réalisation d'une phrase. Ajouter contrainte résolue, matériaux,
   architecte, budget en fourchette (marqués exemple si non sourcés) et une paire avant / après quand les photos
   existent (fiche métier : contenu obligatoire).
6. **F2 · contenu** — `home/d-03`, `m-03` : les services sont des énumérations brutes à majuscules incohérentes
   (« nivellement, Égouttage, Dalle en béton »). Réécrire en 2 à 4 groupes courts, casse homogène.
7. **F2 · usabilite** — `devis/d-01` : formulaire d'un seul tenant ; la fiche métier attend des étapes (travaux,
   lieu, budget et échéance, pièces jointes, coordonnées) avec progression visible.
8. **F2 · contenu** — `entreprise/d-03..d-04` : méthode en 5 étapes sans durées typiques, sans permis / aides ni
   réception provisoire et définitive ; ajouter ces étapes (durées marquées exemple).
9. **F3 · usabilite** — 6 pages : pas de lien d'évitement en premier arrêt clavier ; en ajouter un.
10. **F3 · design** — nav des pages intérieures et fiche : survol couleur seule (`colorOnly`) et 2 `noHoverChange`
    (« Brique », « Réalisations ») ; ajouter soulignement ou fond.
11. **F3 · usabilite** — `gabarits-item/m-01` : la rangée Commune est coupée à 390 px (« Namur F ») sans indice de
    défilement ; passer à la ligne ou ajouter un fondu de bord.
12. **F3 · technique** — 404 : contraste 4,36:1 sur `.kyw-footer__note` (#6b787d sur #fbfaf8) ; la 404 capturée est
    celle de la racine `dist/404.html`, vérifier aussi la 404 du gabarit.
13. **F3 · technique** — `/realisations/` ~2,6 Mo : réduire les vignettes du mur (largeur ≤ 480 px, `srcset`).

## Mesuré

LCP mobile freiné 1,2 à 3,7 s, CLS 0 sur 7 pages ; FPS desktop 55 à 61, mobile 42 à 60 ; 0 violation axe sérieuse
hors 404 racine (1, contraste) ; aucun débordement ; `noHoverChange` 2 (fiche), `colorOnly` 2 à 3 par page intérieure ;
mouvement réduit sans texte caché ; audit 0 FAIL, 2 WARN (robots.txt, sitemap). Non noté : la sensation du mouvement.

## Verdict

**A_REVISER** — note du critique 6,6 < seuil 8 ; étalon `proche` ; 0 F0, 2 F1 (aplats muets autour du devis et de
l'accueil, signature absente des pages intérieures).
