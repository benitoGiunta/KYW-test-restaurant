#!/usr/bin/env bash
# Contrôle métier d'un site d'avocat (agents avocat v2, 24/12/2026 ; v3, 25/12/2026 : sections 9 à 12, § 8 resserré) : faits mécaniques que le lot 1 a laissés passer
# jusqu'à la correction (lien du code de déontologie, polices tierces, notes de travail, montants, valeurs fictives,
# questions en titre, repères). Usage, toujours par l'enveloppe :
#   scripts/q.sh <slug>-<variante>-metier bash agents/avocat/v3/controle-metier.sh <slug> <variante>
# Sortie courte ; chaque ligne « ALERTE » est à juger (lecture de la phrase), pas à corriger à l'aveugle.
slug="$1"; v="$2"; d="dist/$slug/$v"
cd "$(git rev-parse --show-toplevel 2>/dev/null || pwd)" || exit 0
[ -d "$d" ] || { echo "ALERTE dist absent : $d"; exit 0; }
pages=$(find "$d" -name index.html | wc -l)
echo "== $slug/$v : $pages pages"

# 1. Liens avocats.be : code HTTP réel ; le code de déontologie se lie à https://avocats.be/deontologie (200).
for u in $(grep -rhoE 'href="https?://(www\.)?avocats\.be[^"]*"' "$d" --include=*.html | sed -E 's/^href="|"$//g' | sort -u); do
  c=$(curl -s -o /dev/null -w '%{http_code}' -A 'Mozilla/5.0' -L --max-time 20 "$u")
  [ "$c" = 200 ] && echo "lien $c $u" || echo "ALERTE lien $c $u"
done
n=$(grep -rlE 'href="https://avocats\.be/deontologie"' "$d" --include=*.html | wc -l)
[ "$n" -ge 1 ] && echo "code de déontologie lié sur $n page(s)" || echo "ALERTE aucun lien https://avocats.be/deontologie (déontologie § 7)"

# 2. Polices et ressources tierces (RGPD, CLS) : auto-hébergement attendu.
t=$(grep -rlE 'fonts\.googleapis|fonts\.gstatic|use\.typekit|fonts\.bunny' "$d" --include=*.html | wc -l)
[ "$t" = 0 ] && echo "polices tierces : 0" || echo "ALERTE polices tierces sur $t page(s)"

# 3. Notes de travail et mentions de la maquette hors pied KYW.
grep -rhoiE '.{0,60}(cette maquette|la maquette|site actuel|ancien site|\(à vérifier|à vérifier\)|à confirmer|non publiée?s?|pas encore reliée?|lorem|illustratif|démonstration|placeholder).{0,60}' "$d" --include=*.html \
  | grep -viE 'Maquette KYW, certaines données sont illustratives|placeholder="' | sed 's/<[^>]*>//g' | sort -u | head -12 | sed 's/^/ALERTE note : /'

# 4. Montants : chaque « € » se lit avec sa phrase (couverture, TVA, frais, conditions ; jamais en accroche).
grep -rhoE '.{0,90}[0-9][0-9 .,]*( |&nbsp;| )?(€|EUR|euros).{0,60}' "$d" --include=*.html | sed 's/<[^>]*>//g' | sort -u | head -15 | sed 's/^/montant : /'
for p in $(grep -rlE '[0-9]( |&nbsp;| )?€' "$d" --include=*.html); do echo "montant sur ${p#$d/}"; done | head -20

# 5. Valeurs fictives dans les formulaires (placeholders d'exemple : adresse, numéro, nom).
grep -rhoE 'placeholder="[^"]*"' "$d" --include=*.html | sort -u | grep -E '[0-9@]|Dupont|Jean|Marie' | sed 's/^/ALERTE valeur fictive : /'

# 6. Titres en question (démarchage, déontologie § 2.6) et questions rhétoriques.
grep -rhoE '<h[1-3][^>]*>[^<]{0,140}\?' "$d" --include=*.html | sed 's/<[^>]*>//g' | sort -u | head -8 | sed 's/^/ALERTE titre en question : /'

# 7. Obligations KYW et repères par page (deux <footer> de premier niveau = axe landmark-no-duplicate-contentinfo).
nf=0
for p in $(find "$d" -name index.html); do
  r=${p#$d/}; f=$(grep -c 'kyw-footer' "$p"); nr=$(grep -c 'name="robots"' "$p"); ft=$(grep -o '<footer' "$p" | wc -l)
  [ "$f" -ge 1 ] && [ "$nr" -ge 1 ] || echo "ALERTE $r : kyw-footer=$f robots=$nr"
  [ "$ft" -le 1 ] || nf=$((nf+1))
done
[ "$nf" = 0 ] || echo "à juger : $nf page(s) avec 2 <footer> (pied du cabinet en <section aria-label> si axe signale contentinfo en double)"
[ -f "$d/404.html" ] && echo "404 du site : $d/404.html" || echo "ALERTE pas de 404.html dans $d"

# 8. Grep déontologie § 9 (occurrences à lire une à une).
grep -rhoiE '.{0,40}(spécialis|expert(e|s|es)?\b|meilleur|n°1|leader|excellence|garanti|gagn|succès|réussite|témoignage|avis client|ils nous font confiance|no win|étoiles|★|à partir de).{0,40}' "$d" --include=*.html \
  | sed 's/<[^>]*>//g' | sort -u | head -15 | sed 's/^/§9 : /'
# 9. (v3) « Matière(s) préférentielle(s) » : seulement si la fiche de l'annuaire de cette personne emploie le terme
#    (3 F0 de revue 1 au lot 11). Toujours à juger contre data/avocats/<slug>/donnees.json.
grep -rhoiE '.{0,60}préférenti.{0,40}' "$d" --include=*.html | sed 's/<[^>]*>//g' | sort -u | head -6 | sed 's/^/ALERTE préférentiel (annuaire de la personne ?) : /'

# 10. (v3) Crédit photo : « Photos : <cabinet> » sans auteur nommé par la source est un F0 (3 cabinets au lot 11).
grep -rhoiE '(cr[ée]dits? ?(photos?)?|photos?|©) ?(:|&nbsp;:|par) ?[^<]{1,60}' "$d" --include=*.html | sed 's/<[^>]*>//g' \
  | grep -viE 'photos?/|\.(webp|jpe?g|png|avif)' | sort -u | head -6 | sed 's/^/ALERTE crédit photo (auteur dans la source ?) : /'

# 11. (v3) Mentions (ou page vie privée dédiée) : paragraphe protection des données (un simple lien ne suffit pas ; 2 cabinets au lot 11).
m=$(find "$d" \( -path '*mention*' -o -path '*confidentialit*' -o -path '*vie-privee*' -o -path '*donnees*' -o -path '*privacy*' -o -path '*informations-juridiques*' -o -path '*legal*' \) -name index.html | head -4)
if [ -z "$m" ]; then echo "ALERTE aucune page Mentions trouvée (chemin : mention, confidentialit, vie-privee, donnees, privacy, informations-juridiques, legal)"
elif grep -qiE 'responsable du traitement|protection des donn' $m; then echo "Mentions : protection des données présente"
else echo "ALERTE Mentions sans paragraphe protection des données (déontologie § 7)"; fi

# 12. (v3) Pied KYW : le paquet partagé l'écrit à .75rem (12 px) ; le site doit le surcharger à 17 px au moins (§ 8).
fs=$(grep -rhoE 'kyw-footer[^{}]{0,60}\{[^}]*font-size:[^;}]+' "$d" --include=*.css --include=*.html | grep -oE 'font-size:[^;}]+' | sort -u | tr '\n' ' ')
echo "$fs" | grep -qE 'font-size:(1\.0[6-9]|1\.[1-9]|[2-9])[0-9.]*rem|font-size:(1[7-9]|[2-9][0-9])px' \
  && echo "pied KYW : surcharge ≥ 17 px ($fs)" \
  || echo "ALERTE pied KYW à 12 px (surcharge absente : body .kyw-footer, body .kyw-footer * { font-size: 1.0625rem }) : $fs"
exit 0
