from pathlib import Path
import json, itertools, re, html, zipfile, shutil
import sympy as S
P=Path(__file__).resolve().parent.parent
D=json.loads((P/'fuentes/contenido_base.json').read_text()); E=D['exercises']
M=S.Matrix
def fmt(x): return str(S.factor(x))
def rows(A):return [[fmt(x) for x in row] for row in M(A).tolist()]
def st(t,b='',A=None):return dict(titulo=t,texto=b,matrix=rows(A) if A is not None else None,html='',inciso=None)
def calc2(B):
 if B.rows==0:return 'Por convenio, el determinante de la matriz vacía es 1.'
 if B.rows==1:return f'Una matriz de orden 1 tiene una sola entrada: su determinante es {B[0,0]}.'
 if B.rows==2:
  a,b,c,d=list(B);return f'En orden 2 se multiplica la diagonal principal y se resta el producto de la secundaria: ({a})·({d}) − ({b})·({c}) = ({S.expand(a*d)}) − ({S.expand(b*c)}) = {S.expand(B.det())}.'
 return ''
def detdetail(A,method='elimination',field=0,label='A'):
 A=M(A);n=A.rows;out=[st('Reconocer los datos y el objetivo',f'{label} tiene {n} filas y {n} columnas: es cuadrada de orden {n}. El determinante es un número asociado a esta matriz, no una nueva matriz. Conservaremos las fracciones exactas para evitar redondeos.',A)]
 if method=='permutation':
  out+=[st('Cómo se construye la definición',f'En cada producto debemos elegir exactamente una entrada de cada fila y de cada columna. Una permutación p indica las columnas elegidas, en orden de filas. Hay {n}! = {S.factorial(n)} elecciones. Cada producto lleva el signo (−1)^N, donde N es el número de inversiones. Después se suman todos los productos con su signo.')]
  total=0
  for p in itertools.permutations(range(n)):
   pairs=[(i+1,j+1) for i in range(n) for j in range(i+1,n) if p[i]>p[j]];v=S.prod(A[i,p[i]] for i in range(n));sg=(-1)**len(pairs);term=sg*v;old=total;total+=term
   picks='; '.join(f'fila {i+1}, columna {p[i]+1}: a[{i+1},{p[i]+1}]={A[i,p[i]]}' for i in range(n))
   out.append(st('Elegir columnas '+''.join(str(x+1) for x in p),picks+'. Cada fila aporta un factor y ninguna columna se repite.'))
   out.append(st('Determinar signo y contribución','Las parejas de posiciones invertidas son '+(str(pairs) if pairs else 'ninguna')+f'. Por eso N={len(pairs)} es '+('par' if len(pairs)%2==0 else 'impar')+f' y (−1)^N={sg}. El producto sin signo es '+' · '.join(f'({A[i,p[i]]})' for i in range(n))+f'={v}. '+('Contiene al menos un factor cero: todo el producto vale cero. ' if v==0 else '')+f'Con signo: ({sg})·({v})={term}. La suma cambia de {old} a ({old})+({term})={total}.'))
  out.append(st('Reunir todas las elecciones',f'Se incluyeron las {S.factorial(n)} permutaciones una sola vez. La suma completa es {total}; ésta es det({label}) antes de reducir módulo 2, si corresponde.'))
 elif method=='cofactor':
  out.append(st('Por qué usar cofactores','Desarrollaremos por la primera fila. Para la entrada a[1,j], se borra su fila y su columna: queda un menor. Multiplicamos su determinante por (−1)^(1+j) para obtener el cofactor C[1,j]; finalmente multiplicamos por a[1,j]. El determinante es la suma de esas contribuciones.'))
  def expand(B,path):
   if B.rows<=2:out.append(st(path+': calcular el determinante pequeño',calc2(B),B));return B.det()
   terms=[]
   for j in range(B.cols):
    minor=B.minor_submatrix(0,j);sg=(-1)**j;val=B[0,j]
    out.append(st(path+f': entrada (1,{j+1})',f'La entrada elegida es {val}. Borramos fila 1 y columna {j+1}; la matriz que se muestra es el menor. Su signo es (−1)^(1+{j+1})={sg}.',minor))
    if val==0:
     out.append(st('Una entrada cero elimina la contribución','El término tiene un factor cero y por eso vale cero, cualquiera que sea el menor. Omitimos calcular ese determinante; no estamos afirmando que el menor tenga determinante cero.'));term=0
    else:
     d=expand(minor,path+f'/C1{j+1}');co=sg*d;term=val*co
     out.append(st('Del menor al término del desarrollo',f'El determinante del menor es {d}. Cofactor: ({sg})·({d})={co}. Contribución de la entrada: ({val})·({co})={term}. El signo del cofactor y el signo de la entrada son factores distintos.'))
    terms.append(term)
   result=S.expand(sum(terms));out.append(st(path+': sumar las contribuciones',' + '.join(f'({x})' for x in terms)+f' = {result}. Así recuperamos el determinante de esta matriz de orden {B.rows}.'));return result
  expand(A,label)
 else:
  out.append(st('Plan de eliminación','Convertiremos la matriz en triangular superior, con ceros debajo de la diagonal. Sumar a una fila un múltiplo de otra conserva el determinante: por multilinealidad, el término añadido tendría dos filas proporcionales y vale cero. Intercambiar filas cambia el signo. No dividiremos una fila completa para normalizarla.'))
  U=A.copy();sign=1
  for k in range(n):
   pivot=next((i for i in range(k,n) if U[i,k]!=0),None)
   if pivot is None:
    out.append(st(f'Columna {k+1}: no existe pivote disponible',f'Todas las entradas de esta columna desde la fila {k+1} hacia abajo son cero. No se puede dividir entre cero. Continuamos con las columnas siguientes; la entrada diagonal de esta columna es cero y anulará el producto diagonal.',U));continue
   if pivot!=k:
    U.row_swap(k,pivot);sign*=-1;out.append(st(f'Intercambiar filas {k+1} y {pivot+1}',f'Necesitamos un pivote distinto de cero. El intercambio aporta un factor −1; el factor acumulado de los intercambios es ahora {sign}. Al terminar multiplicaremos la diagonal por este factor para recuperar el determinante original.',U))
   out.append(st(f'Pivote de la columna {k+1}',f'Usamos la entrada {U[k,k]} de la fila {k+1}. Para anular una entrada inferior v elegimos m=v/({U[k,k]}), porque v−m·({U[k,k]})=0. Las filas ya procesadas se conservan.'))
   for i in range(k+1,n):
    if U[i,k]==0:out.append(st(f'Fila {i+1}: cero ya conseguido',f'La entrada ({i+1},{k+1}) ya es cero. No es necesario operar esta fila en esta columna.'));continue
    m=S.cancel(U[i,k]/U[k,k]);old=list(U.row(i));pr=list(U.row(k));out.append(st(f'Preparar F{i+1} ← F{i+1} − ({m})F{k+1}',f'El multiplicador se obtiene dividiendo la entrada que queremos anular por el pivote: ({U[i,k]})/({U[k,k]})={m}. Aplicaremos la misma operación a TODAS las entradas de la fila; cambiar sólo la primera alteraría el problema.'))
    for j in range(n):
     prod=S.cancel(m*pr[j]);new=S.cancel(old[j]-prod);out.append(st(f'Calcular la entrada de columna {j+1}',f'Entrada anterior: {old[j]}. Entrada de la fila pivote: {pr[j]}. Primero multiplicamos: ({m})·({pr[j]})={prod}. Después restamos: ({old[j]})−({prod})={new}. Esta es la nueva entrada ({i+1},{j+1}).'))
    U.row_op(i,lambda v,j:S.cancel(v-m*pr[j]));out.append(st('Leer la matriz después de la operación',f'Se sustituyó sólo la fila {i+1}. Las demás filas quedan iguales. Sumar un múltiplo de otra fila conserva el determinante; el factor acumulado de signo sigue siendo {sign}.',U))
  diagonal=[U[i,i] for i in range(n)];prod=S.prod(diagonal)
  out.append(st('Reconocer la forma triangular',f'Todas las entradas bajo la diagonal son cero. En la definición por permutaciones, cualquier término diferente del diagonal contiene un cero. Por ello det(U)='+' · '.join(f'({v})' for v in diagonal)+f'={prod}.',U))
  out.append(st('Recuperar el determinante original',f'Sólo registramos intercambios y sumas de múltiplos. Así det({label})=({sign})·det(U)=({sign})·({prod})={A.det()}. No hace falta corregir escalas porque no multiplicamos filas completas por escalares.'))
 value=A.det()
 if field==2:
  out.append(st('Interpretar la aritmética binaria',f'En el campo B sólo hay 0 y 1; 1+1=0 y −1=1. La reducción módulo 2 conserva sumas y productos, así podemos reducir el determinante entero {value} al final. Su resto entre 2 es {int(value)%2}. Un entero impar, incluso negativo, corresponde a 1; un entero par corresponde a 0.'));value=int(value)%2
 out.append(st('Resultado y comprobación',f'det({label})={value}. '+('Sobre los reales, esto implica que la matriz es '+('invertible: su determinante no es cero.' if value!=0 else 'singular: su determinante es cero.') if field!=2 else 'Este resultado se interpreta en B, no como un determinante real con signo.')))
 return out

INTRO={
 'permutation':('Permutaciones desde cero','Una permutación es una lista que usa los números de 1 a n exactamente una vez. Las posiciones se leen de izquierda a derecha. Una inversión ocurre cuando una posición anterior contiene un número mayor que una posición posterior. Contamos parejas de posiciones, no sólo vecinos.'),
 'determinant':('Matrices y determinantes desde cero','Una matriz es una tabla de números. Fila significa horizontal; columna significa vertical. a[i,j] es la entrada en la fila i y columna j. Para una matriz cuadrada, det(A) es un escalar. En orden 2, det([[a,b],[c,d]])=ad−bc. En órdenes mayores debemos justificar qué método utilizamos.'),
 'cofactor':('Menores y cofactores desde cero','El menor de la posición (i,j) se obtiene al borrar la fila i y la columna j. Aquí llamamos M[i,j] a esa matriz y det(M[i,j]) a su determinante. El cofactor es el número C[i,j]=(−1)^(i+j)det(M[i,j]). El patrón de signos comienza con + y alterna por filas y columnas.'),
 'adjugate':('Adjunta e inversa desde cero','Primero calculamos la matriz C de cofactores. Después la transponemos: adj(A)=Cᵀ, es decir, la entrada (i,j) pasa a (j,i). Sólo cuando det(A)≠0 podemos dividir y obtener A⁻¹=adj(A)/det(A). La identidad I tiene unos en la diagonal y ceros fuera de ella.'),
 'parameter':('Parámetros desde cero','Un parámetro representa un número que todavía no fijamos. Calcularemos el determinante como una expresión algebraica. Los valores que hacen cero esa expresión producen matrices singulares; los demás producen matrices invertibles. Comprobar un valor aislado no determina todos los valores posibles.'),
 'parameterCramer':('Sistemas con parámetro desde cero','La ecuación matricial Ax=b reúne varias ecuaciones lineales. Las columnas de A corresponden a las incógnitas y b contiene los términos independientes. Un parámetro puede cambiar A o b. Primero determinamos si det(A) es distinto de cero; después despejamos las incógnitas y aplicamos la condición adicional.'),
 'cramer':('Regla de Cramer desde cero','Ax=b significa que cada fila de A multiplicada por el vector x debe producir la entrada correspondiente de b. Cuando det(A)≠0, la solución es única. Para hallar x[j], reemplazamos sólo la columna j de A por b y dividimos det(A_j) entre det(A).'),
 'lesson':('Herramientas que usaremos','La matriz A es cuadrada de orden n. Su determinante det(A) es un número. Una matriz es singular cuando no tiene inversa, equivalentemente cuando su determinante es cero. Aᵀ intercambia filas y columnas; A⁻¹ es la matriz que multiplicada por A da I. Estas operaciones tienen significados diferentes.')}

def cofactors(A,positions=None):
 A=M(A);positions=positions or list(itertools.product(range(A.rows),repeat=2));out=[]
 for i,j in positions:
  B=A.minor_submatrix(i,j);sg=(-1)**(i+j)
  out.append(st(f'Construir el menor de ({i+1},{j+1})',f'Partimos de A y borramos TODA la fila {i+1} y TODA la columna {j+1}. Conservamos el orden de las filas y columnas restantes; queda una matriz de orden {A.rows-1}.',B))
  if B.rows<=2:out.append(st('Calcular el determinante del menor',calc2(B)))
  else:out+=detdetail(B,'elimination',label=f'M{i+1}{j+1}')
  out.append(st(f'Aplicar el signo del cofactor C{i+1}{j+1}',f'La suma de índices es {i+1}+{j+1}={i+j+2}; es '+('par' if sg==1 else 'impar')+f', así (−1)^({i+j+2})={sg}. Entonces C{i+1}{j+1}=({sg})·({B.det()})={sg*B.det()}. Guardamos este número en la misma posición de la matriz de cofactores.'))
 return out

def parameter_steps(e):
 out=[]
 for c in e['lab']['cases']:
  A=M(c['A']);x=next(iter(A.free_symbols),S.Symbol(c['symbol']));q=S.expand(A.det());fac=S.factor(q)
  out.append(st('Inciso '+c['label']+': conservar el parámetro',f'Trabajaremos con {c["symbol"]} como símbolo. No dividiremos entre expresiones del parámetro que podrían anularse; así no perdemos soluciones.',A))
  for j in range(A.cols):
   B=A.minor_submatrix(0,j);sg=(-1)**j
   out.append(st(f'Desarrollar por la entrada (1,{j+1})',f'Entrada: {A[0,j]}. Signo de cofactor: {sg}. '+calc2(B)+f' La contribución es ({A[0,j]})·({sg})·({S.expand(B.det())})={S.expand(A[0,j]*sg*B.det())}.',B))
  out.append(st('Sumar y simplificar el polinomio',f'Reunimos las contribuciones de la primera fila, distribuimos los productos y agrupamos las mismas potencias. Obtenemos det(A)={q}. Su forma factorizada es {fac}. Al multiplicar los factores se recupera el polinomio anterior.'))
  # Include a constructive factorisation, with exact division rather than unexplained roots.
  coeff, factors=S.factor_list(q,x)
  for f,power in factors:
   if S.degree(f,x)==1:
    root=S.solve(f,x)[0];out.append(st('Resolver el factor '+str(f),f'El factor {f} aparece con multiplicidad {power}. Resolver {f}=0 da {x}={root}. La sustitución exacta en el determinante produce {S.simplify(q.subs(x,root))}. '+('Una potencia de un factor se anula donde se anula el factor; no genera nuevas raíces.' if power>1 else '')))
   else:out.append(st('Resolver el factor restante',f'El factor {f} se resuelve como ecuación algebraica: {S.solve(f,x)}. Sólo se conservan raíces en el dominio pedido.'))
  roots=S.solve(q,x)
  if e['clave'] in ['3.1-11','3.1-12']:
   out.append(st('Responder lo solicitado',f'El ejercicio pide evaluar el determinante, de modo que la respuesta es el polinomio {fac}. Sus ceros {roots} se muestran como información adicional, no como sustituto del polinomio.'))
  else:out.append(st('Traducir la condición del enunciado',f'Los ceros son {roots}. '+('Buscamos determinante NO nulo, por eso debemos excluir esos valores; se admiten todos los otros valores reales.' if c.get('condition')=='nonzero' else 'Si se pide determinante cero o singularidad, se incluyen exactamente esos valores. Un producto de números reales es cero si y sólo si al menos uno de sus factores es cero.')))
 return out

PROOF_NOTES={
 '3.1-T1':[('Por qué sólo cambia una pareja al intercambiar vecinos','Sean x e y los valores en posiciones vecinas. Cualquier tercer valor está antes de ambos o después de ambos. Su número total de inversiones con x e y no cambia, porque siguen siendo los mismos valores del mismo lado. La pareja (x,y) invierte su orden y cambia exactamente una contribución. Por ello la variación es +1 o −1.'),('Contar el intercambio distante','Sea d=s−r≥1 la distancia entre posiciones. Mover el primer valor hasta la segunda posición requiere d intercambios vecinos; devolver el otro hasta la primera requiere d−1. El total 2d−1 es impar. Sumar un número impar de cambios impares da una diferencia impar, aunque algunos aumenten y otros disminuyan el conteo.')],
 '3.1-T2':[('Escribir el argumento inductivo completo','Suponga que σ(k)=k para todo k<i. En un término que pudiera ser no nulo se exige σ(i)≤i. Las columnas 1,…,i−1 ya se usaron, y una permutación no repite columnas; sólo queda σ(i)=i. La base i=1 obliga a σ(1)=1. Así la identidad es la única permutación que puede aportar un término no nulo.')],
 '3.1-T3':[('Ver los n factores sin omitirlos','Para cada σ, el producto de entradas de cA es (c·a[1,σ(1)])···(c·a[n,σ(n)])=cⁿ·a[1,σ(1)]···a[n,σ(n)]. El factor cⁿ es el mismo para todas las permutaciones y sale de la suma. No se divide entre c, de modo que también se cubre c=0.')],
 '3.1-T7':[('Justificar que la asignación es biyectiva','Defina σ(i) como la columna de la única entrada no nula de la fila i. Si dos filas usaran la misma columna, esa columna tendría dos entradas no nulas, contradiciendo la hipótesis. Así σ es inyectiva sobre un conjunto finito de n elementos y por tanto biyectiva. Para τ≠σ existe una fila donde las columnas elegidas difieren; en esa fila el factor de τ es cero.')],
 '3.1-T9':[('Resolver la ecuación escalar sin saltos','De d²=1 pasamos a d²−1=0. Factorizamos: (d−1)(d+1)=0. Como trabajamos sobre los reales, d−1=0 o d+1=0. Por eso d=1 o d=−1. La notación ±1 reúne esas dos posibilidades; no significa que ambas deban ocurrir para una matriz fija.')],
 '3.1-T12':[('Desarrollar las diferencias de cuadrados','Aquí V tiene filas (a²,a,1), (b²,b,1), (c²,c,1). Después de restar la primera fila quedan (b²−a²,b−a,0) y (c²−a²,c−a,0). Usamos b²−a²=(b−a)(b+a) y c²−a²=(c−a)(c+a). Extraer factores por multilinealidad es válido incluso si valen cero. El cofactor (1,3) tiene signo positivo y su determinante es (a+b)−(a+c)=b−c. De ahí el signo de la respuesta.')],
 '3.1-T19':[('Por qué la segunda columna tiene dos opciones','En B² existen los vectores (0,0), (1,0), (0,1), (1,1). Elegida una primera columna no nula v, sus únicos múltiplos en B son 0 y v. La segunda columna debe evitar esos dos, quedando dos alternativas. Así las dos columnas son independientes exactamente en 3·2=6 casos; los otros diez son singulares.')],
 '3.2-T1':[('Cerrar la inducción para ambos tipos','La hipótesis inductiva afirma la fórmula para TODA matriz triangular de orden n−1. Borrar fila 1 y columna 1 de una triangular de orden n conserva su tipo. En una superior se expande por la primera columna; en una inferior, por la primera fila. En ambos casos sólo sobrevive a[1,1]·det(M[1,1]), con signo +1. El menor aporta el producto de las n−1 entradas diagonales restantes. La base de orden 1 y este paso prueban la fórmula para todo n≥1.')],
 '3.2-T3':[('Seguir una entrada de la adjunta','La entrada (i,j) de adj(A) es C[j,i]. Como C[j,i]=C[i,j], coincide con la entrada (j,i) de adj(A). Ésta es precisamente la definición de matriz simétrica. El argumento trabaja con índices arbitrarios y no necesita que A tenga inversa.')],
 '3.2-T4':[('Escribir la recurrencia de sustitución','Fije una columna j. Para i>j, la fila i de Ax=e[j] dice a[i,i]x[i]+Σ(k=i+1,…,n)a[i,k]x[k]=0. En i=n, a[n,n]≠0 obliga x[n]=0 si n>j. Si las componentes de índice mayor que i ya son cero, la suma desaparece y a[i,i]≠0 obliga x[i]=0. Por inducción descendente, todas las componentes con i>j son cero. Como j era arbitrario, la inversa es triangular superior.')],
 '3.2-T5':[('Verificar necesidad y suficiencia por separado','Si A tiene inversa, 1=det(AA⁻¹)=det(A)det(A⁻¹), así ad−bc≠0. Recíprocamente, si Δ=ad−bc≠0, defina B=(1/Δ)[[d,−b],[−c,a]]. Al multiplicar AB y BA, las diagonales resultan Δ/Δ=1 y las entradas externas son 0/Δ=0. Luego B es una inversa de A. Esto prueba ambos sentidos de la equivalencia, sin asumir la conclusión.')],
 '3.2-T6':[('Un cofactor desarrollado por completo','Para la primera posición se elimina la primera fila y la primera columna: queda [[b,b²],[c,c²]]. Su determinante es bc²−b²c=bc(c−b). El signo de (1,1) es +1. El mismo procedimiento se aplica a las otras ocho posiciones antes de transponer.'),('Comprobar la inversa propuesta','Si Δ=(b−a)(c−a)(c−b)≠0, la matriz propuesta B=adj(A)/Δ cumple AB=(A·adj(A))/Δ=(ΔI)/Δ=I y BA=I. Si dos parámetros coinciden, A tiene dos filas iguales y Δ=0, así no existe inversa. No dividimos entre cero.')],
 '3.2-T7':[('Por qué la contradicción es suficiente','Suponga, para obtener una contradicción, que adj(A) sí fuera invertible. De A·adj(A)=O se sigue A=O al multiplicar por su inversa a la derecha. Cuando n≥2, cada menor de O tiene orden n−1≥1 y es una matriz cero: su determinante es cero. Así adj(A)=O, que no es invertible. Esto contradice la suposición y prueba la afirmación. En orden 1 el menor es vacío y vale 1, por eso se necesita la excepción.')],
 '3.2-T9':[('Explicar el criterio del núcleo','Si det(K)≠0 existe K⁻¹; multiplicar Kx=0 por ella da x=0, así no hay solución no trivial. Si det(K)=0, las columnas son linealmente dependientes y existen coeficientes no todos cero cuya combinación es cero; esos coeficientes forman una solución no trivial. La ecuación resultante es λ²−(a+d)λ+ad−bc=0. Sobre los reales sólo se admiten raíces reales; si (a+d)²−4(ad−bc)<0 no hay ningún λ real que cumpla la condición.')],
 '3.2-T12':[('Verificar el candidato a inversa','Sea d=det(A)≠0 y B=A/d. Entonces adj(A)B=(adj(A)A)/d=(dI)/d=I; también B adj(A)=I. Por tanto B es la inversa de la adjunta. Para A⁻¹ usamos det(A⁻¹)=1/d y (A⁻¹)⁻¹=A, obteniendo adj(A⁻¹)=A/d. La misma matriz queda identificada de las dos maneras.')],
 '3.3-T1':[('Justificar la fila cero y las columnas','En Leibniz, cada producto usa una entrada de cada fila; si una fila es cero, cada producto tiene un factor cero y toda la suma vale cero. Si las columnas son proporcionales, transponga A: esas columnas pasan a ser filas proporcionales. Como det(Aᵀ)=det(A), el resultado de filas se aplica también a columnas.')],
 '3.3-T3':[('Comprobar cada componente del producto','Para cada i, (Qu)[i]=Σ(j=1,…,n)1·1=n. La entrada i de nu también es n. Entonces Qu=nu y (Q−nI)u=0. El vector u no es cero cuando n≥1. Si Q−nI fuera invertible, multiplicar por la inversa obligaría u=0, contradicción. Por ello es singular y su determinante es cero.')],
 '3.3-T7':[('Explicar el signo y factorizar sin supuestos extra','Una permutación admisible preserva los dos grupos de índices. Un índice del primer grupo siempre queda antes de uno del segundo y también su imagen es menor, de modo que no hay inversiones entre bloques. Por ello N(π)=N(σ)+N(τ) y sgn(π)=sgn(σ)sgn(τ). El término se separa en el producto de un término de A y uno de B. La suma finita sobre S[r]×S[s] se distribuye como (Σσ término de A)(Στ término de B). Es exactamente det(A)det(B). No se usó una inversa.')],
 '3.3-T8':[('Por qué el bloque C nunca contribuye','Las primeras r filas tienen ceros en las últimas s columnas. En un término no nulo deben elegir r columnas distintas del primer bloque; por tener exactamente r, las consumen todas. Las últimas s filas ya no pueden elegir ninguna de esas columnas, así nunca seleccionan entradas de C. El resto de la prueba y la descomposición del signo coinciden con el caso diagonal por bloques, incluso si A o B son singulares.')],
 '3.3-T9':[('Por qué cada numerador es entero','Al reemplazar una columna por b no se introducen números no enteros. La fórmula de Leibniz sólo suma productos de entradas y signos ±1; los enteros son cerrados bajo esas operaciones. Cada det(A[j]) es entero. Como el denominador de Cramer es 1 o −1, cada coordenada es un entero o su opuesto, ambos enteros.')]
}

RULES=[
 ('det(Aᵀ)=det(A)','Transponer significa cambiar las filas por columnas; el determinante permanece igual.'),
 ('det(AB)=det(A)det(B)','La multiplicatividad convierte un producto de matrices cuadradas del mismo orden en un producto de escalares.'),
 ('det(A⁻¹)=1/det(A)','Esta regla exige det(A)≠0. Se obtiene tomando determinantes en AA⁻¹=I.'),
 ('det(cA)=cⁿdet(A)','El escalar c multiplica las n filas: aporta n factores iguales. Escalar una sola fila aporta sólo un factor c.'),
 ('A·adj(A)=adj(A)·A=det(A)I','El desarrollo por cofactores da det(A) en la diagonal y cero fuera de ella. Cuando det(A)≠0 podemos dividir para construir la inversa.')]

for e in E:
 typ=e['lab']['type'];original=e['pasos'];intro=INTRO[typ];new=[st(*intro)]
 if e['teorico']:
  new += [st('Hipótesis y meta',e['enunciado']+' Tomamos una matriz arbitraria que cumpla las hipótesis. Cada conclusión debe valer para todas esas matrices, no sólo para un ejemplo numérico.'),st('Notación para leer la demostración','n es un entero positivo; I es la matriz identidad y O es la matriz cero del orden correspondiente. det(A) es un escalar real. A es no singular exactamente cuando det(A)≠0. Una implicación se prueba partiendo de la hipótesis; una equivalencia exige justificar ambos sentidos.')]
  # Rules are explicitly supplied, so short proofs do not depend on unexplained references.
  if e['clave'] not in ['3.1-T1','3.1-T2','3.1-T19']:
   for title,text in RULES:
    if any(key in ' '.join(s['texto'] for s in original) for key in [title.split('=')[0]]):new.append(st('Recordar la regla: '+title,text))
  new += original
  for title,text in PROOF_NOTES.get(e['clave'],[]):new.append(st(title,text))
  new.append(st('Cierre de la demostración','Hemos obtenido la afirmación del enunciado a partir de sus hipótesis, mediante las igualdades y reglas justificadas arriba. La matriz fue arbitraria; por ello la conclusión es general. Los ejemplos numéricos que se ensayen en el laboratorio sólo ilustran este argumento.'))
 elif typ=='determinant':
  for case in e['lab']['cases']:new += [st('Inciso '+case['label'],'Resolvemos este inciso de forma independiente; los datos no se mezclan con los del inciso anterior.')]+detdetail(case['A'],case.get('method','elimination'),case.get('field',0))
  if e['clave']=='3.1-ML4':
   new[1:1]=[st('Construir las matrices antes de evaluar','(a) En 5I−A, I tiene unos en la diagonal: se resta cada entrada de A de la entrada correspondiente de 5I. (b) (3I−A)² significa multiplicar (3I−A) por sí misma, no elevar cada entrada al cuadrado. (c) A⁻¹A=I porque la A dada es invertible. Ahora calculamos el determinante de cada matriz obtenida.')]
 elif typ=='permutation':
  for c in e['lab']['cases']:
   p=c['p'];inv=[];new.append(st('Caso '+c['label'],f'Leemos {p}. El primer índice indica posición, no valor. Para no duplicar parejas compararemos sólo i<j.'))
   for i in range(len(p)):
    for j in range(i+1,len(p)):
     yes=p[i]>p[j]
     if yes:inv.append((i+1,j+1))
     new.append(st(f'Comparar las posiciones {i+1} y {j+1}',f'{i+1}<{j+1}, así la pareja debe revisarse. Sus valores son {p[i]} y {p[j]}; {p[i]} '+('>' if yes else '<')+f' {p[j]}. '+('El valor mayor aparece antes: sí es una inversión y sumamos 1.' if yes else 'El valor menor aparece antes: no es inversión y sumamos 0.')+f' Conteo acumulado: {len(inv)}.'))
   new.append(st('Paridad y signo de este caso',f'Las inversiones son {inv if inv else "ninguna"}. El total {len(inv)} es '+('par' if len(inv)%2==0 else 'impar')+f'. Por definición, signo=(−1)^{len(inv)}={(-1)**len(inv)}. Cada pareja se examinó exactamente una vez.'))
  if e['clave']=='3.1-4':new += [s for s in original if s['titulo']=='Comparar conteos']
 elif typ=='cofactor':
  for c in e['lab']['cases']:new+=cofactors(c['A'],c.get('positions'))
  new += [s for s in original if 'completa' in s['titulo'] or 'solicitados' in s['titulo']]
 elif typ=='adjugate':
  for c in e['lab']['cases']:
   A=M(c['A']);C=A.cofactor_matrix();adj=A.adjugate();d=A.det()
   new += [st('Inciso '+c['label'],'La matriz inicial es la siguiente.',A)]+cofactors(A)
   new += [st('Reunir los cofactores','Cada C[i,j] conserva su posición al formar la matriz de cofactores C.',C),st('Transponer para obtener la adjunta','La fila 1 de C pasa a ser la columna 1, la fila 2 pasa a la columna 2, y así sucesivamente. Por ejemplo, la entrada (1,2) de la adjunta es la entrada (2,1) de C. Adjunta y matriz de cofactores no son en general iguales.',adj)]
   new += detdetail(A,'elimination')
   if c.get('inverse'):
    if d==0:new.append(st('Concluir que la inversa no existe','La fórmula de la inversa exigiría dividir por det(A)=0. Esa división no está definida. La matriz es singular y no tiene inversa.'))
    else:
     inv=A.inv();new.append(st('Dividir la adjunta por el determinante',f'det(A)={d}≠0, así cada entrada de adj(A) se divide entre {d}. El resultado es A⁻¹.',inv))
     for i,j in itertools.product(range(A.rows),repeat=2):
      terms=[A[i,k]*inv[k,j] for k in range(A.rows)];new.append(st(f'Comprobar entrada ({i+1},{j+1}) de A·A⁻¹','Multiplicamos la fila '+str(i+1)+' de A por la columna '+str(j+1)+' de la inversa: '+' + '.join(f'({A[i,k]})·({inv[k,j]})' for k in range(A.rows))+f' = {sum(terms)}. '+('Debe ser 1 porque está en la diagonal.' if i==j else 'Debe ser 0 porque está fuera de la diagonal.')))
     new.append(st('Comprobar también el otro orden','El producto A⁻¹·A se calcula con la misma regla fila por columna y también es I. Se verificaron ambos órdenes con aritmética exacta.',inv*A))
   else:new += [st('Comprobar A·adj(A)',f'El producto fila por columna debe ser det(A)I={d}I. La diagonal contiene {d} y todas las entradas externas son cero.',A*adj),st('Comprobar adj(A)·A','En el otro orden obtenemos la misma matriz; esto verifica la identidad completa.',adj*A)]
 elif typ=='parameter':
  new+=parameter_steps(e)
  if e['clave'] in ['3.3-16','3.1-ML5']:new+=original[-3:]
 elif typ in ['cramer','parameterCramer']:
  c=e['lab']['cases'][0];A=M(c['A']);b=M(c['b']);delta=A.det();new += [st('Identificar la matriz y los términos independientes','Cada columna de A corresponde, en orden, a x, y y z.',A),st('Vector b','Copiamos los términos independientes conservando el orden de las ecuaciones.',b)]+detdetail(A,'elimination')
  new.append(st('Verificar la condición de Cramer',f'El denominador común es Δ=det(A)={delta}≠0, así existe una única solución. Esta comprobación debe hacerse antes de dividir.'))
  for j in range(A.cols):
   Aj=A.copy();Aj[:,j]=b;num=S.expand(Aj.det());new += [st('Construir A'+str(j+1),f'Reemplazamos sólo la columna {j+1} por b. Las otras columnas se conservan.',Aj)]
   if not Aj.free_symbols:new+=detdetail(Aj,'elimination',label='A'+str(j+1))
   else:
    for k in range(Aj.cols):
     B=Aj.minor_submatrix(0,k);new.append(st('Contribución al numerador',f'Por la fila 1: ({Aj[0,k]})·({(-1)**k})·({S.expand(B.det())}) = {S.expand(Aj[0,k]*(-1)**k*B.det())}.'))
   new.append(st('Obtener '+['x','y','z'][j],f'El numerador es {num}. Regla de Cramer: '+['x','y','z'][j]+f'=det(A{j+1})/Δ=({num})/({delta})={S.factor(num/delta)}.'))
  X=A.inv()*b
  for i in range(A.rows):new.append(st('Comprobar la ecuación '+str(i+1),'Sustituimos las coordenadas obtenidas: '+' + '.join(f'({A[i,j]})·({fmt(X[j])})' for j in range(A.cols))+f' = {S.simplify((A*X)[i])}, que coincide con b[{i+1}]={b[i]}.'))
  if typ=='parameterCramer':
   x=next(iter(b.free_symbols));expr=S.factor(X[1]-1);value=S.solve(expr,x)[0]
   new += [st('Imponer la condición y=1',f'La segunda coordenada es y={fmt(X[1])}. Pedimos y−1=0: {expr}=0. Como el denominador constante no es cero, igualamos el numerador a cero y despejamos: {x}={value}.'),st('Sustituir el parámetro final',f'Para {x}={value}, el vector solución es {list(X.subs(x,value))}. Su segunda componente es 1 y al sustituirlo en las tres ecuaciones se recuperan sus términos independientes.',X.subs(x,value))]
 else:
  new += [st('Plan para este ejercicio',e['enunciado']+' Primero identificamos la propiedad aplicable; después sustituimos los determinantes conocidos. No tratamos el determinante como si fuera una operación que distribuye sobre cualquier suma.')]
  for s in original:
   new.append(s)
   text=s['texto']
   if 'Intercambiar' in text or 'Intercambie' in text:new.append(st('Por qué cambia el signo','La alternancia del determinante significa que un intercambio de dos filas o de dos columnas multiplica por −1. Dos intercambios o dos cambios de signo aportan (−1)·(−1)=1. Las entradas pueden cambiar de lugar sin cambiar su valor.'))
   elif 'conserva' in text:new.append(st('Justificar que el determinante se conserva','La multilinealidad separa la fila modificada en dos términos. El primero es el determinante original. El segundo contiene la fila añadida y otra fila proporcional a ella; ese determinante vale cero. Por eso sumar múltiplos de otras filas o columnas no altera el valor.'))
   elif '⁻¹' in text:new.append(st('Justificar el uso de la inversa','Primero comprobamos que el determinante del factor que se invierte es no nulo. De AA⁻¹=I se obtiene det(A)det(A⁻¹)=1; al dividir, det(A⁻¹)=1/det(A). Los paréntesis indican a qué matriz se aplica la inversión.'))
   elif 'det(' in text and ('²' in text or '⁴' in text):new.append(st('Distinguir potencia y escala','A² significa A·A, así det(A²)=det(A)² por multiplicatividad; una potencia entera se trata repitiendo el producto. En cambio, cA multiplica cada una de las n filas por c, por lo que det(cA)=cⁿdet(A).'))
  if e['clave']=='3.2-7':new[1:1]=cofactors(M([[-2,3,0],[1,4,2],[3,-1,5]]),[(2,0),(2,1),(2,2)]) if False else []
 e['pasos']=new
 # Keep mathematical statements available inside proof laboratories too.
 for s in new:
  if s.get('matrix'):
   s['html']='<figure class="plain-matrix"><div class="plain-brackets"><table>'+''.join('<tr>'+''.join('<td>'+html.escape(v)+'</td>' for v in r)+'</tr>' for r in s['matrix'])+'</table></div></figure>'
 if typ=='lesson':e['lab']['cases']=[dict(label='Demostración formal' if e['teorico'] else 'Solución detallada',steps=[dict(title=s['titulo'],text=s['texto'],A=s['matrix']) for s in new])]

# MATLAB: each downloadable exercise is self-contained, with local helper functions.
helpers='\n\n'+(P/'matlab/triangular_det.m').read_text()+'\n\n'+(P/'matlab/cofactor_kolman.m').read_text()
guide='''% COMO USAR ESTE ARCHIVO
% 1. Guarde el archivo con el nombre indicado y abrala carpeta en MATLAB.
% 2. Pulse Run. La ventana de comandos muestra calculos y comprobaciones.
% 3. Las funciones auxiliares estan al final de este mismo archivo.
% No necesita Symbolic Math Toolbox. Se usa aritmetica de doble precision.
% Para el desarrollo racional exacto consulte el PDF del ejercicio.
clear; clc; close all;
format long g;
'''
for e in E:
 if not e.get('codigo_matlab'):continue
 body=e['codigo_matlab']
 # Improve symbolic-parameter task with a closed exhaustive integer search, not arbitrary 1:10.
 if e['clave']=='3.1-ML5':body='''A=[5 2;-1 2];
% Gershgorin: los valores propios reales estan entre 1 y 7.
% Fila 1: centro 5, radio 2 -> [3,7]. Fila 2: centro 2, radio 1 -> [1,3].
% Todo entero positivo que anula det(tI-A) debe estar en 1:7.
tval=1:7; dval=zeros(size(tval)); soluciones=[];
for k=1:numel(tval)
 t=tval(k); B=t*eye(2)-A; dval(k)=det(B);
 fprintf('t=%d, det(tI-A)=%.12g\\n',t,dval(k));
 if abs(dval(k))<1e-10, soluciones(end+1)=t; end
end
disp('Enteros positivos buscados:'); disp(soluciones);
assert(isequal(soluciones,[3 4]),'El resultado no coincide con 3 y 4.');
figure('Name','Determinante frente al parametro');
plot(tval,dval,'o-','LineWidth',1.8); grid on; hold on;
plot(soluciones,zeros(size(soluciones)),'ro','MarkerFaceColor','r');
xlabel('t'); ylabel('det(tI-A)'); title('Ceros del determinante');
'''
 e['codigo_matlab']='% KOLMAN '+e['clave']+' - DESARROLLO DIDACTICO\n'+guide+body+helpers
 (P/'matlab'/e['archivo_matlab']).write_text(e['codigo_matlab'])
 before=[st('Ejecutar el script descargable','Guarda el archivo '+e['archivo_matlab']+' en una carpeta, abre esa carpeta como Current Folder en MATLAB y pulsa Run. Se incluyen las funciones auxiliares al final del propio script. No necesitas un paquete simbólico para estos cálculos.'),st('Entender la sintaxis de entrada','Los corchetes [ ] construyen matrices. Los espacios separan columnas y el punto y coma separa filas. A(i,j) accede a la fila i y columna j; A(i,:) representa una fila completa. Un punto y coma al final de una instrucción evita imprimir automáticamente su resultado.'),st('Leer el cálculo que realiza el programa','det(A) evalúa el determinante numéricamente. eye(n) crea la identidad. size(A) informa las dimensiones. Un bucle for repite una operación para los índices indicados. La función triangular_det registra intercambios y sumas de múltiplos; cofactor_kolman elimina una fila y una columna y aplica el signo alternado.')]
 e['pasos']=before+e['pasos']+[st('Interpretar la salida y el redondeo','Compara cada valor mostrado con la respuesta exacta del ejercicio. MATLAB trabaja aquí con números de doble precisión: pueden aparecer valores muy pequeños como 10^−15 donde la cuenta exacta da cero. Una tolerancia permite comparar resultados numéricos, pero no constituye una prueba de singularidad para matrices arbitrarias.'),st('Cambiar datos con sentido','Puedes modificar las entradas de la matriz y volver a ejecutar. Si cambias las dimensiones, conserva una matriz cuadrada y adapta los índices de cofactores solicitados. Un cambio de datos produce un ejercicio distinto; la respuesta original ya no debe tomarse como su resultado.')]

(P/'datos.js').write_text('window.KOLMAN_THEORY='+json.dumps(D['theory'],ensure_ascii=False)+';\nwindow.ALGEBRA_DATA='+json.dumps(E,ensure_ascii=False)+';')
(P/'fuentes/contenido.json').write_text(json.dumps(D,ensure_ascii=False,indent=2))
with zipfile.ZipFile(P/'Codigos_MATLAB.zip','w',zipfile.ZIP_DEFLATED) as z:
 for f in (P/'matlab').glob('*.m'):z.write(f,'matlab/'+f.name)
print('Ejercicios',len(E),'Pasos',sum(len(e['pasos']) for e in E))
