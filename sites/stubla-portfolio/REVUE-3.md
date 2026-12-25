# Revue portfolio · Cabinet d’avocats STUBLA · passe 3 (25/12/2026)

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site : deux portes, « patrimoine » et « entreprise », séparées par une couture qui range chaque matière d'un côté ou de l'autre.

Scores /10 :
- design 7,5 : aplats craie, pétrole et soufre tenus sur les 19 pages à 390 et 1440 (planches `.shots-stubla-portfolio-r3m/`).
- usabilité 8 : nom, téléphone et adresse au premier écran des 19 pages à 320, 844x390 et 1024x700 ; 50 liens internes, 0 mort.
- créativité 7,5 : la couture est propre à ce cabinet et reste lisible en deux boutons au téléphone.
- contenu 8,5 : les deux conditions d'honoraires sont complètes ; textes des pages confrontés au site du cabinet, 0 fait faux.
- technique 9 : 0 erreur console, 0 requête en échec, 0 débordement, 0 violation axe grave ou critique sur 19 pages x 2 largeurs.

## Corrections annoncées par REVISION-2.md (2 sur 2 vérifiées)

| Finding | Vérification | Résultat |
|---|---|---|
| F1-1 définition de l'urgence | « notamment les prestations après 19 heures, le week-end ou nécessitant une disponibilité immédiate » lu dans `dist/`, comparé à `conditions-genarales.txt` § 6.3 | conforme |
| F1-2 provisions | « (et éventuellement les débours, si l'avocat en fait l'avance) » et « épuisées ou viennent à épuisement » lus dans `dist/`, comparés au § 6.7 ; même texte dans `donnees.json` | conforme |

Les §§ 6.1 à 6.7 ont été relus contre la page : base, coefficient, urgence, complément de résultat, frais, débours et provisions concordent. Aucun montant en euros.

## Findings

### F0 bloquant, F1 majeur, F2 mineur
Aucun.

### F3 finition (reportées, hors liste des révisions ; aucune ne bloque)
- F3-1 `og.jpg` et `/contact/` : statuette de Thémis au centre et reliures. C'est le bureau réel et `photos/index.json` l'admet ; un recadrage de l'image OG l'écartant serait préférable.
- F3-2 cibles à 390 px : liens de navigation et « Écrire au cabinet » à 43 px, lien du logo à 35 px (au-dessus des 24 px de WCAG AA, sous les 44 px de la règle).
- F3-3 axe `region` (modéré), 1 nœud sur chaque page.
- F3-4 meta descriptions des matières au-delà de 160 caractères et un titre de 88 (audit de QA-revue3).
- F3-5 `/conferences/` : le second séminaire du 22 avril 2020 (`actualites.txt`, investissement immobilier privé) manque ; les 15 autres entrées y sont.
- F3-6 `/matieres/transmission/` : les chèques-entreprises figurent dans « Dans cette matière » comme une situation.
- F3-7 `/mentions/` : les droits de la personne (accès, rectification, effacement, opposition) ne sont pas repris.
- F3-8 accueil : les blocs sous la couture répètent les deux portes.
- F3-9 `src/pages/honoraires.astro` : « notamment » trois fois en deux phrases (deux viennent de la source).

## Contrôle métier et faux positifs jugés
- ALERTE « préférentiel » : justifiée. Seul Fatmir Stubla a des « Matières préférentielles », celles de `donnees.json` (`matieres_preferentielles_annuaire`). Annuaire consulté en passe 1, pas reconsulté.
- § 9 : « expert agréé », « expert-conseil », « experts-comptables » et « succès » sont les mots de la source.
- Couples avocat et matière (civil, contentieux, restructuration, transmission) : chaque libellé correspond à la fiche de la personne.
- Mentions : deux avocats, barreau, deux numéros d'entreprise, adresse, téléphone, e-mails, Ordre, code de déontologie, protection des données présents.
- Débordement signalé par mon script sur l'accueil (`Range` de la couture) : texte réservé aux lecteurs d'écran, `scrollWidth` égal à la fenêtre.
- Maj+Tab et Tab (transmission, conférences, mentions, entreprise ; 390, 900, 1440) : aucun focus entièrement masqué. À 900x800, la zone « Message » reste en partie sous le bord bas, son haut est visible.
- Formulaires (entreprise, patrimoine, écrire) : JS coupé, bouton inactif et URL inchangée après Entrée ; envoi vide bloqué sur « matière » et « nom » ; `mailto:` composé avec `encodeURIComponent` ; mise en garde présente.
- Ancres `#florence-urbain` et `#fatmir-stubla` par clic depuis une page matière : cible à 68 px pour un en-tête de 69 px, à 390 et 1440 ; retour arrière correct.
- Pied de page : aucun texte visible sous 16,9 px à 390 et 1440 ; mention, logo KYW et `noindex` sur les 19 pages.

## Liens externes non prouvés depuis le conteneur
- Larcier (2 webinaires, `/conferences/`) : redirection vers `larcier-intersentia.com`, puis vérification anti-robot (405, CAPTCHA AWS). Liens repris du site du cabinet ; à ouvrir dans un navigateur.
- LinkedIn : 999 (refus habituel des robots).
- `kyngroup.be` (pied KYW partagé) : connexion coupée par le proxy de sortie.
- Les autres (avocats.be, chèques-entreprises, RTL, Google Maps) répondent 200.

## À savoir
`packages/kyw-footer/kyw-footer.css` porte une modification non commitée d'une autre session, reprise par le dernier build (`dist/` commité). Rendu identique ici : le site surchargeait déjà la taille. Le paquet n'a pas été touché.

## Ce qui est bien
1. La couture : mots du cabinet de chaque côté, deux boutons clairs au téléphone.
2. Page Honoraires : base, complément de résultat et assiette entière dans le même bloc, sans montant inventé.
3. Premier écran complet (nom, adresse, téléphone) à toutes les tailles mesurées.
