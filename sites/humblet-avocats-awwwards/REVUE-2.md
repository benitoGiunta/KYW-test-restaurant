# Revue awwwards · Cabinet d'avocats Humblet · passe 2 (24/12/2026)

Verdict : PUBLIABLE (0 F0, 0 F1, 1 F2, 7 F3)

Idée : « la quatrième chaise » ; les trois personnes du cabinet sont assises sur des chaises blanches, la quatrième est celle du visiteur.

Mesures : QA-revue2.md et sa planche d'accueil (captures postérieures au dist, dist postérieur à src), plus des scripts ciblés sur 7 pages (dont la vraie `404.html`) à 1440, 390 et 360 px : build 7 pages (QA), 0 erreur console, 0 requête en échec, 37 liens avec ancres sans lien interne mort, 0 débordement, un h1, noindex + mention + logo KYW partout, 0 violation axe grave ou critique. Navigation entre pages et retour arrière (1440 et 390) sans erreur ; chaise entière en mouvement réduit et sans JS. QA : CLS 0, LCP mobile 1,31 s. Grep déontologie : « prime de réussite » (mots du cabinet), « expert » (débours), « 21 % » (TVA sur tarifs publiés), « % » d'URL : légitimes. La violation de contraste du QA sur la 404 vient de la réponse brute du serveur, pas de `404.html`.

## Corrections de REVISION-1 : 5 sur 5 vérifiées
| Id | Résultat | Preuve |
|---|---|---|
| R1 (F0) | tenue | 0 « droit fiscal » sur cabinet ; la phrase suit `equipe_benedicte-humblet.txt` (parcours au passé) |
| R2 (F1) | tenue | captures d'élément à 1440 et 390 (accueil, matières, cabinet, honoraires, 404), rideau et menu 390 : chaises entières ; dist sans `non-scaling` |
| R3 (F2) | tenue, avec un effet de bord (R12) | un seul `footer` sur les 21 cas |
| R4 (F2) | tenue | alt « assise » (Humblet, Mura), « assis » (Gabrielli, et le groupe mixte) |
| R5 (F2) | tenue | 20 px entre adresse et boutons dans les deux blocs, à 1440, 390 et 360 |

Scores /10
- Design : 8. Signature réparée partout ; la photo d'accueil n'est toujours alignée sur aucune colonne.
- Usabilité : 8. Téléphone au premier écran à 390, rendez-vous et horaires clairs ; quelques cibles sous 44 px.
- Créativité : 7. Les chaises tiennent d'un bout à l'autre ; honoraires et mentions restent ordinaires.
- Contenu : 8. Plus d'écart connu avec le dossier.
- Technique : 8. CLS 0, LCP bas ; un repère manquant au pied (axe modéré).

## Findings

### F2
- **R12** (nouveau, effet de R3) `src/layouts/Base.astro:87` : axe `region` (modéré) sur `.pied`, 7 pages x 3 largeurs : adresses, téléphone et liens sont hors de tout repère. Correction : `<section class="pied" aria-label="Coordonnées du cabinet">` à la place du `div` (repère `region`, pas de second `contentinfo`), sans toucher au paquet KYW.

### F3
- **R13** (nouveau) `src/motion/chaises.ts:71` : avant la révélation d'un titre, un petit trait reste visible en haut de son masque (bas des « p » ou « q » à `yPercent: -105`) : QA `home/planche.png` (m-05, sous la chaise ; d-90-transition-c) et arrivée sur le cabinet, environ 1 s. Correction : `yPercent: -130`, ou `autoAlpha: 0` au départ.
- **R14** (nouveau) pied à 390 px : l'e-mail se coupe « secretariat@humblet / -avocats.be » et « 136 » passe à la ligne (QA m-06). Correction : une seule colonne pour le contact sous 30 rem.
- **R6** (reste) photo d'équipe 1440 px non alignée sur la grille.
- **R7** (reste) « avocats » en or fin peu lisible dans le logo sur fond clair.
- **R8** (reste) cibles sous 44 px : téléphone du pied 101x30, numéro du chapeau des matières 119x26, lien « X » large de 32 px. Le QA relève aussi 3 survols sans changement sur Matières et 2 sur la 404 (dont le numéro et « la page d'accueil »).
- **R9, R11** (restent) liens « Prendre rendez-vous à ce sujet » identiques ; troisième personne et « Votre place » découvertes seulement au défilement horizontal à 390 px.
- **R10** (reste) `mentions` : « Cette maquette n'enregistre rien » ; écrire « Ce site n'enregistre rien ».

## Ce qui est bien (à ne pas casser)
1. La photo des trois chaises en ouverture, « Prenez place. », et la chaise d'or reprise dans le rideau, le menu, l'appel final et la 404.
2. Honoraires publiés en entier (taux, méthodes, barème, TVA, limite de la prime de réussite).
3. Rendez-vous complet : deux adresses, deux agendas, horaires, parking, formulaire `mailto:` avec mise en garde.
