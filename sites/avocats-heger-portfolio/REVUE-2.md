# Revue portfolio · Heger Association · passe 2

Verdict : BLOQUANT (un fait faux sur une page de matière ; correction d'une ligne)

Lecture en une ligne de l'idée du site : un cabinet namurois qui montre ses matières puis son barème dégressif en cinq disques, repris jusqu'à la phrase à compléter.

Scores /10 :
- Design 7,5 : `h1` dominant et disques lisibles (1280, 390) ; à 1280 le titre du barème flotte à droite et le disque « 6 % » sort du cadre.
- Usabilité 8 : matières, téléphone et adresse au premier écran à 390×844 et 1280×720 ; e-mail préparé lisible.
- Créativité 7 : pesée et phrase à compléter propres au site.
- Contenu 7 : faits sourcés, sauf deux avocates rattachées à la responsabilité médicale.
- Technique 9 : 19 pages à 360, 390, 768, 1024, 1280 et 1440 px sans erreur console, débordement, texte caché ni lien interne mort ; axe (390 et 1280) : un seul écart modéré.

Contrôles : `dist/` postérieur à `src/`. Grep du § 9 : seuls « expertise(s) » (terme juridique). Taux présents sur l'accueil et Honoraires seulement. noindex, mention, logo KYW, un `h1`, JSON-LD `LegalService` sur les 19 pages. Mise en garde sur les deux formulaires. CLS 0, LCP mobile 1,0 à 1,4 s (`QA-revue2.md`). La « 404 » de `QA-revue2.md` est la réponse brute du serveur (contraste, « restaurants ») : ce n'est pas la 404 du site, qui est correcte.

## Corrections annoncées (REVISION-1.md)

| id | constat |
|---|---|
| F0-1 taux sans condition | tenu : taux absents de la phrase, du dossier et de `og.jpg` ; condition et lien avant les disques |
| F0-2 lien déontologie | tenu : `https://avocats.be/deontologie` (HTTP 200, 20 liens) |
| F1-1 Fauconval, famille | tenu (seule Me Pierard) ; même défaut ailleurs, voir F0-1 ci-dessous |
| F1-2 premier écran | tenu (390×844 et 1280×720) |
| F2-1 en-tête 768 | tenu |
| F2-2 taux unique | partiel : voir F2-2 ci-dessous |
| F2-3 formulations | tenu |
| F2-4 libellés des fiches | tenu |
| F2-5 e-mail préparé | tenu (« Matière : Droit de la famille ») |

## Findings

### F0 (bloquant)

**F0-1 · deontologie / T-faux · `src/data/site.ts`, matière `responsabilite-medicale`, `avocats`**
- `matieres/responsabilite-medicale/` liste cinq avocats sous « Les avocats qui la déclarent parmi leurs matières », dont Me Colot et Me Pierard.
- Ni `donnees.json` ni `maitre-perrine-colot.txt` / `maitre-ines-pierard.txt` ne citent la responsabilité médicale : elles déclarent assurances et responsabilités, dommages corporels, bail, biens (et famille pour Me Pierard).
- Correction : `["fauconval", "bayet", "van-helleputte"]`. Manqué à la passe 1.

### F2 (mineurs)

**F2-1 · accessibilité (§ 8, corps de 17 px au moins) · `.pesee__condition`, `.pesee__annonce`** : 16 px mesurés à 390 et 1280, alors que c'est la condition du tarif. Correction : 17 px.

**F2-2 · exactitude · pesée après saisie (accueil, honoraires)** : avec 200 000 €, un « 8 % » géant (1280) ou une pastille « 8 % » collée au montant (390, reste seule au défilement, loin de la condition) se lit comme le taux appliqué à tout le montant ; la source ne dit pas comment l'échelle se calcule. L'annonce « atteint la tranche … (8 %) » est acceptable. Correction : retirer le grand taux et la pastille, ou écrire « tranche à 8 % ».

**F2-3 · design · accueil 1280, « Nos honoraires proportionnels »** : le `h2` est rejeté à droite du champ et passe sur trois lignes après saisie (capture ciblée 1280×720). Correction : le placer au-dessus du champ, comme à 390 et 1024.

### F3 (finitions)

- **F3-1** : disque « 6 % » coupé à droite (bord à 844 px pour 768, 1400 px pour 1280) ; même coupe sur `og.jpg`.
- **F3-2** : portrait de van Helleputte de 172 px agrandi à 195, 243 et 272 px (1024, 1280, 1440) ; `alt` vide sur sa fiche.
- **F3-3** : `dossier/` : message, nom et téléphone obligatoires sans indication visible.
- **F3-4** : Honoraires : « notamment » de la source absent de la liste des majorations.
- **F3-5** : 404 avec la méta-description de l'accueil.
- **F3-6** : pastille « Rendez-vous » sur portrait en 12 px.
- **F3-7** : `landmark-no-duplicate-contentinfo` (axe, modéré) sur les 19 pages.

## Ce qui est bien
1. Barème présenté avec sa condition complète, sans total calculé ni montant inventé.
2. Premier écran : `h1`, six matières, téléphone et adresse, puis la signature.
3. Formulaires honnêtes : mise en garde, « rien n'est envoyé par ce site », préremplissage de la phrase au dossier.
