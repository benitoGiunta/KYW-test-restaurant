# Anti-slop d15 (27/12/2026)

## Mesures avant → après
Impeccable total 71 → 70, slop 2 → 1, distincts 9 → 8. WARN anti-slop 18 → 12. Contrôle strict : 0 FAIL.

## DA protégée
Bruns de terre, bleu acier ; Source Serif 4 et Karla ; signature : panneau de services collant ; photo du héros et accent (décision) ; 404 « Rien sous cette dalle ».

## Textes
19 réécrits (`data/chantiers.ts` surtout). Ex. « La pièce maîtresse de la façade est… » ; « Le bois chaud répond aux panneaux gris » ; « Dessous, rien n’a bougé. » (retiré).

**Retirés (ne jamais remettre) :** surtitre « Erreur 404 » (`p.perdu__code`) ; flèche après « Voir aussi : … » (7 pages) ; images « le soin se joue », « seule tenue », « réchauffe l’ensemble ».

## Gardés
- fleche-texte × 10 (fiches, Services) : FAUX POSITIF déclaré, la flèche est un élément `.fleche` séparé (G13, H10), le contrôle lit le texte du bloc.
- titre-deux-points × 2 : socle. Impeccable side-tab : filet du logotype `.marque__signe`.
- À voir hors passe : à 1440, le titre de la fiche « Transformation d’un bâtiment en pierre » passe sous la photo.

## Faits
Aucun fait ajouté ; aucun fait corrigé contre `client/donnees.json`.

## Tics communs (session mère, non modifiés ici)
- socle `components/Formulaire.astro` : h2 « Votre e-mail est prêt : il reste à l’envoyer » (titre-deux-points, accueil et contact) → « Votre e-mail est prêt, il reste à l’envoyer ».
- `client/donnees.json` `methode[3]` : « un travail contrôlé et validé étape après étape » (formule creuse) ; `slogan` « avec passion et exigence » et `engagements` (qualité, écoute, passion) : à ne pas afficher.
