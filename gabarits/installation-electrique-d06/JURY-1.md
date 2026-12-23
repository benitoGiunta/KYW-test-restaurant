# JURY 1 — installation-electrique-d06 « Tarif affiché »

Ceci est une estimation : KYW n'est pas affilié à Awwwards. **Auto-évaluation, pas un critique indépendant** : ce run
n'avait pas d'outil pour lancer un sous-agent. La note vient donc du juré lui-même, sur preuves seules (captures et
mesures, sans lire le code source, DESIGN.md, FICHE.md ni les jurys précédents ; il a seulement lu avant de noter le
pitch et l'étalon de la direction). Date : 23/12/2026.

Preuves : `.shots-installation-electrique-d06-jury1/` (home, tarifs, 404 racine : desktop 1440, mobile 390, reduced,
clavier, paires hover), audit sur 24 pages (QA-jury1.md). Captures ciblées en plus (serveur sur le port 4511, arrêté) :
pleine page à 1440 et 390 de devis, services, services/depannage, realisations, conformite-rgie, zone, contact et
404 du gabarit (scratchpad `jd06/`). Mesure à 390 : 0 élément de `main` hors écran sur ces 8 pages.

**L'idée telle que le juré la lit :** un électricien qui affiche ses prix d'emblée, sur une feuille de tarifs à
gros chiffres rouges « à partir de … € HTVA », avec le numéro de dépannage à côté.

**Note stricte du juré : 6,94** (0,4 Design + 0,3 Usabilité + 0,2 Créativité + 0,1 Contenu)
**Estimation jury : 8,04** (note stricte + 1,1)
**Fourchette d'après l'estimation :** Site of the Day (7,2 et plus), mais juste à la limite du seuil 8.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,8 | `home/d-01-hero` : feuille de tarifs nette (Grotesk noir, chiffres rouges géants, pointillés de menu, filets), palette crème, noir et rouge tenue partout. Moins : sur le premier écran desktop, la colonne grise « Dépannage » reste vide sur environ 350 px au repos ; dans `home/d-02` et `d-03`, le texte « Au-delà du forfait » et « Où Dyvelec intervient » n'occupe que la moitié gauche et la droite reste vide ; `d-devis` : un formulaire sur 25 % de la largeur avec 75 % de vide ; la même feuille de tarifs revient sur 6 pages (home, tarifs, services, devis, contact, zone) ; les sous-lignes de services sont à environ 11 px |
| Usabilité (30 %) | 7,4 | Numéro visible sans défiler sur `m-01-hero` ; barre fixe « Appeler / Devis » sur mobile (`m-devis`, `m-services`) ; « Devis » est dans l'en-tête de chaque page desktop ; formulaire qui qualifie la demande (type de travaux, année, commune, PV et photos du tableau en pièce jointe, échéance) ; premier arrêt clavier « Aller au contenu », focus visible ; les boutons survolés se remplissent (h-01 à h-04). Moins : les boutons « Demander ce forfait » sont petits sur desktop ; le logo ne réagit pas au survol (h-06) |
| Créativité (20 %) | 6,6 | Le concept « le prix d'abord » se lit en 1 s ; au défilement de `tarifs/d-02`, la photo du chantier apparaît dans la colonne ; la 404 du gabarit dit « Ce prix-là n'existe pas. Les vrais sont sur l'accueil. ». Mais sous le hero, la home enchaîne des sections modèles (engagements numérotés, garanties, FAQ) sans rien de la direction |
| Contenu (10 %) | 6,8 | Les prix, les photos de chantier légendées et l'avis client (avec sa source) sont réels. Moins : sur la home, la phrase « Je vous établirai un devis précis… » paraît deux fois (`d-02`, `d-04`), et « Transparence des tarifs » puis « Transparence » se suivent ; « Une approche 100 % personnalisée » coupé en « 100 / % » (`m-04`) ; « Certifications : à confirmer » sur la home ; la page dépannage ne dit pas quoi faire en attendant l'électricien |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | audit 0 FAIL ; robots.txt et sitemap présents dans le dossier du gabarit (l'avertissement porte sur la racine) |
| Animations/Transitions | 6,5 | paires hover remplies ; `idleMotion: false`, ce qui convient à ce concept ; photo de la colonne qui suit la ligne active |
| Accessibilité | 7,5 | 0 violation axe sur home et tarifs ; lien d'évitement ; focus visible (`k-01` à `k-04`) |
| WPO | 8 | LCP mobile 1 004 ms, CLS 0 ; la page la plus lourde, `realisations`, fait 2,4 Mo |
| Responsive | 7,5 | m- : la ligne de prix se réorganise proprement (vignette, légende, pointillés, prix) ; barre d'action fixe ; aucun débordement |
| Markup/Méta | 7 | noindex et mention « Maquette KYW » présents ; pied KYW |

## Lecture étalon (ren-el.dk) — `proche`
Planche : hero de d06 / `captures/ren-el/desktop-haut.png`. **Lisibilité du prix** : d06 fait au moins aussi bien que
ren-el, avec quatre prix lisibles au premier écran, ce que ren-el n'affiche pas d'emblée. **Composition** : propre, une
feuille horizontale et une colonne, sans escalier, comme le demande `a_egaler`. **Typographie** : ferme et en place.
**Soin du détail** : en dessous de ren-el, qui montre une vraie photo d'artisan, une preuve sociale (4,9/5, prix
d'artisan de l'année) et une hiérarchie de CTA en couleur. Chez d06, au repos, la colonne photo est un aplat vide et
aucune preuve de confiance n'apparaît au premier écran.

## Lecture métier
- **Parcours V2 (devis)** et **V3 (dépannage)** : on les trouve en moins de 3 s et à 1 clic depuis chaque page
  (« Appeler » et « Devis » dans l'en-tête desktop, barre fixe sur mobile, numéro au premier écran).
- **Contenus obligatoires** : services par besoin (présents, avec prix ou « sur devis »), réalisations (12 fiches avec
  photos réelles), zone (communes en clair), urgence (numéro, horaires) et mise en conformité RGIE (page dédiée,
  délais, documents) sont là. Ce qui manque : les consignes de sécurité en attendant l'électricien (couper, ne pas
  réarmer) sur la page dépannage ; un parcours RGIE en étapes allant du PV négatif à la visite favorable (aujourd'hui
  3 rubriques : contrôles, diagnostics, travaux) ; le rayon et le délai par zone.
- **Données d'exemple** : « Certifications : à confirmer » porte l'étiquette « illustratif » ; le formulaire indique
  « Formulaire de démonstration : rien n'est envoyé » ; l'avis cite sa source. Le juré n'a vu aucune donnée inventée
  sans marque.

## Corrections, les plus rentables d'abord
1. **F2 design** — hero desktop (`home/d-01`, et le même bloc sur tarifs, services, devis, contact, zone) : la colonne
   « Dépannage » est un aplat vide au repos. Y afficher dès le chargement la photo de la première ligne (comme sur
   mobile), légendée, puis la changer au survol.
2. **F2 contenu** — home `d-02`/`d-04` : retirer la phrase en double « Je vous établirai un devis précis… » et fusionner
   « Transparence des tarifs » et « Transparence » ; écrire « 100 % » avec une espace insécable (`m-04`).
3. **F2 design** — home `d-02`/`d-03` et `d-devis` : la moitié droite (ou les trois quarts) reste vide. Mettre le texte
   et la zone sur deux colonnes (texte / liste de communes) ; sur devis, mettre à droite du formulaire un bloc « ce qui
   se passe ensuite » (délai de réponse, visite) ou le numéro.
4. **F2 design** — la même feuille des 4 forfaits revient sur 6 pages. La garder sur home, tarifs et services ;
   ailleurs, ne montrer que la ligne concernée (comme sur dépannage et RGIE).
5. **F2 contenu** — dépannage : ajouter « En attendant : coupez au disjoncteur général, ne réarmez pas » ; RGIE :
   présenter le parcours en étapes numérotées (lecture du PV, devis, travaux, schémas, nouvelle visite par l'organisme
   agréé).
6. **F2 contenu** — home `d-06` : « Certifications : à confirmer » sur la page d'accueil fait inachevé. L'enlever de la
   home (le laisser sur la page garanties, marqué).
7. **F3 usabilité** — boutons « Demander ce forfait » plus grands sur desktop (environ 12 px aujourd'hui) ; donner un
   état de survol au logo (h-06).
8. **F3 technique** — hors gabarit : la 404 capturée est celle de la racine du dépôt (« maquettes de sites de
   restaurants namurois », contraste 4,36:1 sur `.kyw-footer__note`). La 404 propre au gabarit est bonne.

## Verdict : **ACCEPTE**
Estimation jury 8,04, au-dessus du seuil de 8 ; étalon `proche` ; 0 F0 et 0 F1. La marge est mince et la note est une
auto-évaluation : les corrections 1 à 3 sont à faire en priorité si le gabarit repasse.
