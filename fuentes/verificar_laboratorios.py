from pathlib import Path
import json,os,sympy as S
from playwright.sync_api import sync_playwright
P=Path(__file__).resolve().parent.parent;D=json.loads((P/'fuentes/contenido.json').read_text())['exercises'];stats={'exercises':0,'cases':0,'invalid_recovery':0};errors=[]
def row(A):return [[str(v) for v in r] for r in A.tolist()]
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
 for d in D:
  page.goto((P/'laboratorio.html').as_uri()+'#'+d['clave']);page.reload();page.wait_for_selector('#operation option',state='attached');assert not page.locator('#feedback.error').count(),(d['clave'],page.locator('#feedback').inner_text());stats['exercises']+=1
  for ci,c in enumerate(d['lab']['cases']):
   if len(d['lab']['cases'])>1:page.locator('#case').select_option(str(ci))
   assert not page.locator('#feedback.error').count(),(d['clave'],ci,page.locator('#feedback').inner_text());stats['cases']+=1
   # DOM controls used at both ends of each independently generated timeline.
   page.locator('#next').click();page.locator('#prev').click();assert page.locator('#prev').is_disabled();page.locator('#final').click();assert page.locator('#next').is_disabled();page.locator('#operation').select_option(index=1);page.locator('#first').click();assert page.locator('#prev').is_disabled()
   typ=d['lab']['type']
   if typ=='permutation':
    v=c['p'];expected=sum(v[i]>v[j] for i in range(len(v)) for j in range(i+1,len(v)));assert page.evaluate('timeline.at(-1).inversions')==expected
   elif typ=='determinant':
    expected=S.Matrix(c['A']).det();expected=int(expected)%2 if c.get('field')==2 else expected;got=page.evaluate('timeline.at(-1).result');assert got==str(expected),(d['clave'],ci,got,expected)
   elif typ=='cofactor':
    A=S.Matrix(c['A']);got=page.evaluate('timeline.findLast(s=>s.cofactors)?.cofactors.map(r=>r.map(String))');sel=page.evaluate('timeline.findLast(s=>s.selectedCofactors)?.selectedCofactors')
    if got:assert got==row(A.cofactor_matrix())
    else:
     for i,j,v in sel:assert v==str(A.cofactor(i,j))
   elif typ=='adjugate':
    A=S.Matrix(c['A']);got=page.evaluate('timeline.find(s=>s.adjugate)?.adjugate.map(r=>r.map(String))');assert got==row(A.adjugate())
    if c.get('inverse') and A.det()!=0:assert page.evaluate('timeline.find(s=>s.inverse).inverse.map(r=>r.map(String))')==row(A.inv())
   elif typ=='cramer':
    A=S.Matrix(c['A']);B=S.Matrix(c['b']);got=page.evaluate('timeline.findLast(s=>s.solution)?.solution.map(r=>r.map(String))');assert got==row(A.inv()*B)
   elif typ in ['parameter','parameterCramer']:
    x=S.Rational(c['sample']);symbol=S.Symbol(c['symbol']);A=S.Matrix([[S.sympify(t).subs(symbol,x) for t in r] for r in c['A']]);
    if typ=='parameter':assert page.evaluate('timeline.at(-1).parameterDet')==str(A.det()),d['clave']
    else:
     B=S.Matrix([[S.sympify(t).subs(symbol,x) for t in r] for r in c['b']]);assert page.evaluate('timeline.at(-1).solution.map(r=>r.map(String))')==row(A.inv()*B)
   inp=page.locator('[data-cell],#parameter,#permutation')
   if inp.count():
    original=inp.first.input_value();
    if not inp.first.is_visible():page.locator('.data-card summary').click()
    inp.first.fill('1/0');page.locator('#apply').click();assert page.locator('#feedback.error').count();page.locator('#next').click();page.locator('#restore').click();assert inp.first.input_value()==original;stats['invalid_recovery']+=1
   page.locator('#final').click()
   if typ!='lesson':
    for id in ['orbit','zoom-in','zoom-out','camera','front']:page.locator('#'+id).click()
  print(d['clave'],'OK',flush=True)
 assert not errors,errors;stats['javascript_errors']=errors;(P/'fuentes/verificacion.json').write_text(json.dumps(stats,indent=2));print(stats);b.close()
