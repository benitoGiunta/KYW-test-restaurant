# Jury 1 — gabarits/avocats-d14 (« Le fil à deux voies »)

Estimation, sans lien avec Awwwards. **Auto-score aveugle au code** : aucun outil de sous-agent dans cette session,
donc le critique n'est pas indépendant au sens de la skill `jury` ; le jury n'a lu ni le code source, ni DESIGN.md, ni
jury précédent, seulement les captures, les mesures et `fiche-metier.json`. Rubrique : `.claude/skills/jury/references/quality-bar.md`.
Preuves : `.shots-avocats-d14-jury1/` (home, gabarits-item = `/matieres/famille/`, 404, plus captures ciblées
`x-rendez-vous/`, `x-honoraires/`, `x-avocats/` faites en passe 1 sur le port 4527), audit `.logs/avocats-d14-jury1-audit.log`.
Date : 23/12/2026, 6 pages.

**L'idée, telle que le critique la lit :** une question de justiciable (« Comment divorcer ? ») posée en grand serif,
d'où part une route vert bouteille qui se divise en deux voies nommées ; on choisit sa voie et on lit les réponses du
cabinet le long d'un rail ponctué de pastilles corail. Lecture conforme au pitch de d14.

**Note pondérée stricte du critique : 6,9** (0,4 × 6,7 + 0,3 × 7,0 + 0,2 × 7,2 + 0,1 × 7,0)
**Estimation jury : environ 8,0** (stricte + 1,1)
**Bande (estimation) :** Site of the Day range (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,7 | `home/d-01-hero` : la fourche pleine largeur, le serif à italique et le blanc cassé font un premier écran net et calme. Mais : marge du titre à 33 px alors que logo, nav et tout le reste du site sont à 112 px (`home/d-01`, `gabarits-item/d-01`) ; raccord visible (marche) entre le tronc et la fourche vers x 560-600 (`home/d-01`, `gabarits-item/d-01`) ; page matière : deux titres d'affiche empilés sur deux marges différentes (« Droit de la famille » à 112 px, « Comment divorcer ? » à 33 px) sous une liste de 9 liens soulignés séparés par des virgules (`gabarits-item/d-01`) ; sous le pli, typographie par défaut : puces natives, intertitres plus petits que le corps (`home/d-05`, `d-06`), grille de matières à 9 cartes grises dont une orpheline (`home/d-04`) ; mobile : la fourche devient un peigne rectangulaire et la jambe de « divorcer ? » touche le rail (`home/m-01`). |
| Usabilité (30 %) | 7,0 | « Rendez-vous » permanent en nav desktop et en barre collante mobile (`home/m-01`…`m-06`) ; formulaire de demande clair, qualifiant (particulier/entreprise, matière, urgence, protection juridique) avec avertissement de confidentialité (`x-rendez-vous/d-02`) ; 0 erreur console, 0 requête en échec, LCP mobile 1 092 ms, CLS 0 (`summary.json`). Contre : sur `/rendez-vous/` et `/honoraires/`, les deux ou trois choix de la page sont des liens de 14 px sous de grosses pastilles qui ne sont pas cliquables en apparence (`x-rendez-vous/d-01`, `x-honoraires/d-01`) ; onglet « Divorce » et logo sans retour au survol, « Exposer ma situation » change seulement de couleur (`home/h-01`, `h-03`, `h-06`, report.json hover) ; FPS scroll mobile 40 sur l'accueil. |
| Créativité (20 %) | 7,2 | Le signe de la route qui bifurque est propre au métier (une question juridique a des voies), lisible en vignette, et repris en rail + pastilles sur toutes les pages (`x-avocats/d-01`, `x-honoraires/d-01`, `x-rendez-vous/d-01`) ; volet de page vert en transition (`home/d-90-transition-a/b`). Mais la répétition du même rail sur chaque page tourne au composant, et « Les autres fils » redonne la fourche en deux rectangles plats (`home/d-03`), ce qui affaiblit le signe au lieu de le varier. |
| Contenu (10 %) | 7,0 | Textes réels du cabinet (FAQ, matières en situations « Je suis cité… », taux 125 € HTVA et frais sourcés dans `client/donnees.json`) ; étapes du premier rendez-vous et pièces à apporter marquées « exemple » là où elles s'affichent (`x-rendez-vous/d-02`) ; mention « Maquette KYW, certaines données sont illustratives » au pied des 17 pages. Contre : « collaborateur » pour quatre avocates (`x-avocats/d-01`) ; 16 phrases répétées 2× sur les pages matières (audit) ; le divorce occupe l'accueil puis réapparaît dans « Les autres fils » (`home/d-03`). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | h1 unique par page selon report.json, mais la page matière affiche visuellement deux titres d'affiche ; robots.txt et sitemap présents dans dist mais hors racine servie (WARN audit). |
| Animations/Transitions | 7 | Volet de transition entre pages (`d-90-*`), retour arrière propre (`d-92-back`) ; pas de mouvement au repos ni en mouvement réduit. 2 cibles primaires sans changement au survol. |
| Accessibilité | 7 | 0 violation axe sérieuse sur home et matière ; 404 : contraste 4,36:1 sur `.kyw-footer__note` ; focus visible (`k-02`) mais 2 liens d'ancre sans focus visible (`#voie-accord`, `#voie-juge`) ; `skipLinkFirst` false. |
| WPO | 8 | LCP mobile throttlé 1 092 / 1 028 ms, CLS 0, page la plus lourde ~169 KB. |
| Responsive | 7 | Aucun débordement ; barre collante mobile ; la fourche perd sa courbe en mobile (`m-01`). |
| Markup/Méta-données | 7 | 0 FAIL, 60 WARN (phrases répétées, robots/sitemap). |

## Lecture étalon (sidweberlaw, desktop-haut)

Planche à deux : `.shots-avocats-d14-jury1/etalon-planche.png` (gauche `home/d-01-hero`, droite
`data/portfolio-avocats/captures/sidweberlaw/desktop-haut.png`).

- **Composition :** d14 tient le « seul objet fort » demandé : la route occupe toute la largeur sous la question, se lit
  en vignette comme un signe unique. Égal sur ce point.
- **Typographie :** même registre serif à italique sur la seconde moitié du titre (« Comment / *divorcer ?* » contre
  « Here To / *Light The Way* »). Le titre d14 fait ~7 vw, conforme au cahier. Égal.
- **Soin du détail :** en dessous. L'étalon encadre tout d'un réseau de filets et de cellules alignés au pixel (en-tête
  en cases, points cardinaux, bord de photo) ; d14 a un titre décalé de 80 px par rapport à la grille de l'en-tête et un
  raccord visible dans la route, et ses sections sous le pli retombent dans le gabarit standard.
- **Verdict étalon : `proche`** (premier écran au niveau ; finition et frames suivantes en dessous).

## Lecture métier

- **Parcours principal (V1 prise de rendez-vous, V2 exposer sa situation) :** trouvable en moins de 3 s et à 1 clic
  depuis chaque page : bouton « Rendez-vous » en nav desktop sur les 6 pages capturées, barre collante mobile ; « Exposer
  ma situation » dans le hero. Durée et coût du premier rendez-vous non annoncés : le cabinet ne les publie pas, le pitch
  interdit de les inventer ; la page renvoie aux honoraires. Conforme.
- **Contenus obligatoires :** Matières (9, en situations concrètes) oui ; Avocats (fiches, statut, portrait réel ou
  initiales) oui ; Honoraires et frais (taux, TVA 21 %, frais, débours) oui ; Premier rendez-vous (3 étapes, pièces à
  apporter, conflit d'intérêts) oui ; Contact et accès (adresse, téléphone, courriel, heures) oui ; Mentions
  déontologiques (Barreau de Namur, lien AVOCATS.BE, mentions légales, vie privée) oui.
- **Données d'exemple :** badges « exemple » sur les étapes et la liste « À apporter » (`x-rendez-vous/d-02`) ; mention
  générale au pied de page. Aucune donnée inventée non marquée relevée (taux et frais vérifiés dans `client/donnees.json`).

## Corrections, les plus rentables d'abord

1. **F1 · design** — Grille du hero : le titre et le chapô de l'accueil et des pages matières sont à 33 px du bord alors
   que logo, nav et contenu sont à 112 px (`home/d-01`, `gabarits-item/d-01`, `k-02`). Aligner le hero sur la même
   colonne de 112 px (la route seule reste à fond perdu).
2. **F1 · design** — Page matière : deux titres d'affiche concurrents empilés (« Droit de la famille » 112 px puis
   « Comment divorcer ? » 33 px) sous 9 liens soulignés en ligne séparés par des virgules (`gabarits-item/d-01`). Faire
   de « Droit de la famille » un surtitre (comme « DROIT DE LA FAMILLE » sur l'accueil) et la liste des matières un fil
   d'Ariane ou un sélecteur compact, pour qu'un seul titre porte la page.
3. **F2 · design** — Raccord visible entre le tronc et la fourche (marche de quelques px vers x 560-600,
   `home/d-01`, `gabarits-item/d-01`) : un seul tracé continu ; c'est le signe du site, il doit être parfait.
4. **F2 · usabilite** — Sur `/rendez-vous/`, `/honoraires/`, `/avocats/`, les choix sont des liens de 14 px sous des
   pastilles muettes (`x-rendez-vous/d-01`, `x-honoraires/d-01`, `x-avocats/d-01`). Rendre la pastille et son libellé
   une seule cible, libellé en serif 20-24 px, avec un état survol (la pastille se remplit ou glisse sur le rail).
5. **F2 · design** — Sous le pli de l'accueil : puces natives, intertitres plus petits que le corps, colonnes de hauteur
   très inégale (`home/d-05`, `d-06`) ; grille des matières avec une 9e carte orpheline (`home/d-04`). Intertitres en
   serif 22-26 px, puces remplacées par des tirets ou pastilles du système, grille 3 × 3.
6. **F2 · creativite** — « Les autres fils » rend la fourche en deux rectangles plats et redonne le divorce déjà vu
   (`home/d-03`). Dessiner chaque fil en petite fourche (même tracé que le hero, à échelle réduite) et ouvrir par
   défaut un autre fil que celui du hero.
7. **F2 · design** — Mobile : la fourche devient un peigne et le rail touche la jambe de « divorcer ? » (`home/m-01`).
   Garder une courbe (même en vertical) et 24 px d'air sous le titre.
8. **F2 · usabilite** — Survol : onglet « Divorce » et logo sans retour, « Exposer ma situation » couleur seule
   (`h-01`, `h-03`, `h-06`). Soulignement qui se trace ou décalage sur ces cibles primaires.
9. **F2 · contenu** — « collaborateur » pour Me Bayet, Me van Helleputte, Me Colot, Me Pierard (`x-avocats/d-01`) :
   « collaboratrice ».
10. **F3 · technique** — 404 : contraste `.kyw-footer__note` 4,36:1 (fond #fbfaf8) ; focus non visible sur les ancres
    `#voie-accord`, `#voie-juge` ; lien de saut pas premier arrêt (`skipLinkFirst` false).
11. **F3 · contenu** — 16 phrases répétées 2× sur les pages matières (audit) ; « Tout le mode de calcul » collé au
    paragraphe suivant sans espace (`home/d-07`).

## Mesuré

LCP mobile 1 092 ms (home), 1 028 ms (matière) ; CLS 0 / 0,002 ; FPS scroll mobile 40 (home), 54 (matière) ; 0 erreur
console ; axe sérieux 0 (home, matière), 1 (404, contraste) ; débordement non ; `noHoverChange` 2 par page ; `colorOnly`
2 par page ; mouvement au repos non ; audit 0 FAIL, 60 WARN. Non noté : le ressenti du mouvement (images fixes).

## Verdict

Estimation jury 8,0 ≥ seuil 8, étalon `proche`, 0 F0, mais **2 F1** (grille du hero, double titre des pages matières).

**A_REVISER**
