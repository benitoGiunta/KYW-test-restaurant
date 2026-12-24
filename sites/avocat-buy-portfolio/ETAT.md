# ETAT · avocat-buy portfolio (avocat-v1, construction passe 1 sur 3, 24/12/2026)

## Fait
- Gabarit avocats-d06 copié et adapté ; contenu dans `src/data/site.ts` (+ publications.json, dimensions.json).
- 19 pages : accueil, matières (+10), avocat, honoraires, publications, contact, ouvrir-un-dossier, mentions, 404.
- Build OK : `scripts/q.sh buy-build node scripts/build-site.mjs sites/avocat-buy-portfolio`.
- Contrôles statiques : aucun lien ni ancre cassés ; grep « HEGER/exemple » vide ; grep déontologie : seuls des % (TVA 21 % sourcée, le reste vient des URL encodées des liens de plan, vérifié).

## Reste
- Phase 2 : animations (annotations, feuille.ts : vérifier les libellés pour /avocat/ et /publications/).
- Phase 3 : QA navigateur (shoot, audit, clics d'en-tête, pied KYW, `.taux` et registres à 390 px, lignes de parcours).
- CSS du gabarit devenu inutile (.conditions, .ex) à purger si souhaité.
- og.jpg à regarder ; RAPPORT.md, `pnpm index`, push.

## Décisions
Voir DESIGN.md (choix du gabarit, sections, hypothèses).
