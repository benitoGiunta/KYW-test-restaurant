# Jury 1 : gabarits/avocats-d08 (direction d08 « Encre lente »), passe 1

Estimation, sans lien avec Awwwards. **Auto-notation** : aucun outil de sous-agent n'était disponible dans cette
session (pas d'outil Agent ni Task), la note a donc été faite par le juré lui-même, sur preuves seules, sans lire le
code ni DESIGN.md ni les jurys précédents. Le pitch et l'étalon de la direction étaient connus (exigés par le rôle) :
la note n'est pas aveugle au sens strict. 7 pages capturées le 23/12/2026 : accueil, /avocats/, 404 (captures
QA-jury1) + /rendez-vous/, /honoraires/, /contact/, /matieres/penal/ (captures ciblées de ce jury, serveur port 4515).

Preuves : `.shots-avocats-d08-jury1/<page>/` (report.json par page), planches `home-d.png`, `home-m.png`,
`pages-d.png`, `etalon-jury1.png` dans `.shots-avocats-d08-jury1/` ; audit `.logs/avocats-d08-jury1-audit.log`.

**L'idée, telle que lue à l'écran :** un cabinet qui se présente par les questions que ses clients posent, chaque
question en grand serif posée à cheval sur une ligne d'encre, la réponse publiée en dessous et l'avocat du sujet nommé.

**Note stricte : 7,05** (0,4 × 7,0 Design + 0,3 × 7,0 Usabilité + 0,2 × 7,0 Créativité + 0,1 × 7,5 Contenu)
**Estimation jury : environ 8,15** (note stricte + 1,1)
**Bande (estimation) :** Site of the Day (7,2 et plus)

| Critère | Note | Preuves |
|---|---|---|
| Design (40 %) | 7,0 | + `home/d-01-hero.png` : la question coupe la ligne d'encre, brun sur papier au-dessus, papier sur noir dessous, raccord net (recadrage vérifié) ; palette retenue papier/noir de seiche/brun ; même système sur toutes les pages (`pages-d.png` : « Par où commencer ? », « Combien coûte un avocat ? », « Où se trouve le cabinet ? »). − Barre de navigation en bandeau utilitaire de 13 px sans marque (« Heger Association » est un lien comme les autres, `d-01-hero.png` haut) ; « Prendre rendez-vous » non distingué ; question d'ouverture à ~64 px (≈ 4,4vw) sous un vide papier de 40 % de l'écran ; `home/d-04-scroll.png` et `d-05-scroll.png` : écrans à moitié vides pendant le scrub ; tuile grise à initiales « IP » au milieu de portraits photo (`home/m-05-scroll.png`) ; horaires du pied mal alignés (retrait brut « 08h30 à 17h30 », `d-07-scroll.png`, `m-06-scroll.png`). |
| Usabilité (30 %) | 7,0 | + Téléphone en tête de chaque page, desktop et mobile (`m-01-hero.png` : numéro + Menu) ; sommaire des 6 chapitres en pied d'ouverture ; formulaire avec avertissement de confidentialité et « Je ne sais pas » en matière (`rendez-vous/d-02-scroll.png`) ; 0 débordement, CLS 0. − Cible primaire sans réaction au survol (h-03 « 1. Partie civile ») et les autres en simple couleur de soulignement (`home/report.json` hover) ; lien d'évitement présent mais couvert au focus (QA clavier) ; textes de métadonnées et de navigation à 12-13 px. |
| Créativité (20 %) | 7,0 | + L'idée est lisible dès le premier écran : une FAQ réelle comme colonne vertébrale, la ligne d'encre comme signature, l'encre qui gagne la page (`d-06`, `d-07` entièrement noirs). − Un seul geste, répété à l'identique sur chaque page et chaque chapitre ; aucun état intermédiaire mémorable visible dans les stills (écriture de la réponse non perceptible, seulement des blancs). |
| Contenu (10 %) | 7,5 | + Réponses publiées du cabinet (partie civile, Pro Justitia, radar, pension alimentaire) ; avocat nommé par sujet ; grille d'honoraires réelle (125 € HTVA, proportionnels 15 % à 6 %, frais d'ouverture 50 €) ; étapes du premier rendez-vous marquées « exemple ». − Manquent : durée et coût du premier rendez-vous, visio, indemnité de procédure, aide juridique, parking/PMR, permanence. |

| Développeur | Note | Preuves |
|---|---|---|
| Sémantique/SEO | 7,0 | h1 par page (LCP `h1.q__haut`), 15 pages, audit 0 FAIL ; `no robots.txt`, `no sitemap` (noindex voulu). |
| Animations/Transitions | 6,5 | idle false, pas de mouvement en mode réduit, survols limités à la couleur du soulignement, 1 cible primaire sans effet. |
| Accessibilité | 7,0 | 0 violation axe sérieuse sur les pages du gabarit, focus visible partout ; lien d'évitement couvert ; 58 contrastes « à revoir » sur l'accueil. |
| WPO | 8,5 | LCP mobile 1,35 s (accueil), 1,0 s (pénal), CLS 0, page la plus lourde ~110 Ko, FPS 54 mobile. |
| Responsive | 7,5 | aucun débordement, menu mobile, réponse lisible à 390 px (`m-01` à `m-03`). |
| Markup/Métadonnées | 7,0 | noindex et mention « illustratives » sur toutes les pages, pied KYW présent. |

Non noté : le ressenti du scrub et de l'écriture de la réponse (invisible sur des stills).

## Lecture étalon

Planche `.shots-avocats-d08-jury1/etalon-jury1.png` (hero d08 / schillingspartners frame-1). **Verdict : `proche`.**
Même retenue : serif ample, très peu de couleurs, bandeau d'appel constant (ici le téléphone en tête). Le raccord de
la question sur la ligne d'encre est au niveau de soin de l'étalon. Ce qui manque pour `egal` : schillings tient
l'écran avec une marque et une phrase courte en display contrastée (romain + italique), d08 met cinq lignes de
réponse dans le premier écran et une question à ~4,4vw (le cahier visait 7vw) sous un vide papier ; la masse
« moitié basse noire + question qui chevauche » est là, mais pas encore la tension typographique ni l'identité.

## Lecture métier

- **Parcours principal V3 (appeler)** : trouvable en moins de 3 s et à 0 clic sur toutes les pages capturées
  (numéro en tête desktop et mobile, souligné, horaires à côté sur desktop). OK.
- **V1 (rendez-vous, essentiel)** : à 1 clic depuis chaque page (« Prendre rendez-vous » dans la nav), mais lien
  identique aux autres, sans poids de bouton. **V2 (exposer sa situation, essentiel)** : couvert par le même
  formulaire (matière, « en quelques mots »), sans qualification particulier/entreprise ni urgence.
- **Contenus obligatoires** : matières (9, avec FAQ et avocat), avocats (fiches avec statut), honoraires, premier
  rendez-vous, contact, mentions (Barreau de Namur, TVA BE0463.855.780, lien AVOCATS.BE) : présents. Incomplets :
  premier rendez-vous sans durée, coût, visio ni suite (convention, provision) ; honoraires sans coût du premier
  rendez-vous, indemnité de procédure, aide juridique, contestation ; contact sans parking, PMR ni permanence.
- **Données d'exemple** : étapes du premier rendez-vous marquées « exemple » à l'endroit où elles s'affichent ;
  honoraires, téléphone, fax et adresse conformes aux données du client ; mention « illustratives » sur chaque page.
  Aucun contenu inventé non marqué relevé.

## Corrections, les plus rentables d'abord

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F2 | design | Ouverture (`home/d-01-hero.png`) : porter la question à ~7vw comme prévu et réduire la réponse du premier écran à 1-2 lignes ; le vide papier du haut doit servir la masse, pas la diluer. |
| 2 | F2 | design | Navigation : donner une marque au cabinet (HEGER en wordmark distinct, à gauche) et faire de « Prendre rendez-vous » un vrai appel (aplat ou cadre) ; aujourd'hui tout le bandeau est au même poids de 13 px. |
| 3 | F2 | usabilite | Survols : la cible « 1. Partie civile » (h-03) ne réagit pas ; le reste ne change que la couleur du soulignement. Ajouter un traitement visible (trait d'encre qui se trace, remplissage) sur les liens de chapitre, le téléphone et les appels. |
| 4 | F2 | design | Scrub (`home/d-04-scroll.png`, `d-05-scroll.png`) : éviter les écrans à moitié vides entre deux chapitres ; la réponse doit être déjà partiellement écrite quand la question arrive. |
| 5 | F2 | contenu | Premier rendez-vous et honoraires : ajouter durée, coût, au cabinet ou en visio, suite (convention, provision), indemnité de procédure, aide juridique, contestation à l'Ordre ; marquer « exemple » ce qui ne vient pas du client. Contact : parking, PMR, permanence si elle existe. |
| 6 | F2 | usabilite | Lien d'évitement « Aller au contenu » couvert au focus (QA clavier, 3 pages) : le placer au-dessus du bandeau fixe. |
| 7 | F3 | design | Tuile grise à initiales « IP » parmi des portraits photo (`home/m-05-scroll.png`) : traitement typographique propre (nom seul, sans faux cadre photo) pour les avocats sans portrait. |
| 8 | F3 | design | Pied de page : horaires en retrait brut (« 08h30 à 17h30 », « à bureau fermé », `d-07-scroll.png`, `m-06-scroll.png`) ; aligner jours et heures sur deux colonnes. |
| 9 | F3 | contenu | « Au cabinet, pour ce sujet : droit pénal » : la phrase annonce une personne et livre une matière ; écrire « Au cabinet, pour ce sujet : l'équipe pénale » ou équivalent. |
| 10 | F3 | technique | 404 servie hors gabarit (page commune « maquettes de sites de restaurants namurois ») et contraste du pied 4,36:1 sur cette page ; hors périmètre du gabarit, à traiter au niveau du dépôt. |

## Verdict

**ACCEPTE** : estimation jury 8,15 ≥ seuil 8, étalon `proche`, 0 F0, 0 F1. Corrections F2 recommandées pour la
passe suivante si elle a lieu. Réserve : auto-notation (pas de sous-agent disponible), à confirmer par un critique
indépendant si le pipeline en dispose.
