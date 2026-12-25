# Revue portfolio · Lydie Potelle · passe 1

Verdict : A_CORRIGER (0 F0, 1 F1, 5 F2, 4 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un panneau à messages de bord de route qui affiche une à une les situations (tribunal de police, infractions, déchéance, accidents, assurances).

Scores /10 :
- design 8 : panneau à points lisible et cohérent sur toutes les routes, palette tenue, vraies photos de l'avocate.
- usabilité 7 : téléphone et adresse au premier écran (11 tailles, 17 pages), mais les liens vers une matière arrivent sous l'en-tête au téléphone (R1).
- créativité 8 : la signature est propre au métier (roulage, accidents) et se retrouve jusque sur la 404.
- contenu 7 : tout est rattaché au cabinet, mais une phrase bancale et deux formulations juridiques à resserrer (R2 à R4).
- technique 8 : 0 erreur console, 0 requête en échec, CLS 0, LCP mobile environ 1 s, formulaire sûr sans JavaScript.

## Findings

### F0

Aucun.

### F1

**R1 · au téléphone, une ancre ouverte depuis une autre page place le titre sous l'en-tête collant** · `src/engine/index.ts:99-108` (`enter`), `src/engine/scroll.ts` (`jumpToHash`)
Preuve (clic ou tap réel, puis 4 s d'attente ; en-tête de 0 à 66 px), position du `h2` :

| Largeur | accès direct `/matieres/#…` | depuis À propos (`#assurances`) | depuis l'accueil (`#circulation`) |
|---|---|---|---|
| 360 | 108-144 | 78-114 | 17-84 (presque caché) |
| 390 | 108-144 | 27-63 (caché) | -14-53 (caché) |
| 768 | 155-200 | 115-160 | 115-161 |

La capture à 390 montre le paragraphe des assurances sans son titre. À 1440, la position est juste (section à 80 px).
Correction attendue : rejouer `jumpToHash(location.hash)` après `playEnter()` et `document.fonts.ready` (ou calculer la position une fois la mise en page posée), puis re-mesurer par tap à 360 et 390 depuis l'accueil et depuis À propos.

### F2

**R2 · « pour les aider » sans antécédent** · `src/data/site.ts:62` (accueil et À propos, bloc « Ma pratique »)
« Je m'efforce de fournir une assistance complète et dévouée pour les aider à surmonter leurs défis juridiques. » La phrase qui nommait les clients (« Mon engagement envers mes clients est total ») n'a pas été reprise.
Correction attendue : « … pour aider mes clients à surmonter leurs défis juridiques. »

**R3 · assurance incendie rangée parmi les responsabilités civiles** · `src/data/site.ts:42` (page Matières)
« divers types de responsabilité civile, tels que la RC auto, […] ou encore l'assurance incendie ». La phrase vient du cabinet, mais elle est inexacte (déontologie § 1). `donnees.json` (`a_verifier`) la signale déjà et la dit « reformulée sur la maquette », ce qui n'est pas le cas dans cette variante.
Correction attendue : « Mon rôle est de vous aider à comprendre et à gérer la RC auto, la RC exploitation pour les entreprises, la RC vie privée et familiale, ou encore l'assurance incendie. »

**R4 · secret professionnel « sans votre consentement »** · `src/data/site.ts:75` (Rendez-vous, « Questions fréquentes »)
« Toutes les informations […] ne peuvent pas être divulguées sans votre consentement, sauf […] » laisse entendre que l'accord du client suffit à lever le secret. En droit belge, le secret de l'avocat est d'ordre public. La phrase vient de la FAQ du cabinet ; § 1 : en cas de doute, ne pas écrire.
Correction attendue : garder seulement « La relation avocat-client est protégée par le secret professionnel. Toutes les informations que vous partagez avec moi sont confidentielles. » et noter `a_verifier`.

**R5 · deux libellés de barreau** · `src/pages/a-propos.astro:29`, `src/data/site.ts:13`
La page À propos affiche « Avocate, Barreau de Namur-Dinant » (annuaire) puis « Avocate au barreau de Namur depuis 2020 » ; l'accueil dit « une avocate du barreau de Namur », le pied « Barreau de Namur-Dinant ». Le § 3 (v3) demande le libellé de l'annuaire pour l'inscription actuelle.
Correction attendue : dans la liste Formation, « Inscrite au barreau depuis 2020 » ou retrait de la ligne. La citation de présentation de l'accueil, mots du cabinet, peut rester ou être coupée à « une avocate passionnée par le droit… ».

**R6 · « Le panneau » comme nom de l'accueil** · `src/components/Header.astro:6`, `src/pages/404.astro:11`
La navigation et la 404 (« Revenir au panneau ») emploient le nom interne de la signature. Un visiteur stressé ou âgé cherche « Accueil ».
Correction attendue : « Accueil » et « Revenir à l'accueil ». La consigne « Cliquez ou touchez le panneau » peut rester.

### F3

**R7 · un voyant ouvre le détail hors de vue** · `src/components/Panneau.astro:153`
Après un clic sur le 8e voyant, le volet s'ouvre à y=731 sur 844 (la barre d'appel en couvre presque tout) et à y=691 sur 900. Rien n'est annoncé aux lecteurs d'écran, et les flèches, elles, n'ouvrent pas le volet.
Correction attendue : `scrollIntoView({ block: 'nearest' })` et la même annonce que les flèches.

**R8 · répétitions** · `src/pages/a-propos.astro:51`, `src/pages/contact.astro:9,13`
« L'écoute attentive est fondamentale dans ma pratique » paraît deux fois sur À propos (WARN de l'audit). Contact enchaîne « Nous joindre » et « Joindre », alors que le site parle à la première personne du singulier.
Correction attendue : retirer la phrase du bloc « Écouter d'abord » (ou le bloc) ; titrer le `h2` « Téléphone et e-mail » et le panneau « Contact ».

**R9 · barre d'appel mobile hors repère** · `src/components/Header.astro` (`.barre-appel`)
axe 4.14 à 390 px : `region` (moderate), 1 nœud, sur les 12 pages testées ; absent à 1440.
Correction attendue : `<nav aria-label="Appel et rendez-vous">`.

**R10 · formation et « depuis 2020 » tirés d'un site tiers** (aucune correction sur le site)
Source : page équipe de Derenne & Associés, ni le site du cabinet ni une source officielle du § 1. Le point est déjà en `a_verifier` dans `donnees.json`.

## Contrôle métier et contrôles croisés

- Contrôle métier (QA-revue1) : aucune ligne ALERTE ni « à juger ».
- Grep du § 9 : « spécialisée » (intitulés de diplômes), « experts / expertises » (expertises médicales du cabinet), « passionnée » (mots du cabinet, sans comparaison) ; les pourcentages sont du CSS ou des URL. Rien à retenir.
- Avocat et matières : une seule avocate ; accueil, Matières, fiche, pages messages et JSON-LD `knowsAbout` concordent avec `avocats[].matieres`, dans les deux sens. Pas de « préférentiel ».
- Tarifs : aucun montant.
- Mentions (§ 7) : dénomination et forme, avocate et barreau, deux adresses, BCE, TVA, `tel:`, `mailto:`, Ordre, code de déontologie, protection des données présents. Aucun assureur publié.
- Photos : quatre images réelles, sans dossier ni écran lisible, sans crédit.
- Formulaire : mise en garde présente ; sans JavaScript, bouton inactif et rien ne part ; avec JavaScript, `mailto:` bien encodé (« Zoé & fils ») et bouton actif après navigation interne.
- Maj+Tab et Tab à 390, 900 et 1440 (accueil, Matières, Rendez-vous) : aucun focus masqué. Retour arrière : défilement restauré.
- 17 pages à 11 tailles (320 à 1920) : 0 débordement, 0 mot coupé, 0 message de panneau rogné, 0 texte sous 17 px (pied KYW compris).

## Ce qui est bien (à ne pas casser)

1. Le panneau : neuf messages courts, sans rotation automatique, utilisables au clavier (flèches, Échap), avec la liste complète sans JavaScript.
2. Nom, adresse et téléphone au premier écran de chaque route, et la barre d'appel au téléphone.
3. La retenue du contenu : ni chiffre, ni promesse, ni « expert » ; honoraires et aide juridique dits simplement.
