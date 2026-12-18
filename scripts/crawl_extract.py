import json,re,sys,glob,os
from bs4 import BeautifulSoup, NavigableString
D='/tmp/crawl/html'
out={}
imgs={}
def clean(t): return re.sub(r'\s+',' ',t).strip()
def walk(el,blocks,seen):
    for c in el.children:
        if isinstance(c,NavigableString): continue
        n=c.name
        if n in ('script','style','form','noscript','svg','button','select','input','iframe'): continue
        cls=' '.join(c.get('class') or [])
        if 'elementor-toggle-item' in cls or 'elementor-accordion-item' in cls or ('pxl--item' in cls and c.find(class_='pxl-item--content')):
            q=c.find(class_=['elementor-toggle-title','elementor-accordion-title','pxl-title--text']) or c.find(['h3','h4','h5'])
            a=c.find(class_=['elementor-tab-content','pxl-item--content'])
            if q and a:
                blocks.append({'t':'faq','q':clean(q.get_text(' ')),'a':clean(a.get_text(' '))})
                continue
        if 'elementor-widget-form' in cls or 'wpcf7' in cls or 'pxl-contact-form' in cls: continue
        if n in ('h1','h2','h3','h4','h5','h6'):
            t=clean(c.get_text(' '))
            if t: blocks.append({'t':n,'x':t})
        elif n=='p':
            t=clean(c.get_text(' '))
            if t and len(t)>1:
                b={'t':'p','x':t}
                ls=[]
                for a in c.find_all('a',href=True):
                    h=a['href'].strip()
                    if h.startswith('https://stationoneautos.com/') and '/wp-content/' not in h:
                        at=clean(a.get_text(' '))
                        if at: ls.append({'text':at,'href':h.replace('https://stationoneautos.com','').replace('%20','')})
                if ls: b['links']=ls
                blocks.append(b)
        elif n in ('ul','ol'):
            items=[clean(li.get_text(' ')) for li in c.find_all('li',recursive=False)]
            items=[i for i in items if i]
            if items: blocks.append({'t':n,'items':items})
        elif n=='table':
            rows=[[clean(td.get_text(' ')) for td in tr.find_all(['td','th'])] for tr in c.find_all('tr')]
            blocks.append({'t':'table','rows':rows})
        elif n=='img':
            src=c.get('data-src') or c.get('src') or ''
            if src.startswith('data:'): src=c.get('data-lazy-src') or ''
            if 'wp-content/uploads' in src:
                alt=clean(c.get('alt') or '')
                blocks.append({'t':'img','src':src,'alt':alt}); imgs.setdefault(src,alt)
        else:
            # leaf text div (elementor text editor w/o p)
            if n=='div' and 'elementor-widget-container' in cls and not c.find(['p','h1','h2','h3','h4','ul','ol','img','table','div']):
                t=clean(c.get_text(' '))
                if t: blocks.append({'t':'p','x':t})
            else:
                walk(c,blocks,seen)
for f in sorted(glob.glob(D+'/*.html')):
    key=os.path.basename(f)[:-5]
    s=BeautifulSoup(open(f,encoding='utf8').read(),'lxml')
    url='/' if key=='home' else '/'+key.replace('__','/')+'/'
    meta=lambda **a:(s.find('meta',attrs=a) or {}).get('content') if s.find('meta',attrs=a) else None
    d={'url':url,'title':clean(s.title.get_text()) if s.title else '', 'description':meta(name='description'),
       'canonical':(s.find('link',rel='canonical') or {}).get('href') if s.find('link',rel='canonical') else None,
       'robots':meta(name='robots'),'ogImage':meta(property='og:image'),
       'published':meta(property='article:published_time'),'modified':meta(property='article:modified_time')}
    art=s.find('article') or s.find(attrs={'data-elementor-type':'wp-page'})
    blocks=[]
    if art: walk(art,blocks,set())
    d['blocks']=blocks
    if key.startswith('blog__'):
        a=s.find('a',href=re.compile('/author/')); d['author']=clean(a.get_text()) if a else None
        cats=[clean(x.get_text()) for x in (art.find_all('a',href=re.compile('/category/')) if art else [])]
        cl=' '.join(art.get('class')) if art else ''
        d['category']=re.findall(r'category-([\w-]+)',cl)
        th=s.find('meta',property='og:image'); d['image']=th and th.get('content')
    # json-ld
    d['jsonld']=[x.string for x in s.find_all('script',type='application/ld+json')]
    d['textlen']=sum(len(b.get('x','')) + sum(len(i) for i in b.get('items',[])) for b in blocks)
    out[url]=d
json.dump(out,open('/tmp/crawl/pages.json','w'),indent=1)
json.dump(imgs,open('/tmp/crawl/imgs.json','w'),indent=1)
print(len(out),len(imgs))
for u,d in out.items(): print(d['textlen'],u, '|', d['title'][:70])
