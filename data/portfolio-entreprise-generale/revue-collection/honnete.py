import os,re,sys,html
R='/home/user/KYW-test-restaurant/dist/gabarits/'
pat=re.compile(r"(\d+\s?h\b|\d+\s?heures|\d+\s?jours|décennale|assur|visite[^.]{0,20}gratuit|gratuit|prime|\d+\s?ans|chantiers par an|clients satisfaits|avis|★|€|\d+\s?%|garanti|certifi|label|agréé|PEB|Rénopack|\d{4}\b)",re.I)
for g in sys.argv[1:]:
    base=R+g; pages=[]
    for dp,_,fs in os.walk(base):
        for f in fs:
            if f.endswith('.html'): pages.append(os.path.join(dp,f))
    n=len(pages); ni=mk=sg=0; hits={}
    for p in pages:
        s=open(p,encoding='utf8').read()
        ni+= bool(re.search(r'<meta name="robots" content="noindex',s))
        mk+= 'certaines données sont illustratives' in s
        sg+= 'kyw-signature' in s
        t=re.sub(r'<script.*?</script>|<style.*?</style>','',s,flags=re.S)
        t=html.unescape(re.sub(r'<[^>]+>',' ',t)); t=re.sub(r'\s+',' ',t)
        for m in pat.finditer(t):
            ctx=t[max(0,m.start()-45):m.end()+35]
            k=m.group(0).lower()
            hits.setdefault(ctx,p.replace(base,''))
    print(f'== {g}: pages {n}, noindex {ni}, mention {mk}, kyw-signature {sg}')
    seen=set(); c=0
    for ctx,p in hits.items():
        key=ctx[30:80]
        if key in seen: continue
        seen.add(key); c+=1
        if c<=int(os.environ.get('LIM','28')): print('  ',p,'|',ctx)
    print('   total extraits',c)
