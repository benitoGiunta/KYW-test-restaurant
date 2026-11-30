#!/usr/bin/env bash
# Purge des anciens déploiements Vercel (30/11/2026, campagne test-3 : 14 déploiements conservés = 14 copies complètes
# de dist/, 75 % des 10 Go). Garde UNIQUEMENT le déploiement de production en ligne (celui que sert
# kyw-test-restaurant.vercel.app) et supprime tous les autres déploiements READY du projet. Le déploiement en ligne
# contient tous les restaurants publiés (tous les lots, 3 variantes chacun) : rien ne disparaît du site.
# Accès : jeton API Vercel injecté par le proxy de l'environnement pour api.vercel.com (aucune variable à fournir).
# Usage : scripts/purger-deploiements.sh [--essai]   (--essai : liste sans rien supprimer)
# Refuse de supprimer si le déploiement en ligne est introuvable ou n'est pas encore READY (publication en cours).
P=prj_pDroOaMOu6PC9lzf8dKYM8mCbXZD; T=team_nIZHDKiAImgBbMZZ106LHHWL; API=https://api.vercel.com
essai=0; [ "$1" = "--essai" ] && essai=1
enligne=$(curl -s "$API/v9/projects/$P?teamId=$T" | python3 -c "
import json,sys
d=json.load(sys.stdin); t=(d.get('targets') or {}).get('production') or {}
print(t.get('id','') if t.get('readyState')=='READY' else '')")
if [ -z "$enligne" ]; then echo "purge : déploiement en ligne introuvable ou pas encore READY — rien supprimé"; exit 1; fi
ids=$(curl -s "$API/v6/deployments?projectId=$P&teamId=$T&limit=100" | python3 -c "
import json,sys
d=json.load(sys.stdin)
for x in d.get('deployments',[]):
  if x['uid']!='$enligne' and x.get('state') in ('READY','ERROR','CANCELED'): print(x['uid'])")
n=0; ok=0
for id in $ids; do
  n=$((n+1))
  if [ $essai = 1 ]; then echo "à supprimer : $id"; continue; fi
  code=$(curl -s -o /dev/null -w '%{http_code}' -X DELETE "$API/v13/deployments/$id?teamId=$T")
  [ "$code" = 200 ] && ok=$((ok+1)) || echo "échec $id (HTTP $code)"
done
echo "purge : en ligne gardé $enligne ; $n anciens déploiements trouvés, $ok supprimés$([ $essai = 1 ] && echo ' (essai, rien supprimé)')"
