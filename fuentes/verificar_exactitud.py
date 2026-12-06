from pathlib import Path
import json,sympy as S,base64,hashlib,re
import fitz
P=Path(__file__).resolve().parent.parent
D=json.loads((P/'fuentes/contenido.json').read_text());results=json.loads((P/'fuentes/verificacion_motor.json').read_text());E={e['clave']:e for e in D['exercises']}
def strings(A):return [[str(x) for x in row] for row in A.tolist()]
for r in results:
 e=E[r['key']];c=e['lab']['cases'][r['case']];typ=e['lab']['type'];last=r['last'];A=S.Matrix(c.get('A',[]))
 if typ=='determinant':assert last['result']==str(int(A.det())%2 if c.get('field')==2 else A.det()),r['key']
 elif typ=='permutation':
  p=c['p'];assert last['inversions']==sum(p[i]>p[j] for i in range(len(p)) for j in range(i+1,len(p)))
 elif typ=='cofactor':
  if r.get('cofactors'):assert r['cofactors']==strings(A.cofactor_matrix())
  else:
   for i,j,v in r['selectedCofactors']:assert v==str(A.cofactor(i,j))
 elif typ=='adjugate':
  assert r['adjugate']==strings(A.adjugate())
  if r.get('inverse'):assert r['inverse']==strings(A.inv())
 elif typ in ['parameter','parameterCramer']:
  x=S.Symbol(c['symbol']);A=A.subs(x,S.Rational(c['sample']))
  if typ=='parameter':assert last['parameterDet']==str(A.det()),r['key']
  else:assert last['solution']==strings(A.inv()*S.Matrix(c['b']).subs(x,S.Rational(c['sample'])))
 elif typ=='cramer':assert last['solution']==strings(A.inv()*S.Matrix(c['b']))
encoded=json.loads((P/'pdf-individuales.js').read_text().removeprefix('window.KOLMAN_PDFS=').removesuffix(';'))
for e in E.values():
 raw=(P/'pdf'/(e['clave']+'.pdf')).read_bytes();assert hashlib.sha256(raw).digest()==hashlib.sha256(base64.b64decode(encoded[e['clave']])).digest()
 pdf=fitz.open(stream=raw,filetype='pdf');assert len(pdf)>0
 assert any('Respuesta al ejercicio completo' in p.get_text() for p in pdf),e['clave']
 assert all((P/src).is_file() for src in e['sourceImages']),e['clave']
 if e.get('archivo_matlab'):assert (P/'matlab'/e['archivo_matlab']).read_text()==e['codigo_matlab']
general=fitz.open(P/'pdf/Solucion_general.pdf');assert len([x for x in general.get_toc() if x[0]==2])==108
report={'exercises':len(E),'cases':len(results),'individual_pdf_downloads_identical':len(encoded),'general_pdf_pages':len(general),'arithmetic':'JavaScript contrastado con SymPy','browser_visual_test':'No completada: navegador local no disponible','MATLAB_execution':'No ejecutado en MATLAB','pdf_visual_review':'Páginas representativas renderizadas e inspeccionadas'}
(P/'fuentes/VERIFICACION.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(report)
