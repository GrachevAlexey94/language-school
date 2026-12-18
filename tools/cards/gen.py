import csv,re,json,sys,os
D='/tmp/work/cards/'
def clean(x): return re.sub(r'\s*\(.*?\)','',x.split(';')[0]).strip()
def load_jp(n, path):
    rows=list(csv.DictReader(open('/tmp/dl/jlpt/n%d.csv'%n)))
    cats=[]
    for line in open(path):
        line=line.strip()
        if not line: continue
        if line.startswith('@'):
            t,icon=line[1:].rsplit(' ',1); cats.append([t,icon,[]]); continue
        if not cats: cats.append([None,None,[]])
        for it in line.split(';'):
            it=it.strip()
            if not it: continue
            k,ru=it.split('=',1); term=None
            if ':' in k: k,term=k.split(':',1)
            r=rows[int(k)]
            term=term or clean(r['expression'])
            rd=clean(r['reading']).replace('～','')
            term=term.replace('～','')
            if rd==term or re.fullmatch(r'[\u30a0-\u30ffー]+',term): rd=''
            cats[-1][2].append([term,rd,ru.strip()])
    return cats
def load_en(path):
    cats=[]
    for line in open(path):
        line=line.strip()
        if not line: continue
        if line.startswith('@'):
            t,icon=line[1:].rsplit(' ',1); cats.append([t,icon,[]]); continue
        if not cats: cats.append([None,None,[]])
        for it in line.split(';'):
            it=it.strip()
            if it:
                k,ru=it.split('=',1); cats[-1][2].append([k.strip(),ru.strip()])
    return cats
def chunk(cats,size=100):
    flat=[(c[0],c[1],w) for c in cats for w in c[2]]
    seen=set(); out=[]
    for t,i,w in flat:
        if w[0] in seen: continue
        seen.add(w[0]); out.append((t,i,w))
    topics=[]
    for s in range(0,len(out),size):
        part=out[s:s+size]
        names=[];icons=[]
        for t,i,_ in part:
            if t not in names: names.append(t); icons.append(i)
        big=[n for n in names if sum(1 for x in part if x[0]==n)>=12] or names[:1]
        topics.append({'title':' · '.join(big[:3]),'icon':icons[names.index(big[0])],'words':[w for _,_,w in part]})
    return topics

def kana(s):
    return ''.join(chr(ord(c)-0x60) if '\u30a1'<=c<='\u30f6' else c for c in s)
def plain_chunk(cats,name,lang,seen,size=100):
    # Большой уровень без тем: слова по алфавиту (кана / латиница), темы по 100.
    ws=[]; mine=set()
    for w in cats[0][2]:
        if w[0] in seen or w[0] in mine: continue
        mine.add(w[0]); ws.append(w)
    key=(lambda w:kana(w[1] or w[0])) if lang=='jp' else (lambda w:w[0].lower())
    ws.sort(key=key)
    n=max(1,round(len(ws)/size)); step=len(ws)/n
    topics=[]
    for j in range(n):
        part=ws[round(j*step):round((j+1)*step)]
        import unicodedata
        base=lambda w:unicodedata.normalize('NFD',key(w)[0])[0]
        a=base(part[0]); b=base(part[-1])
        if lang=='en': a,b=a.upper(),b.upper()
        topics.append({'title':'Слова %s · %s'%(name,a if a==b else a+'–'+b),'icon':'📘','words':part})
    return topics, mine

def write(out_path, jp_files, en_files):
    q=lambda s:"'"+s.replace("\\","\\\\").replace("'","\\'")+"'"
    L=['/* Карточки слов по уровням: все слова бесплатных списков, темы по 100 слов.',
       '   Японский — колоды Open Anki JLPT (MIT, https://github.com/jamsinclair/open-anki-jlpt-decks).',
       '   Английский — CEFR-J Wordlist и Octanove Vocabulary Profile (https://github.com/openlanguageprofiles/olp-en-cefrj).',
       '   Русские переводы и темы написаны для сайта. Уровень без карточек берёт слова из course.js.',
       '   Английский: [слово, перевод]. Японский: [слово, чтение, перевод]. */',
       'window.KITSUNE_CARDS = {']
    for lang,files in (('en',en_files),('jp',jp_files)):
        L.append('  %s: ['%lang)
        seen=set()
        for lvl in range(5):
            f=files.get(lvl)
            if not f: L.append('    null'+(',' if lvl<4 else '')); continue
            cats=load_jp(5-lvl,f) if lang=='jp' else load_en(f)
            if cats and cats[0][0] is None:
                name=('N%d'%(5-lvl)) if lang=='jp' else ['A1','A2','B1','B2','C1'][lvl]
                topics,mine=plain_chunk(cats,name,lang,seen); seen|=mine
            else:
                topics=chunk(cats); seen|={w[0] for t in topics for w in t['words']}
            L.append('    [')
            for j,t in enumerate(topics):
                ws=', '.join('['+', '.join(q(x) for x in w)+']' for w in t['words'])
                L.append('      { title: %s, icon: %s, words: [%s] }%s'%(q(t['title']),q(t['icon']),ws,',' if j<len(topics)-1 else ''))
            L.append('    ]'+(',' if lvl<4 else ''))
        L.append('  ]'+(',' if lang=='en' else ''))
    L.append('};\n')
    open(out_path,'w').write('\n'.join(L))

if __name__=='__main__':
    import glob
    jp={5-int(os.path.basename(p)[1]):p for p in glob.glob(D+'n?.txt')}
    order=['a1','a2','b1','b2','c1']
    en={order.index(os.path.basename(p)[:2]):p for p in glob.glob(D+'[abc][12].txt')}
    write(sys.argv[1],jp,en)
