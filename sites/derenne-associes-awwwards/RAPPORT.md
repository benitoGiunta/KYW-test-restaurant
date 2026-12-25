# Derenne & Associés : variante awwwards
**Concept** : « Le lien causal », un fil relie des noeuds d'un fait à sa réponse. **Stack** : Astro 5, GSAP, Lenis, sans OGL (aucune image à déformer). Base `/derenne-associes/awwwards/`.
**Lancer** : `scripts/q.sh derenne-associes-awwwards-build pnpm build:site sites/derenne-associes-awwwards`, puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 5871`.

## Scores du critique jury
Aucun score : la passe jury (skill jury, critique) n'a pas été faite en phase 3, limitée à la QA. Aucune note n'est donc revendiquée.

## Mesures (phase 3)
- Build : 7 pages, exit 0. Audit : 0 FAIL, 8 WARN.
- LCP mobile accueil : 1,07 s après correction (mesure ciblée 4x CPU, 4G lente) ; 2,8 s avant (rapport des captures).
- CLS 0, FPS bureau 60, mobile 52 à 60, aucun débordement de 320 à 1440 px (rapport des captures et mesure ciblée).
- Axe : aucune violation sur cabinet, honoraires, mentions, rendez-vous, 404. La violation de contraste du rapport des captures vient de la 404 racine de `dist/`, hors du site.
- Maj+Tab à 390, 900 et 1440 : un seul écart, le champ texte de rendez-vous à 390 px dont le haut passe de 16 px sous l'en-tête (partiellement visible, conforme WCAG 2.4.11 AA).
- Formulaire sans JavaScript : `post` vers `mailto:`, bouton désactivé, `noscript` présent.
- Contrôle métier : aucune ALERTE. Lignes « § 9 » jugées : diplômes, titre de spécialiste repris du cabinet avec sa reconnaissance Avocats.be, « en cas de succès » (récupération de frais), critère « spécialisation de l'avocat » des honoraires. Montants HTVA avec leurs conditions sur la seule page Honoraires.

## WARN audit justifiés
- Phrases répétées (matières, cabinet) : libellés propres à chaque fiche (matières, titre, barreau).
- robots.txt et sitemap : la racine servie est `dist/` ; les pages portent le meta noindex et le build écrit le sitemap du site.
- Titre de l'accueil : raccourci en phase 3.

## Points non résolus
- [Creativity, Design] jury non passé : à noter avec `/jury` sur le site servi.
- [Survol, contraste des états] `hover.noHoverChange` des pages intérieures non mesuré.

## Placeholders et hypothèses (à confirmer par le cabinet)
Aucun texte, photo ou chiffre placeholder sur le site. Seule mention illustrative : celle du pied KYW.
- Me Michel Derenne : présenté comme sur la page Équipe ; absent de l'annuaire et des administrateurs BCE.
- Forme : SRL (BCE) affichée ; le pied du site actuel écrit « SNC ».
- Titre de spécialiste (Me Lefèvre, Me Cataldo) : mots du site du cabinet, à vérifier à l'annuaire.
- Honoraire en pourcentage des sommes récupérées : publié seulement comme complément du taux horaire (C. jud. art. 446ter) ; le site actuel le présente seul.
- Délais des FAQ (déclaration, contestation, permis provisoire) et téléphone 081 25 75 94 des fiches annuaire : non repris.
- Rattachement avocat et matière : libellés de la fiche de chaque personne ; aucune personne nommée pour « Contrats & obligations ».
- Protection des données : aucune politique publiée ; le cabinet est désigné responsable du traitement.
- Titres au masculin (« Avocat collaborateur ») : libellés de la page Équipe.

## Décisions de théâtre
Ni loader, ni GL, ni curseur ; repos : une impulsion unique bornée. Accessoire retiré en phase 3 : le fondu d'entrée des visages.
