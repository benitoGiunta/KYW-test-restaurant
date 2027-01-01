# Revue raw-skills · Le 54 · passe 2

Verdict : A_CORRIGER

Idée du site : une table de village au bord de la Meuse, habillée des formes de son logo (losange, pinceau bleu, doré, bords en pointe), où le menu du moment se lit comme un parcours de services.

## Scores /10

- Design : 7,5. Jonctions en pointe propres sur les 5 pages à 1440 et 390 px, section saison de l'accueil rééquilibrée.
- Usabilité : 6. En mobile, au défilement, le logo et « Réserver » sont coupés sur toutes les pages (R2-1).
- Créativité : 7. Signature losange tenue ; le faux plan est remplacé par un losange « 54 » cohérent.
- Contenu : 7,5. Les trois affirmations hors dossier ont disparu ; reste une chronologie suggérée (R2-2).
- Technique : 8. 0 erreur console, 0 requête en échec, liens internes en 200, 0 violation axe (accueil, carte, maison, infos, 404), CLS 0, LCP mobile ~1 s, pas de défilement horizontal de 320 à 1440.

## Vérification des corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| F1-1 plan inventé | corrigé | infos 1440 et 390 : losange « 54 · Rue de Longeau · Dave », lien « Ouvrir le plan » |
| F1-2 fermeture ambiguë | corrigé | texte rendu des 5 pages ; ancienne formule absente de `dist` |
| F1-3 « ces derniers mois » | corrigé | « Quelques assiettes du 54 » |
| F1-4 publication inventée | corrigé | « Suivre Le 54 » et deux liens |
| F2-1 « Dites- / le » | corrigé | 1440 et 390 |
| F2-2 photos agrandies | corrigé comme annoncé | restent salle accueil ×1,20 et salle infos ×1,12 (DPR 2, limite des sources) ; le logo reste agrandi (R2-3) |
| F2-3 jonctions | corrigé | pages entières 1440 et 390 |
| F2-4 en-tête mobile | **non corrigé, régression** | R2-1 ; mot-symbole « Le 54 · Dave » bien présent |
| F2-5 section saison | corrigé | accueil 1440 |
| F2-6 numéros des plats | corrigé | accueil et carte sans numéros |
| F2-7 heures d'arrivée | refus accepté | plages « à confirmer » dans `donnees.json` ; à demander au client |
| F2-8 titres | corrigé | les trois nouveaux titres ; voir R2-2 |

## Findings

Aucun F0.

### F1 majeur

- **R2-1 · En-tête mobile collé à l'envers** · `src/styles/global.css:89` (`top: -44px`). Le décalage négatif masque les 44 px du haut, donc la rangée logo et « Réserver », et garde la navigation, à l'inverse de ce qu'annonce la révision. Mesure à `scrollY` 600, 5 pages, 320, 360 et 390 px : en-tête -44 à 64, logo -40 à 16, « Réserver » -31 à 8 (8 px visibles), nav 16 à 60. Visible aussi dans les planches du QA (`m-02-scroll` accueil et carte). Attendu : la rangée logo et « Réserver » reste collée, entière ; la navigation défile. Par exemple, sortir la `nav` de l'élément collant en mobile. Vérifier après défilement, pas seulement au chargement.

### F2 mineur

- **R2-2 · Chronologie suggérée mais fausse en apparence** · `src/pages/maison/index.astro`. Sous « Le parcours du chef », les étapes numérotées placent « La reprise, en 2010 » en 1, l'école en 2 et les deux maisons en 3. On lit que la formation vient après la reprise. Le dossier ne donne ni ordre ni date pour la formation. Attendu : retirer les numéros, ou mettre la formation avant la reprise après confirmation du client.
- **R2-3 · Logo flou sur écran dense** · `src/components/Entete.astro` (`width={120}`). Fichier servi 120×77, affiché 86×55 au bureau (×1,43 à DPR 2) et 72×46 en mobile (×1,80 à DPR 3), sur toutes les pages. La source fait 469×301. Attendu : `width={260}` ou `densities`.

### F3 finition

- **R2-4** · En mobile, l'ordre visuel (logo, Réserver, nav) diffère de l'ordre clavier (logo, nav, Réserver), à cause de `order: 3` (`global.css:94`). À régler avec R2-1.
- **R2-5** · JSON-LD sans `openingHoursSpecification` (lié à F2-7, à attendre la confirmation du client).
- **F3-1** · Espaces sécables avant « € », « : » et après « ½ » toujours là (3 accueil, 10 carte, 2 infos).
- **F3-2** · Images OG en police de repli : non traité, non revérifié.
- **F3-3** · Rail de la carte à 390 px : sommet du cadre doré rogné.
- **F3-4** · Répétitions (jours fériés sur les infos, allergies sur carte et maison).
- **F3-5** · « garniture estivale » en janvier : à confirmer par le client.
- **F3-6** · Tableau des jours sans légende pour les losanges.

## Ce qui est bien (à ne pas casser)

1. La signature losange, pinceau et doré, et les jonctions en pointe désormais propres.
2. La carte, fidèle au dossier et lisible à 390 px.
3. Le socle : 0 violation axe, 0 erreur console, un seul `h1`, mention, logo KYW et `noindex` sur les 5 pages.

## Méthode et hypothèses

- QA (`QA-revue2.md`) réutilisé pour accueil et carte ; maison et infos capturées en plus. `dist/le-54/raw-skills/` est à jour par rapport à `src/`.
- La violation axe « 404 » du QA vient de la 404 racine de `dist/`, pas de celle du site (0 violation).
- Les faits non touchés par la révision n'ont pas été recomparés un à un au dossier (fait en passe 1).
