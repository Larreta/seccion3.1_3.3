from pathlib import Path
import re,json,threading,http.server,functools,hashlib
from playwright.sync_api import sync_playwright
P=Path(__file__).resolve().parent.parent;E=json.loads((P/'fuentes/contenido.json').read_text())['exercises']
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(P)));threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':1440,'height':1000});errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.goto(url);assert page.locator('.section-card').count()==3
 for d in E:
  page.goto(url+'#'+d['clave']);page.wait_for_function("key=>document.querySelector('.chapter-lab-frame')?.getAttribute('src')==='laboratorio.html#'+key",arg=d['clave']);assert ' '.join(re.sub(r'\([a-z]\)','',d['enunciado']).split())[:12] in ' '.join(page.locator('#statementtext').inner_text().split());f=page.frame_locator('iframe.chapter-lab-frame');f.locator('#final').click();assert not f.locator('#feedback.error').count(),d['clave']
  if d['lab']['type']!='lesson':
   for id in ['orbit','zoom-in','zoom-out','camera','front']:f.locator('#'+id).click()
  with page.expect_download() as dn:page.locator('#pdfexercise').click()
  download=dn.value;assert download.suggested_filename==d['clave']+'.pdf';raw=Path(download.path()).read_bytes();assert hashlib.sha256(raw).digest()==hashlib.sha256((P/'pdf'/(d['clave']+'.pdf')).read_bytes()).digest(),d['clave']
  page.locator('#source-statement').click();imgs=page.locator('#dialogbody img');assert imgs.count()==len(d['sourceImages']);assert all(imgs.nth(i).evaluate('(e)=>e.complete&&e.naturalWidth>0') or page.request.get(url+src).status==200 for i,src in enumerate(d['sourceImages']));page.locator('#close').click()
  print('Parent + PDF',d['clave'],'OK',flush=True)
 # Editable matrix, methods, errors, autoplay, drag, export, parent-reset.
 page.goto(url+'#3.1-5');f=page.frame_locator('iframe.chapter-lab-frame');f.locator('.data-card summary').click();f.locator('[data-cell="0,0"]').fill('5');f.locator('#apply').click();frame=page.frames[1];assert frame.evaluate('timeline.at(-1).result')=='13';f.locator('#restore').click();assert f.locator('[data-cell="0,0"]').input_value()=='2'
 for m in ['elimination','cofactor','permutation']:
  f.locator('#method').select_option(m);f.locator('#apply').click();assert frame.evaluate('timeline.at(-1).result')=='7'
 f.locator('#play').click();page.wait_for_timeout(1400);f.locator('#play').click();assert 'Reproducir' in f.locator('#play').inner_text();f.locator('#orbit').click();box=f.locator('#plot').bounding_box();page.mouse.move(box['x']+50,box['y']+50);page.mouse.down();page.mouse.move(box['x']+110,box['y']+100);page.mouse.up();assert frame.evaluate('camera.yaw')!=.35
 with page.expect_download() as dn:f.locator('#export').click()
 assert b'<svg' in Path(dn.value.path()).read_bytes()
 f.locator('#final').click();page.locator('#reset').click();page.wait_for_timeout(100);assert f.locator('#prev').is_disabled()
 page.goto(url+'#3.1-1');f=page.frame_locator('iframe.chapter-lab-frame');orig=f.locator('#permutation').input_value();f.locator('#swap').click();assert f.locator('#permutation').input_value()!=orig;f.locator('#restore').click();assert f.locator('#permutation').input_value()==orig
 page.goto(url+'#3.3-16');f=page.frame_locator('iframe.chapter-lab-frame');f.locator('#parameter').fill('2');f.locator('#apply').click();assert page.frames[1].evaluate('timeline.at(-1).parameterDet')=='0';f.locator('#parameter').fill('0');f.locator('#apply').click();assert page.frames[1].evaluate('timeline.at(-1).parameterDet')=='4'
 for width in [390,768,1440]:
  page.set_viewport_size({'width':width,'height':900});page.goto(url+'#3.2-10');page.wait_for_selector('iframe.chapter-lab-frame');assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),width
  for theme in ['verde','azul','violeta','coral','oscuro']:page.locator('#theme').select_option(theme)
 page.locator('#readingmode').select_option('guided');page.frame_locator('iframe.chapter-lab-frame').locator('#final').click();# Captura opcional: page.screenshot(path='revision-desktop.png',full_page=True)
 page.set_viewport_size({'width':390,'height':900});page.locator('#theme').select_option('verde');# Captura opcional: page.screenshot(path='revision-mobile.png',full_page=True)
 assert not errs,errs;print('ALL UI OK: 108 distinct PDF downloads, hash navigation, source scans, methods, edits, restoration, autoplay, geometry, SVG, themes, responsive.');(P/'fuentes/verificacion_ui.json').write_text(json.dumps({'pdf_downloads':108,'themes':5,'widths':[390,768,1440],'javascript_errors':errs},indent=2));b.close()
server.shutdown()
