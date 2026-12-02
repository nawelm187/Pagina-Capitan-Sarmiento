"""Prueba rápida del museo inmersivo (Python + Playwright).
Uso:  pip install playwright && playwright install chromium && python pruebas/museo_smoke.py
Comprueba: portada, idiomas, buscador, glosario, juego, compartir y avance guardado."""
from pathlib import Path
from playwright.sync_api import sync_playwright
URL=(Path(__file__).resolve().parent.parent/'index.html').as_uri()
ok=lambda n,c:print(('OK  ' if c else 'FALLA'),n) or c
res=[]
with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    pg=b.new_page(viewport={'width':1280,'height':800});pg.on('pageerror',lambda e:errs.append(str(e)))
    cons=[];pg.on('console',lambda m:cons.append(m.text) if m.type in ('error','warning') else 0)
    cdp=pg.context.new_cdp_session(pg);iss=[];cdp.on('Audits.issueAdded',lambda e:iss.append(e['issue']['code']));cdp.send('Audits.enable')
    pg.goto(URL);pg.wait_for_timeout(1500)
    res.append(ok('GSAP cargado',pg.evaluate("!!window.gsap")))
    res.append(ok('hay saludo y hitos',pg.evaluate("document.querySelectorAll('.hito').length")==40 and pg.inner_text('#sal')!=''))
    pg.evaluate("document.querySelector('.lg[data-l=en]').click()");pg.wait_for_timeout(1500)
    res.append(ok('inglés carga traducciones',pg.inner_text('#e1').lower()=='enter with sound'))
    for l in ('en','it'):
        pg.evaluate("document.querySelector('.lg[data-l=%s]').click()"%l);pg.wait_for_timeout(1200)
        t=pg.evaluate("[HITOS.filter(h=>[...document.querySelectorAll('.hito p')].some(p=>p.textContent===h.descripcion)).length,HITOS.filter(h=>[...document.querySelectorAll('.hito h3')].some(p=>p.textContent===h.titulo)).length]")
        res.append(ok('los 40 hitos traducidos ('+l+')',t==[0,0]))
        pg.evaluate("document.querySelector('.it > div:not(.doc) > .foto').click()");pg.wait_for_timeout(700)
        res.append(ok('visor traducido ('+l+')',not pg.evaluate("document.getElementById('dd').textContent").startswith('Vista del')))
        pg.evaluate("document.getElementById('dg').close()")
    pg.evaluate("document.querySelector('.lg[data-l=en]').click()");pg.wait_for_timeout(800)
    pg.evaluate("document.getElementById('bqb').click()");pg.fill('#bqi','station');res.append(ok('buscador en inglés',pg.evaluate("document.querySelectorAll('#bqr li').length")>3));pg.evaluate("document.getElementById('bq').close()")
    res.append(ok('glosario',pg.evaluate("document.querySelectorAll('.gl').length")>5))
    pg.evaluate("document.querySelectorAll('.abre .chips button')[4].click()");res.append(ok('capítulo traducido',pg.evaluate("![...document.querySelectorAll('.pnl p')].some(p=>HISTORIA.some(c=>c.parrafos.includes(p.textContent)))")))
    Y=[1586,1882,1884,1961,1997]
    for _ in range(5):pg.evaluate("(()=>{const Y=%s;[...document.querySelectorAll('.oc:not(:disabled)')].sort((a,b)=>Y[+a.dataset.i]-Y[+b.dataset.i])[0].click()})()"%Y)
    res.append(ok('juego de orden',pg.evaluate("!!document.querySelector('.sello.ord')")))
    pg.wait_for_timeout(300);st=pg.evaluate("localStorage.getItem('cs-museo-v1')");res.append(ok('avance guardado',bool(st) and '"ord":true' in st))
    pg.reload();pg.wait_for_timeout(2500);res.append(ok('avance restaurado (sello y idioma)',pg.evaluate("!!document.querySelector('.sello.ord')")and pg.inner_text('#e1').lower()=='enter with sound'))
    res.append(ok('sin errores ni avisos en la consola',not errs and not cons))
    res.append(ok('Chrome no marca problemas (Issues)',not iss))
    m=b.new_page(viewport={'width':390,'height':780});m.goto(URL);m.wait_for_timeout(1500)
    res.append(ok('menú en celular',m.is_visible('#mn') and not m.is_visible('#top')))
    pg.evaluate("document.querySelector('.lg[data-l=es]').click()");pg.wait_for_timeout(600)
    pg.evaluate("document.getElementById('ltb').click()");pg.wait_for_timeout(300)
    res.append(ok('línea del tiempo horizontal (40 hitos)',pg.evaluate("document.querySelectorAll('#ltr .lc').length")==40))
    pg.evaluate("document.querySelector('#ltr .lc').click()");pg.wait_for_timeout(300);res.append(ok('la línea del tiempo salta al hito',not pg.evaluate("document.getElementById('lt').open")))
    pg.evaluate("window.__v=[];speechSynthesis.speak=u=>{__v.push(u.text.slice(0,15));setTimeout(()=>u.onend&&u.onend(),150)};speechSynthesis.cancel=()=>{}")
    pg.evaluate("document.getElementById('ag').click()");pg.wait_for_timeout(9000);n=pg.evaluate("__v.length");pg.evaluate("document.getElementById('ag').click()")
    res.append(ok('audioguía lee varias salas en orden',n>=4 and pg.evaluate("__v[0]").startswith('El Pago')))
    for (w,h) in [(1358,640),(1024,600),(390,780),(360,640)]:
        q=b.new_page(viewport={'width':w,'height':h});q.goto(URL);q.wait_for_timeout(2500)
        r=q.evaluate("""()=>{const mob=getComputedStyle(document.getElementById('mn')).display!=='none';const bar=(mob?document.getElementById('mn'):document.getElementById('top')).getBoundingClientRect();const rs=[...document.querySelectorAll('.u .sal,.u small,.u h1,.u>p,.u .ent,.u .hoy')].filter(e=>e.offsetParent&&getComputedStyle(e).display!=='none').map(e=>e.getBoundingClientRect());return [Math.min(...rs.map(r=>r.top))<bar.bottom-2,Math.max(...rs.map(r=>r.bottom))>innerHeight]}""")
        res.append(ok('portada sin tapar ni cortar en %dx%d'%(w,h),r==[False,False]))
    b.close()
print('\nRESULTADO:',sum(res),'de',len(res));raise SystemExit(0 if all(res) else 1)
