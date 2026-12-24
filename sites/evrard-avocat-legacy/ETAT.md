# ETAT · evrard-avocat-legacy · phase 2/3 terminée (24/12/2026)

## Fait
- Phase 1 : AUDIT.md, comp.md (c2), DESIGN.md, tokens brand, photos WebP, 7 pages (/, infractions/, victimes/, autres-matieres/, contact/, mentions/, 404).
- Phase 2 : poteau et panneaux (signature), reveal unique (trait de la route, horizontal dès 75rem), menu popover, états des contrôles, formulaire validé sans envoi, favicon, mobile, reduced motion, sans script.
- Build OK. sloplint (dev server, --render) : 0 FAIL, 0 REFLEX, 2 WARN (23 pastilles, F4), 1 waiver (gate 3).
- Contrôle ciblé : pas de débordement ni d'erreur console à 320, 375, 961, 1024, 1280.

## Reste (phase 3 et après)
- Capture complète (agent « captures »), RAPPORT.md, Sweep, entrée de .hallmark/log.json à vérifier, grep déontologie, `pnpm index` (fichier partagé, non lancé), push et publication par la correction.

## Pièges
- sloplint lit la posture dans le CSS servi : le build retire les commentaires, lancer le tier render contre `astro dev` (pas contre dist/).
- Noms de journaux q.sh propres à la variante (evrard-legacy-*) : les agents frères écrivent dans le même .logs/.

## Décisions et hypothèses
- « Titre de spécialiste » repris : publié par le cabinet (déontologie § 3), non recoupé à l'annuaire.
- « Avocat » sans barreau local ; pas de page équipe ; pas d'aide juridique ; pas de montant ; « réponse gratuite en quelques lignes » et « même la veille de l'audience » non repris.
- « Nous » du cabinet gardé (ses mots) ; un seul avocat présenté.
- Mentions : les deux numéros BCE cités (divergence à signaler au cabinet). Lien avocats.be/fr/deontologie à vérifier.
- « 081 00 00 00 » et « vous@exemple.be » : indications de format dans les champs, pas des coordonnées.
- Skill Hallmark lue partiellement (Floor, flow, patterns § formulaire) par sobriété ; hero review auto-notée.
- « Expertise médicale » : terme légitime, faux positif du grep déontologie.
