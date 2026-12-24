# Révision 1 · Heger Association · portfolio

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | Taux retirés de `Phrase.astro` et `dossier.astro` ; condition complète avant les disques (`lib/bareme.ts`, `Pesee.astro`) avec lien Honoraires (`#frais` sur la page honoraires) ; `public/og.jpg` refait sans taux | grep `dist/` : aucun taux hors accueil et honoraires ; à 390 px la condition précède les disques ; og.jpg relu |
| F0-2 | corrigé | `https://avocats.be/deontologie` (`data/site.ts`) | curl 200 (page liant le code au 30/04/2026) ; 20 liens dans `dist/` |
| F1-1 | corrigé | Fauconval retiré du droit de la famille (`data/site.ts`) ; la RC familiale reste dans ses libellés | « Fauconval » absent de `matieres/famille/` |
| F1-2 | corrigé | `index.astro` : h1 « Cabinet d’avocats à Namur », six accès aux matières, téléphone et adresse, puis la pesée (h2) ; disques réduits au téléphone | bas des matières : 412 px sur 844 (390), 441 px sur 720 (1280) ; h1 40 à 94 px ; rang mobile environ 730 px |
| F2-1 | corrigé | En-tête sur deux rangs jusqu'à 899 px ; titre de la pesée pleine largeur de 768 à 1099 px | captures 768 et 1024 |
| F2-2 | corrigé | « échelle dégressive » (`Pesee.astro`, `motion/setup.ts`, `honoraires.astro`) ; l'annonce renvoie à la convention ; grand taux du disque actif conservé (signature, désormais accompagné de la condition) | grep : anciennes formules absentes |
| F2-3 | corrigé | h1, titres « Matières », chapô de `matieres/index.astro` | grep : 0 occurrence |
| F2-4 | corrigé | Libellés complets listés sous les disques des fiches (`avocats/[id].astro`) | 5 libellés sur `avocats/fauconval/` |
| F2-5 | corrigé | E-mail préparé avec libellés et textes d'option (`dossier.astro`) | simulation : « Matière : Droit de la famille » |

F3 : non traités (hors périmètre de la révision ciblée).

Vérification : build OK (19 pages) ; 8 pages à 360, 390, 768, 1024, 1280 et 1440 px sans débordement ni erreur JS. La phrase et le dossier gardent le formatage du montant sans disques (`motion/setup.ts`).
