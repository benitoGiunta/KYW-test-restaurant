# REVISION-2 · entreprise-generale-v2-d02

Verdict traité : JURY-2.md (A_REVISER, note stricte 6,35). Preuves dans le scratchpad `entreprise-generale-v2-r2/` (captures
1440/1024/390/360, normal et réduit) et `qa/controle-revision.json`.

| # | Niv. | Fait ? | Ce qui a été fait / pourquoi | Preuve |
|---|---|---|---|---|
| C1 | F1 | fait | Registre : couverture = ouvrage fini (`couverture()`), légende = sujet de la photo, toujours (courte pour le chantier de l'accueil : « Piscine »). | registre-1440.png ; grep `registre__avant` dans dist |
| C2 | F2 | fait | Accueil, étape 2/5 : quand la photo qui s'ouvre est plus étroite (garage-piscine-04, 600 px), la précédente s'efface pendant la seconde moitié du volet : cadre intérieur centré sur l'aplat. Même règle sur la fiche (`data-etat=ouverte` → opacité 0). | acc-1440-pin25.png : fouille opacité 0, 600 px seule sur sable |
| C3 | F2 | fait | Fiche : texte et récit passent sous les photos ; en tête, fil d'Ariane, h1, type. | haut de la photo : 1440×900 → 501 px (bas 814), 390×844 → 378 px |
| C4 | F3 | fait | « Suivante · étape 3/5 » : marge de 0,35 em sur l'étape. | acc-390-pin25.png |
| C5 | F3 | non fait | Vides à 768 : non repris faute de réponses (plafond). | — |
| C6 | F3 | fait | h1 raccourci (C16) : 2 lignes à 1440 et 1024, 3 à 390 et 360. | mesure : 1440 h1=2, 1024 h1=2, 390 h1=3, 360 h1=3 |
| C7 | F3 | en partie | /entreprise/ : engagements en colonnes de 12,5 rem minimum (5 de front à 1440). /zone/ non reprise. | — |
| C8 | F3 | fait | Légendes courtes (C15) ; capacités « Métiers reconnus pour ce travail » ; « employeur déclaré » ; numéro d'entreprise une fois (ligne TVA retirée quand elle reprend le même numéro). | dist/entreprise |
| C9 | F0 | fait | `RECITS` (chantier.ts) : Au départ / Les travaux / Le résultat rédigés par chantier à partir du texte et des sujets du dossier ; pas de ligne « Au départ » sans photo d'avant (abords, salle de bain, terrasses, combles). Le résultat n'est plus la légende de la dernière photo. | fiche garage : capture p1.png (bas gauche) |
| C10 | F1 | fait | « Ce que montrent les photos » supprimé ; remplacé par la section « Le chantier » (texte + récit). | grep « Ce que montrent » dans dist : 0 |
| C11 | F1 | fait | `couverture()` : première photo dont le sujet ne dit pas le chantier (grange rénovée, piscine) ; registre, cartes de l'accueil, `vignette()`, et services (l'ouvrage fini d'abord quand il montre le service). | registre-1440.png |
| C12 | F1 | fait | Accueil : « Le service « Construction neuve et gros œuvre » comprend, d'un chantier à l'autre : » (liste titrée comme le service en général). | dist/index.html |
| C13 | F1 | fait | Emboîtement : volet ancré au bord gauche (clip-path `inset(0 100% 0 0)` → 0) au lieu du rectangle au centre ; arrêt magnétique ScrollTrigger (`snap`, `directional: false`, `inertia: false`) sur chaque repos : aucun mi-état au repos. | 25/50/75 % à 1440, 1024, 390, 360 : étape 1/2/3, clip 0 ou 100 % (journal `.logs/entreprise-generale-v2-r2-v.log`) |
| C14 | F1 | fait | Hero : h1 + sous-titre en deux colonnes au-dessus, piscine finie sur toute la largeur de la grille (plafonnée à `--max`, hauteur 100svh − en-tête − 16 rem). | apercu.png |
| C15 | F2 | fait | `legende()` : premier membre du sujet (avant virgule / « avec » / « et des ») en légende visible sur services et entreprise ; description entière en alt. | dist/services |
| C16 | F2 | fait | h1 « Maçonnerie et construction neuve » ; « Entreprise de Malonne. » en tête du sous-titre. | voir C6 |
| C17 | F2 | fait | Même geste partout : la scène collante et le volet valent à toutes les largeurs (plus de carrousel horizontal au téléphone) ; la fiche ouvre ses photos par le même volet depuis le bord gauche (plus de rectangle d'attente). | acc-390-pin25/75.png ; fiche-vol-1440.png |
| C18 | F2 | fait | Listes de travaux en texte à filets (`.filets`, numérotées sur les services) : accueil, services, fiches. | dist |
| C19 | F2 | non fait | Texte propre à chaque service : le dossier n'a rien de plus que résumé + inclus ; rien inventé (consigne 7). La méthode commune reste (composant du socle). Demande ajoutée au client (voir a-demander-au-client.md). | — |
| C20 | F2 | non fait | Carte de la zone : aucune coordonnée au dossier, une carte dessinée inventerait la géographie ; plafond de réponses atteint. | — |
| C21 | F2 | fait | Bloc des services : postes en filets seulement s'il y en a ; la ligne « Les travaux » existe pour chaque chantier (RECITS). | fiche maison-brique |
| C22 | F2 | fait | Course 200 → 150 vh (15 + 4 × 30 + 15). | `--course:150vh` dans dist |
| C23 | F3 | fait | Vignettes de fiche 96 × 64 sur fond blanc chaud (plus de carrés noirs). | p1.png |
| C24 | F3 | non fait | Pile des largeurs inégales en réduit : non repris. | — |
| C25 | F3 | non fait | Nom dans l'en-tête : non repris (plafond). | — |

## Écarts et risques
- Hauteur de l'accueil à 390 en hausse (scène collante 100 vh + 150 vh au lieu du carrousel) : contrepartie du « même geste » demandé.
- Le récit est une reformulation des sujets et du texte du dossier ; la photo d'isolation de la grange est « du même type » : dit tel quel.
- Contrôle final : 0 FAIL, 27 WARN (cliche-metier 8, page-pauvre 17, phrases-copiees-accueil 2 ; epinglage-trop-long disparu). Un premier passage donnait 2 FAIL page-pauvre (abords 96 mots, services/extensions 98, à cause des légendes raccourcies) : texte de la réalisation sous chaque carte des services, récit des abords complété avec les sujets des photos.
