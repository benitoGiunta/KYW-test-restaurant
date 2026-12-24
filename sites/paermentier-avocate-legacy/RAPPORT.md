# Christine Paermentier & Aline Comps · variante legacy · 2026-12-24

## 1. Approche conservée et site d'origine
| | Origine (Wix) | Legacy |
|---|---|---|
| Forme | une page | une page, plus /mentions/ et 404 (obligatoires) |
| Type | Helvetica par défaut | Schibsted Grotesk auto-hébergée |
| Hero | photo de gratte-ciel, deux fiches | les deux noms sur turquoise et prune, esperluette sur la couture |
| Nav | HOME / CONTACT | Matières, Rendez-vous, Contact, téléphone |
| Matières | dans les fiches | liste, chaque ligne marquée de la couleur de l'avocate |
| Animation | aucune marquante | une entrée de l'esperluette, coupée en mouvement réduit |

Dérogations : photo de stock retirée, carte Google remplacée par un lien, faux envoi remplacé par un formulaire non relié qui le dit.

## 2. Axes traités
Voir AUDIT.md et DESIGN.md (lisibilité mobile, mise en garde de confidentialité, mentions légales et BCE, faute « colectif », titres « spécialisée » non prouvés).

## 3. Contrôles
- Sloplint : avant 174 FAIL, 40 REFLEX ; après 0 FAIL, 0 REFLEX, 3 waivers (23, 44c, 79), 4 WARN, 2 NOTE (rendu exécuté sur / et /mentions/).
- WARN écartés : 49 (`nowrap` posé en CSS), 77 (page de mentions, deux blocs voulus), kept x2 (l'ancienne page n'est pas re-rendue).
- Corrigé en phase 3 : nom accessible du lien de nav (axe), double repère contentinfo (axe), cible tactile du téléphone sur /mentions/, espacement de la 404, `twitter:card`.
- Vérification : captures ciblées et axe sur /, /mentions/ et 404.html (1440 et 390) : 0 violation, pas de débordement horizontal. Build : passe, 3 pages.
- Non corrigé : « avocats.be » est un lien dans une phrase (exception WCAG 2.5.8) ; robots.txt absent (site noindex, sous-chemin). La violation de contraste relevée sur le dossier « 404 » de QA-build.md ne se reproduit pas sur 404.html (axe : 0) ; elle vient vraisemblablement de la réponse du serveur de mesure, non vérifié.

## 4. Revues
Hero et finish review : `self` (pas de sous-agent). Ce que l'ancienne page faisait mieux : les matières visibles dès le premier écran à côté des noms. Elles sont ici juste sous le hero. Jury non lancé.

## 5. Faits manquants, placeholders, déontologie
Aucun placeholder. Absents et donc non affichés : e-mail, horaires, portraits, tarifs, barreau (pas de source officielle), aide juridique, TVA, assureur, Ordre.
Grep déontologie (§ 9) sur dist/paermentier-avocate/legacy/ : aucune occurrence. noindex et pied KYW sur les 3 pages.
À vérifier avec le cabinet : présence d'Aline Comps à Malonne (siège BCE à La Bruyère).

## 6. Matériel à demander
Portraits des deux avocates (la photo qui améliorerait le plus la page), une vue du cabinet à Malonne (paysage, 1600 px au moins), adresse e-mail, barreau d'inscription.

## 7. Leçons
Voir data/usage/avocats-1/lecons-proposees/paermentier-avocate.md (mode figé).
