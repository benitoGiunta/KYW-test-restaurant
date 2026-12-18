# Revue awwwards · Grains de Folie · passe 2
Verdict : A_CORRIGER (0 F0, 1 F1, 3 F2, 3 F3)

Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : un traiteur dont les pages se déroulent comme une soirée minutée, de 16:00 à 00:00, avec une horloge fixe qui avance au défilement, des lignes horaires pour les cinq formules et une aiguille qui parcourt la feuille de route du hero ; beige, noir et orange brique, grande typographie, photos de service très cadrées.

Base de la revue : `dist/` (09:04) postérieur à `src/` (`find -newer` vide) et captures de `QA-revue2.md` (09:09) postérieures au `dist/` : réutilisées (3 planches lues : accueil, carte, 404 brute ; la « 404 » du QA est la réponse brute de serve.mjs, la vraie `404.html` est mesurée ici). Le QA ne couvre pas histoire ni reservation : mesure maison (axe-core de node_modules à 4 positions de défilement, console, requêtes, débordement, balises, 5 pages x 1440/390/360 px, plus 1280x720), bandes de capture ciblées à 390 px (planche PIL). Serveur local propre, port 4837, PID 11429, arrêté en fin de tâche.

## Vérification des corrections annoncées (REVISION-1)

| id | statut | preuve |
|---|---|---|
| F1-1 horloge | **partiel** | Le mélange `difference` a disparu de l'horloge : axe `color-contrast` 0 sur 60 cas (5 pages x 3 largeurs x 4 positions). Marque et bouton Menu s'effacent au défilement (opacité 0, 0 recouvrement) et reviennent à la remontée. Mais la boîte pleine de l'horloge (`site.css:39`, 69 x 36 px) masque des mots : voir F1-1b. |
| F1-2 bouton plein | confirmé | `site.css:47-48` : blanc sur #a83808 = 6,49:1 ; en section sombre, texte #111216 sur #ff6a2b (orange-nuit) ; capture accueil m-06 : lisible. axe 0. |
| F1-3 portraits | confirmé | `dist/histoire` : « Portraits illustratifs : identités à confirmer avec le client. », section « Noms et rôles du site du client ». |
| F1-4 défileurs | confirmé | `index.astro:23`, `carte.astro:37` : `tabindex="0"` + `aria-label` ; axe `scrollable-region-focusable` 0 à 390 et 360 ; effet de bord réel : un arrêt de tabulation sur la liste en bureau (focus visible, 2 px), acceptable. |
| F2-1 accent | confirmé | #a83808 : 5,20:1 sur nappe, 4,61:1 sur #e4d7cd ; axe 0. |
| F2-2 déductions | confirmé | « rendez-vous » : 0 occurrence dans le `dist/` ; « Au téléphone » absent ; concepts d'hiver « cités par le site ». Mais la phrase réécrite est fautive (F2-1). |
| F2-3 contact | confirmé | « Adresse et téléphone à confirmer avec le client. » sur les 5 pages. |
| F2-4 objet de repos | confirmé | feuille à y = 612 pour 720 de haut (1280x720), 650/768, 660/768 (1024), 801/900 : visible partout ; l'aiguille avance (156 → 194 px en 1,5 s). |
| F2-5 contentinfo | confirmé | `landmark-no-duplicate-contentinfo` et `region` : 0 sur 60 cas ; un seul `footer`. |

## Scores /10
- Design 7 : concept intact et lisible (planche accueil : titre noir/orange, portrait, grille horaire, bandeau noir « La soirée continue ») ; mais la boîte d'horloge coupe des titres au téléphone (F1-1b).
- Usabilité 7 : 0 violation axe sur 60 cas, focus visible, devis honnête, menu qui revient à la remontée ; cibles de pied encore à 17 px (F3-1).
- Créativité 7 : minutage tenu sur les 5 pages, aiguille de repos visible à 1280x720 ; l'horloge masque pourtant le rythme de lecture au téléphone.
- Contenu 7 : faits conformes à `donnees.json` et au dossier, 0 prix ni avis inventé, réserves visibles ; une phrase de l'histoire mal ponctuée et redite (F2-1).
- Technique 8 : 0 erreur console, 0 requête en échec, scrollWidth = fenêtre sur 20 cas, 158 liens internes 0 mort, 0 ancre cassée, LCP mobile accueil 2,40 s en deux passes (CPU x4 + 4G lente : 2404 et 2396 ms, juste sous 2,5 s), CLS 0, reduced-motion 0 texte caché sur 4 pages.

## Findings

### F1 majeur
- **F1-1b · L'horloge pleine recouvre des mots au téléphone (résidu de F1-1).** `src/styles/site.css:39` : `.horloge` fixe, fond `--nappe`, bordure, 69 x 36 px, centrée en haut, dans le flux de lecture. Mesure à 390 px (positions tous les 300 px) : un texte du `main` passe sous la boîte dans 24 positions sur 46 (accueil 8/21, carte 7/10, histoire 5/9, reservation 4/6) ; à 360 px 0 à 2 positions sur 4 par page. Preuve visuelle (planche PIL de 10 bandes, `gdf-p2-planche-bandes.png`) : « Le servi▯a » (17:30), « Dîner▯s » (18:12), « La soirée▯ontinue » (22:45, titre blanc sur noir, boîte claire), « Demander un devi▯ » sur le bouton plein (23:22), « Walking ▯nner ». Le texte n'est plus illisible par mélange, il est coupé en deux par un bloc opaque ; un titre est partiellement effacé à une position sur deux. REVISION-1 le reconnaît (« masque localement un titre »). Correction : loger l'horloge dans une bande de largeur pleine, hauteur fixe (≈ 3 rem), à fond plein, avec le contenu qui défile dessous en entier (ou `padding-top` de scroll pour que rien n'arrive sous la bande) ; ou, à défaut, réduire la boîte (chiffres seuls, sans bordure, 56 x 28 px) et la décaler à droite sous 640 px, à côté du bouton Menu. Tester `scrollTo` par pas de 300 px à 390 et 360 : 0 texte sous la boîte.

### F2 mineurs
- **F2-1 · Phrase fautive et redite introduite par la révision.** `src/pages/histoire.astro:39` : « …du Domaine de Béronsart au Château-fort de Feluy, Le site du client cite aussi des concepts éphémères d'hiver : Les Serres d'Hiver, à Gesves, et Le Cocon d'Hiver, à Meux. » Virgule suivie d'une majuscule (deux phrases soudées), et la même information vient déjà d'être donnée dans la section « 2022 » (`site.ts:62`). Correction : point après « Feluy » et supprimer la deuxième mention des concepts d'hiver (ou la remplacer par la seule première).
- **F2-2 · « Pas de comptoir ouvert au public. » répété.** Sur `reservation` : `reservation.astro:25` (zone desservie) puis `Footer.astro:17` (zone du pied), 2 occurrences dans la même page (WARN d'audit.mjs du QA, confirmé : 1ᵉ ligne du `dist/reservation`). Correction : retirer la mention de la liste de la page reservation (l'intro dit déjà « pas de salle ouverte au public »).
- **F2-3 · Cibles inférieures à 24 px toujours présentes.** Mesure : 5 à 9 liens/boutons de moins de 24 px de haut par page à 390 px (accueil 9, reservation 8, carte/histoire/404 5), 6 à 8 en bureau (QA : « Voir sur le plan » 91x17, « Accueil » 46x17, « Formules » 59x17, « Histoire » 49x17, « Devis » 34x17, « Site actuel de Grains de… » 182x17). Cet item était F3 en passe 1 et n'a pas été traité (hors liste) ; avec le critère AA 2.5.8 (24 px) il remonte en F2. Correction : `padding-block: .45rem` sur les liens du pied et des listes (`min-height: 24px`, `display: inline-block`).

### F3 finition (non traitées, hors liste de la revue 1)
- **F3-1** Liens de formules de l'accueil mobile à 20 px de haut (« Garden party / Walking dinner / Dîner assis / Food truck »), liens de contact de la page reservation 20 à 22 px : même correction que F2-3.
- **F3-2** Portraits en 288 px étirés à 319 px (histoire 1440) : léger flou ; la serre est une image de faible définition venant du site client.
- **F3-3** Mobile, bas de l'histoire : paragraphe « L'équipe choisit avec vous… » dans une demi-colonne (l'autre moitié vide), et grand vide en bureau en haut à droite de la section « 2022 » ; élargir à `grid-column: 1 / -1` sous 640 px.

## Vérifié sans défaut (passe 2)
- Faits : nom, adresse Namur, téléphone de la fiche, e-mail, 5 formules, 11 salles, équipe et rôles, 10 références (marquées « affichées sur le site du client »), 2022 « selon le site » avec réserve sur la date. Aucun prix, horaire, avis, réseau inventé. Pas de tiret cadratin, pas d'apostrophe droite sur les 5 pages.
- Technique : `lang="fr"`, un `h1` par page, `noindex, nofollow` sur 5 pages (conforme au prompt), mention « Maquette KYW, certaines données sont illustratives » et un seul logo KYW sur 5 pages, JSON-LD présent, 404 réelle conforme (axe 0). Lien d'évitement en premier à la tabulation.
- Le « 1 violation axe » de la 404 du QA (`.kyw-footer__note`, 4,36:1) vient de la réponse brute de serve.mjs ; la vraie `404.html` donne 0 à 1440, 390 et 360 px.

## Ce qui est bien (à ne pas casser)
1. Le concept « minutage » et son objet de repos (aiguille de la feuille de route) tiennent sur tous les formats mesurés, y compris 1280x720.
2. L'honnêteté du contenu : réserves visibles (portraits, adresse et téléphone, date de naissance, horaires d'exemple), formulaire qui n'envoie rien.
3. L'accessibilité corrigée proprement : 0 violation axe sur 60 cas, un seul contentinfo, régions défilantes focalisables, contraste des accents et boutons mesuré.
