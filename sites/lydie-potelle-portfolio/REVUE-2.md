# Revue portfolio · Lydie Potelle · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 5 F3)

Lecture en une ligne de l'idée du site : un panneau à messages de bord de route qui affiche une à une les situations (tribunal de police, infractions, déchéance, accidents, assurances).

Scores /10 :
- design 8 : panneau à points lisible à 390 et 1440, palette tenue sur toutes les routes, photos de l'avocate et de Namur.
- usabilité 8 : ancres sous l'en-tête dans les 28 cas mesurés, téléphone et adresse au premier écran (17 pages x 8 tailles, 0 écart), 0 focus masqué.
- créativité 8 : la signature est propre au roulage et se retrouve jusque sur la 404 (« Sens interdit »).
- contenu 8 : les trois défauts de texte de la passe 1 sont corrigés ; restent quelques fragments en guise de phrases (R11).
- technique 8 : 0 erreur console, 0 requête en échec, 29 liens internes et ancres sans mort, LCP mobile 992 ms et CLS 0 (QA).

## Corrections de REVISION-1 (toutes vérifiées)

| id | état | preuve |
|---|---|---|
| R1 | corrigé | Tap ou clic réel à 360, 390, 768, 1440 depuis l'accueil, À propos, une page message et Matières, plus accès direct : titre toujours sous l'en-tête (h2 à 107-116 px au mobile et à la tablette, 128 px à 1440). L'accès direct donne la même position quand il est mesuré seul (un passage l'a placé plus bas, 155 et 267 px, titre visible). Retour arrière et avant : défilement restauré (1610 et 300). |
| R2 | corrigé | « pour aider mes clients » (accueil et À propos), 0 « pour les aider » dans `dist/`. |
| R3 | corrigé | L'assurance incendie n'est plus rangée parmi les responsabilités civiles (Matières). |
| R4 | corrigé | 0 « consentement » dans `dist/` ; `donnees.json` (`a_verifier`) le note. |
| R5 | corrigé | « Inscrite au barreau depuis 2020 » ; reste « barreau de Namur » dans la présentation, mots du cabinet. |
| R6 | corrigé | Menu « Accueil » (bureau et mobile), 404 « Revenir à l'accueil ». « Le panneau » ne subsiste que dans la consigne d'usage. |

## Findings

### F0, F1, F2

Aucun.

### F3 (non bloquants)

**R7 (reprise, non traité) · un voyant ouvre le détail hors de vue** · `src/components/Panneau.astro:153`
Après un clic sur le 8e voyant, le titre du volet est à y=765 sur 844 (390 px, la barre d'appel commence vers 797) et à y=834 sur 900 (1440). La zone d'annonce reste sur « Message 2 sur 9 ». Le message du panneau change bien, le retour visuel existe.
Correction : `scrollIntoView({ block: 'nearest' })` et la même annonce que les flèches (`aller(k)` au lieu de `montrer(k)`).

**R8 (reprise, non traité) · répétitions** · `src/pages/a-propos.astro:51`, `src/pages/contact.astro:9,13`
« L'écoute attentive est fondamentale dans ma pratique » paraît deux fois sur À propos (WARN de l'audit). Contact enchaîne « Nous joindre » et « Joindre », alors que le site parle au « je ».
Correction : retirer la phrase du bloc « Écouter d'abord » ; titrer « Téléphone et e-mail » et le panneau « Contact ».

**R9 (reprise, non traité) · barre d'appel mobile hors repère** · `src/components/Header.astro:31`
axe à 390 px : `region` (moderate), 1 nœud, sur les 17 pages ; rien à 1440.
Correction : `<nav class="barre-appel" aria-label="Appel et rendez-vous">`.

**R10 (reprise) · formation et « depuis 2020 » tirés d'un site tiers** · `src/data/site.ts:67-71`, `src/pages/a-propos.astro:29`
Les trois diplômes datés et l'année 2020 viennent de la page équipe de Derenne & Associés (absents des textes du site du cabinet). Ce n'est pas une des sources du § 1 (site du cabinet ou source officielle). Les faits ne sont pas inventés et le point est en `a_verifier`.
À arbitrer : aucune correction si cette page est admise ; en lecture stricte du § 1, retirer la liste datée (le paragraphe de parcours, tiré du site du cabinet, suffit).

**R11 (nouveau) · fragments en guise de phrases sur les messages** · `src/data/site.ts:50,57,58`
Exemples affichés comme paragraphes : « Démarches à la suite d’un jugement de condamnation. », « Victime ou responsable, de la déclaration de sinistre à l’indemnisation. », « Élaboration de contrats, représentation en cas de litige, malfaçons. » (capture Victimes et grep des textes).
Correction, avec les phrases du cabinet : « Je peux également vous guider concernant les démarches à réaliser à la suite d’un jugement de condamnation. » ; « Que vous soyez victime ou responsable, je vous guide tout au long du processus, depuis la déclaration de sinistre jusqu’à l’indemnisation. » Pour la construction, repartir de « mon rôle englobe notamment l’élaboration de contrats » (page Responsabilité).

## Contrôle métier et contrôles croisés

- Contrôle métier (QA-revue2) : aucune ligne ALERTE. Lignes « à juger » : « finalité spécialisée » (intitulés de diplômes) et « experts » (expertises médicales) sont acceptables ; pied KYW à 17 px (0 texte sous 17 px mesuré sur 17 pages à 390 et 1440).
- Grep du § 9 : 6 « expert » et 2 « spécialis », les mêmes lignes ; rien d'autre.
- Avocat et matières : une seule avocate, les quatre matières de `donnees.json` sur l'accueil, Matières et la fiche.
- Tarifs : aucun montant. Aide juridique : annuaire, formulation conforme au § 6.
- Mentions (§ 7) : dénomination, forme, avocate et barreau, deux adresses, BCE, TVA, téléphone, e-mail, Ordre, code de déontologie, protection des données. Ni sessionStorage, ni localStorage, ni cookie après visite.
- Formulaire : mise en garde présente ; sans JavaScript, bouton inactif et 0 requête ; avec JavaScript, message prérempli et `mailto:` bien encodé (« Zoé & fils »).
- Navigateur : 17 pages à 390 et 1440 (axe complet : seul R9), Tab et Maj+Tab à 390, 900 et 1440 (accueil, Matières, Rendez-vous), aucune animation en cours au repos, mention, logo et noindex partout.
- WARN de l'audit « pas de robots.txt ni de sitemap » : faux, les deux sont dans `dist/`.

## Ce qui est bien (à ne pas casser)

1. Le panneau : neuf messages courts, sans rotation automatique, utilisables au clavier (flèches, Échap), avec la liste complète sans JavaScript.
2. Nom, adresse et téléphone au premier écran de chaque route, et la barre d'appel au téléphone.
3. La retenue du contenu : ni chiffre, ni promesse, ni « expert » ; honoraires et aide juridique dits simplement.
