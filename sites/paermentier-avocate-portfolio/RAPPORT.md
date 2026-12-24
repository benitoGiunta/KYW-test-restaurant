# RAPPORT · paermentier-avocate portfolio (gabarit avocats-d13, avocat-v1)

## QA (phase 3, 24/12/2026)
- Build : OK, 12 pages (`dist/paermentier-avocate/portfolio/`).
- Shoot (agent « captures », avant corrections) : 0 erreur console, 0 requête en échec, 0 débordement, axe 0 sur accueil et avocates.
- Audit : 0 FAIL, 3 WARN. Titre de 71 caractères : raccourci (« Règlement de dettes »). `robots.txt` et sitemap « absents » : faux positifs sous `base` (les fichiers sont dans le dossier du site).
- « 404 » du rapport (contraste, cible 20 px) : réponse brute du serveur de contrôle ; la vraie `404.html` a été vérifiée par capture (conforme).
- Corrigé : CLS mobile 0,13 à 0,16 (avocates, matières) dû à l'arrivée de la police ; police de repli ajustée, CLS mesuré ensuite ≤ 0,020 sur 6 pages (4G lente, CPU x4).
- Corrigé : nom du cabinet dans l'en-tête sans état de survol (soulignement ajouté).
- Contrôle après corrections : liens d'en-tête cliqués (accueil et 6 pages), pied KYW visible en bas des 7 pages, 0 erreur console.
  Sur l'accueil, un clic avant environ 1,5 s après le chargement peut être sans effet (entrée animée).
- Déontologie § 9 : seules occurrences « 20% » issues de l'encodage des adresses dans les liens de la page contact (justifiées). Aucun reste du gabarit (HEGER).

## Placeholders
Aucun contenu inventé ni illustratif. Seule la mention du pied KYW (« Maquette KYW, certaines données sont illustratives »).

## Sections retirées faute de matière
Voir `DESIGN.md`. Pas de formulaire ni d'e-mail (aucun publié) : contact par téléphone. Pas de portraits (initiales).

## À confirmer avec le cabinet
- « Administrateur de biens » lu comme l'administration judiciaire des biens (juge de paix).
- Barreau non prouvé : « avocate » seul.
- Présence d'Aline Comps à Malonne (siège à Rhisnes, cité dans les mentions).
