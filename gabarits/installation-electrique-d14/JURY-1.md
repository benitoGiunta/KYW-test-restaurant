# Jury 1 — installation-electrique-d14 « Tableau ouvert » (Dyvelec)

Estimation, sans lien avec Awwwards. **Auto-évaluation** (aucun outil de sous-agent disponible dans cette session) :
notes tirées des seules captures et mesures, sans lecture du code source, de DESIGN.md ni des jurys précédents ; le
pitch et l'étalon n'ont été lus qu'après les notes (pour les deux lectures ajoutées). Le score n'est donc pas celui d'un
critique neuf : à confirmer par un critique indépendant à la passe suivante.

Preuves : `.shots-installation-electrique-d14-jury1/` (home, remplacement-tableau, 404 ; QA-jury1.md) et captures
ciblées ajoutées `.shots-installation-electrique-d14-jury1-cible/` (devis, depannage, realisations), serveur sur
`dist/` port 4527 (arrêté). Mesures ajoutées : débordement des éléments de `main` à 360 et 390 px sur les 12 pages
(`.logs/jury-d14-overflow.log`) ; liens `tel:` visibles sur mobile (`.logs/jury-d14-tel2.log`). Planche étalon :
`.shots-installation-electrique-d14-jury1/etalon-planche.png`. 23/12/2026, 6 pages vues.

**L'idée, telle que lue :** la photo d'un vrai tableau électrique posé par l'artisan, sur fond charbon, qu'on « ouvre »
organe par organe avec un accordéon qui cadre la photo sur chaque élément.

**Note stricte du critique : 6,7** (0,4 × 6,5 + 0,3 × 7,0 + 0,2 × 6,5 + 0,1 × 7,0)
**Estimation jury : environ 7,8** (stricte + 1,1)
**Bande :** Site of the Day range (7,2 et plus), sous le seuil du run (8).

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,5 | + palette charbon / ocre et titrage mono tenus partout (home d-01, depannage d-01, realisations d-01) ; hero en deux colonnes accordéon / photo cadrée « Repère Q1 » net de composition. − Photo du hero floue et compressée au zoom (home d-01 : blocs JPEG sur le différentiel Q1) ; sous la ligne de flottaison, sections génériques : cartes 01/02/03 (d-03), FAQ à triangles natifs avec colonne gauche vide sur la moitié de la largeur (d-05), champs fichier natifs « Choose File » et date « mm/dd/yyyy » non stylés (d-06). Échelle typographique modeste face à l'étalon. |
| Usabilité (30 %) | 7,0 | + « Devis » ocre et téléphone dans l'en-tête desktop de chaque page (d-01 de toutes les pages) ; formulaire qualifiant avec PV et photos en pièces jointes (d-06) ; lien d'évitement « Aller au contenu » en premier arrêt (k-01), focus visible, 0 noVisibleFocus ; 0 débordement à 360/390. − Sur mobile, aucun bouton d'appel visible : le seul `tel:` est dans le menu `details.menu` fermé (m-01 à m-06, tel2.log) ; formulaire en un seul long bloc sans délai de réponse annoncé. |
| Créativité (20 %) | 6,5 | + L'accordéon qui pilote le cadrage de la photo d'un vrai tableau est une idée propre au métier et lisible en 3 s (home d-01, d-91). − La même formule (titre mono, accordéon à gauche, photo cadrée à droite) est reprise à l'identique sur home, remplacement-tableau, depannage et devis, avec le même cadrage du différentiel sur home et depannage (depannage d-01 / home d-01) : l'idée devient un gabarit répété ; le reste des pages est conventionnel. |
| Contenu (10 %) | 7,0 | + Données réelles du client (adresse, TVA, horaires, forfaits « à partir de 55 € HTVA » de dyvelec.be), photos de chantier réelles (realisations d-01 à d-04), témoignage sourcé « site de l'entreprise » (d-04), règle des 18 mois RGIE (d-03), textes pédagogiques par organe. − Réalisations sans commune ni année sauf Annevoie (realisations d-02) ; dépannage sans consigne « en attendant » (couper, ne pas réarmer) ni frais de déplacement ; bloc « Garanties » titré « Câblage structuré … (Cisco, Ubiquiti) » sur la home (d-04). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 7,0 | un h1 par page (overflow.log), JSON-LD `Electrician` complet ; noindex imposé par la maquette ; WARN robots/sitemap de l'audit = racine du dépôt, pas le gabarit. |
| Animations / transitions | 6,5 | volet de transition de page (home d-90-transition-b), recadrage de la photo à l'ouverture d'un organe ; `reduced.moving: true` (quelque chose bouge encore en mouvement réduit) ; 3 cibles sans changement au survol dont la marque et l'organe ouvert. |
| Accessibilité | 7,5 | 0 violation axe sur home et fiche (QA-jury1), lien d'évitement, focus visible ; 13 contrastes à revoir ; la 404 capturée est celle de la racine du dépôt (non imputable au gabarit). |
| WPO | 8,0 | LCP mobile 1,3 à 1,7 s, CLS ≤ 0,004, 58 à 61 FPS ; /realisations/ ~1,55 Mo. |
| Responsive | 7,0 | 0 élément de `main` hors écran à 360 et 390 sur 12 pages ; empilement propre (m-01 à m-06) ; photo du hero réduite à 300 px de large sur mobile. |
| Markup / métadonnées | 7,0 | lang fr, og.jpg, titres de page distincts ; mention « Maquette KYW » et pied KYW présents (d-07). |

## Lecture étalon (span.io, `captures/span/desktop-frame-3.png` et `desktop-haut.png`)

Planche : `.shots-installation-electrique-d14-jury1/etalon-planche.png` (home d-01, remplacement-tableau d-01, span).
Verdict : **`proche`**. Le gabarit tient la comparaison sur la composition (fond sombre, tableau traité en objet,
accordéon qui pilote la vue : c'est exactement le « à égaler ») et sur la tenue de la grille. Il reste en dessous sur
deux points visibles : la netteté de la photo (span : objet studio net ; d14 home : recadrage d'une petite déclinaison,
flou et compressé ; la photo de remplacement-tableau, non zoomée, est nette) et l'échelle typographique (titrage span
monumental sur trois lignes, d14 titre mono à ~60 px).

## Lecture métier

- **Parcours principal V2 (devis)** : bouton « Devis » ocre dans l'en-tête sur chaque page, desktop et mobile, à 1
  clic ; trouvable en 3 s. OK. Formulaire qualifiant présent (type de travaux, bâtiment, année, commune, PV, photos,
  échéance) mais en un seul bloc, sans délai de réponse ni mention de visite technique (fiche : preuves V2).
- **V3 (urgence, secondaire ici, essentiel dans la fiche)** : numéro dans l'en-tête desktop et bouton « Appeler » sur
  depannage et devis ; **sur mobile, aucun numéro visible sans ouvrir le menu** (contenu obligatoire « bouton d'appel
  persistant sur mobile » absent).
- **Contenus obligatoires** : services par besoin (travaux) OK ; parcours RGIE (conformite-rgie, 18 mois, documents)
  OK ; réalisations OK mais sans commune/année ; zone d'intervention (13 communes) OK ; certifications présentes et
  marquées « mention illustrative » OK ; devis qualifiant partiel (une étape, pas de délai) ; urgence et contact
  direct partiel (mobile).
- **Données d'exemple marquées** : certifications « à confirmer (mention illustrative) » là où elles s'affichent,
  formulaire « de démonstration : rien n'est envoyé », mention de pied de page. Rien d'inventé non marqué relevé.

## Corrections, les plus rentables d'abord

1. **F1 · usabilite** — m-01 à m-06 : sur mobile, aucun appel visible ; le lien « Appeler » vit dans `details.menu`
   fermé. Ajouter un bouton d'appel persistant (barre basse ou icône téléphone dans l'en-tête à côté de « Devis ») sur
   toutes les pages à 390 px.
2. **F2 · design** — home d-01 (et depannage d-01) : photo du hero floue au zoom. Servir pour le recadrage une
   déclinaison ≥ 1600 px (source 3456 × 4608 disponible) ou recadrer à la source pour chaque repère, afin que Q1, K1/K2,
   F1–F15 restent nets ; c'est l'écart principal avec l'étalon.
3. **F2 · creativite** — home d-01, depannage d-01 : même photo, même cadrage du différentiel, même mise en page sur
   4 pages. Donner à chaque page son organe et son cadrage propres (dépannage : le différentiel déclenché ou un
   disjoncteur ; devis : la vue entière, déjà fait) et varier la position du bloc photo (pleine largeur, ou à gauche).
4. **F2 · design** — d-05 : section « Questions » avec la moitié gauche vide et des triangles natifs. Reprendre les
   +/− et le filet ocre de l'accordéon du hero, et occuper la colonne gauche (consigne, lien FAQ ou photo).
5. **F2 · design** — d-06 : champs fichier natifs (« Choose File ») et date native non stylés. Zone de dépôt stylée en
   français (« Ajouter des photos du tableau ») et champ date au format jj/mm/aaaa.
6. **F2 · contenu** — devis : annoncer le délai de réponse et dire si la visite technique est gratuite ou facturée
   (seulement si la donnée client existe, sinon marquer illustratif) ; envisager le découpage en 2 à 3 étapes.
7. **F2 · contenu** — depannage : ajouter « en attendant : couper le circuit, ne pas réarmer un différentiel qui
   redéclenche » et les frais de déplacement s'ils sont prouvés.
8. **F2 · contenu** — realisations d-02 à d-04 : ajouter commune et année quand les données client les donnent ; sinon
   le dire sur la fiche.
9. **F3 · technique** — `reduced.moving: true` : couper le recadrage animé et le volet de transition sous
   `prefers-reduced-motion`.
10. **F3 · design** — h-04 « Voir le remplacement de tableau » ne change que de couleur ; h-06 marque sans retour au
    survol : soulignement animé ou flèche pour les liens texte.
11. **F3 · contenu** — d-04 : le bloc « Garanties » est sous-titré « Câblage structuré … (Cisco, Ubiquiti) » ; titrer
    la garantie (« 5 ans sur les travaux, 2 ans sur le matériel ») et laisser le câblage structuré aux services.

## Mesuré

LCP mobile 1316 ms (home), 1688 ms (fiche) ; CLS ≤ 0,004 ; FPS 58 à 61 ; 0 violation axe serious sur les pages du
gabarit (la violation de contraste de la 404 vient de la 404 de la racine du dépôt) ; 0 débordement de `main` à 360 et
390 sur 12 pages ; noHoverChange 3 (home) et 3 (fiche), colorOnly 1 ; idleMotion false ; reduced.moving true ; audit
0 FAIL, 3 WARN (phrase « à partir de 55 € HTVA » répétée sur tarifs, robots et sitemap au niveau de la racine).
Non noté : ce que des images fixes ne montrent pas (sensation du recadrage, fluidité de la transition).

## Verdict

**A_REVISER** — estimation jury ≈ 7,8 < 8 ; étalon `proche` ; 0 F0 ; **1 F1** (appel absent sur mobile).
Les corrections 1 à 3 sont celles qui font le plus monter la note.
