from pathlib import Path
import sympy as S,json,itertools,re,html,shutil
P=Path(__file__).resolve().parent.parent
Q=S.Rational;M=S.Matrix;L=S.symbols('λ',real=True);a,b,c=S.symbols('a b c',real=True)
def rows(A):return [[str(S.factor(x)) for x in row] for row in M(A).tolist()]
def hmatrix(A):
 def val(x):
  x=str(x)
  if re.fullmatch(r'-?\d+/\d+',x):n,d=x.split('/');return '<span class="fraction"><span>'+n+'</span><span>'+d+'</span></span>'
  return html.escape(x)
 return '<figure class="plain-matrix"><div class="plain-brackets"><table>'+''.join('<tr>'+''.join('<td>'+val(v)+'</td>' for v in row)+'</tr>' for row in rows(A))+'</table></div></figure>'
def step(title,text='',A=None,inciso=None):
 match=re.search(r'Inciso\s+\(([a-z])\)|^\(([a-z])\)',title)
 if inciso is None and match:inciso=next(v for v in match.groups() if v)
 return dict(titulo=title,texto=text,html=hmatrix(A) if A is not None else '',matrix=rows(A) if A is not None else None,inciso=inciso)
E=[]
scan={'3.1':['050025','050115','050157','050232','050313','050411','050442','050535','050614'],'3.2':['050949','051022','051106','051215','051246','051331','051421'],'3.3':['051940','052003','052107']}
for ids in scan.values():
 for v in ids:
  src=P.parent/'upload'/f'image(20261206-{v}).webp';dst=P/'enunciados'/f'{v}.webp'
  if src.exists():shutil.copyfile(src,dst)
def add(sec,n,title,enunciado,pasos,result,lab=None,system='',kind=None,src=None):
 kind=kind or ('Teóricos' if str(n).startswith('T') else 'MATLAB' if str(n).startswith('ML') else 'Didácticos')
 if not lab:lab=dict(type='lesson',cases=[dict(label='Demostración guiada',steps=[dict(title=s['titulo'],text=s['texto'],A=s['matrix']) for s in pasos])])
 rec=dict(clave=sec+'-'+str(n),id=str(n).replace('ML','ML.').replace('T','T.'),seccion=sec,titulo=title,enunciado=enunciado,pasos=pasos,resultado=result,kind=kind,teorico=kind=='Teóricos',source={'lab':'new'},lab=lab,sistemahtml=system,sourceImages=['enunciados/'+i+'.webp' for i in (src or scan[sec])],kolman=True)
 E.append(rec);return rec
def inversions(p):return [(i+1,j+1) for i in range(len(p)) for j in range(i+1,len(p)) if p[i]>p[j]]
def permsteps(p,label):
 pairs=inversions(p);out=[step(label+': leer la permutación','p='+str(p)+'. Una inversión es i<j pero pᵢ>pⱼ.')]
 for i in range(len(p)):
  ps=[(j+1,p[j]) for j in range(i+1,len(p)) if p[i]>p[j]];out.append(step(f'Posición {i+1}: valor {p[i]}',f'A la derecha hay {len(ps)} menores: '+str(ps)+'.'))
 out.append(step('Paridad y signo',f'{len(pairs)} inversiones; '+('impar' if len(pairs)%2 else 'par')+f'; signo = (−1)^{len(pairs)} = {(-1)**len(pairs)}.'));return out

def detsteps(A,method='elimination',field=0,prefix=''):
 A=M(A);n=A.rows;out=[step(prefix+'Leer la matriz','Se calcula el determinante '+('en B: sumas y productos módulo 2.' if field==2 else 'con aritmética exacta.'),A)]
 if method=='permutation':
  total=0
  for p in itertools.permutations(range(n)):
   inv=sum(p[i]>p[j] for i in range(n) for j in range(i+1,n));prod=S.prod(A[i,p[i]] for i in range(n));term=(-1)**inv*prod;total+=term
   out.append(step('Permutación '+''.join(str(i+1) for i in p),f'Inversiones={inv}; signo={(-1)**inv}. Producto: '+' × '.join('('+str(A[i,p[i]])+')' for i in range(n))+f' = {prod}. Término firmado={term}; suma acumulada={total}.'))
 elif method=='cofactor':
  def expand(B,path):
   m=B.rows
   if m==1:out.append(step(path+' · orden 1',f'Determinante = {B[0,0]}.',B));return B[0,0]
   vals=[]
   for j in range(m):
    minor=B.minor_submatrix(0,j);sgn=(-1)**j;out.append(step(path+f' · posición (1,{j+1})',f'Entrada={B[0,j]}; signo (−1)^(1+{j+1})={sgn}. Suprimir fila 1 y columna {j+1}.',minor))
    if B[0,j]==0:out.append(step('Término nulo','La entrada es cero: su contribución es cero.'));value=0
    else:value=expand(minor,path+f'/{j+1}') if m>2 else minor[0,0]
    term=B[0,j]*sgn*value;vals.append(term);out.append(step('Contribución del cofactor',f'({B[0,j]}) × ({sgn}) × ({value}) = {term}.'))
   ans=S.expand(sum(vals));out.append(step(path+' · reunir el desarrollo',' + '.join('('+str(v)+')' for v in vals)+' = '+str(ans)+'.'));return ans
  expand(A,'Desarrollo por fila 1')
 else:
  U=A.copy();sign=1
  for k in range(n):
   p=next((i for i in range(k,n) if U[i,k]!=0),None)
   if p is None:out.append(step('Pivote nulo','No hay pivote no nulo en esta columna. El producto diagonal será cero.',U));continue
   if p!=k:U.row_swap(p,k);sign*=-1;out.append(step(f'F{k+1} ↔ F{p+1}',f'Cada intercambio cambia el signo. Factor de signo acumulado={sign}.',U))
   for i in range(k+1,n):
    if U[i,k]==0:continue
    factor=S.cancel(U[i,k]/U[k,k]);old=list(U.row(i));pivot=list(U.row(k));U.row_op(i,lambda v,j:S.cancel(v-factor*pivot[j]));out.append(step(f'F{i+1} ← F{i+1} − ({factor})F{k+1}','Sumar un múltiplo de otra fila conserva el determinante. '+ '; '.join(f'{old[j]}−({factor})({pivot[j]})={U[i,j]}' for j in range(n)),U))
  out.append(step('Producto de la diagonal','No se normalizaron las filas. det(A) = signo × producto diagonal = '+str(sign)+' × '+' × '.join('('+str(U[i,i])+')' for i in range(n))+f' = {S.factor(A.det())}.',U))
 ans=S.factor(A.det());ans=int(ans)%2 if field==2 else ans
 out.append(step('Resultado exacto',f'det(A) = {ans}.'+(' El resultado entero se reduce módulo 2.' if field==2 else '')));return out,ans

def detexercise(sec,n,As,method='elimination',title='Cálculo de determinantes',field=0,statement=None,kind=None,src=None):
 out=[];ans=[];cases=[]
 for i,A in enumerate(As):
  label='('+chr(97+i)+')' if len(As)>1 else 'A';out.append(step('Inciso '+label,'',A,chr(97+i)));ss,v=detsteps(A,method,field);out+=ss;ans.append(label+': '+str(v));cases.append(dict(label=label,A=rows(A),method=method,field=field))
 return add(sec,n,title,statement or ('Evalúe los determinantes por '+{'elimination':'reducción a forma triangular, registrando el efecto de cada operación','cofactor':'desarrollo de cofactores (teorema 3.9)','permutation':'la definición por permutaciones (ecuación 2)'}[method]+('. Use aritmética binaria.' if field==2 else '.')),out,'; '.join(ans)+'.',dict(type='determinant',cases=cases),''.join('<p>'+c['label']+'</p>'+hmatrix(c['A']) for c in cases),kind,src)
# 3.1: all 25 supplied numbered items (2 recovered from the same edition).
for n,perms,what in [(1,['52134','45213','42135','13542','35241','12345'],'número de inversiones'),(2,['4213','1243','1234','3214','1423','2431'],'paridad'),(3,['25431','31245','21345','52341','34125','41253'],'signo asociado')]:
 steps=[];results=[];cases=[]
 for i,ps in enumerate(perms):
  p=list(map(int,ps));lab='('+chr(97+i)+')';steps+=permsteps(p,lab);v=len(inversions(p));results.append(f'{lab} {v} inversiones, '+('impar' if v%2 else 'par')+f', signo {(-1)**v}');cases.append(dict(label=lab,p=p))
 d=add('3.1',n,'Inversiones y '+('conteo' if n==1 else what),'Determine '+what+' de cada permutación: '+', '.join('('+chr(97+i)+') '+p for i,p in enumerate(perms))+'.'+(' Complemento: este ejercicio no aparece en la captura inicial; se recuperó de la misma edición.' if n==2 else ''),steps,'; '.join(results)+'.',dict(type='permutation',cases=cases),src=['050025'])
 if n==2:d['sourceImages']=['enunciados/complemento_3_1_2.png']
pairs=[('436215','416235'),('623415','523416'),('321564','341562'),('123564','423561')];steps=[];ans=[]
for i,(p,q) in enumerate(pairs):
 v=len(inversions(list(map(int,p))));w=len(inversions(list(map(int,q))));steps+=[step('Inciso ('+chr(97+i)+')','Comparar '+p+' con '+q+'.')]+permsteps(list(map(int,p)),p)+permsteps(list(map(int,q)),q)+[step('Comparar conteos',f'{v}−{w}={v-w}; su valor absoluto es impar.')];ans.append(f'({chr(97+i)}) {v} y {w}: diferencia {v-w}')
add('3.1',4,'Intercambio y paridad','Verifique que los conteos difieren en un número impar: '+str(pairs)+'.',steps,'; '.join(ans)+'.',dict(type='permutation',cases=[dict(label=p,p=list(map(int,p))) for pair in pairs for p in pair]))
D31={5:[[[2,-1],[3,2]],[[0,3,0],[2,0,0],[0,0,-5]],[[4,2,0],[0,-2,5],[0,0,3]],[[4,2,2,0],[2,0,0,0],[3,0,0,1],[0,0,1,0]]],6:[[[2,1],[4,3]],[[0,0,-2],[0,3,0],[4,0,0]],[[3,4,2],[2,5,0],[3,0,0]],[[-4,2,0,0],[2,3,1,0],[3,1,0,2],[1,3,0,3]]],10:[[[1,-1,2],[3,4,1],[2,5,1]]],15:[[[0,2,-5],[0,4,6],[0,0,-1]],[[6,6,3,-2],[0,4,7,5],[0,0,-3,2],[0,0,0,2]],[[2,0,0],[0,4,0],[0,0,9]]],16:[[[6,0,0,0],[3,4,0,0],[5,9,-3,0],[4,1,-3,2]],[[7,0,0],[0,8,0],[0,0,-3]],[[2,6,-5],[0,4,0],[0,0,9]]],17:[[[4,-3,5],[5,2,0],[2,0,4]],[[2,0,1,4],[3,2,-4,-2],[2,3,-1,0],[11,8,-4,6]],[[4,1,2],[0,2,3],[0,0,-3]]],18:[[[4,0,0,0],[-1,2,0,0],[1,2,-3,0],[1,5,3,5]],[[4,1,3],[2,3,0],[1,3,2]],[[1,2,3],[2,1,0],[-3,1,2]]],19:[[[4,2,3,-4],[3,-2,1,5],[-2,0,1,-3],[8,-2,6,4]],[[1,3,-4],[-2,1,2],[-9,15,0]],[[1,1,2],[0,2,-2],[0,0,3]]],20:[[[1,0,1],[1,1,0],[2,1,0]],[[2,0,0,0],[-5,3,0,0],[3,2,4,0],[4,2,1,-5]],[[1,2,-1],[3,2,0],[1,4,3]]],24:[[[0,1],[1,0]],[[1,1,0],[1,0,1],[1,1,1]],[[1,0,0],[0,1,1],[1,1,0]]],25:[[[1,1],[1,0]],[[0,1,1],[1,1,1],[0,0,1]],[[1,0,0],[1,1,1],[1,1,0]]]}
for n in [5,6]:detexercise('3.1',n,D31[n],'permutation')
terms=[]
for p in itertools.permutations(range(4)):
 inv=sum(p[i]>p[j] for i in range(4) for j in range(i+1,4));terms.append((('+' if inv%2==0 else '−'),'·'.join(f'a{i+1}{p[i]+1}' for i in range(4))))
add('3.1',7,'Determinante general de orden cuatro','Escriba la expresión general de det(A), para A=[aᵢⱼ] de orden 4, usando la definición por permutaciones.',[step('Definición','det(A)=Σσ∈S₄ sgn(σ)·a₁σ(1)a₂σ(2)a₃σ(3)a₄σ(4). Hay 4!=24 términos.')]+[step('Término '+str(i+1),sg+t) for i,(sg,t) in enumerate(terms)],' '.join(sg+t for sg,t in terms)+'.')
for n,detA,formulas in [(8,-4,[('B','Intercambiar las columnas 1 y 3 cambia el signo.',4),('C','Multiplicar la fila 3 por 2 multiplica el determinante por 2.',-8),('D','F2←F2+4F3 conserva el determinante.',-4)]),(9,3,[('B','F1←F1+2F2−3F3 conserva el determinante.',3),('C','Multiplicar la columna 2 por 3 multiplica el determinante por 3.',9),('D','Intercambiar las filas 2 y 3 cambia el signo.',-3)])]:
 A=M([[S.Symbol(x+str(j)) for j in range(1,4)] for x in ['a','b','c']]);Bs=[]
 if n==8:Bs=[A[:,::-1],S.diag(1,1,2)*A,M([list(A.row(0)),list(A.row(1)+4*A.row(2)),list(A.row(2))])]
 else:Bs=[M([list(A.row(0)+2*A.row(1)-3*A.row(2)),list(A.row(1)),list(A.row(2))]),A*S.diag(1,3,1),M([list(A.row(0)),list(A.row(2)),list(A.row(1))])]
 add('3.1',n,'Propiedades sin expandir','Dado det(A)='+str(detA)+', con filas (a₁,a₂,a₃), (b₁,b₂,b₃), (c₁,c₂,c₃), calcule los determinantes de B, C y D mostradas.',[step(name,why+f' Por tanto det({name})={v}.',B) for (name,why,v),B in zip(formulas,Bs)],'; '.join(f'det({name})={v}' for name,_,v in formulas)+'.',system=''.join('<p>'+name+'</p>'+hmatrix(B) for (name,_,_),B in zip(formulas,Bs)))
d=detexercise('3.1',10,[D31[10][0],M(D31[10][0]).T],'elimination',statement='Para la matriz A dada, calcule y verifique det(A)=det(Aᵀ).');d['resultado']='det(A)=det(Aᵀ)='+str(M(D31[10][0]).det())+'.'
P11=[M([[L-1,2],[3,L-2]]),L*S.eye(2)-M([[4,2],[-1,1]])];P12=[M([[L-1,-1,-2],[0,L-2,2],[0,0,L-3]]),L*S.eye(3)-M([[-1,0,1],[-2,0,-1],[0,0,1]])]
def parameter(sec,n,As,statement,condition='zero',symbol=L):
 steps=[];results=[];cases=[]
 for i,A in enumerate(As):
  A=M(A);poly=S.factor(A.det());roots=S.solve(poly,symbol);label='('+chr(97+i)+')';steps += [step('Inciso '+label,'Matriz dependiente de '+str(symbol)+'.',A),step('Calcular el polinomio','det(A)='+str(S.expand(poly))+' = '+str(poly)+'.'),step('Resolver la condición',('det(A)=0: '+str(symbol)+' ∈ '+str(roots) if condition=='zero' else 'det(A)≠0: excluir '+str(roots))+'.')];results.append(label+': '+('raíces ' if condition=='zero' else 'excluir ')+str(roots));cases.append(dict(label=label,symbol=str(symbol),A=rows(A),sample='0',polynomial=str(poly),condition=condition))
 return add(sec,n,'Parámetros y determinante',statement,steps,'; '.join(results)+'.',dict(type='parameter',cases=cases),''.join(hmatrix(A) for A in As))
for n,As in [(11,P11),(12,P12)]:
 d=parameter('3.1',n,As,'Evalúe los determinantes (a) de la matriz mostrada y (b) de λI−A.');d['resultado']='; '.join('('+chr(97+i)+') det='+str(S.factor(A.det())) for i,A in enumerate(As))+'.'
for n,As in [(13,P11),(14,P12)]:parameter('3.1',n,As,'Halle todos los valores de λ que anulan el determinante de las matrices del ejercicio '+str(n-2)+'.')
for n in range(15,21):detexercise('3.1',n,D31[n],'elimination')
steps=[];cases=[];ans=[]
for i,(A,B) in enumerate([([[1,-2,3],[-2,3,1],[0,1,0]],[[1,0,2],[3,-2,5],[2,1,3]]),([[2,3,6],[0,3,2],[0,0,-4]],[[3,0,0],[4,5,0],[2,1,-2]])]):
 A=M(A);B=M(B);AB=A*B;steps +=[step('Inciso ('+chr(97+i)+'): A','',A),step('B','',B),step('Multiplicar A·B','Cada entrada es un producto fila por columna.',AB)]
 for name,T in [('A',A),('B',B),('AB',AB)]:ss,v=detsteps(T);steps+=ss;cases.append(dict(label='('+chr(97+i)+') '+name,A=rows(T),method='elimination'))
 steps.append(step('Comparar',f'{AB.det()} = ({A.det()})({B.det()}).'));ans.append(f'({chr(97+i)}) {AB.det()}={A.det()}×{B.det()}')
add('3.1',21,'Determinante de un producto','Verifique det(AB)=det(A)det(B) para los pares A,B dados.',steps,'; '.join(ans)+'.',dict(type='determinant',cases=cases),''.join(hmatrix(c['A']) for c in cases if c['label'].endswith((' A',' B'))))
add('3.1',22,'Potencias e inversa','Si det(A)=−4, halle (a) det(A²), (b) det(A⁴), (c) det(A⁻¹).',[step('Inciso (a)','det(A²)=det(A)²=(−4)²=16.'),step('Inciso (b)','det(A⁴)=(−4)⁴=256.'),step('Inciso (c)','det(A⁻¹)=1/det(A)=−1/4. La inversa existe porque det(A)≠0.')],'(a) 16; (b) 256; (c) −1/4.')
add('3.1',23,'Inversa, producto y transpuesta','Si A,B son de orden n, det(A)=2 y det(B)=−3, calcule det(A⁻¹Bᵀ).',[step('Separar el producto','det(A⁻¹Bᵀ)=det(A⁻¹)det(Bᵀ).'),step('Aplicar propiedades','det(A⁻¹)=1/2 y det(Bᵀ)=det(B)=−3.'),step('Multiplicar','(1/2)(−3)=−3/2.')],'−3/2.')
for n in [24,25]:detexercise('3.1',n,D31[n],'permutation',field=2)
# Formal proofs: every paragraph is a logical step, not a numeric substitute.
def proof(sec,n,title,statement,parts,result=None,system=''):
 return add(sec,'T'+str(n),title,statement,[step(h,t,A) if len(part)==3 else step(h,t) for part in parts for h,t,*As in [part] for A in [As[0] if As else None]],result or parts[-1][1],system=system,src=({'3.1':['050535'],'3.2':['051215','051246','051331'],'3.3':['052107']})[sec])
proof('3.1',1,'Paridad de un intercambio','Demuestre que intercambiar dos números de una permutación cambia el número de inversiones en una cantidad impar.',[('Intercambio adyacente','Si dos valores vecinos se intercambian, sólo cambia el orden relativo de esa pareja. Las relaciones con los demás valores se conservan. El conteo cambia en +1 o −1.'),('Intercambio distante','Para intercambiar posiciones r<s, lleve el primer valor hasta s mediante s−r intercambios vecinos y devuelva el otro hasta r mediante s−r−1 intercambios. En total son 2(s−r)−1, un número impar.'),('Conclusión','Cada intercambio vecino cambia la paridad del conteo. Un número impar de cambios invierte la paridad. Por tanto la diferencia entre los conteos es impar.')])
proof('3.1',2,'Determinante triangular inferior','Demuestre el teorema 3.7 para una matriz triangular inferior.',[('Usar la definición','En un término no nulo de Leibniz debe cumplirse σ(i)≤i, porque aᵢⱼ=0 cuando j>i.'),('Forzar la permutación','σ(1)=1. Después σ(2)=2, porque 1 ya se usó. Por inducción, σ(i)=i para todo i.'),('Único término posible','Sólo la identidad puede contribuir; su signo es +1. Así det(A)=a₁₁a₂₂···aₙₙ, incluso si alguna entrada diagonal es cero.')])
proof('3.1',3,'Escalar toda la matriz','Demuestre det(cA)=cⁿdet(A) para A de orden n y c real.',[('Cada fila se escala','cA se obtiene multiplicando cada una de las n filas por c.'),('Aplicar multilinealidad','Multiplicar una fila por c multiplica el determinante por c. Repetirlo n veces produce cⁿ.'),('Caso cero','Si c=0 y n≥1, la matriz es cero y ambos lados son cero. En todos los casos det(cA)=cⁿdet(A).')])
proof('3.1',4,'Determinante de la inversa','Demuestre el corolario 3.2.',[('Existencia de inversa','Si A es no singular, existe A⁻¹ y AA⁻¹=I.'),('Tomar determinantes','det(A)det(A⁻¹)=det(I)=1. Ninguno de los factores puede ser cero.'),('Despejar','Se puede dividir entre det(A) y se obtiene det(A⁻¹)=1/det(A).')])
proof('3.1',5,'Producto con determinante cero','Si det(AB)=0, pruebe que det(A)=0 o det(B)=0.',[('Multiplicatividad','det(AB)=det(A)det(B)=0.'),('Producto de escalares','En los reales, un producto es cero sólo si al menos un factor es cero.'),('Conclusión','det(A)=0 o det(B)=0.')])
proof('3.1',6,'Orden del producto','¿Siempre se cumple det(AB)=det(BA)?',[('Separar productos','Para matrices cuadradas A y B del mismo orden: det(AB)=det(A)det(B), det(BA)=det(B)det(A).'),('Conmutatividad escalar','Los dos determinantes son números reales; su multiplicación es conmutativa.'),('Conclusión','Sí, det(AB)=det(BA), aunque las matrices AB y BA puedan ser distintas.')])
proof('3.1',7,'Una entrada no nula por fila y columna','Si cada fila y cada columna contiene exactamente una entrada no nula, pruebe det(A)≠0.',[('Identificar una permutación','Sea σ(i) la columna de la entrada no nula de la fila i. La unicidad por columnas hace de σ una permutación.'),('Descartar términos','Todo término distinto de σ contiene una entrada cero. El único término superviviente es sgn(σ)∏ᵢaᵢσ(i).'),('Conclusión','Todos los factores de ese producto son distintos de cero; por tanto det(A)≠0.')])
proof('3.1',8,'Inversa por la derecha','Si AB=Iₙ, pruebe que det(A) y det(B) son no nulos.',[('Tomar determinantes','det(A)det(B)=det(Iₙ)=1.'),('Descartar un factor nulo','Si alguno fuera cero, el producto sería cero, contradicción.'),('Conclusión','det(A)≠0 y det(B)≠0.')])
proof('3.1',9,'Determinantes ±1','(a) Si A=A⁻¹, pruebe det(A)=±1. (b) Si Aᵀ=A⁻¹, pruebe la misma conclusión.',[('Inciso (a)','A²=I, así que det(A)²=1. Las raíces reales de d²=1 son d=±1.'),('Inciso (b)','det(Aᵀ)=det(A), mientras det(A⁻¹)=1/det(A). La hipótesis da det(A)=1/det(A).'),('Resolver','Como A es invertible, det(A)≠0 y det(A)²=1. Por ello det(A)=±1 en ambos incisos.')])
proof('3.1',10,'Idempotente no singular','Si A es no singular y A²=A, pruebe det(A)=1.',[('Determinantes','De A²=A se obtiene d²=d, con d=det(A).'),('Usar no singularidad','d≠0. Dividir por d da d=1.'),('Otra comprobación','Multiplicar A²=A por A⁻¹ da A=I, que también tiene determinante 1.')])
proof('3.1',11,'Productos y transpuestas','Demuestre det(AᵀBᵀ)=det(A)det(Bᵀ)=det(Aᵀ)det(B).',[('Producto','det(AᵀBᵀ)=det(Aᵀ)det(Bᵀ).'),('Transponer no cambia det','det(Aᵀ)=det(A) y det(Bᵀ)=det(B).'),('Reunir','Todas las expresiones son det(A)det(B), lo que prueba las igualdades.')])
V=M([[a*a,a,1],[b*b,b,1],[c*c,c,1]])
proof('3.1',12,'Vandermonde','Demuestre el determinante de Vandermonde mostrado.',[('Restar la primera fila','F2←F2−F1 y F3←F3−F1 no cambian el determinante.',M([list(V.row(0)),list(V.row(1)-V.row(0)),list(V.row(2)-V.row(0))])),('Factorizar sin dividir','Las filas 2 y 3 contienen factores b−a y c−a. Se extraen por multilinealidad; el argumento sigue válido si a=b o a=c.'),('Expandir la tercera columna','La matriz restante tiene tercera columna (1,0,0)ᵀ. Su menor es [[a+b,1],[a+c,1]] y su determinante es b−c.'),('Conclusión','det(V)=(b−a)(c−a)(b−c).')],system=hmatrix(V))
proof('3.1',13,'Triangular superior invertible','Pruebe que una triangular superior A es no singular si y sólo si todas sus entradas diagonales son no nulas.',[('Producto diagonal','det(A)=∏ᵢaᵢᵢ.'),('Equivalencia escalar','Un producto finito es distinto de cero si y sólo si todos sus factores lo son.'),('Aplicar el criterio','A es no singular ⇔ det(A)≠0 ⇔ aᵢᵢ≠0 para todo i.')])
proof('3.1',14,'Factor singular','Si det(A)=0, pruebe det(AB)=0.',[('Producto','det(AB)=det(A)det(B).'),('Sustituir','El primer factor es cero, luego det(AB)=0.')])
proof('3.1',15,'Matriz nilpotente','Si Aᵐ=O para algún entero positivo m, pruebe det(A)=0.',[('Tomar determinantes','det(A)ᵐ=det(Aᵐ)=det(O)=0.'),('Raíz de cero','Un número real cuya potencia positiva es cero debe ser cero.'),('Conclusión','det(A)=0.')])
proof('3.1',16,'Antisimétrica de orden impar','Si Aᵀ=−A y n es impar, pruebe det(A)=0.',[('Transpuesta y escalar','det(A)=det(Aᵀ)=det(−A)=(−1)ⁿdet(A).'),('Orden impar','(−1)ⁿ=−1, de modo que det(A)=−det(A).'),('Conclusión','2det(A)=0 en los reales; por tanto det(A)=0. Esta división por 2 no se traslada al campo binario.')])
proof('3.1',17,'Determinante diagonal','Demuestre el corolario 3.1: determinante de una diagonal.',[('Estructura','Una matriz diagonal es, en particular, triangular superior.'),('Aplicar el teorema triangular','Su determinante es el producto de las entradas de la diagonal principal.'),('Conclusión','det(diag(d₁,…,dₙ))=d₁···dₙ.')])
proof('3.1',18,'Diagonal no singular','¿Cuándo es no singular una matriz diagonal?',[('Determinante','det(D)=d₁···dₙ.'),('Criterio','D es no singular si y sólo si todas sus entradas diagonales son distintas de cero.'),('Inversa','En ese caso D⁻¹=diag(1/d₁,…,1/dₙ). Si algún dᵢ=0, la columna correspondiente es cero y D es singular.')])
counts={0:0,1:0,-1:0}
for bits in itertools.product([0,1],repeat=4):counts[int(M(2,2,bits).det())]+=1
proof('3.1',19,'Contar matrices binarias','Entre las 16 matrices binarias de 2×2, cuente cuántas tienen determinante 0 y cuántas 1.',[('Todas las posibilidades','Hay 2⁴=16 matrices, pues cada una de sus cuatro entradas puede ser 0 o 1.'),('Conteo en B','Para ser invertible, la primera columna debe ser uno de los tres vectores no nulos. La segunda debe ser no nula y diferente de la primera: dos opciones. Así hay 3·2=6 con determinante 1 en B.'),('Restantes','Las otras 16−6=10 tienen determinante cero.'),('Convención explícita','En aritmética real, el conteo sería 10 con det=0, 3 con det=1 y 3 con det=−1. En B, −1=1, y ambas clases no nulas se reúnen.')],'En B: 10 con determinante 0 y 6 con determinante 1. Sobre R: 10, 3 y 3 para 0, +1 y −1.')
# 3.1 MATLAB: runnable replacements for textbook helper routines included separately.
ML31={1:[[[2,1,3],[1,3,2],[3,2,1]],[[0,1,3,-2],[-2,1,1,1],[2,0,1,2],[1,0,0,1]]],2:[[[1,0,2],[0,2,1],[2,1,0]],[[1,2,0,0],[2,1,2,0],[0,2,1,2],[0,0,2,1]]],3:[[[1,-1,1],[1,1,-1],[-1,1,1]],[[1,2,3,4],[2,3,4,5],[3,4,5,6],[4,5,6,7]]]}
def attachcode(d,code):
 name='seccion_'+d['seccion'].replace('.','_')+'_'+d['clave'].split('-')[-1]+'.m';d.update(codigo_matlab=code,archivo_matlab=name);(P/'matlab'/name).write_text('% '+d['clave']+'\n'+code)
for n,As in ML31.items():
 d=detexercise('3.1','ML'+str(n),As,'elimination',kind='MATLAB',statement=('Triangularice mediante operaciones por filas y registre los cambios del determinante; compruebe con det.' if n<3 else 'Use det para calcular los determinantes de las matrices dadas.'),src=['050614']);code='As={'+','.join(S.octave_code(M(A)) for A in As)+'};\nfor k=1:numel(As)\n A=As{k};\n [U,d,registro]=triangular_det(A);\n disp(U); disp(registro); fprintf("det seguido = %.12g; det MATLAB = %.12g\\n",d,det(A));\nend\n';attachcode(d,code)
Aml4=M([[2,3,0],[4,1,0],[0,0,5]]);Bml4=M([[1,1],[5,2]]);Cml4=M([[1,1,0],[0,1,0],[1,0,1]])
d=detexercise('3.1','ML4',[5*S.eye(3)-Aml4,(3*S.eye(2)-Bml4)**2,Cml4.inv()*Cml4],statement='Calcule (a) det(5I−A), A=[[2,3,0],[4,1,0],[0,0,5]]; (b) det((3I−A)²), A=[[1,1],[5,2]]; (c) det(A⁻¹A), A=[[1,1,0],[0,1,0],[1,0,1]].',kind='MATLAB',src=['050614']);attachcode(d,'A=[2 3 0;4 1 0;0 0 5]; disp(det(5*eye(size(A))-A));\nA=[1 1;5 2]; disp(det((3*eye(size(A))-A)^2));\nA=[1 1 0;0 1 0;1 0 1]; disp(det(inv(A)*A));\n')
d=parameter('3.1','ML5',[L*S.eye(2)-M([[5,2],[-1,2]])],'Encuentre un entero positivo t que anule det(tI−A), con A=[[5,2],[-1,2]].');d['kind']='MATLAB';d['lab']['cases'][0]['symbol']='λ';d['resultado']='t=3 o t=4; ambos son enteros positivos.';attachcode(d,'A=[5 2;-1 2];\nfor t=1:10\n if abs(det(t*eye(size(A))-A))<1e-12, fprintf("t=%d\\n",t); end\nend\n')
# 3.2 numeric data.
A321=M([[1,0,-2],[3,1,4],[5,2,-3]]);A322=M([[1,0,3,0],[2,1,4,-1],[3,2,4,0],[0,3,-1,0]])
D32={3:[[[1,2,3],[-1,5,2],[3,2,0]],[[4,-4,2,1],[1,2,0,3],[2,0,3,4],[0,-3,2,1]],[[4,-2,0],[0,2,4],[-1,-1,-3]]],4:[[[2,2,-3,1],[0,1,2,-1],[3,-1,4,1],[2,3,0,0]],[[0,1,-2],[-1,3,1],[2,-2,3]],[[2,1,-3],[0,1,2],[4,2,1]]],5:[[[3,1,2,-1],[2,0,3,-7],[1,3,4,-5],[0,-1,1,-5]],[[3,1,0],[3,2,1],[0,1,-1]],[[3,-3,0],[2,0,2],[2,1,-3]]],6:[[[0,0,-1,3],[0,1,2,1],[2,-2,5,2],[3,3,0,0]],[[4,2,0],[1,1,2],[-1,3,4]],[[-1,2,-1],[3,2,1],[1,4,2]]]}
def cofactorsteps(A,positions=None):
 A=M(A);positions=positions or [(i,j) for i in range(A.rows) for j in range(A.cols)];steps=[]
 for i,j in positions:
  B=A.minor_submatrix(i,j);v=B.det();steps+=[step(f'Menor M{i+1}{j+1}',f'Suprimir fila {i+1} y columna {j+1}; det(menor)={v}.',B),step(f'Cofactor C{i+1}{j+1}',f'(−1)^({i+1}+{j+1})·({v}) = {(-1)**(i+j)*v}.')]
 if len(positions)==A.rows*A.cols:steps.append(step('Matriz completa de cofactores','No confundir esta matriz con su transpuesta, la adjunta.',A.cofactor_matrix()))
 return steps
for n,A,pos in [(1,A321,None),(2,A322,sorted(set([(1,j) for j in range(4)]+[(i,2) for i in range(4)])))]:
 steps=cofactorsteps(A,pos);result=('C='+str(rows(A.cofactor_matrix())) if n==1 else '; '.join(f'C{i+1}{j+1}={A.cofactor(i,j)}' for i,j in pos))
 add('3.2',n,'Menores y cofactores','Calcule '+('todos los cofactores de A.' if n==1 else 'los cofactores de la fila 2 y de la columna 3.'),steps,result,dict(type='cofactor',cases=[dict(label='A',A=rows(A),positions=pos)]),hmatrix(A),src=['050949'])
for n,As in D32.items():detexercise('3.2',n,As,'cofactor',src=['051022'])
A327=M([[-2,3,0],[4,1,-3],[2,0,1]])
add('3.2',7,'Suma cruzada de cofactores','Verifique el teorema 3.10 calculando a₁₁C₃₁+a₁₂C₃₂+a₁₃C₃₃ para A dada.',cofactorsteps(A327,[(2,j) for j in range(3)])+[step('Multiplicar con la fila 1','(−2)('+str(A327.cofactor(2,0))+')+3('+str(A327.cofactor(2,1))+')+0('+str(A327.cofactor(2,2))+')=0.'),step('Por qué resulta cero','Es el desarrollo por la fila 3 de una matriz que repite en esa fila la fila 1. Dos filas iguales fuerzan determinante cero.')],'La suma vale 0.',system=hmatrix(A327),src=['051022'])
def adjexercise(sec,n,As,inverse=False,title=None):
 steps=[];ans=[];cases=[]
 for k,A in enumerate(As):
  A=M(A);label='('+chr(97+k)+')';det=A.det();C=A.cofactor_matrix();adj=C.T;steps.append(step('Inciso '+label,'',A));steps+=cofactorsteps(A);steps+=[step('Transponer los cofactores','adj(A)=Cᵀ.',adj),step('Obtener det(A)','Desarrollar por fila 1: '+' + '.join(f'({A[0,j]})({C[0,j]})' for j in range(A.cols))+' = '+str(det)+'.')]
  if inverse:
   if det==0:steps.append(step('Inversa inexistente','det(A)=0: no se puede dividir la adjunta por cero. A es singular.'));ans.append(label+': no existe inversa')
   else:inv=adj/det;steps+=[step('Dividir por el determinante','A⁻¹=adj(A)/det(A). Se divide cada entrada por '+str(det)+'.',inv),step('Comprobar en ambos órdenes','A·A⁻¹=A⁻¹·A=I.',A*inv)];ans.append(label+': A⁻¹='+str(rows(inv)))
  else:steps+=[step('Comprobar A·adj(A)','Producto fila por columna.',A*adj),step('Comprobar adj(A)·A','Ambos productos son det(A)I.',adj*A)];ans.append(label+': det='+str(det)+'; adj='+str(rows(adj)))
  cases.append(dict(label=label,A=rows(A),inverse=inverse))
 return add(sec,n,title or ('Inversa por adjunta' if inverse else 'Adjunta y determinante'),'Para cada matriz A dada, '+('halle A⁻¹, si existe, mediante adj(A)/det(A), y compruebe el resultado.' if inverse else 'halle adj(A), det(A) y verifique A·adj(A)=adj(A)·A=det(A)I.'),steps,'; '.join(ans)+'.',dict(type='adjugate',cases=cases),''.join(hmatrix(A) for A in As))
for n,A in [(8,[[2,1,3],[-1,2,0],[3,-2,1]]),(9,[[6,2,8],[-3,4,1],[4,-4,5]])]:adjexercise('3.2',n,[A])
Inv32={10:[[[3,2],[-3,4]],[[4,2,2],[0,1,2],[1,0,3]],[[2,0,-1],[3,7,2],[1,1,0]]],11:[[[1,2,-3],[-4,5,-2],[-1,1,-7]],[[2,3],[-1,2]],[[4,0,2],[0,3,4],[0,1,-2]]],12:[[[2,0,1],[3,2,-1],[1,0,1]],[[5,-1],[2,-1]],[[1,2,4],[1,-5,6],[3,-1,2]]],13:[[[-3,1],[2,0]],[[4,0,0],[0,-3,0],[0,0,2]],[[0,2,1,-3],[2,-1,3,4],[-2,1,5,2],[0,1,0,2]]]}
for n,As in Inv32.items():adjexercise('3.2',n,As,True)
NS32={14:[[[1,2,3],[0,1,2],[2,-3,1]],[[1,2],[3,4]],[[1,3,2],[2,1,4],[1,-7,2]],[[1,2,0,5],[3,4,1,7],[-2,5,2,0],[0,1,2,-7]]],15:[[[4,3,-5],[-2,-1,3],[4,6,-2]],[[1,3,-1,2],[2,-6,4,1],[3,5,-1,3],[4,-6,5,2]],[[2,2,-4],[1,5,2],[3,7,-2]],[[0,1,2],[1,2,0],[1,3,4]]]}
for n,As in NS32.items():
 d=detexercise('3.2',n,As,'elimination',statement='Determine cuáles matrices son no singulares mediante el teorema 3.12: det(A)≠0.');d['resultado']='; '.join(f'({chr(97+i)}) det={M(A).det()}: '+('no singular' if M(A).det()!=0 else 'singular') for i,A in enumerate(As))+'.'
parameter('3.2',16,[M([[L-2,2],[3,L-3]]),L*S.eye(3)-M([[1,0,-1],[2,0,1],[0,0,-1]])],'Determine todos los valores de λ que anulan cada determinante.')
parameter('3.2',17,[M([[L-1,-1],[0,L-4]]),L*S.eye(3)-M([[-3,-1,-3],[0,3,0],[-2,-1,-2]])],'Determine todos los valores de λ que anulan cada determinante.')
proof('3.2',1,'Triangular por cofactores','Pruebe por desarrollo de cofactores que una triangular superior o inferior tiene determinante igual al producto diagonal.',[('Caso base','En orden 1, det([a₁₁])=a₁₁.'),('Triangular superior','La primera columna sólo puede tener entrada no nula en (1,1). Expandir por ella da det(A)=a₁₁det(A₁₁), donde el menor sigue siendo triangular superior.'),('Inducción','Aplicar la hipótesis al menor da det(A)=a₁₁a₂₂···aₙₙ.'),('Triangular inferior','Expandir por la primera fila, que sólo puede contribuir en (1,1). El menor sigue siendo triangular inferior; se repite la inducción.')])
x=S.symbols('a11 a12 a13 a21 a22 a23 a31 a32 a33');Agen=M(3,3,x)
proof('3.2',2,'Dos desarrollos generales de orden tres','Obtenga det(A) para A=[aᵢⱼ] por (a) la segunda columna y (b) la tercera fila. Compare con la definición.',[('Inciso (a): columna 2','−a₁₂(a₂₁a₃₃−a₂₃a₃₁)+a₂₂(a₁₁a₃₃−a₁₃a₃₁)−a₃₂(a₁₁a₂₃−a₁₃a₂₁).'),('Inciso (b): fila 3','a₃₁(a₁₂a₂₃−a₁₃a₂₂)−a₃₂(a₁₁a₂₃−a₁₃a₂₁)+a₃₃(a₁₁a₂₂−a₁₂a₂₁).'),('Comparar términos','Al distribuir y reordenar, ambas expresiones son a₁₁a₂₂a₃₃+a₁₂a₂₃a₃₁+a₁₃a₂₁a₃₂−a₁₃a₂₂a₃₁−a₁₂a₂₁a₃₃−a₁₁a₂₃a₃₂. Son los seis términos de Leibniz.')],system=hmatrix(Agen))
proof('3.2',3,'Adjunta de una simétrica','Si A es simétrica, pruebe que adj(A) también lo es.',[('Relación de menores','Si A=Aᵀ, el menor que elimina fila i y columna j es la transpuesta del que elimina fila j y columna i.'),('Cofactores iguales','Transponer no cambia det y (−1)^(i+j)=(−1)^(j+i), así Cᵢⱼ=Cⱼᵢ.'),('Conclusión','La matriz de cofactores es simétrica. Su transpuesta, adj(A), es por tanto simétrica.')])
proof('3.2',4,'Inversa triangular superior','Si A es triangular superior no singular, pruebe que A⁻¹ también es triangular superior.',[('Resolver por columnas','La columna j de A⁻¹ es la solución de Ax=eⱼ.'),('Sustitución hacia atrás','Para i>j, las componentes de eⱼ son cero. Desde la última fila hacia arriba, los pivotes diagonales no nulos fuerzan xₙ=0,…,xⱼ₊₁=0.'),('Conclusión','En la columna j de A⁻¹, todas las entradas bajo la diagonal son cero. Esto vale para cada j, así A⁻¹ es triangular superior.')])
proof('3.2',5,'Inversa general de orden dos','Para A=[[a,b],[c,d]], pruebe que es no singular ⇔ ad−bc≠0 y determine su inversa.',[('Determinante','det(A)=ad−bc.'),('Criterio','Por el corolario de la adjunta, A es invertible si ad−bc≠0; el criterio det(A)≠0 también muestra la necesidad.'),('Cofactores y transpuesta','C=[[d,−c],[−b,a]], por tanto adj(A)=[[d,−b],[−c,a]].'),('Conclusión','A⁻¹=(1/(ad−bc))[[d,−b],[−c,a]]. Al multiplicar, ambos productos dan I₂.')])
V2=M([[1,a,a*a],[1,b,b*b],[1,c,c*c]]);dv=S.factor(V2.det())
proof('3.2',6,'Inversa de Vandermonde','Use la fórmula de la adjunta para invertir la matriz de filas (1,a,a²), (1,b,b²), (1,c,c²), cuando exista.',[('Cuándo existe','det(A)=(b−a)(c−a)(c−b). Es distinto de cero exactamente cuando a,b,c son distintos dos a dos.'),('Cofactores','Calcular cada menor de orden 2 y aplicar el patrón alternado de signos.',V2.cofactor_matrix()),('Transponer','adj(A)=Cᵀ.',V2.adjugate()),('Dividir','La inversa es la matriz adjunta mostrada dividida entre (b−a)(c−a)(c−b). Si dos parámetros coinciden, la inversa no existe.')],system=hmatrix(V2))
proof('3.2',7,'Adjunta de una singular','Si A es singular, pruebe que adj(A) es singular.',[('Precisar el orden','La afirmación se entiende para n≥2. En orden 1, A=[0] es singular pero adj(A)=[1], de modo que sin esa condición existe una excepción.'),('Identidad de la adjunta','A·adj(A)=det(A)I=O.'),('Contradicción','Si adj(A) fuera invertible, multiplicar a la derecha por su inversa daría A=O. Para n≥2, todos los menores de orden n−1 de O son cero; por tanto adj(O)=O, que no es invertible.'),('Conclusión','Para n≥2, adj(A) es singular.')])
proof('3.2',8,'Determinante de la adjunta','Si A es de orden n, pruebe det(adj(A))=det(A)ⁿ⁻¹.',[('A no singular','Tomar determinantes en A·adj(A)=det(A)I da det(A)det(adj(A))=det(A)ⁿ. Dividir por det(A) da la fórmula.'),('A singular, n≥2','Por el ejercicio anterior adj(A) es singular, luego det(adj(A))=0=det(A)ⁿ⁻¹.'),('Orden uno','adj([a])=[1], de modo que su determinante es 1. La expresión det(A)^0 se interpreta como el polinomio constante 1, incluso en a=0.')])
proof('3.2',9,'Sistema homogéneo con parámetro','Resuelva por determinantes el T.10 de 1.6: (a−λ)x+by=0, cx+(d−λ)y=0; halle la condición para solución no trivial.',[('Matriz de coeficientes','K=[[a−λ,b],[c,d−λ]].'),('Criterio homogéneo','Kx=0 tiene solución no trivial si y sólo si K es singular, es decir, det(K)=0.'),('Expandir','det(K)=(a−λ)(d−λ)−bc.'),('Conclusión','Los valores buscados satisfacen (a−λ)(d−λ)−bc=0, equivalentemente λ²−(a+d)λ+ad−bc=0.')])
proof('3.2',10,'Cancelación por la izquierda','Si AB=AC y det(A)≠0, pruebe B=C.',[('Existencia de inversa','det(A)≠0 garantiza A⁻¹.'),('Multiplicar','A⁻¹AB=A⁻¹AC.'),('Asociar','(A⁻¹A)B=(A⁻¹A)C, luego IB=IC y B=C.')])
proof('3.2',11,'Inversa con entradas enteras','Si A tiene entradas enteras y det(A)=±1, pruebe que A⁻¹ tiene entradas enteras.',[('Menores enteros','Cada determinante menor es una suma finita de productos de enteros, así es entero. Los cofactores y la adjunta son enteros.'),('Divisor permitido','det(A)=±1 es no nulo, por tanto A⁻¹=adj(A)/det(A).'),('Conclusión','Dividir un entero entre +1 o −1 conserva la integralidad; todas las entradas de A⁻¹ son enteras.')])
proof('3.2',12,'Inversa de la adjunta','Si A es no singular, pruebe que adj(A) es no singular y (adj(A))⁻¹=A/det(A)=adj(A⁻¹).',[('Escribir la adjunta','adj(A)=det(A)A⁻¹. El escalar es no nulo y la matriz es invertible, así la adjunta también es invertible.'),('Invertir el producto','(adj(A))⁻¹=(1/det(A))A.'),('Adjunta de la inversa','adj(A⁻¹)=det(A⁻¹)(A⁻¹)⁻¹=(1/det(A))A.'),('Conclusión','(adj(A))⁻¹=A/det(A)=adj(A⁻¹).')])
for n,A,pos in [(1,A321,None),(2,M([[1,5,0],[2,-1,3],[3,2,1]]),[(1,j) for j in range(3)])]:
 d=add('3.2','ML'+str(n),'Cofactores con MATLAB','Use cofactor para '+('comprobar los cofactores del ejercicio 1.' if n==1 else 'calcular los cofactores de la fila 2 de A dada.'),cofactorsteps(A,pos),'C='+str(rows(A.cofactor_matrix())) if n==1 else '; '.join(f'C2{j+1}={A.cofactor(1,j)}' for j in range(3)),dict(type='cofactor',cases=[dict(label='A',A=rows(A),positions=pos)]),hmatrix(A),src=['051421']);attachcode(d,'A='+S.octave_code(A)+';\nC=zeros(size(A));\nfor i=1:size(A,1)\n for j=1:size(A,2), C(i,j)=cofactor_kolman(A,i,j); end\nend\ndisp(C'+('' if n==1 else '(2,:)')+');\n')
d=detexercise('3.2','ML3',[[[4,0,-1],[-2,2,-1],[0,4,-3]]],'cofactor',statement='Use cofactor y el desarrollo por cofactores para evaluar det(A).',kind='MATLAB',src=['051421']);attachcode(d,'A=[4 0 -1;-2 2 -1;0 4 -3];\nd=0;\nfor j=1:size(A,2), d=d+A(1,j)*cofactor_kolman(A,1,j); end\ndisp(d); disp(det(A));\n')
# 3.3: 18 didactic + 9 theory; no MATLAB.
detexercise('3.3',1,[[[0,2,0],[0,0,-3],[4,0,0]],[[3,0,0,0],[0,-2,0,0],[0,4,1,0],[3,2,-1,-4]]],'permutation')
Bsym=M([[S.Symbol('a'+str(i))/2 for i in range(1,4)],[S.Symbol('b'+str(i)) for i in range(1,4)],[S.Symbol('c'+str(i)) for i in range(1,4)]]);Csym=M([[S.Symbol('a'+str(i))-S.Symbol('b'+str(i)) for i in range(1,4)],[3*S.Symbol('b'+str(i)) for i in range(1,4)],[2*S.Symbol('c'+str(i)) for i in range(1,4)]])
add('3.3',2,'Propiedades del determinante','Si det(A)=5, con filas a,b,c, halle det(B) y det(C) para las matrices mostradas.',[step('Inciso (a)','B escala sólo la fila 1 por 1/2: det(B)=(1/2)5=5/2.',Bsym),step('Inciso (b): separar escalas','C escala la fila 2 por 3 y la fila 3 por 2, aportando factor 6.'),step('Restar una fila','La fila 1 es a−b; restar la fila b a a conserva el determinante antes de aplicar las escalas.'),step('Resultado','det(C)=3·2·5=30.',Csym)],'det(B)=5/2; det(C)=30.',system=hmatrix(Bsym)+hmatrix(Csym))
add('3.3',3,'Escala e inversas de orden cuatro','Si A es de 4×4 y det(A)=5, halle (a) det(A⁻¹), (b) det(2A), (c) det(2A⁻¹), (d) det((2A)⁻¹).',[step('Inciso (a)','det(A⁻¹)=1/5.'),step('Inciso (b)','Escalar las cuatro filas multiplica por 2⁴=16: det(2A)=16·5=80.'),step('Inciso (c)','det(2A⁻¹)=2⁴det(A⁻¹)=16/5.'),step('Inciso (d)','det((2A)⁻¹)=1/det(2A)=1/80. Es una expresión distinta de 2A⁻¹.')],'(a) 1/5; (b) 80; (c) 16/5; (d) 1/80.')
add('3.3',4,'Determinantes de productos','Si det(A)=3 y det(B)=4, halle (a) det(AB), (b) det(ABAᵀ), (c) det(B⁻¹AB).',[step('Inciso (a)','det(AB)=3·4=12.'),step('Inciso (b)','det(ABAᵀ)=det(A)det(B)det(Aᵀ)=3·4·3=36.'),step('Inciso (c)','det(B⁻¹AB)=(1/4)·3·4=3.')],'(a) 12; (b) 36; (c) 3.')
parameter('3.3',5,[M([[L+2,-1,3],[2,L-1,2],[0,0,L+4]])],'Determine todos los valores de λ para los que el determinante dado es cero.')
A336=M([[2,-1,3],[4,1,5],[-2,-3,-2]]);A337=M([[3,2,-1,1],[4,1,1,0],[-1,2,3,4],[-2,3,5,1]]);A338=M([[2,-1,3],[1,4,5],[-3,-4,6]]);A339=M([[3,2,-1,0],[-1,0,3,2],[4,1,5,-2],[1,3,2,-3]])
for n,A in [(6,A336),(7,A337),(9,A339)]:detexercise('3.3',n,[A],'elimination')
add('3.3',8,'Todos los cofactores','Calcule todos los cofactores de A.',cofactorsteps(A338),'C='+str(rows(A338.cofactor_matrix())),dict(type='cofactor',cases=[dict(label='A',A=rows(A338))]),hmatrix(A338))
adjexercise('3.3',10,[[[3,-1,2],[0,4,5],[1,3,2]]]);adjexercise('3.3',11,[[[2,-1,3],[0,1,2],[-1,1,2]]],True)
parameter('3.3',12,[M([[L-3,0,3],[0,L+2,0],[-5,0,L+5]])],'Determine todos los valores de λ para los que la matriz es singular.')
parameter('3.3',13,[M([[L,0,1],[1,L-1,0],[0,0,L+1]])],'Determine los valores de λ para los que Ax=0 sólo tiene la solución trivial.','nonzero')
def cramer(sec,n,A,B,statement,symbol=None):
 A=M(A);B=M(B);det=A.det();steps=[step('Matriz de coeficientes','El orden de las columnas corresponde a x,y,z.',A),step('Términos independientes','',B),step('Determinante principal',f'Δ=det(A)={det}. '+('Es distinto de cero: Cramer se puede aplicar.' if det else 'Es cero: no se puede aplicar Cramer para una solución única.'))];nums=[]
 for j in range(A.cols):
  Aj=A.copy();Aj[:,j]=B;v=S.factor(Aj.det());nums.append(v);steps.append(step('Reemplazar columna '+str(j+1),f'Δ{j+1}=det(A{j+1})={v}.',Aj))
 X=A.inv()*B if det else None
 if X is not None:steps+=[step('Dividir por Δ','; '.join(f'{name}=({v})/({det})={S.factor(X[i])}' for i,(name,v) in enumerate(zip(['x','y','z'],nums)))),step('Sustituir','A·solución−b es el vector cero.',S.simplify(A*X-B))]
 d=add(sec,n,'Regla de Cramer',statement,steps,'; '.join(f'{name}={S.factor(X[i])}' for i,name in enumerate(['x','y','z']))+'.' if X is not None else 'Cramer no da solución única.',dict(type='cramer',cases=[dict(label='Sistema',A=rows(A),b=rows(B))]),hmatrix(A)+'<p>b=</p>'+hmatrix(B));return d,X
cramer('3.3',14,[[3,2,-1],[1,-1,-1],[2,1,-2]],[-1,0,3],'Si es posible, resuelva por Cramer: 3x+2y−z=−1; x−y−z=0; 2x+y−2z=3.')
left1=M([[a-b,1,a],[b-c,1,b],[c-a,1,c]]);right1=M([[a,1,b],[b,1,c],[c,1,a]]);left2=M([[1,a,b*c],[1,b,c*a],[1,c,a*b]]);right2=M([[1,a,a*a],[1,b,b*b],[1,c,c*c]])
add('3.3',15,'Identidades por operaciones de columnas','Verifique las dos identidades mostradas usando sólo operaciones elementales y los teoremas 3.2, 3.5 y 3.6; no expanda los determinantes.',[step('Inciso (a): partir del lado derecho','C3←C3−C1 conserva el determinante.',M([[a,1,b-a],[b,1,c-b],[c,1,a-c]])),step('Intercambiar columnas','Intercambie C1 y C3: el determinante cambia de signo.'),step('Negar la primera columna','C1←−C1 vuelve a cambiar el signo. Los dos cambios se cancelan y resulta el lado izquierdo.',left1),step('Inciso (b): identidad escalar','Sea s=a+b+c y q=ab+ac+bc. Se cumple bc+sa−q=a²; ca+sb−q=b²; ab+sc−q=c².'),step('Operación permitida','C3←C3+sC2−qC1. Puede hacerse mediante dos sumas de múltiplos de columnas; el determinante no cambia.',right2),step('Conclusión','Los determinantes de cada igualdad son iguales sin utilizar un desarrollo de cofactores.')],'Ambas identidades quedan verificadas por operaciones de columnas.',system='<p>(a) Izquierda / derecha</p>'+hmatrix(left1)+hmatrix(right1)+'<p>(b) Izquierda / derecha</p>'+hmatrix(left2)+hmatrix(right2))
d=parameter('3.3',16,[M([[2,a],[a,2]])],'Para 2x+ay=0, ax+2y=0, halle los valores de a con (a) solución única y (b) infinitas soluciones.',symbol=a);d['pasos'] += [step('Inciso (a)','Δ=4−a². Si a≠±2, la única solución es (0,0).'),step('Inciso (b): a=2','Ambas ecuaciones equivalen a x+y=0. Soluciones (x,y)=(t,−t).'),step('Inciso (b): a=−2','Ambas ecuaciones equivalen a x−y=0. Soluciones (x,y)=(t,t).')];d['resultado']='Única: a≠±2. Infinitas: a=2, (t,−t); a=−2, (t,t), t real.'
parameter('3.3',17,[M([[a-2,2],[a-2,a+2]])],'Determine todos los valores reales de a para los que la matriz es no singular.','nonzero',a)
d,X=cramer('3.3',18,[[1,-2,2],[2,1,0],[3,-1,-1]],[9,a,-10],'Use Cramer para hallar a de modo que x−2y+2z=9; 2x+y=a; 3x−y−z=−10 tenga una solución con y=1.')
value=S.solve(X[1]-1,a)[0];d['pasos']+=[step('Imponer y=1',f'{S.factor(X[1])}=1, de donde a={value}.'),step('Comprobar el parámetro',f'Con a={value}, la solución es '+str(list(X.subs(a,value)))+'. Sustituir satisface las tres ecuaciones y y=1.')];d['resultado']=f'a={value}; solución (x,y,z)='+str(list(X.subs(a,value)))+'.';d['lab']=dict(type='parameterCramer',cases=[dict(label='Elegir a',A=rows(M([[1,-2,2],[2,1,0],[3,-1,-1]])),b=rows(M([9,a,-10])),symbol='a',sample=str(value))])
proof('3.3',1,'Filas proporcionales','Si dos filas o columnas de A son proporcionales, pruebe det(A)=0.',[('Caso cero','Si una de esas filas es cero, det(A)=0.'),('Caso general','Si Fᵢ=kFⱼ, haga Fᵢ←Fᵢ−kFⱼ. El determinante no cambia y aparece una fila cero.'),('Conclusión','El determinante de la nueva matriz es cero; por ello el original también. Para columnas se usa el mismo argumento o se transpone.')])
proof('3.3',2,'Determinante no negativo','Pruebe det(AAᵀ)≥0 para una matriz real A de orden n.',[('Separar producto','det(AAᵀ)=det(A)det(Aᵀ).'),('Usar transpuesta','det(Aᵀ)=det(A), luego det(AAᵀ)=det(A)².'),('Conclusión','El cuadrado de un número real es no negativo; por tanto det(AAᵀ)≥0. Puede ser cero si A es singular.')])
proof('3.3',3,'Matriz de unos','Si Q tiene todas sus entradas iguales a 1, pruebe det(Q−nIₙ)=0.',[('Vector no nulo','Sea u=(1,…,1)ᵀ, que no es cero.'),('Multiplicar','Cada fila de Q suma n, así Qu=nu.'),('Núcleo','(Q−nI)u=0 tiene una solución no trivial. Por tanto Q−nI es singular y su determinante es cero.')])
proof('3.3',4,'Matrices semejantes','Si P es invertible y B=PAP⁻¹, pruebe det(B)=det(A).',[('Producto','det(B)=det(P)det(A)det(P⁻¹).'),('Cancelar escalares','det(P⁻¹)=1/det(P) y det(P)≠0.'),('Conclusión','det(B)=det(A).')])
proof('3.3',5,'Producto con la adjunta','Si A es singular, pruebe A·adj(A)=O.',[('Identidad general','A·adj(A)=det(A)I para cualquier matriz cuadrada.'),('Singularidad','det(A)=0.'),('Conclusión','A·adj(A)=0I=O.')])
proof('3.3',6,'Producto singular','Si A es singular, pruebe que AB es singular para toda B del mismo orden.',[('Determinante','det(AB)=det(A)det(B).'),('Sustituir','A singular implica det(A)=0, así det(AB)=0.'),('Criterio','Una matriz cuadrada con determinante cero es singular, por tanto AB es singular.')])
for n,lower in [(7,False),(8,True)]:
 proof('3.3',n,'Determinante por bloques','Pruebe det([[A,O],['+('C' if lower else 'O')+',B]])=det(A)det(B).',[('Separar índices','Sean A de orden r y B de orden s. En la suma de Leibniz, las primeras r filas no pueden escoger columnas del bloque derecho porque allí hay ceros.'),('Forzar las columnas','Una permutación que contribuya debe asignar a las primeras r filas las primeras r columnas. Entonces las últimas s filas deben escoger las últimas s columnas. '+('Las entradas del bloque C nunca aparecen en un término no nulo.' if lower else 'Sólo contribuyen los dos bloques diagonales.')),('Factorizar la suma','Cada permutación admisible se separa en σ∈Sᵣ y τ∈Sₛ. Su signo es sgn(σ)sgn(τ). La doble suma factoriza como el producto de las sumas de Leibniz de A y B.'),('Conclusión','El resultado es det(A)det(B), sin exigir que A o B sean invertibles.')])
proof('3.3',9,'Soluciones enteras','Si A y b tienen entradas enteras y det(A)=±1, pruebe que toda solución de Ax=b es entera.',[('Solución única','det(A)≠0, así x=A⁻¹b es la única solución.'),('Aplicar Cramer','Cada coordenada es det(Aᵢ)/det(A), donde Aᵢ sustituye una columna por b. Aᵢ tiene entradas enteras, así det(Aᵢ) es entero.'),('Dividir por ±1','Cada cociente es entero. Por tanto todas las coordenadas de x son enteras.')])
# Section theory and precise polynomial encodings for safe browser evaluation.
THEORY={
'3.1':[('Inversión y signo','Una inversión de p es un par i<j con pᵢ>pⱼ. El signo de la permutación es (−1) elevado al número de inversiones.'),('Definición de Leibniz','det(A)=Σσ sgn(σ)∏ᵢaᵢσ(i). Hay n! términos. Elegir una columna por fila obliga a usar cada columna una vez.'),('Operaciones elementales','Intercambiar dos filas cambia el signo. Multiplicar una fila por k multiplica det por k. Sumar a una fila un múltiplo de otra conserva det. Las mismas reglas valen por columnas.'),('Triangular, producto e inversa','Para una triangular, det es el producto diagonal. det(AB)=det(A)det(B); det(Aᵀ)=det(A); si A es invertible, det(A⁻¹)=1/det(A). Escalar toda A de orden n da det(cA)=cⁿdet(A).'),('Campo binario','En los ejercicios binarios se opera en B: 1+1=0 y −1=1. Se puede evaluar el polinomio del determinante con enteros y reducir el resultado módulo 2.')],
'3.2':[('Menor y cofactor','El menor Mᵢⱼ se obtiene suprimiendo fila i y columna j. El cofactor Cᵢⱼ=(−1)^(i+j)det(Mᵢⱼ). El patrón de signos alterna empezando con + en (1,1).'),('Desarrollo de Laplace','Se puede expandir por cualquier fila o columna: det(A)=ΣⱼaᵢⱼCᵢⱼ=ΣᵢaᵢⱼCᵢⱼ. Los ceros reducen el trabajo.'),('Adjunta','adj(A) es la transpuesta de la matriz de cofactores, no la matriz de cofactores sin transponer. A·adj(A)=adj(A)·A=det(A)I.'),('Inversa y singularidad','Si det(A)≠0, A⁻¹=adj(A)/det(A). Si det(A)=0, no existe inversa. El sistema homogéneo tiene sólo la solución trivial exactamente cuando det(A)≠0.'),('Caso de orden uno','Por convenio el determinante del menor vacío es 1. Así adj([a])=[1]. Algunas afirmaciones sobre adjuntas de matrices singulares requieren n≥2.')],
'3.3':[('Elegir el método','La definición por permutaciones crece como n!, mientras la eliminación requiere un número de operaciones del orden de n³. La expansión por cofactores ayuda con matrices pequeñas o con muchos ceros.'),('Control del determinante','Durante la triangularización deben registrarse intercambios y escalas. Sumar múltiplos de otras filas conserva el determinante; no se puede leer sólo la diagonal de una matriz normalizada sin corregir las escalas.'),('Regla de Cramer','Para Ax=b con det(A)≠0, sustituya la columna j por b para construir Aⱼ y calcule xⱼ=det(Aⱼ)/det(A). Si det(A)=0, Cramer no permite dividir: se estudia compatibilidad por otros métodos.'),('Parámetros','Una matriz es singular exactamente donde su determinante se anula. Resolver un sistema homogéneo requiere distinguir solución única e infinitas; siempre existe al menos la solución cero.'),('Prueba general y ejemplo','Un cálculo numérico ilustra una propiedad; no prueba por sí solo una afirmación para todas las matrices. Las demostraciones generales se desarrollan aparte, paso por paso.')]
}
for d in E:
 for case in d['lab']['cases']:
  if d['lab']['type'] in ['parameter','parameterCramer']:
   sym=S.Symbol(case['symbol'],real=True)
   def encode(t):return [str(v) for v in S.Poly(S.sympify(t,locals={str(sym):sym}),sym).all_coeffs()]
   case['encoded']=[[encode(v) for v in row] for row in case['A']]
   if case.get('b'):case['encodedB']=[[encode(v) for v in row] for row in case['b']]
 # Limit original scan dialog to the relevant supplied page(s).
 if d['seccion']=='3.1' and d['id'].isdigit():
  n=int(d['id']);ids= ['050025'] if n in [1,3,4,5] else ['050115'] if n in [6,7,8] else ['050157','050232'] if n==9 else ['050232'] if n<=15 else ['050313'] if n==16 else ['050411','050442'] if n==21 else ['050411'] if n<=20 else ['050442']
  if n!=2:d['sourceImages']=['enunciados/'+v+'.webp' for v in ids]
 if d['seccion']=='3.2' and d['id'].isdigit():d['sourceImages']=['enunciados/'+v+'.webp' for v in (['050949'] if int(d['id'])<=2 else ['051106'] if int(d['id'])>=15 else ['051022','051106'] if int(d['id'])==14 else ['051022'])]
 if d['seccion']=='3.3' and d['id'].isdigit():d['sourceImages']=['enunciados/'+v+'.webp' for v in (['052003'] if int(d['id'])>=17 else ['051940'])]
 if d['kind']=='MATLAB':d['sourceImages']=['enunciados/'+('050614' if d['seccion']=='3.1' else '051421')+'.webp']
E.sort(key=lambda d:(d['seccion'],{'Didácticos':0,'Teóricos':1,'MATLAB':2}[d['kind']],int(re.sub(r'\D','',d['id']))))
assert len(E)==108,len(E)
assert len([d for d in E if d['kind']=='MATLAB'])==8
assert len([d for d in E if d['kind']=='Teóricos'])==40
assert not any(d['kind']=='MATLAB' and d['seccion']=='3.3' for d in E)
(P/'datos.js').write_text('window.KOLMAN_THEORY='+json.dumps(THEORY,ensure_ascii=False)+';\nwindow.ALGEBRA_DATA='+json.dumps(E,ensure_ascii=False)+';')
(P/'fuentes/contenido.json').write_text(json.dumps(dict(exercises=E,theory=THEORY),ensure_ascii=False,indent=2))
print('Generados',len(E),'ejercicios: 60 didácticos, 40 teóricos, 8 MATLAB')
