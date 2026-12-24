# Jury 1 : installation-electrique-d01 (direction d01 « Différentiel relevé »), passe 1

Estimation, sans lien avec Awwwards. **Auto-notation** (pas de critique indépendant : l'outil Agent n'est pas
disponible dans cette session, le sous-agent aveugle n'a pas pu être lancé). Le juge n'a pas construit le site et n'a pas
lu son code source, mais il avait lu le pitch de la direction avant de noter : la note n'est pas aveugle au concept.
Base : 7 types de pages (accueil, dépannage, services, devis, réalisations, conformité, 404), le 23/12/2026.

Preuves : `.shots-installation-electrique-d01-jury1/` (home, gabarits-item = dépannage et 404 par l'agent captures ;
services, devis, realisations, conformite ajoutés par ce jury, `shoot.mjs --hovers 4`, port 4501). Audit :
`.logs/installation-electrique-d01-jury1-audit.log`. Planches : `<page>/planche.png`, `etalon-d01.png`, `hover.png`, `mix.png`.

**L'idée, telle que lue à l'écran :** un électricien d'urgence dont le site s'ouvre courant coupé et se rallume quand
on relève un disjoncteur dessiné, le numéro restant le seul élément lisible dans le noir.

**Note stricte du critique : 7,1** (0,4 × 6,9 + 0,3 × 7,2 + 0,2 × 7,6 + 0,1 × 7,0 = 7,14)
**Estimation jury : environ 8,2** (stricte + 1,1, `calibration.md`)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,9 | `home/d-01-hero` : fond noir, grotesque serrée, numéro en mono rouge, un seul objet, très tenu. `home/d-92-back` : l'état allumé repose sur une photo de téléphone molle (meubles flous, grain). Les héros intérieurs (`services/`, `realisations/`, `conformite/`, `devis/` d-01, m-01) répètent le disjoncteur collé en bord gauche de la photo, bouton « Couper le courant » à cheval : effet d'autocollant, photo masquée. Sous le pli, listes en petit corps sur fond crème et moitiés droites vides (`gabarits-item/d-03`, `conformite/d-03`, `services/d-03`). |
| Usabilité (30 %) | 7,2 | Numéro dans la barre sur toutes les pages, barre basse « Appeler / Demander un devis » sur mobile (`home/m-02`…`m-06`), lien d'évitement en premier arrêt (`keyboard.stops[0]` « Aller au contenu »), focus visible (`home/k-02`, `k-03`), 0 violation axe sur les 6 pages du gabarit. Survol : « Appeler » se remplit en rouge (`hover.png` h-03), mais le disjoncteur (h-01 : soulignement et léger éclaircissement), le numéro (h-02 : soulignement seul) et le logo (h-06 : rien, `noHoverChange`) ne répondent pas dans le langage du site. Menu mobile en grille 3 × 2 de grands liens : ~25 % du premier écran (`*/m-01-hero`). |
| Créativité (20 %) | 7,6 | Une commande change l'état de toute la page (`home/d-01` → `d-92`), reprise partout : « Circuit 01…09 » en surtitre, 404 « Ce circuit ne mène nulle part : le levier est en bas ». Phrase révélée mot à mot (`home/d-02` : « une prise, un point lumineux » encore gris). L'idée tient au métier et à la consigne de sécurité. Limites : objet plat, sans matière ; la phrase et le levier sont les seuls moments. |
| Contenu (10 %) | 7,0 | Contenu réel du client et honnête : tarifs « à partir de » publiés, certifications « à confirmer, aucune n'est publiée », garantie câblage 5 ans / 2 ans, communes citées, encadré 112 (`gabarits-item/d-03`). Faiblesses : légendes de réalisations qui répètent le titre (« Tableau électrique. / Tableau électrique. », `realisations/m-03`), sans commune, année ni matériel ; parcours conformité réduit à 3 lignes (`conformite/d-03`). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,5 | audit 0 FAIL ; `robots.txt` et sitemap présents dans le dossier du gabarit (WARN = faux négatif, racine servie différente) |
| Animations/Transitions | 6,5 | bascule et révélation de phrase lisibles en stills ; survols faibles sur le levier et le numéro ; aucune transition de page marquée (`home/d-90-transition-*`) |
| Accessibilité | 8,0 | 0 violation axe sur les 6 pages du gabarit, lien d'évitement, focus visible, mouvement réduit sans mouvement (`reduced.moving: false`) |
| WPO | 7,5 | LCP mobile 1,2 à 2,4 s (accueil 1168 ms, conformité 2424 ms), CLS 0 partout ; réalisations ~2,1 Mo dont 2,0 Mo d'images |
| Responsive | 7,5 | aucun débordement ; mesure jury des éléments de `main` hors écran à 360 et 390 px sur les 10 pages : 0 |
| Balisage/Méta | 7,5 | `noindex` sur les 10 pages, mention « Maquette KYW, certaines données sont illustratives » au pied |

## Lecture étalon : `proche`

Planche `.shots-installation-electrique-d01-jury1/etalon-d01.png` (haut : `home/d-01-hero` et `home/d-92-back` ;
bas : basepower `desktop-frame-4` et `desktop-haut`).
- Atteint : une seule commande qui change l'état de toute la page sans rechargement, lisible au premier regard (le levier
  et son bouton « Rétablir le courant ») ; phrase révélée mot à mot sans image (`home/d-02`) ; même retenue (un fond, un
  titre, un objet).
- En dessous : le soin. Basepower dessine son objet (maison illustrée, interrupteur GRID ON intégré à l'image) ; ici le
  disjoncteur plat est posé sur la jointure texte/photo et la photo allumée est une photo de téléphone floue. La
  composition du héros allumé n'est pas tenue comme celle du héros éteint.

## Lecture métier

- Parcours principal (appeler, V3) : trouvable en moins de 3 s et à 1 clic depuis chaque page (numéro dans la barre
  desktop, barre basse mobile, bouton « Appeler » dans chaque héros). Devis (V2) : 1 clic via « Contact » et « Demander un
  devis » ; formulaire qualifiant présent (type de travaux, type et année du bâtiment, commune, PV de contrôle et photos
  du tableau en pièces jointes, échéance), marqué « Formulaire de démonstration : rien n'est envoyé ».
- Contenus obligatoires : services par situation (oui, `services/`), urgence et consignes (oui, `depannage/`), zone
  (oui, communes, `zone/`), certifications (oui, honnêtement « à confirmer »), devis qualifiant (oui), réalisations (photos
  réelles mais sans commune, année, matériel ni filtre), parcours RGIE (partiel : 3 étapes, documents, prix ; manquent la
  visite de l'organisme agréé et le partage électricien / organisme).
- Données d'exemple marquées là où elles s'affichent : consigne du héros (« * Consigne illustrative rédigée pour la
  maquette, à valider par Dyvelec »), consignes dépannage, formulaire. Rien d'inventé non marqué relevé.

## Corrections, les plus rentables d'abord

1. **F2 design** — Héros intérieurs (`services/`, `realisations/`, `conformite/`, `devis/` d-01 et m-01) : le
   disjoncteur est collé sur le bord gauche de la photo et son bouton déborde dessus. Le sortir de la photo (colonne
   propre ou petit témoin dans la barre) et rendre la photo entière, ou le réserver à l'accueil et au dépannage.
2. **F2 design** — État allumé de l'accueil (`home/d-92-back`) : la photo du ruban LED est molle et peu cadrée. Recadrer
   serré sur le ruban et le plan de travail, ou traiter l'image (contraste, grain maîtrisé) pour que le moment signature
   égale le héros éteint.
3. **F2 usabilité** — Survols (`hover.png`) : le levier (h-01) ne bouge pas, le numéro (h-02) ne fait que se souligner, le
   logo (h-06) ne réagit pas. Donner au levier un geste physique (il se soulève de quelques pixels, ombre), au numéro le
   même remplissage rouge que « Appeler ».
4. **F2 contenu** — Réalisations (`realisations/m-03`) : la légende répète le titre. Ajouter commune, année, matériel
   quand Dyvelec les publie (château d'Annevoie : TEKNA est déjà là), sinon une ligne de contexte par photo ; filtre par
   type.
5. **F2 contenu** — Conformité (`conformite/d-03`, `d-04`) : ajouter l'étape « visite de l'organisme agréé », le partage
   de ce que fait l'électricien et l'organisme, et expliquer le délai de 18 mois ; la page est la plus mince du site.
6. **F2 design** — Desktop sous le pli (`gabarits-item/d-03`, `services/d-03`) : corps des lignes trop petit (~13 px) et
   moitiés droites vides. Monter à 16-17 px et resserrer la grille.
7. **F3 design** — Menu mobile (`*/m-01-hero`) : grille 3 × 2 de grands liens qui pousse le titre au quart de l'écran.
   Réduire le corps ou passer à une ligne défilante.
8. **F3 contenu** — Audit : « à partir de 55 € HTVA » répété 2 fois sur `services/` ; varier ou fusionner.
9. **F3 technique** — `home` en mouvement réduit : `reduced.hiddenText: 1` ; vérifier quel texte reste masqué (probablement
   un mot de la phrase révélée) et l'afficher en entier sous `prefers-reduced-motion`.

Note hors gabarit : la 404 capturée est celle de la racine de `dist/` (« maquettes de sites de restaurants namurois »,
contraste du pied 4,36:1), pas `404.html` du gabarit, qui existe et reprend le concept.

## Verdict : ACCEPTE

Estimation jury environ 8,2 ≥ seuil 8 ; étalon `proche` ; 0 F0, 0 F1. Les F2 ci-dessus restent à traiter si une passe
de finition est prévue. Réserve : auto-notation faute de sous-agent ; un critique aveugle pourrait noter plus bas le
Design (héros intérieurs répétitifs).
