# Jury 1 — installation-electrique-d05 « Ligne de lumière »

Estimation, sans lien avec Awwwards. **Auto-évaluation aveugle** : l'outil Agent n'était pas disponible dans cette
session, pas de critique neuf possible. Notes posées sur captures et mesures seules (ni `src/`, ni DESIGN.md, ni FICHE,
ni jurys précédents lus). 14 pages servies et mesurées le 23/12/2026 (port 4509, `dist/` racine).

Preuves : `.shots-installation-electrique-d05-jury1/` (accueil, eclairage, 404 racine) et captures ciblées
`.shots-installation-electrique-d05-jury1-cible/` (realisations, realisations-chateau-annevoie, services, devis,
conformite, contact, 404.html du gabarit) ; mesures de débordement et de titres sur 14 pages à 1440/1024/390/360
(`.logs/jury-d05-mesure.log`).

**L'idée, telle que lue** : une maison d'électricien-éclairagiste sombre et retenue, où un trait ambré relie les
appliques réellement allumées sur les photos de chantier et court d'une section à l'autre.

**Note stricte : 6,9** (0,4 × 7,0 + 0,3 × 6,8 + 0,2 × 7,0 + 0,1 × 6,8 = 6,92)
**Estimation jury : environ 8,0** (6,92 + 1,1 = 8,02)
**Bande** : Site of the Day range (7,2 et plus), à la limite basse du seuil 8.

| Critère | Note | Preuves |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero` : photo cadrée de la cour d'Annevoie, titre serif à fort contraste « Poser / *la lumière* » en bas à gauche, un seul accent ambré ; système typographique net (serif display + grotesque) tenu partout ; `404.html` du gabarit composé (« Ici, la ligne s'arrête. », applique en photo). Mais toutes les pages intérieures reprennent le même gabarit de hero (titre à gauche, photo à droite, trait en bas de photo : eclairage, services, devis, conformite, contact, realisations d-01) ; grands aplats vides où flotte un fragment de courbe (`home/d-03`, `home/d-05`, `conformite/d-02`) ; champs de fichier et de date natifs en anglais (« Choose File / No file chosen », « mm/dd/yyyy ») sur `devis/d-02-d-03` et `home/d-06`. |
| Usabilité (30 %) | 6,8 | Nav claire et constante, lien d'évitement premier (`keyboard.stops[0]` « Aller au contenu »), focus visible (`home/k-02`), 0 axe sérieux sur 8 pages, LCP mobile 1,15 à 1,96 s, CLS 0, aucun débordement à 360/390 (seules bandes défilantes voulues). Mais FPS de défilement mobile 26 à 33 sur 4 pages (accueil 27, eclairage 26, contact 26, chantier Annevoie 33 ; bureau accueil 37) ; numéro d'appel absent de l'écran d'ouverture mobile sauf sur services, devis et contact ; survols en simple échange de couleur (`home/h-02` bouton or → crème) et `noHoverChange` sur « Éclairer un lieu comme celui-ci » (accueil) et « Devis éclairage » (eclairage). |
| Créativité (20 %) | 7,0 | Le trait qui relie les appliques réelles (`home/d-01`, `chateau-annevoie/d-01`) et dessine le polygone de la corniche de la chapelle (`home/m-03`) est propre au sujet, et la transition de page en balayage d'une ligne ambrée (`home/d-90-a/b/c`) prolonge l'idée. Mais sur les autres photos le trait est un zigzag générique posé au bas de l'image, sans lien avec un point de lumière (WC d'`eclairage/d-01`, parking de `services/d-01`, cuisine de `contact/d-01`) ; entre les sections ce sont des arcs isolés, pas une ligne qui « mène de chantier en chantier ». |
| Contenu (10 %) | 6,8 | Vraies photos du client, vrais tarifs (« à partir de 55 € HTVA »), services rangés par situation (« Vous roulez à l'électrique », `services/d-03`), devis qualifiant complet (type, bâtiment, année, commune, PV, photos du tableau, échéance). Mais fiches chantier minces (Type / Lieu / Posé, `chateau-annevoie/d-02`), parcours RGIE réduit à 3 lignes génériques avec phrase redite (« 18 mois… si le rapport est négatif »), répétitions « Relamping LED : … » (`eclairage/d-04`) et section « Trois lieux, trois lumières » copiée de l'accueil. |

| Développeur | Note | Preuves |
|---|---|---|
| Sémantique/SEO | 7 | 0 FAIL audit, un h1 par page, titres uniques (« Mise en conformité RGIE \| Dyvelec »…), 404 propre au gabarit ; pas de robots.txt ni de sitemap (WARN, `noindex` voulu). |
| Animations/Transitions | 7 | Transition continue par ligne (`d-90`), mouvement réduit respecté (`movingReduced: false`, `hiddenTextReduced: 0`) ; survols surtout en couleur, fragments de trait figés en arrêt. |
| Accessibilité | 8 | 0 violation axe sérieuse sur les pages du gabarit (la 404 racine `__shoot-missing-page` n'est pas le gabarit), lien d'évitement, focus visible. |
| WPO | 7 | LCP mobile ≤ 1,96 s, CLS 0, pas de loader ; accueil ~2,35 Mo ; FPS mobile 26-33 sur 4 pages. |
| Responsive | 7 | Pas de débordement, cibles ≥ 24 px ; nav mobile sur deux rangées correcte ; trait d'accueil mobile qui part en diagonale dans les pavés (`home/m-01`). |
| Markup/Méta | 7 | Méta et titres présents, `noindex, nofollow`, mention « Maquette KYW, certaines données sont illustratives » présente. |

## Lecture étalon (ifilighting)

Planche : `/tmp/claude-0/s/467410499116/scratchpad/jury-d05/etalon.png` (hero d05 / `captures/ifilighting/desktop-haut.png`).
**Verdict : `proche`.** Même famille typographique (serif display à fort contraste, italique en second mot) et même
retenue de palette ; la composition d05 est propre (photo cadrée, titre en bas à gauche, CTA alignés à droite). L'écart :
chez ifi la ligne est **lumineuse** (grain, halo) et traverse le titre, elle fait l'affiche ; chez d05 le trait est un
filet vectoriel de 2 px sans halo, qui sort du cadre à droite après la dernière applique, et le titre (~90 px) reste
une légende plutôt qu'une image. Entre les chapitres, ifi garde un seul trait continu ; d05 montre des arcs séparés.

## Lecture métier

- **Parcours principal V5 (réalisations puis contact)** : « Réalisations » dans la nav de chaque page et en second CTA
  du hero ; chaque fiche finit sur « Et chez vous ? / Éclairer un lieu comme celui-ci » : trouvable en 3 s, 1 clic. OK.
- **V2 devis** : bouton « Devis éclairage » persistant en en-tête, formulaire qualifiant complet. OK, mais libellé
  « éclairage » seul alors que le formulaire couvre aussi conformité, bornes, PV.
- **V3 urgence (essentiel dans la fiche)** : numéro cliquable visible sans défiler sur mobile seulement sur services,
  devis et contact (mesure `tel` dans la fenêtre à 390) ; pas de bouton d'appel persistant ; « Une panne ? » relégué
  en bas de contact. La donnée existe (téléphone, tarif urgence 55 € HTVA).
- **Contenus obligatoires** : services par besoin OK ; réalisations OK (années et communes `null` dans les données,
  aucun filtre par type) ; urgence partielle ; zone OK (page dédiée) ; certifications « à confirmer par l'entreprise »
  marqué illustratif (liste vide dans les données) ; devis qualifiant OK ; FAQ OK ; parcours RGIE incomplet
  (ni lecture du PV, ni visite de l'organisme agréé, ni partage électricien/organisme ; documents de la borne listés
  sur la page conformité).
- **Marquage** : formulaire « de démonstration : rien n'est envoyé », certifications marquées « illustratif »,
  mention KYW au pied de chaque page. OK.

## Corrections, les plus rentables d'abord

| # | Niveau | Nature | Correction |
|---|---|---|---|
| 1 | F2 | creativite | Tenir la promesse du trait sur toutes les photos : le relier aux vrais points de lumière (ruban du WC, plafonnier du parking, suspensions de la cuisine) au lieu du zigzag générique en bas d'image (`eclairage`, `services`, `contact`, `realisations` d-01). |
| 2 | F2 | design | Remplacer les arcs isolés entre sections par un trait continu qui descend d'un chapitre au suivant, et resserrer les vides qu'ils occupent (`home/d-03`, `home/d-05`, `conformite/d-02`). |
| 3 | F2 | design | Habiller les champs natifs en français : bouton « Joindre une photo » + nom du fichier, date en jj/mm/aaaa (`devis`, formulaire de l'accueil). |
| 4 | F2 | usabilite | Numéro d'appel visible sans défiler sur mobile (en-tête ou bouton persistant) sur toutes les pages, avec « Une panne ? » et le tarif urgence. |
| 5 | F2 | technique | FPS de défilement mobile 26-33 sur accueil, eclairage, contact et chantier Annevoie (57-59 ailleurs) : alléger le tracé du trait au défilement (bureau accueil 37). |
| 6 | F2 | design | Varier le hero des pages intérieures (même gabarit titre-gauche/photo-droite sur 6 pages) : au moins services, conformité et contact avec une composition propre. |
| 7 | F2 | contenu | Parcours RGIE : étapes du PV négatif à la visite favorable (lecture du PV, devis, travaux, schémas, visite de l'organisme agréé), qui fait quoi, supprimer la phrase redite et les documents de borne hors sujet. |
| 8 | F2 | contenu | Étoffer les fiches chantier (contrainte, matériel, ce qui a été fait) et supprimer les doublons (« Trois lieux, trois lumières » copiée de l'accueil, « Relamping LED : … » redit). |
| 9 | F3 | usabilite | Survols : donner aux boutons et liens primaires un retour dans le langage du site (trait qui se dessine) plutôt que l'échange or → crème ; corriger les deux `noHoverChange`. |
| 10 | F3 | contenu | Réalisations : filtre par type ; « à préciser par l'entreprise » pour année et commune absentes ; CTA d'en-tête « Devis » plutôt que « Devis éclairage » si le formulaire couvre tous les travaux. |
| 11 | F3 | design | Trait du hero mobile : le faire finir sur la dernière applique au lieu de plonger en diagonale dans les pavés (`home/m-01`). |

## Verdict

Estimation jury 8,02 ≥ seuil 8, étalon `proche`, 0 F0, 0 F1 : **ACCEPTE** (de justesse ; les F2 1 à 5 sont la
marge à prendre en passe suivante si la collection le permet).
