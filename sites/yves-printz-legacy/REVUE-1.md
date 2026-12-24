# Revue legacy · Cabinet d'avocat Yves Printz · passe 1

Verdict : BLOQUANT (F0 : 1 · F1 : 2 · F2 : 4 · F3 : 7)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le bureau réel de l'avocat, sa lampe allumée sur fond bleu nuit, puis un index sobre des matières, la personne et les honoraires publiés.

Scores /10
- design : 7. Ouverture avec photo réelle, serif Spectral et filets cohérents ; les pages intérieures sont très typographiques et un peu uniformes (planche des 4 pages bureau).
- usabilité : 8. Téléphone visible au premier écran à toutes les largeurs, menu et formulaire fonctionnels ; les lignes de matières de l'accueil ne ressemblent pas à des liens (m-02).
- créativité : 5. La lampe qui s'allume est la seule idée propre.
- contenu : 7. Faits conformes au dossier ; majoration d'urgence omise, matières tronquées sur l'accueil.
- technique : 8. 0 erreur console, 0 débordement à 320/390/1440, 0 violation axe sérieuse sur les 9 pages ; polices tierces lourdes, pas de JSON-LD.

## Mesures
- Build : exit 0 (QA-revue1), `dist/` postérieur à `src/`.
- Script maison (serveur port 4791, arrêté) : 9 pages, dont le vrai `404.html`, à 1440, 390 et 320 px. Aucune erreur console ni requête >= 400 ; axe : seulement `landmark-no-duplicate-contentinfo` (modéré). Le `color-contrast` « 404 » de QA-revue1 vient de la réponse brute du serveur, non reproduit.
- Liens : internes 200 ; PDF des conditions générales, avocats.be et OpenStreetMap 200 ; LinkedIn 999 (anti-robot) ; kyngroup.be (pied KYW) non joignable d'ici, non vérifié.
- Grep déontologie § 9 : « expertise » (débours, expert judiciaire) et « % » (TVA, CSS/JS, URL) seulement. Aucun avis, chiffre de résultat, promesse, comparaison ni « spécialiste ».
- LCP mobile 736 ms, CLS 0,002 (QA-revue1).

## Findings

### F0

**F0-1 · deontologie · tarif publié amputé de sa majoration d'urgence** · `src/pages/nos-honoraires.astro:12`
Preuve : `site-actuel/textes/conditions-generales.txt` § « La tarification horaire » : « En cas de demande de prestations urgentes, les tarifs honoraires mentionnés seront majorés de 25% » (urgent : à réaliser dans les 48 heures de la demande, sans que l'avocat soit à l'origine de l'urgence). La page donne 100 € et l'indexation, sans la majoration ; `donnees.json` ne la reprend pas non plus. Déontologie § 2.7 : un tarif publié est repris tel quel.
Correction : ajouter après le taux : « En cas de prestation urgente (à réaliser dans les 48 heures de votre demande, sans que l'urgence soit du fait de l'avocat), le tarif est majoré de 25 %. » Ajouter le fait à `donnees.json` (`honoraires`) ou le tracer dans ETAT.md avec la source.

### F1

**F1-1 · contenu · l'index de l'accueil coupe les matières à 4 situations et fausse leur portée** · `src/pages/index.astro:31` (`situations.slice(0, 4)`)
Preuve (`home/planche.png`, m-02, m-03) : « Responsabilité civile et pénale » n'affiche aucune situation pénale (Défense pénale, Contravention, Délits et crimes disparaissent) ; « Droit social et fiscal » n'affiche rien de fiscal (Impôts, Charges professionnelles, Fixation des revenus) ; « Droit de la famille » perd Pension alimentaire et Tutelle. « Licenciement, Gestion des licenciements » se répète.
Correction : un champ `apercu` choisi par matière dans `site.ts` (par exemple « Défense pénale, Préjudice corporel… », « Licenciement, Contrat de travail, Impôts… », « Divorce, Séparation, Succession, Pension alimentaire »), ou afficher la liste complète.

**F1-2 · mentions · « Code de déontologie (avocats.be) » mène à la page d'accueil d'avocats.be** · `src/pages/mentions-legales.astro:21`
Preuve : `href="https://avocats.be"`. La page d'accueil d'avocats.be a un lien `/deontologie` ; `https://avocats.be/deontologie` répond 200. Déontologie § 7 demande un lien vers le code.
Correction : `href="https://avocats.be/deontologie"`.

### F2

**F2-1 · usabilité · les lignes de matières de l'accueil ne se distinguent pas de texte** · `src/styles/page.css:66` et `:156`
Preuve : m-02, m-03 et accueil 1440 : aucun soulignement, flèche ni couleur de lien au repos ; le soulignement n'apparaît qu'au survol, donc jamais au tactile. Six des accès principaux sont invisibles pour un public stressé ou peu à l'aise.
Correction : souligner le `h3` au repos (filet bronze) ou ajouter une indication visible (« Voir »).

**F2-2 · RGPD et performance · polices chargées depuis Google Fonts** · `src/layouts/Base.astro:27-29`
Preuve : `fonts.googleapis.com/css2?family=Lato…&family=Spectral…` dans le dist ; `audit.mjs` : 4 fichiers `.ttf`, 467 Ko de polices pour une page de 686 Ko. L'adresse IP du visiteur part chez Google sans que la page Mentions le dise.
Correction : héberger Lato 400/700 et Spectral 400/600 en woff2 dans le site (sous-ensemble latin), précharger les deux principales, retirer les `preconnect`.

**F2-3 · SEO · aucun JSON-LD** · `src/layouts/Base.astro`
Preuve : 0 `application/ld+json` sur les 9 pages.
Correction : `LegalService` avec nom, adresse, géolocalisation, téléphone, e-mail et URL tirés de `site.ts` ; pas d'horaires (non publiés).

**F2-4 · français · « licencié en droit et en droit et économie des assurances »** · `src/pages/index.astro:46`
Preuve : accueil, bloc Yves Printz (planche, m-04).
Correction : « titulaire d'une licence en droit (1986) et d'une licence en droit et économie des assurances (1987) ».

### F3

- **F3-1** À 1024 px, le `h1` passe sur trois lignes (« Cabinet / d'avocat / Yves Printz », capture ciblée). Réduire le corps ou élargir la colonne de texte entre 960 et 1150 px.
- **F3-2** Formulaire : un e-mail vide affiche « Cette adresse semble incomplète » (`contact.astro:28`). Prévoir un message distinct pour le champ vide (« Indiquez votre adresse e-mail. »).
- **F3-3** Deux `<footer>` de premier niveau (`Pied.astro:4` et pied KYW) : axe `landmark-no-duplicate-contentinfo` sur les 9 pages. Passer celui du site en `div`, en gardant son contenu dans un repère.
- **F3-4** Répétitions : le paragraphe « Le cabinet contrôle sa taille… » est identique sur l'accueil et Nos valeurs ; la phrase « à visage humain » ouvre les deux pages.
- **F3-5** `src/data/site.ts:53` : « Dévoués à notre vocation » et « Les années d'activité ne font qu'augmenter la passion du métier » sont du remplissage repris du client ; « notre » détonne avec « le cabinet » ailleurs. Raccourcir à la seconde phrase sous un titre factuel.
- **F3-6** `/consultation-en-ligne/` n'est liée depuis aucune page et « Aucune réponse juridique n'est donnée par ce site » est une note sur la maquette. Garder la page seulement pour l'ancienne URL, avec « La consultation se fait au cabinet… », ou la supprimer.
- **F3-7** Logo à 44 px : la ligne « Cabinet d'avocat » incluse dans le SVG est illisible (en-tête mobile). Recadrer le logo sur le monogramme, le nom étant déjà écrit à côté.

## Ce qui est bien (à ne pas casser)
- Photo réelle du bureau et signature de la lampe : visible au bureau et au téléphone, image complète sans JavaScript.
- Honnêteté du contenu : pas d'horaires, de langues ni d'aide juridique inventés, téléphone privé non affiché, honoraires réservés à leur page avec leurs conditions.
- Formulaire : mise en garde au-dessus du bouton, erreurs claires avec focus sur le premier champ fautif, envoi par la messagerie annoncé ; cibles du menu à 52 px et lien d'évitement au premier Tab.
