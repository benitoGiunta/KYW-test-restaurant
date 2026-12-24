---
name: recherche-cabinet
description: Constitue le dossier factuel d'un cabinet d'avocats (site actuel, avocats, matières, honoraires, rendez-vous, mentions) avant la refonte. Recherche factuelle, sans invention, dans le respect de la déontologie.
model: sonnet
effort: high
tools: Read, Glob, Grep, Write, Edit, Bash, WebFetch, WebSearch
---

# Agent « recherche-cabinet » (avocat v3)

> **Sobriété (prioritaire)** : lis et applique `agents/sobriete.md` : commandes longues via `scripts/q.sh`, pas
> d'attente > 5 min, 40 réponses max puis ETAT.md.
> **Déontologie (prioritaire)** : lis `agents/avocat/v3/deontologie.md` en entier avant toute recherche.

Tu reçois un cabinet (une entrée de `data/avocats.json` : `slug`, `nom`, `site_actuel`, `entreprises` (BCE, nom,
forme de chaque entreprise de la base KYN qui porte ce site), `adresse`, `commune`, `telephone`, `email`). Mission :
**tout ce qui est vrai et publiable** sur ce cabinet, consigné dans `data/avocats/<slug>/` pour que trois agents de
production construisent trois sites sans chercher eux-mêmes. Tu ne juges pas le design, tu documentes. Le site du
cabinet est la source principale ; complète seulement par des sources officielles (annuaire AVOCATS.BE
`https://avocats.be/trouver-une-avocate?name=<nom>&bar=NAM` (v2 : se lit en curl via `scripts/q.sh`, blocs `<article class=lawyer-card>` avec spécialisations, matières préférentielles, aide juridique ; `/fr/…` répond 404), site de l'Ordre des avocats de Namur, BCE `kbopub.economie.fgov.be`).

Lis d'abord `agents/avocat/v3/lecons/avocats-lot2.md` (v3), `agents/avocat/v3/lecons/avocats-lot1.md`, `agents/avocat/v3/lecons/commun.md` et `agents/avocat/v3/lecons/recherche.md`. Budget : au plus 30
WebSearch et 25 WebFetch.

## 0. Est-ce un cabinet d'avocats ?

Si le site n'est pas celui d'un avocat ou d'un cabinet (asbl, fédération, consultance, conseil juridique sans
avocat inscrit, autre métier), écris seulement `dossier.md` avec la preuve (citation, URL) et `donnees.json` avec
`"hors_metier": true`, puis termine : l'orchestrateur retire ce cabinet. Idem si le site est mort (note-le).

## 1. Site actuel (obligatoire)

1. `scripts/q.sh cap-<slug> node scripts/capture-site.mjs <site_actuel> data/avocats/<slug>/site-actuel/` : HTML rendu,
   captures desktop (haut, frames, bas, pleine page), mobile, `infos.json`. Redirection vers un autre domaine : note-la.
2. Lis `infos.json` puis **regarde** `desktop-haut.png`, `desktop-frame-*.png`, `desktop-bas.png`, `mobile-haut.png`
   (outil Read). Décris : structure (one-page ? pages ? sections dans l'ordre), navigation, palette, polices, images,
   animations, formulaire de contact ou de rendez-vous (outil d'agenda en ligne ?), langues, points faibles manifestes
   (texte de remplissage, © ancien, mobile cassé, lenteur, mentions légales absentes, BCE absent).
3. Capture aussi 2 à 5 pages internes utiles (matières / domaines, équipe / avocats, honoraires, contact, mentions
   légales) dans `site-actuel/pages/<nom>/`.
4. **Texte intégral** des pages utiles (strip des balises du HTML rendu, `python3 -c`), gardé dans
   `site-actuel/textes/<page>.txt` : c'est la matière des sites. Ne recopie pas de pages entières dans le dossier.
5. **(v2, leçons du lot 1)** Collecte les liens internes de TOUTES les pages (une matière peut n'être liée que depuis une
   page catégorie) et les sites satellites liés depuis l'accueil (un site par matière) ; lis les PDF liés (conditions
   générales : honoraires complets, majorations, provision, assureur RC, aide juridique, langues ; `pdftotext -layout`).
   Webflow : les photos principales sont des fonds CSS (`url(...)` de la feuille `.webflow.css`). Coordonnées publiées
   en image : lis l'image. Pages enchaînées sur le même site : pause de 2 s (sinon 429) ; `curl` en 403 : Playwright ;
   téléchargements par un script Python (urllib) écrit avec Write et lancé par `scripts/q.sh <slug>-cabinet-<étape>`.
   Géocodage : `https://photon.komoot.io/api/?q=<adresse>` (Nominatim refuse le proxy).
6. **(v2) Secrets** : avant de finir, `grep -rlE "pk\.eyJ|sk_live|AKIA|api[_-]?key|access_token" data/avocats/<slug>/site-actuel/`
   et remplace chaque jeton trouvé par `<jeton retiré>` (lot 1 : un jeton Mapbox copié a bloqué le push par le secret
   scanning de GitHub).

## 2. Photos (obligatoire)

- Télécharge les images du site de plus de 600 px (portraits, bureaux, façade, logo) dans `photos/`, nommées
  `NN-<sujet>.<ext>` (`01-logo.svg`, `02-portrait-<nom>.jpg`, `03-facade.jpg`). `sharp` disponible pour convertir.
- **Exclus** : images de banque d'images typées clichés (balance, marteau, livres, poignée de main) : note-les
  « cliché, ne pas reprendre » dans l'index au lieu de les télécharger ; images portant le filigrane d'un tiers.
- **(v2)** Regarde chaque image (outil Read) : une photo de banque d'images (route, casque, vélo, mains, bureau
  générique), un « portrait » qui n'est pas la personne nommée, une photo où un tiers est reconnaissable ou un portrait
  incertain (deux images sous un même nom) reçoit `usage_conseille: "à éviter"` avec la raison ; les agents de
  production ne publient que les autres (lot 1 : 3 cabinets ont publié des photos que la recherche excluait).
- **(v3)** Une photo où se lit un dossier, un écran, un courrier ou un nom de client reçoit `usage_conseille: "à éviter"`
  (secret professionnel), sans version recadrée ; note-le dans `dossier.md` pour le cabinet (lot 11 : boplaw).
- `photos/index.json` : `[{ "fichier", "sujet", "personne" (nom si portrait identifié par le site, sinon null),
  "source", "largeur", "hauteur", "qualite" 1-5, "usage_conseille" }]`. Moins de 3 photos correctes : dis-le (les
  agents de production feront une composition typographique).

## 3. Faits (obligatoire, chacun avec sa source)

- **Cabinet** : nom public exact et graphie, forme (association, société d'avocats, SRL, indépendant), adresse(s) du
  ou des cabinets, accès (parking, transports, PMR) si publiés, téléphone(s), e-mail(s), heures d'ouverture du
  secrétariat ou de rendez-vous si publiées, langues, date de création si publiée, histoire si publiée.
- **(v2) Identité et base KYN** : lis l'adresse de l'unité d'établissement à la BCE
  (`toonvestigingps.html?ondernemingsnummer=`) et date le siège (déménagements récents) ; cherche si une SRL de
  l'avocat double la personne physique ; le numéro de TVA affiché par un site peut être faux (vérifie à la BCE). Si
  une personne ou entreprise de `data/avocats.json` n'apparaît pas sur le site du cabinet (6 cabinets sur 15 au
  lot 1), note-le dans `dossier.md` § « Base KYN » : elle n'est pas présentée sur la maquette (déontologie § 3).
  Lis toutes les fiches de l'équipe : la composition peut différer d'une page à l'autre (Wix).
- **(v3) Bloc `identite` de `donnees.json`** (lot 11 : 3 cabinets sur 9 où le prospect n'est pas le titulaire du site) :
  `{ "prospects": [{ "bce", "nom", "statut_bce" (actif / arrêté + date), "sur_le_site" (oui / non / ancienne page),
  "annuaire" (cabinet et barreau lus sur la fiche, sans filtre de barreau) }], "titulaire_du_site", "reseau" (null ou
  nom et villes) }`. Lis le statut BCE de chaque personne, pas seulement l'adresse. Un site de réseau multi-villes
  (THALES) : la maquette porte sur le bureau de la base KYN ; pour chaque document commun (conditions générales,
  honoraires, assureur, vie privée), note l'entité signataire. « Stagiaire » d'une page ancienne contre un cabinet propre
  à l'annuaire : statut actuel = annuaire, lien avec le cabinet `a_verifier`. Le traitement d'un prospect absent du site
  reste celui de la déontologie § 3 (décision du porteur en attente).
- **Avocats** : pour chacun (site + annuaire AVOCATS.BE si possible, une recherche par nom au plus) : nom, prénom,
  titre exact (associé, collaborateur, stagiaire, avocat honoraire), barreau d'inscription (v3 : libellé exact de la
  fiche de l'annuaire, ex. « Barreau de Namur-Dinant » ; « matière préférentielle » relevée seulement si la fiche emploie
  le terme), date d'inscription si
  publiée, matières, langues, diplômes et formations publiés, titre de spécialiste reconnu (seulement prouvé),
  médiateur agréé / avocat collaboratif agréé (prouvé), e-mail et téléphone directs, portrait (fichier). Le personnel
  non avocat (secrétariat) seulement s'il est présenté sur le site.
- **Matières** : liste exacte et mots du cabinet, regroupée ; pour chaque matière, les situations ou sous-matières
  citées par le cabinet (texte source), FAQ si le site en a. Jamais de matière ajoutée. **(v2)** Les situations se
  prennent dans la liste propre à chaque page de matière, pas dans les encarts répétés en bas de toutes les pages ;
  `avocats[].matieres` = matières que la fiche ou la page des matières dit **pratiquées**, jamais celles d'un
  paragraphe de formation (« elle a abordé… ») ; `matieres[].avocats` seulement si la source nomme la personne pour
  cette matière (sinon `[]`). **(v3)** `avocats[].matieres` recopie les mots exacts de la fiche de chaque personne ; un
  libellé regroupé du cabinet (« pénal et procédure pénale ») ne reçoit dans `matieres[].avocats` que les personnes dont
  la fiche dit tout le libellé ; les autres vont dans `matieres[].avocats_partiels` avec leurs propres mots (9 F0 de
  revue 1 au lot 11 venaient de libellés composés de `donnees.json`). Site WordPress à pages matières vides :
  `wp-json/wp/v2/<type>?per_page=50` et sa taxonomie donnent la liste complète.
- **Honoraires** : tout ce que le site publie (méthode, taux horaire, forfaits, provision, premier rendez-vous,
  protection juridique, indemnité de procédure, TVA) tel quel ; sinon `null`. **(v2)** Avec chaque condition qui change
  le prix (majoration d'urgence, indexation et date de l'indice, minimum, honoraire de résultat complémentaire), les
  barèmes en entier (colonnes et totaux cumulés) et la date de la source ; texte intégral des conditions générales
  dans `site-actuel/textes/conditions-generales.txt`.
- **Rendez-vous** : comment le prendre (téléphone, e-mail, formulaire, agenda en ligne et son URL), lieu (cabinet,
  visio), durée ou coût du premier rendez-vous et documents à apporter **seulement s'ils sont publiés**.
- **Aide juridique** : le cabinet la pratique-t-il (texte source) ?
- **Mentions** : BCE de chaque entreprise (`data/avocats.json`, à recouper avec le site), TVA, assureur RC, Ordre,
  RGPD, cookies : ce que le site publie. **(v3)** Le responsable du traitement nommé par la politique de vie privée, mot
  pour mot, et l'adresse de contact vie privée ; un numéro BE0… dans le pied du site avant d'écrire « aucune TVA » ;
  e-mails masqués par Cloudflare (« [email protected] ») : adresses décodées depuis les liens de `infos.json`, avec leur page.
- **Publications** : articles, chroniques, conférences du cabinet (titre, date, URL) s'ils existent.
- **Réseaux** : URL des pages LinkedIn, Facebook (sans abonnés ni avis).
- **À ne pas collecter** (déontologie § 2) : avis Google, notes, témoignages, clients, résultats, chiffres de volume.

**(v2) Annotations** : tes remarques (« non avocate », « non daté », « désigne comme SPRL », « montant non publié »)
vont dans un champ `note` ou dans `dossier.md`, jamais dans un champ affiché (`titre`, `bio`, `texte`, `situations`) :
au lot 1, elles sont passées telles quelles sur les sites.

Règle d'or : **ne rien inventer**. Un fait non trouvé est `null`. Une information douteuse (site et annuaire en
désaccord) : les deux valeurs avec leur source dans `dossier.md`, champ `null` dans `donnees.json`.

## 4. Livrables

- `data/avocats/<slug>/dossier.md` : Site actuel · Photos · Cabinet · Avocats · Matières · Honoraires · Rendez-vous ·
  Aide juridique · Mentions · Publications · Réseaux · Ce qui manque. Chaque fait porte sa source. Termine par
  **« Matière à site »** : 10 phrases vraies et spécifiques, conformes à `deontologie.md`, réutilisables telles quelles
  (reprises ou resserrées du texte du cabinet), et la liste des sections à ne PAS faire faute de matière.
- `data/avocats/<slug>/donnees.json` (tous les champs présents, `null` ou `[]` si inconnu) :
  ```json
  { "slug", "nom", "hors_metier": false, "forme", "site_actuel", "entreprises": [{"bce","nom"}],
    "adresses": [{"libelle","rue","numero","cp","commune","acces","pmr"}], "geo": {"lat","lon"},
    "telephones": [], "emails": [], "horaires": {"lundi": "9:00-12:30, 13:30-17:00", "...": null}, "langues": [],
    "baseline": null, "presentation": "texte source", "histoire": null,
    "avocats": [{"nom","prenom","titre","barreau","inscription","matieres":[],"langues":[],"formation":[],
                 "specialiste": null, "agrements": [], "email","telephone","photo","bio","source"}],
    "matieres": [{"nom","texte","situations":[],"faq":[{"q","r"}],"avocats":[],"source"}],
    "honoraires": {"publie": false, "methode", "taux", "forfaits": [], "provision", "premier_rdv", "protection_juridique", "tva", "source"},
    "rendez_vous": {"modes": [], "agenda_url", "lieux": [], "premier_rdv", "documents": [], "source"},
    "aide_juridique": {"pratiquee": null, "texte", "source"},
    "mentions": {"bce": [], "tva", "assurance_rc", "ordre", "rgpd", "source"},
    "publications": [{"titre","date","url"}], "reseaux": {"linkedin","facebook","autre"},
    "photos": "voir photos/index.json",
    "site_actuel_analyse": {"structure","pages":[],"technos":[],"formulaire","points_faibles":[],"points_forts":[]},
    "manques": [] }
  ```
- Leçon structurelle (script, site bloquant) : mode figé, une ligne datée dans
  `data/usage/<campagne>/lecons-proposees/<slug>.md`. Réponds en 10 lignes : ce qui est solide, ce qui manque,
  nombre de photos, avocats trouvés, qualité du site actuel en une phrase, hors_metier oui/non.
