Anti-slop : avant 83/10 → après 83/10 (Impeccable 4.13.20)

# Correction 1 : stubla portfolio (25/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | contenu (mineur) | corrige | Chèques-entreprises retirés de la liste « Dans cette matière » ; phrase du cabinet reprise sous la liste (`src/data/site.ts`, `src/pages/matieres/[id].astro`) | `.shots-a4-apres-stubla-portfolio/transmission/planche.png` (regardée puis supprimée) ; texte : `site-actuel/textes/equipe.txt` l. 29 |

## Jugés, non modifiés
- « Matières préférentielles » (Me Stubla) : ALERTE non avérée. La fiche annuaire AVOCATS.BE (`?name=Stubla&bar=NAM`, HTTP 200, 25/12/2026) emploie « Matière préférentielle » pour les cinq matières affichées.
- « Expert agréé » : mots exacts du site du cabinet ; le profil chèques-entreprises lié sur la page le donne prestataire, « Fatmir Stubla a les compétences » transmission et création. **a_verifier** : ce profil n'emploie pas les mots « expert agréé ».
- « Succès complet ou partiel » : honoraire sur résultat « outre les honoraires visés ci-avant », dans le même bloc que la méthode de base ; conforme à la source.
- Grep § 9 « experts-comptables », « expert-conseil » : faux positifs.
- 8 défauts de bords : tous sur des `span.sr-only` (faux positifs).

## À vérifier (cabinet)
- Agrément « expert agréé » (voir ci-dessus).
- Clause d'intérêt de 10 % (conditions générales, non publiée sur le site).
