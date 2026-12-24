import json
D='/home/user/kyn-project-prospecting/artefacts/propositions-lot/data.json'
d=json.load(open(D))
ids={24,25,26}
seen={}; tot=0
for p in d['propositions']:
    if p['id'] not in ids: continue
    for e in p['entreprises']:
        tot+=1
        if e.get('structure')!='independant': continue
        q=e.get('qualite') or {}
        if not e.get('site_url') or not q.get('joignable') or q.get('vrai_site') is False: continue
        b=e['bce']
        if b in seen: continue
        pre=min(q.get('nb_mots') or 0,1500)/150
        pre+=3 if q.get('tel_visible') else 0
        pre+=2 if q.get('email_visible') else 0
        pre+=3 if (q.get('potentiel') or 0)>=30 else 0
        pre+=(e.get('score') or 0)/25
        seen[b]=dict(bce=b,nom=e['nom'],commune=e['commune'],site=e['site_url'],pre_score=round(pre,2))
lst=sorted(seen.values(),key=lambda x:-x['pre_score'])[:10]
json.dump(lst,open('/home/user/KYW-test-restaurant/data/portfolio-installation-electrique/client/prospects.json','w'),ensure_ascii=False,indent=1)
print('entreprises',tot,'uniques_eligibles',len(seen),'retenus',len(lst))
