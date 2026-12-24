# Défauts communs · collection consultants-gestion (rôle 7b, 24/12/2026)

Relevé sur les premiers jurys de d01, d02 et d03.

## Corrigés au socle du métier et propagés (15 gabarits reconstruits)

| Défaut | Vu sur | Correctif | Gabarits touchés |
|---|---|---|---|
| Étape « Bouclage » sans texte (aucune matière dans `exemples.json`) | d01, d02 (d03 : texte inventé) | entrée `methode-bouclage` (socle et `client/exemples.json`) ; phrase posée dans les gabarits à 5e temps vide | d01, d02, d05, d07, d08, d11 |
| Origine du nom du cabinet inventée (« a donné son nom au cabinet ») | d03 (F0), même phrase par grep ailleurs | phrase retirée | d03, d06, d10 |
| Bande nue sous le pied KYW sur les pages courtes | d01, d02 | `base.css` : body en colonne, `main { flex: 1 0 auto }` | 15 |
| Menu mobile ouvert : marque tronquée, page visible dessous | d01, d02 | `EnTete.astro` : « Appeler » masqué menu ouvert (le numéro est dans le panneau), panneau pleine hauteur | 15 |
| 404 avec canonical quand la page oublie `type="404"` | d01 (aussi d09, d13, d15 au build) | `SEO.astro` reconnaît la 404 à son adresse | 15 |
| En-tête « Demander une proposition » face à l'action « Demander un entretien » | d03 (`navigation.ts` du socle) | socle : en-tête = V1 | d03, d06 |

Non touchés pour l'en-tête : d01, d08, d10, d12 (leur direction demande V2).

Vérifié : socle 0 FAIL ; d06 et d10 0 FAIL (`controle-gabarit` complet) ; 404 (15 gabarits, 1440 et 390) sans canonical ni
bande sous le pied ; aucun débordement horizontal sur 210 pages. Les 13 autres gabarits sont reconstruits mais n'ont pas
repassé `controle-gabarit` : à faire par le réviseur.

## Socle commun `gabarits/_socle-portfolio/` (non modifié, pour la session mère)

- `src/components/SEO.astro` : remplacer les tests `type !== '404'` par
  `const est404 = type === '404' || /\/404(\.html)?\/?$/.test(Astro.url.pathname);`.
- `src/styles/base.css` : ajouter `body { display: flex; flex-direction: column; min-height: 100vh; min-height: 100dvh; }`
  et `main { flex: 1 0 auto; }`.
- `src/components/EnTete.astro` : sous 1024 px, `.entete.est-ouvert .entete__appel { display: none; }` et
  `.entete.est-ouvert .entete__panneau:not([hidden]) { min-height: calc(100dvh - var(--entete-h)); }`.

## Défauts de méthode (réviseurs ; règles ajoutées à `agents/lecons/portfolio-gabarit.md`)

- Faits inventés pour combler un vide (d01 et d03, F0) : « Repères » de d01, méthode prêtée au cabinet sur les fiches de d03.
- Registre tout en 2026 face au chiffre FUSACQ 2025 (d01, d02, d03) : les années sont réelles (`donnees.json` ne reprend
  que les actualités de 2026), c'est la portée qui n'est pas dite.
- Bloc méthode identique sur les huit fiches d'expertise, fiches maigres (d01, d02, d03). Le contenu publié manque :
  `deroule` et `livrables` sont vides.
- Étapes de formulaire décoratives (d02, d03).
- Page équipe trouée par les personnes sans parcours ou sans portrait visible (d01, d02).
