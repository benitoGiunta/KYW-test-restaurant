# Rapport · Ko Lanta, variante legacy (phase 2)

- Mouvement : entrée unique du hero (poster qui se pose, titre puis phrase puis boutons), un reveal sous `.js.rv`, menu replié en fondu. Rien de bouclé, aucun rebond, mouvement réduit coupé.
- Nav : edge-aligned ; menu `<nav popover>` sous 60rem ; « Réserver » conservé en contour (nom accessible complet).
- Horaires : jour courant et statut d'ouverture (heure de Bruxelles), sans fiction : calcul sur les sept lignes de `site.ts`.
- Carte : index collant avec rubrique en cours.
- Réservation : par téléphone (lien `tel:` conservé), pas de formulaire. Aucun `placeholder`, aucun `.fill`.
- Hypothèses : « Le menu à emporter (image) » raccourci pour tenir une ligne à 375 ; viewport-fit=cover ajouté pour la zone de sécurité.
- À vérifier en phase 3 : captures pleine page (le reveal laisse masqué ce qui n'a pas été défilé), sloplint complet, 1920.

# QA · variante legacy · phase 3 (30/11/2026)

## Corrections faites (source : QA-build.md)
| Constat | Correction | Vérification |
|---|---|---|
| 404 : contraste `.kyw-footer__note` 4,36:1 | `.kyw-footer__note { color: #4a585e }` dans page.css (le paquet partagé n'est pas touché) | couleur calculée rgb(74,88,94) sur la 404 construite, aucun parent à opacité |
| Galerie, contact : titres h1 puis h3 | titres du pied de page `h3` en `h2` (CSS `.foot h2`) | 0 `<h3` dans galerie/index.html |
| og:image, twitter:card absents | `og:image` (façade) et `twitter:card` dans Base | `twitter:card` présent (menu) |
| Phrase du repère répétée (accueil, contact) | ligne du repère retirée du pied de page | build |

Non corrigé : pas de `robots.txt`/sitemap utile (maquette noindex) ; police `.ttf` Fontshare servie par le CDN ; galerie et contact sans dossier de captures (non refaites, sobriété) ; 4 contrastes accueil « à vérifier » non vérifiés manuellement.
Waiver : une couleur hex dans page.css (surcharge du pied KYW) hors tokens, faute de token équivalent.
Build final : passe, `pnpm index` passé, noindex présent sur les 5 routes.

## Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Photographies | partout | photos du restaurant (Ko Lanta) | photos libres de droits confirmées par le client |
| `og:image` | Base | façade 1000 px | visuel 1200x630 dédié |
| Données illustratives | mention du pied KYW | horaires, services, paiement issus du site d'origine | à valider avec le restaurant |
