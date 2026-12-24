# REVISION-1 · consultants-gestion-d02 (verdict JURY-1 : A_REVISER, 6,7)

Build : `pnpm build:site gabarits/consultants-gestion-d02` OK (15 pages). Contrôle : `qa/controle-revision.json` :
**0 FAIL**, 8 WARN (page-pauvre ×5, phrases-copiees-accueil ×3 : /etudes-de-cas 9, /expertises/acquisition 6,
/expertises/cession 23, qui viennent des registres par type et du dossier mis en avant, repris de l'accueil par construction).
Preuves : `qa/revision-1/` (script Playwright, 1440 / 1024 / 390 / 768). `apercu.png` recopié (haut de l'accueil changé).

| # | Niv. | Fait ? | Ce qui a été fait · preuve |
|---|---|---|---|
| 12 | F0 | fait | Les 28 opérations sont bien celles de 2026 (`a-demander-au-client.md` : « 28 transactions de 2026 ») ; le 23 FUSACQ porte sur 2025. Colonne année retirée quand toutes les lignes ont la même année ; titre « Le registre 2026 : vingt-huit opérations » ; totaux par type **calculés** dans le chapô (15 cessions, 5 acquisitions, 4 levées de fonds, 3 rapprochements et 1 rachat par la direction) ; fiche du cabinet : « Transactions en 2025 ». `voix.ts`, `Registre.astro`, `cabinet.astro`. |
| 13 | F1 | fait | Fenêtre : voile à 0,86 sur toute la page ; la barre devient la tête de la chemise (onglet du client à gauche, boutons sur un onglet kraft à droite), plus de bandeau gris. `signature-1440-100.png`. |
| 14, 1 | F1/F2 | fait | /cabinet : onze cartes de même structure (onglet nom + rôle, portrait toujours visible, « Parcours » dépliable dans la carte, e-mail en pied), grille en `stretch`, plus aucune bande vide. `cabinet-1440.png` (les portraits du 2e rang sont en chargement différé dans la capture pleine page). |
| 15 | F1 | déjà fait | Le texte de « Bouclage » existait (ajouté en phase 3, après les captures du jury) : vérifié dans `dist/.../cabinet/` (1 occurrence de « propriété change de mains »). |
| 16 | F1 | fait | /proposition : faux onglets supprimés (nav et règle `:has` générée) ; intertitres numérotés « 1. Vous / 2. Votre société / 3. Votre besoin » dans le formulaire et la liste d'aide. `proposition-1440.png`. |
| 17, 7 | F1/F3 | fait | Registre de l'accueil : 7 lignes, puis « Voir les 28 opérations » (`details`). Mesure : 7 lignes visibles à 1440 et 390. |
| 18 | F1 | fait (partiel) | Section commune « Comment le cabinet s'y prend » + « Les cinq temps » retirée des huit fiches. À la place : « Avant d'en parler » (1 à 3 questions propres à chaque métier, dans la colonne droite, qui remplit la feuille), « Un dossier de ce tiroir » (chemise complète du premier cas) et le registre filtré par type (aperçu 6 lignes). **Livrables et calendrier non écrits** : aucune donnée (durées, livrables `null` dans `methode`), rien inventé. page-pauvre reste en WARN (5 fiches). |
| 19, 3 | F2/F3 | fait | Pendant la bascule, la chemise porte une feuille avec le titre du dossier ; elle reste kraft (teinte de la chemise ouverte) au lieu de passer à l'orange. `signature-1440-50.png`. |
| 20 | F2 | fait | Feuilles en colonne flexible dans les chemises (`.paire`, `.dossier--fiche .duo` en `stretch`) : plus d'aplat kraft sous la colonne courte. `evaluation-1440.png`. |
| 21, 6 | F2/F3 | fait | h2/h3 : Fraunces 500, opsz 72, H2 de section `clamp(1.875rem → 2.75rem)` ; le h1 garde la finesse. |
| 22, 8 | F2/F3 | fait | /etudes-de-cas : une chemise par rangée, onglets en quinconce (gauche/droite), toute la chemise cliquable (summary), méta expertise · secteur · année, résultat en deux lignes, « Déplier le dossier ». Plus de trous. `etudes-1440.png`. |
| 23 | F2 | fait | Yvelec : plus d'aplat orange au repos (seuls levée, chant et ombre signalent l'invitation) ; fond du tiroir raccourci (`--devant` 96 → 52 px en bureau). |
| 24 | F2 | fait | Accueil 390 : bouton et mention passent sous le tiroir (bouton « Demander un entretien » masqué sous 1024, doublon de « Entretien » de l'en-tête) ; haut du tiroir à 264 px (mi-écran avant). `accueil-390.png`. |
| 25 | F2 | fait | Intercalaires mobiles : ordre fixe (règle `order` retirée), onglet actif marqué sur place. `cession-390.png`. |
| 26 | F2 | fait | Associés : portrait, rôle et une phrase de métier tirée de chaque parcours ; « Au dos de chaque chemise » remplacé. |
| 27 | F2 | fait | Synaco : aligné sur le conteneur, introduit par « Un dossier ouvert à plat » + chapô ; FAQ du contact sans `colonnes-10`. |
| 28 | F2 | fait | 404 : chemise centrée dans une zone `min-height` ; plus de bande nue (page 1085 px pour 1024). `404-768.png`. |
| 29, 5 | F2/F3 | fait | Façade : la cote n'est plus affichée sous 1024 px (rien avant le fil d'Ariane) ; en bureau elle garde sa poignée. |
| 2 | F2 | fait | Menu ouvert à 390 : l'action « Entretien » se masque aussi, « Closing » entier (mesure `scrollWidth ≤ clientWidth`). `menu-390.png`. |
| 30 | F3 | fait | Focus à l'ouverture sur « Fermer » (mesuré). |
| 31 | F3 | fait (partiel) | « ! » final retiré des titres affichés (Omega Group, SI-HBEL). Textes de communiqué (« a eu le plaisir ») non réécrits : données client. |
| 32 | F3 | fait | Colonne du titre élargie (colonnes 8 à 12) : H1 sur trois lignes à 1440 et 1024. |
| 4 | F3 | non fait | Inclinaison du tiroir : refusée par la règle « aucun texte sous transformation 3D au repos » (DESIGN.md). |
| 9 | F3 | non fait | « valeur ajoutée » est dans le texte client (Solidfog) : pas de réécriture d'une donnée. |
| 10 | F3 | non fait | Conflit cahier/charte, non réinséré sans arbitrage (comme demandé). |
| 11 | F3 | non fait | Longueur des fiches : admise par le cahier ; pas de texte de remplissage. |
