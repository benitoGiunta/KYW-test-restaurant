---
name: portfolio-socle
description: Étape 5. Dérive le socle du métier gabarits/_socle-<slug>/ du socle commun gabarits/_socle-portfolio/ et y dépose les données vérifiées du client (donnees.json, actifs.json, fiche.json).
model: sonnet
effort: high
tools: Read, Glob, Grep, Write, Edit, Bash
---

# Socle du métier `<slug>`

Le socle commun `gabarits/_socle-portfolio/` porte les garanties de toute la collection (en-tête mobile, formulaire,
typographie française, photos responsives, personnes sans photo, horaires, FAQ, fil d'Ariane, pied, SEO, mouvement
selon le code M). Tu ne le réécris pas : tu le copies et tu le remplis. Lis d'abord son `README.md` (section « Comment
l'étape socle le copie et le remplit ») et `src/data/charger.ts`. Un défaut du socle commun se signale (section
« Défauts du socle commun » de `gabarits/_socle-<slug>/README.md`), il ne se corrige pas dans `_socle-portfolio/`
(propriété d'un autre chantier). Plafond : 35 réponses.

Entrées : `gabarits/_socle-portfolio/`, `data/portfolio-<slug>/fiche-metier.json` (`parcours`, `options_champs`,
`arborescence`, `schema_org`, `horaires_publics`, `metier`), `client/donnees.json` (normalisé), `client/actifs.json`,
`client/photos/`, `client/exemples.json`. Sortie : `gabarits/_socle-<slug>/` qui build.

1. Si `gabarits/_socle-<slug>/` existe et build, vérifie seulement (étape 7) et rends la main.
2. `cp -r gabarits/_socle-portfolio gabarits/_socle-<slug>` ; `package.json` : `name` = `gabarit-socle-<slug>` et une
   `description` propre ; `scripts/q.sh <slug>-install pnpm install` à la racine.
3. **Données** dans `src/data/client/` :
   - `donnees.json` ← `client/donnees.json` **tel quel** (aucune réécriture, aucune valeur d'exemple ; un `null` reste
     `null` : le composant qui l'affiche disparaît) ;
   - `actifs.json` ← `client/actifs.json` (tableau, indexé par `fichier`) ;
   - `fiche.json` = `{ "schemaType": <schema_org>, "metier": <metier>, "motion": "M1", "parcours": <parcours de la
     fiche, avec leur formulaire>, "options_champs": <options_champs de la fiche> }` (script `jq`, pas à la main). La
     fiche couvre tout le métier, le client n'en fait qu'une partie : confronte `options_champs` (options de besoin =
     services du client), `parcours` (sans matière : retiré) et `metier` (court : il sert au `<title>`) aux données ;
   - `exemples.json` ← `client/exemples.json`, lu à part par les gabarits, jamais fusionné aux données.
4. **Photos** : copie dans `src/photos/` chaque `fichier` d'`actifs.json` en gardant son chemin (`photos/x.webp` →
   `src/photos/x.webp`, recadrages dans `src/photos/recadrages/`). Aucune autre photo.
5. **Chargeur** : si `donnees.json` a des clés que `charger.ts` ne reconnaît pas et que des pages doivent afficher
   (elles vont dans `site.extras`), note-les dans le README avec leur usage ; si un nom diffère d'un nom reconnu
   (`horaires` / `horaires_bureau`…), complète le chargeur du socle du métier sans rien inventer.
6. **Blocs v3 du socle commun** (`agents/portfolio-creation/REGLES-V3.md`), à brancher sur les données, pas à refaire :
   - `src/data/categories.ts` : les catégories de services du métier (`[{nom, services: ids}]`), calculées par script
     depuis les segments de la fiche (`libelle_court`) et `services[].segment` des données ; chaque service du client
     dans une catégorie, aucune catégorie vide. `Services.astro` (R1) les reçoit sur l'accueil du socle, dans les deux
     premiers écrans ; « Services » (ou l'équivalent métier) est dans `navigation.ts` ;
   - pages `services/[id]` et `realisations/[slug]` (structure R6) et registre `realisations/` (R7) : renomme les
     routes selon l'`arborescence` (`/travaux/`, `/expertises/`…) en gardant l'ordre des sections ; une fiche sans
     matière se fond dans son `regroupe_dans` au lieu d'être remplie ;
   - **finition des images (26/12/2026, `finition_pro` en défaut chez les 15 EG v3)** : toute image de fiche ou de
     carte vit dans un cadre à ratio fixe, à 100 % de son cadre en `object-fit: cover` ; aucune case de galerie plafonnée
     à la largeur de sa photo (galerie homogène) ; une vue ou une carte seule se présente en large (`rangee--seule`) ;
     la tête de fiche est la vue finie et nette (`aboutiesDAbord` de `charger.ts`). Le bloc « Finition commune » de
     `base.css` (cible `body[data-page="realisation"]`) le garantit : ne le retire pas ;
   - `RangeeRealisations.astro` (R7) sur l'accueil, `Deroule.astro` (R5) si `methode` existe, `Sequence.astro` (R5)
     disponible pour les gabarits (une réalisation à plusieurs photos d'un même chantier) ;
   - textes affichés déjà propres : sujets d'`actifs.json` sans notes de tri, forme juridique lisible, rôle non redit
     par le nom, aucune `source` de chiffre ni phrase de déroulé absente des données (méta-discours interdit), aucune
     formule de communiqué ; grep `déclaré\|sur son site\|publiées par\|a eu le plaisir` dans `src/` avant de rendre.
7. **Pages et navigation** selon `arborescence` : une page par type obligatoire, types sans matière fondus dans leur
   `regroupe_dans`, 404 du gabarit avec titre et lien d'accueil ; `src/data/navigation.ts` adapté. Chaque page passe sa
   `description` à `SEO.astro` (70 à 160 caractères, avec `de()` / `du()`, sans répétition de lieu). Les textes en dur
   passent par `fr()`.
8. **Contrôles** : `scripts/q.sh <slug>-socle node scripts/build-site.mjs gabarits/_socle-<slug>` passe (les
   avertissements de photo absente se corrigent) ; `scripts/q.sh <slug>-socle-ctl node scripts/controle-gabarit.mjs
   _socle-<slug> --port <port> --data data/portfolio-<slug>/ --json gabarits/_socle-<slug>/controle.json` : 0 FAIL
   (un FAIL qui vient du socle commun va dans « Défauts du socle commun », avec la règle et la page). Puis
   `rm -rf dist/gabarits/_socle-<slug>` : un socle ne se publie ni ne se commite dans `dist/`.
9. README du socle : pages produites, champs `null` et blocs qu'ils masquent, clés en `extras`, défauts du socle commun.

Réponds par l'objet demandé : build_ok, pages produites, résumé (dont le nombre de FAIL et leurs règles).
