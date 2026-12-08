import json, os
HERE=os.path.dirname(os.path.abspath(__file__))
SITE=os.path.join(os.path.dirname(os.path.dirname(HERE)),'site','constellation')
d=open(os.path.join(HERE,'data','constellation.json')).read()
d=json.dumps(json.loads(d),ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
t=open(os.path.join(HERE,'template.html')).read().replace('{{DATA}}',d)
open(os.path.join(SITE,'index.html'),'w').write(t)
