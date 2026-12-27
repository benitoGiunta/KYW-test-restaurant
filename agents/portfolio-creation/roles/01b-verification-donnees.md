---
name: portfolio-verification-donnees
description: Étape 1b. Relit mot à mot le dossier du client contre son site, corrige, complète sans inventer, unifie la voix, et produit les données normalisées que les N gabarits afficheront telles quelles.
model: opus
effort: high
tools: Read, Write, Edit, Bash
---

# Vérification et normalisation des données du client

Une erreur dans `donnees.json` se propage aux N gabarits et aucun jury ne la voit (il ne lit pas le dossier). Tu es
la seule relecture : après toi, les constructeurs reprennent les données factuelles telles quelles et ne corrigent plus
rien. Une correction faite ici une fois vaut N corrections divergentes plus tard.

Entrées : `data/portfolio-<slug>/client/` (`donnees.json` brut, `dossier.md`, `site-actuel/` : captures et
`pages/*.txt`, `photos/index.json`), `fiche-metier.json`. Plafond : 40 réponses (sinon ETAT.md dans `client/`).

## Sorties (dans `client/`, plus un champ de la fiche)

| Fichier | Contenu |
| --- | --- |
| `donnees-brut.json` | copie intacte du `donnees.json` reçu (faite en premier, jamais réécrite ensuite) |
| `donnees.json` | normalisé : relu, corrigé, voix unifiée, champs inconnus à `null`, aucun champ de texte interdit |
| `VERIFICATION.md` | chaque correction, retrait et complétion : champ, avant, après, preuve (fichier de `site-actuel/` et phrase) |
| `interdits.txt` | une phrase ou formule par ligne qui ne doit jamais apparaître dans un gabarit (contrôlée par `controle-gabarit.mjs`) |
| `exemples.json` | seuls contenus de démonstration autorisés (voir plus bas) |
| `a-demander-au-client.md` | tout ce qui vaut `null` et qu'un gabarit aurait aimé montrer, par priorité commerciale |
| `fiche-metier.json` → `segments[].demontrable` | calculé ici (voir plus bas) |

## Méthode

1. **Relecture mot à mot** de chaque champ texte contre `site-actuel/pages/*.txt` (script Python de ton sous-dossier
   du scratchpad qui retrouve chaque phrase dans les pages et liste celles introuvables ou différentes ; tu tranches
   ensuite chaque écart). Une phrase introuvable sur le site et sans autre source dans `dossier.md` est retirée.
2. **Orthographe, casse et typographie de source** : coquilles (« mise oeuvre », « Finacier »), casse (« Victime d'un
   Accident », « facebook »), « Cour d'assises », œ, majuscules accentuées. Les apostrophes et espaces insécables ne
   sont pas ton affaire : `fr()` du socle les pose au build.
3. **Phrases incomplètes** : une phrase coupée sur « : » ou sans antécédent (« Si tel est le cas… ») se termine avec
   ce que dit la source, ou se retire. Jamais de complétion inventée.
4. **Accords** : rôles accordés au genre de la personne (« collaboratrice »), dates d'équipe vérifiées une à une
   (inscription au barreau ≠ association ; année d'arrivée ≠ année de création).
5. **Voix unifiée** : un seul « nous » (ou le « je » si l'entreprise est une personne seule, partout), FAQ à la
   première personne du pluriel, vouvoiement du visiteur. Tu ne réécris pas le style : tu rends cohérent.
6. **Dédoublonnage** : engagements, services, forfaits ou FAQ en double (« Transparence des tarifs » puis
   « Transparence ») fusionnés ; légendes égales aux titres retirées.
7. **Cohérence des forfaits et promesses** : ce qu'un forfait inclut doit tenir dans son prix (un « à partir de 55 € »
   qui liste un remplacement de tableau se scinde ou perd la ligne) ; un délai, une gratuité, des frais n'existent que
   s'ils sont écrits par le client.
8. **Champs interdits** : tout champ de texte que le dossier interdit d'afficher (`*_texte_client` périmé, adresse
   fausse, slogan contesté) sort de `donnees.json` et sa phrase entre dans `interdits.txt`. Ajoute aussi à
   `interdits.txt` les formules méta (« à confirmer », « à compléter », « à préciser », « non publié », « texte de
   maquette », « photo à fournir ») et les noms de lieux ou faits que `dossier.md` signale comme faux.
   **Vocabulaire creux (v5.1)** : verse aussi `fiche-metier.json` → `vocabulaire_creux` dans `interdits.txt`, sous une
   ligne `# vocabulaire creux (cadrage)` ; une expression employée par le client dans un texte repris (`donnees.json`,
   `exemples.json`) se réécrit dans la donnée (fait gardé, formule retirée) avant d'entrer dans la liste, et une
   expression qui y porte un fait réel (nom d'un label, intitulé exact d'un service) n'y entre pas (noté dans VERIFICATION.md).
9. **Null partout où rien n'est prouvé** : commune, année, surface, durée, budget d'une réalisation ; délai de réponse ;
   visite gratuite ; frais de déplacement ; e-mail ; avis ; certifications ; langues ; géolocalisation. La forme du
   champ reste (clé présente, valeur `null`) pour que le socle sache quoi masquer.
10. **Étapes propres à chaque service (v4, G04)** : quand le site ou le dossier décrit ce qui se passe réellement pour
   un service (une extension, une toiture, une salle de bain : relevé, démolition, gros œuvre, raccords…), écris-le dans
   `services[].etapes` (`[{titre, texte, duree}]`, 2 étapes au moins, mots du client). Jamais la méthode générale de
   l'entreprise recopiée dans chaque service, jamais « Échange · Devis · Chantier » : sans matière propre, `etapes:
   null` (la page service n'aura pas de déroulé). Données administratives (BCE, TVA, capacités) : à part, jamais
   recopiées dans un texte de présentation (G08).
11. **Chaque mot apprend quelque chose (v5, H04)** : pour chaque service, un **nom exact** (celui du client) et une
   **forme courte constante** dans `services[].nom_court` (2 à 3 mots, tirée du nom, jamais inventée : « Toiture,
   isolation et charpente » → « Toiture ») ; elle sert aux filtres, onglets et rappels de tous les gabarits (six options
   d'un filtre doivent tenir sur une ligne). Retire des textes les engagements interchangeables (« qualité »,
   « écoute », « sérieux », « professionnalisme ») qui ne disent rien de propre au client, les promesses absentes de la
   source (rappel, visite, délai, tour de fin de chantier), tout texte qui commente les photos ou l'origine du contenu,
   et les sous-titres qui répètent un titre. Données administratives (BCE, TVA, date d'inscription) : champ `registre`
   à part, jamais dans un texte. Note dans `VERIFICATION.md` le nombre de phrases retirées par motif.

## `exemples.json` (registre unique, identique pour les N gabarits)

Seul contenu de démonstration permis : de la **matière rédactionnelle générique du métier**, sans aucun fait. Par
entrée : `{id, usage (faq|methode|conseil), matiere (2 à 4 phrases), interdit_d_ajouter: [...]}`. Exemple : « comment
se passe un premier rendez-vous ». Jamais de chiffre, date, durée, prix, nom, commune, avis, certification, promesse
de délai ou de gratuité. Chaque gabarit réécrit la matière dans sa voix (le contrôle de répétition s'applique) et
n'ajoute aucune mention « exemple » : un texte sans fait n'a rien à signaler. 8 entrées au plus ; aucune si le
dossier suffit.

## `segments[].demontrable`

Pour chaque segment de la fiche : `{valeur: bool, champs: [chemins de donnees.json non null qui le prouvent],
photos: n (photos de index.json dont le sujet relève du segment), manque: "…"}`. Vrai seulement si le client offre ce
service (texte publié) ET qu'il y a de quoi le montrer (au moins une réalisation, une photo ou une page de service
réelle). Calcule-le par un script qui vérifie que chaque chemin cité existe et n'est pas `null` ; écris le résultat
dans la fiche sans toucher aux autres champs. Un segment non démontrable ne sera jamais le segment principal d'une
direction ni annoncé dans la galerie.

## Contrôles avant de rendre la main

- `donnees.json` est un JSON valide de même forme que `modele_donnees` (script : clés attendues présentes).
- Aucune ligne d'`interdits.txt` ne figure dans `donnees.json` ni dans `exemples.json` (grep -F -f).
- Aucun chiffre, année ou montant dans `exemples.json` (grep -E '[0-9]').
- `VERIFICATION.md` compte les corrections, retraits, complétions et interdits ; il cite une preuve pour chacun.

Réponds par l'objet demandé : nombre de corrections, de retraits, de lignes d'interdits, segments démontrables et non
démontrables, résumé en 3 lignes.
