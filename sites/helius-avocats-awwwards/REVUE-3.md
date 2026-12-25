# Revue awwwards · Helius Avocats · passe 3

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 8 F3)

Lecture en une ligne de l'idée du site : « Helius = soleil » ; une ombre portée unique et les six matières sur l'arc d'une journée, qui tient désormais d'une page à l'autre.

Scores /10 :
- design 8 : hiérarchie et palette tenues sur les 7 pages (planches des pages non couvertes à 1440 et 390) ; l'astre revient sur son anneau après navigation.
- usabilité 8 : nom, téléphone, adresse et h1 au premier écran sur 7 pages à 8 tailles (320x640 à 1440x900) ; reste le haut des portraits sous l'en-tête au Maj+Tab (F3-5).
- créativité 7 : la signature tient au chargement direct, après aller-retour, retour arrière et navigation rapide (`--a` 0,25, écart astre/anneau 1 px).
- contenu 9 : texte des 7 pages identique à la passe 2 ; quelques coquilles héritées de la source (F3-2).
- technique 9 : 0 erreur console, 0 requête en échec, 0 débordement, 0 violation axe (7 pages à 320, 390, 1024, 1440, après défilement), 21 liens internes sans mort ni ancre absente.

## Corrections annoncées par REVISION-2

| id | état | preuve |
|---|---|---|
| F1-1 astre perdu après navigation | tenue | à 1440x900 et 1120x800 : `--a` = 0,2500, dx -1 px, dy 0 en direct, après 3 allers-retours Honoraires, via Cabinet, via Matières défilée, au retour arrière et après navigation pendant l'intro ; au focus des matières 1, 4 et 6 du Cadran, écart de 1 px au plus ; `--sx` du porteur d'ombre identique avant et après navigation (0,3821) |
| F2-1 décalage d'en-tête 960 à 1151 px | tenue | à 960, 1024, 1100, 1151 : en-tête 116 px = `scroll-padding-top`, titre collant à 132 px ; 88 px à 1152 ; ancres du sommaire (6) et clic depuis le Cadran de l'accueil : section sous l'en-tête, à 390 aussi |

Maj+Tab depuis le bas, 7 pages à 1024x700, 390x844, 844x390 et 1440x900 : le haut d'un élément focalisé ne passe sous l'en-tête que pour les deux portraits de l'accueil (F3-5, déjà connu).

## Contrôles faits

- Contrôle métier (`QA-revue3.md`) : aucune ligne ALERTE. La ligne « §9 » est « frais de justice, d'huissier ou d'expert » (débours, texte du cabinet). Grep § 9 sur le texte visible : « expertises » et « expertise » (activités décrites), aucune qualification d'expert. Aucun montant.
- « Du résultat obtenu » (Honoraires) : phrase mot pour mot de la source, facteur du taux horaire et non mode de calcul autonome.
- Mentions : responsable du traitement désigné comme dans la politique de vie privée du cabinet (`site-actuel/textes/vie-privee.txt`).
- Mention KYW, logo, `noindex`, `lang="fr"`, un seul `h1`, corps de 17 px au moins : aucun écart sur les 56 cas.
- Liens avocats.be : 200. Les autres liens externes n'ont pas été appelés.
- Non refait (code non touché par la révision, vérifié en passe 2) : formulaire JS coupé, encodage du `mailto:`, couples avocat ↔ matière.

## Findings

Aucun F0, F1 ni F2. Les F3 de la passe 2, hors du périmètre de la révision 2, restent.

### F3

- **F3-1** Devise coupée devant le trait d'union dans le pied (« Engagement - Innovation / - Intégrité ») à 390 px (`src/data/site.ts:25`) ; insécable avant chaque trait d'union.
- **F3-2** Coquilles de la source : « en terme de » (`src/pages/rendez-vous.astro:42`), « copies, etc) » (`site.ts:123`), « motivation rapport d'attribution », « autorisations domaine public » (`site.ts:90`, `:108`) ; à corriger ou à signaler au cabinet.
- **F3-3** La bio de Gilles Vandermeeren commence par « Il intervient » (`site.ts:64`).
- **F3-4** h1 « Mentions » au lieu de « Mentions légales » ; h1 de la 404 « À l'ombre », la page introuvable n'est dite que dans le paragraphe.
- **F3-5** Portraits de l'accueil (539 à 880 px) : au Maj+Tab leur haut passe sous l'en-tête à 1024x700, 844x390 et 1440x900 ; limiter la hauteur du lien ou de l'image à `calc(100svh - var(--header-h))`.
- **F3-6** `contact.jpg` (Rendez-vous) montre une pile de dossiers, aucun texte lisible (vérifié sur le fichier) ; à ajouter à `a_verifier` pour accord du cabinet.
- **F3-7** En-tête collant de 144 px à 844x390 (37 % de la hauteur) ; le rendre non collant sous `(max-height: 500px)`, avec `scroll-padding-top: 0`.
- **F3-8** Lien « Réalisé par » du pied KYW à 24 px de haut sous 960 px (mesure de passe 2, style non modifié depuis) ; sous les 44 px du § 8.

## Ce qui est bien

1. L'astre se pose au pixel sur l'anneau visé, quel que soit le chemin de navigation.
2. Premier écran complet sur les 7 pages à toutes les tailles, paysage bas compris ; ancres justes de part et d'autre du seuil de 1151 px.
3. Formulaire qui ne prétend rien envoyer, mise en garde, Mentions et honoraires conformes aux sources.

Captures de cette passe : `.shots-helius-avocats-awwwards-revue3/` (agent captures) ; pages restantes capturées à 1440 et 390 dans le scratchpad de session.
