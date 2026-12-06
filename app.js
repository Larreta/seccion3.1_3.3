
'use strict';
const DATA=window.ALGEBRA_DATA;
if(!Array.isArray(DATA)||!DATA.length){document.body.innerHTML='<main style="padding:40px;font:18px Arial"><h1>No se pudieron cargar los ejercicios</h1><p>Vuelve a extraer el ZIP completo y abre el archivo index.html de esta carpeta. Conserva juntos index.html, datos.js, app.js, los estilos y las carpetas del proyecto.</p></main>';throw Error('No se cargó la colección de ejercicios');}
const ASSETS={"ejercicios": {"3.1-1": {"pdfKey": "3.1-1", "nombre": "3.1-1.pdf"}, "3.1-2": {"pdfKey": "3.1-2", "nombre": "3.1-2.pdf"}, "3.1-3": {"pdfKey": "3.1-3", "nombre": "3.1-3.pdf"}, "3.1-4": {"pdfKey": "3.1-4", "nombre": "3.1-4.pdf"}, "3.1-5": {"pdfKey": "3.1-5", "nombre": "3.1-5.pdf"}, "3.1-6": {"pdfKey": "3.1-6", "nombre": "3.1-6.pdf"}, "3.1-7": {"pdfKey": "3.1-7", "nombre": "3.1-7.pdf"}, "3.1-8": {"pdfKey": "3.1-8", "nombre": "3.1-8.pdf"}, "3.1-9": {"pdfKey": "3.1-9", "nombre": "3.1-9.pdf"}, "3.1-10": {"pdfKey": "3.1-10", "nombre": "3.1-10.pdf"}, "3.1-11": {"pdfKey": "3.1-11", "nombre": "3.1-11.pdf"}, "3.1-12": {"pdfKey": "3.1-12", "nombre": "3.1-12.pdf"}, "3.1-13": {"pdfKey": "3.1-13", "nombre": "3.1-13.pdf"}, "3.1-14": {"pdfKey": "3.1-14", "nombre": "3.1-14.pdf"}, "3.1-15": {"pdfKey": "3.1-15", "nombre": "3.1-15.pdf"}, "3.1-16": {"pdfKey": "3.1-16", "nombre": "3.1-16.pdf"}, "3.1-17": {"pdfKey": "3.1-17", "nombre": "3.1-17.pdf"}, "3.1-18": {"pdfKey": "3.1-18", "nombre": "3.1-18.pdf"}, "3.1-19": {"pdfKey": "3.1-19", "nombre": "3.1-19.pdf"}, "3.1-20": {"pdfKey": "3.1-20", "nombre": "3.1-20.pdf"}, "3.1-21": {"pdfKey": "3.1-21", "nombre": "3.1-21.pdf"}, "3.1-22": {"pdfKey": "3.1-22", "nombre": "3.1-22.pdf"}, "3.1-23": {"pdfKey": "3.1-23", "nombre": "3.1-23.pdf"}, "3.1-24": {"pdfKey": "3.1-24", "nombre": "3.1-24.pdf"}, "3.1-25": {"pdfKey": "3.1-25", "nombre": "3.1-25.pdf"}, "3.1-T1": {"pdfKey": "3.1-T1", "nombre": "3.1-T1.pdf"}, "3.1-T2": {"pdfKey": "3.1-T2", "nombre": "3.1-T2.pdf"}, "3.1-T3": {"pdfKey": "3.1-T3", "nombre": "3.1-T3.pdf"}, "3.1-T4": {"pdfKey": "3.1-T4", "nombre": "3.1-T4.pdf"}, "3.1-T5": {"pdfKey": "3.1-T5", "nombre": "3.1-T5.pdf"}, "3.1-T6": {"pdfKey": "3.1-T6", "nombre": "3.1-T6.pdf"}, "3.1-T7": {"pdfKey": "3.1-T7", "nombre": "3.1-T7.pdf"}, "3.1-T8": {"pdfKey": "3.1-T8", "nombre": "3.1-T8.pdf"}, "3.1-T9": {"pdfKey": "3.1-T9", "nombre": "3.1-T9.pdf"}, "3.1-T10": {"pdfKey": "3.1-T10", "nombre": "3.1-T10.pdf"}, "3.1-T11": {"pdfKey": "3.1-T11", "nombre": "3.1-T11.pdf"}, "3.1-T12": {"pdfKey": "3.1-T12", "nombre": "3.1-T12.pdf"}, "3.1-T13": {"pdfKey": "3.1-T13", "nombre": "3.1-T13.pdf"}, "3.1-T14": {"pdfKey": "3.1-T14", "nombre": "3.1-T14.pdf"}, "3.1-T15": {"pdfKey": "3.1-T15", "nombre": "3.1-T15.pdf"}, "3.1-T16": {"pdfKey": "3.1-T16", "nombre": "3.1-T16.pdf"}, "3.1-T17": {"pdfKey": "3.1-T17", "nombre": "3.1-T17.pdf"}, "3.1-T18": {"pdfKey": "3.1-T18", "nombre": "3.1-T18.pdf"}, "3.1-T19": {"pdfKey": "3.1-T19", "nombre": "3.1-T19.pdf"}, "3.1-ML1": {"pdfKey": "3.1-ML1", "nombre": "3.1-ML1.pdf"}, "3.1-ML2": {"pdfKey": "3.1-ML2", "nombre": "3.1-ML2.pdf"}, "3.1-ML3": {"pdfKey": "3.1-ML3", "nombre": "3.1-ML3.pdf"}, "3.1-ML4": {"pdfKey": "3.1-ML4", "nombre": "3.1-ML4.pdf"}, "3.1-ML5": {"pdfKey": "3.1-ML5", "nombre": "3.1-ML5.pdf"}, "3.2-1": {"pdfKey": "3.2-1", "nombre": "3.2-1.pdf"}, "3.2-2": {"pdfKey": "3.2-2", "nombre": "3.2-2.pdf"}, "3.2-3": {"pdfKey": "3.2-3", "nombre": "3.2-3.pdf"}, "3.2-4": {"pdfKey": "3.2-4", "nombre": "3.2-4.pdf"}, "3.2-5": {"pdfKey": "3.2-5", "nombre": "3.2-5.pdf"}, "3.2-6": {"pdfKey": "3.2-6", "nombre": "3.2-6.pdf"}, "3.2-7": {"pdfKey": "3.2-7", "nombre": "3.2-7.pdf"}, "3.2-8": {"pdfKey": "3.2-8", "nombre": "3.2-8.pdf"}, "3.2-9": {"pdfKey": "3.2-9", "nombre": "3.2-9.pdf"}, "3.2-10": {"pdfKey": "3.2-10", "nombre": "3.2-10.pdf"}, "3.2-11": {"pdfKey": "3.2-11", "nombre": "3.2-11.pdf"}, "3.2-12": {"pdfKey": "3.2-12", "nombre": "3.2-12.pdf"}, "3.2-13": {"pdfKey": "3.2-13", "nombre": "3.2-13.pdf"}, "3.2-14": {"pdfKey": "3.2-14", "nombre": "3.2-14.pdf"}, "3.2-15": {"pdfKey": "3.2-15", "nombre": "3.2-15.pdf"}, "3.2-16": {"pdfKey": "3.2-16", "nombre": "3.2-16.pdf"}, "3.2-17": {"pdfKey": "3.2-17", "nombre": "3.2-17.pdf"}, "3.2-T1": {"pdfKey": "3.2-T1", "nombre": "3.2-T1.pdf"}, "3.2-T2": {"pdfKey": "3.2-T2", "nombre": "3.2-T2.pdf"}, "3.2-T3": {"pdfKey": "3.2-T3", "nombre": "3.2-T3.pdf"}, "3.2-T4": {"pdfKey": "3.2-T4", "nombre": "3.2-T4.pdf"}, "3.2-T5": {"pdfKey": "3.2-T5", "nombre": "3.2-T5.pdf"}, "3.2-T6": {"pdfKey": "3.2-T6", "nombre": "3.2-T6.pdf"}, "3.2-T7": {"pdfKey": "3.2-T7", "nombre": "3.2-T7.pdf"}, "3.2-T8": {"pdfKey": "3.2-T8", "nombre": "3.2-T8.pdf"}, "3.2-T9": {"pdfKey": "3.2-T9", "nombre": "3.2-T9.pdf"}, "3.2-T10": {"pdfKey": "3.2-T10", "nombre": "3.2-T10.pdf"}, "3.2-T11": {"pdfKey": "3.2-T11", "nombre": "3.2-T11.pdf"}, "3.2-T12": {"pdfKey": "3.2-T12", "nombre": "3.2-T12.pdf"}, "3.2-ML1": {"pdfKey": "3.2-ML1", "nombre": "3.2-ML1.pdf"}, "3.2-ML2": {"pdfKey": "3.2-ML2", "nombre": "3.2-ML2.pdf"}, "3.2-ML3": {"pdfKey": "3.2-ML3", "nombre": "3.2-ML3.pdf"}, "3.3-1": {"pdfKey": "3.3-1", "nombre": "3.3-1.pdf"}, "3.3-2": {"pdfKey": "3.3-2", "nombre": "3.3-2.pdf"}, "3.3-3": {"pdfKey": "3.3-3", "nombre": "3.3-3.pdf"}, "3.3-4": {"pdfKey": "3.3-4", "nombre": "3.3-4.pdf"}, "3.3-5": {"pdfKey": "3.3-5", "nombre": "3.3-5.pdf"}, "3.3-6": {"pdfKey": "3.3-6", "nombre": "3.3-6.pdf"}, "3.3-7": {"pdfKey": "3.3-7", "nombre": "3.3-7.pdf"}, "3.3-8": {"pdfKey": "3.3-8", "nombre": "3.3-8.pdf"}, "3.3-9": {"pdfKey": "3.3-9", "nombre": "3.3-9.pdf"}, "3.3-10": {"pdfKey": "3.3-10", "nombre": "3.3-10.pdf"}, "3.3-11": {"pdfKey": "3.3-11", "nombre": "3.3-11.pdf"}, "3.3-12": {"pdfKey": "3.3-12", "nombre": "3.3-12.pdf"}, "3.3-13": {"pdfKey": "3.3-13", "nombre": "3.3-13.pdf"}, "3.3-14": {"pdfKey": "3.3-14", "nombre": "3.3-14.pdf"}, "3.3-15": {"pdfKey": "3.3-15", "nombre": "3.3-15.pdf"}, "3.3-16": {"pdfKey": "3.3-16", "nombre": "3.3-16.pdf"}, "3.3-17": {"pdfKey": "3.3-17", "nombre": "3.3-17.pdf"}, "3.3-18": {"pdfKey": "3.3-18", "nombre": "3.3-18.pdf"}, "3.3-T1": {"pdfKey": "3.3-T1", "nombre": "3.3-T1.pdf"}, "3.3-T2": {"pdfKey": "3.3-T2", "nombre": "3.3-T2.pdf"}, "3.3-T3": {"pdfKey": "3.3-T3", "nombre": "3.3-T3.pdf"}, "3.3-T4": {"pdfKey": "3.3-T4", "nombre": "3.3-T4.pdf"}, "3.3-T5": {"pdfKey": "3.3-T5", "nombre": "3.3-T5.pdf"}, "3.3-T6": {"pdfKey": "3.3-T6", "nombre": "3.3-T6.pdf"}, "3.3-T7": {"pdfKey": "3.3-T7", "nombre": "3.3-T7.pdf"}, "3.3-T8": {"pdfKey": "3.3-T8", "nombre": "3.3-T8.pdf"}, "3.3-T9": {"pdfKey": "3.3-T9", "nombre": "3.3-T9.pdf"}}, "pdf": {"path": "pdf/Solucion_general.pdf", "nombre": "Solucion_general.pdf"}, "matlab": {"path": "Codigos_MATLAB.zip", "nombre": "Codigos_MATLAB.zip"}, "latex": {"path": "Soluciones.tex", "nombre": "Soluciones.tex"}, "guia": {"path": "LEEME.html", "nombre": "LEEME.html"}, "secciones": {"3.1": {"path": "pdf/Seccion_3.1.pdf", "nombre": "Seccion_3.1.pdf"}, "3.2": {"path": "pdf/Seccion_3.2.pdf", "nombre": "Seccion_3.2.pdf"}, "3.3": {"path": "pdf/Seccion_3.3.pdf", "nombre": "Seccion_3.3.pdf"}}};
const $=id=>document.getElementById(id);$('practical').textContent=DATA.filter(d=>d.kind==='Didácticos').length+' didácticos · '+DATA.filter(d=>d.kind==='MATLAB').length+' MATLAB';$('theoretical').textContent=DATA.filter(d=>d.teorico).length+' demostraciones teóricas';$('sections').textContent='Secciones: '+[...new Set(DATA.map(d=>d.seccion))].join(', ');let ex=0,st=0,timer=null,showAnswer=null;const urls=[];
function save(k,v){try{localStorage.setItem(k,v)}catch(e){}}function load(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}}
const allowed=['verde','azul','violeta','coral','oscuro'];let theme=load('algebra-theme','verde');if(!allowed.includes(theme))theme='verde';document.documentElement.dataset.theme=theme;$('theme').value=theme;$('theme').onchange=()=>{document.documentElement.dataset.theme=$('theme').value;save('algebra-theme',$('theme').value);render()};
/* Documentos bajo demanda: un único archivo local sirve todos los PDFs.
   Se descargan los archivos originales exactos, sin imprimir ni rasterizar. */
let pdfLoading=null;const pdfURLs=new Map();
function loadIndividualPDFs(){if(window.KOLMAN_PDFS)return Promise.resolve();if(!pdfLoading)pdfLoading=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='pdf-individuales.js';s.onload=()=>window.KOLMAN_PDFS?resolve():reject(Error('No se cargó el paquete PDF.'));s.onerror=()=>{pdfLoading=null;reject(Error('Conserva pdf-individuales.js junto al index.html.'));};document.head.append(s);});return pdfLoading;}
function bindCompactDownload(link,asset,key){if(!asset){link.hidden=true;return;}link.hidden=false;link.download=asset.nombre;if(!asset.pdfKey){link.href=asset.path;link.onclick=null;return;}link.href='#pdf-'+asset.pdfKey;link.onclick=async e=>{e.preventDefault();link.setAttribute('aria-busy','true');try{await loadIndividualPDFs();if(!pdfURLs.has(asset.pdfKey)){const bytes=Uint8Array.from(atob(window.KOLMAN_PDFS[asset.pdfKey]),c=>c.charCodeAt(0));pdfURLs.set(asset.pdfKey,URL.createObjectURL(new Blob([bytes],{type:'application/pdf'})));}const a=document.createElement('a');a.href=pdfURLs.get(asset.pdfKey);a.download=asset.nombre;a.click();}catch(err){dialog('<h2>No se pudo abrir el PDF</h2><p>'+escapeChapter(err.message)+'</p>');}finally{link.removeAttribute('aria-busy');}};}

for(const [key,id]of [['pdf','pdf'],['latex','tex'],['matlab','matlabzip']])bindCompactDownload($(id),ASSETS[key],key);
const compactGuide=document.querySelector('[data-guide]');if(compactGuide)bindCompactDownload(compactGuide,ASSETS.guia,'guia');
function exercisePDF(d){const link=$('pdfexercise');link.textContent='Descargar PDF del ejercicio '+d.id;link.setAttribute('aria-label',link.textContent);bindCompactDownload(link,ASSETS.ejercicios[d.clave],d.clave)}

function nav(q=''){const n=$('nav');n.replaceChildren();let section=null;DATA.forEach((d,i)=>{if(q&&!`${d.id} ${d.titulo} ${d.seccion}`.toLowerCase().includes(q.toLowerCase()))return;if(section!==d.seccion){section=d.seccion;const heading=document.createElement('div');heading.className='navgroup';heading.textContent='Sección '+section;n.append(heading)}const b=document.createElement('button'),num=document.createElement('b'),txt=document.createElement('span');num.textContent=d.id;txt.textContent=d.titulo+(d.pendiente?' · Pendiente':'');b.append(num,txt);b.className=i===ex?'active':'';if(i===ex)b.setAttribute('aria-current','page');b.onclick=()=>choose(i);n.append(b)});const active=n.querySelector('.active');if(active)n.scrollTop+=active.getBoundingClientRect().top-n.getBoundingClientRect().top-n.clientHeight/2}
function stop(){if(timer!==null)clearInterval(timer);timer=null;$('play').textContent='▶ Reproducir'}
function choose(i){stop();clearMatrixClock();purgeCharts();ex=Math.min(DATA.length-1,Math.max(0,i));delete VIEWS[DATA[ex].clave];st=0;micro=0;showAnswer=null;save('algebra-ejercicio',DATA[ex].clave);location.hash=DATA[ex].clave;nav($('search').value);$('side').classList.remove('open');$('menu').setAttribute('aria-expanded','false');render();window.scrollTo({top:0,behavior:'auto'})}
function render(){const d=DATA[ex],s=d.pasos[st];$('home').hidden=true;$('exerciseview').hidden=false;renderMatlabCode(d);exercisePDF(d);$('section').textContent=`Sección ${d.seccion} · ${d.teoria?.tipo||(d.teorico?'Tema teórico':'Ejercicio resuelto')}`;$('title').textContent=`${d.id}. ${d.titulo}`;renderStatement(d);renderTheoryFramework(d);$('system').innerHTML=d.sistemahtml;$('statement').classList.toggle('pending',!!d.pendiente);$('steptitle').textContent=s.titulo;$('steptext').textContent=s.texto;$('stepnum').textContent=d.teorico?(d.teoria?.tipo==='Demostración general'?'Demostración formal':'Justificación paso a paso'):'Solución guiada';$('progresslabel').textContent=`Paso ${st+1} de ${d.pasos.length}`;$('timeline').max=d.pasos.length-1;$('timeline').value=st;$('progress').max=d.pasos.length;$('progress').value=st+1;$('counter').textContent=`${st+1} / ${d.pasos.length}`;$('prev').disabled=st===0;$('next').disabled=st===d.pasos.length-1;$('prevex').disabled=ex===0;$('nextex').disabled=ex===DATA.length-1;$('answer').hidden=!(showAnswer??(st===d.pasos.length-1));$('answer').textContent='Resultado: '+d.resultado;$('reveal').textContent=$('answer').hidden?'Ver resultado':'Ocultar resultado';renderGuidedLesson(d);visual(d);updateLessonNavigation(d)}
function go(delta){stop();advanceGuided(delta)}
$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);$('reset').onclick=()=>{stop();st=0;micro=0;showAnswer=null;resetChapterLab();render()};$('play').onclick=()=>{if(timer!==null){stop();return}if(st===DATA[ex].pasos.length-1&&micro===guidedCount-1){st=0;micro=0}render();$('play').textContent='Ⅱ Pausar';timer=setInterval(()=>{advanceGuided(1);if(st===DATA[ex].pasos.length-1&&micro===guidedCount-1)stop()},Number($('speed').value))};
$('prevex').onclick=()=>choose(ex-1);$('nextex').onclick=()=>choose(ex+1);$('reveal').onclick=()=>{showAnswer=$('answer').hidden;render()};$('search').oninput=()=>nav($('search').value);$('menu').onclick=()=>{const open=$('side').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open))};$('top').onclick=e=>{e.preventDefault();window.scrollTo({top:0,behavior:'auto'})};
function dialog(html){$('dialogbody').innerHTML=html;$('dialog').showModal()}$('close').onclick=()=>$('dialog').close();$('help').onclick=()=>dialog(`<h2>Empieza aquí: qué significa cada cosa</h2><p><b>Las letras son números por descubrir.</b> La escritura 3x significa tres veces el número x. Una <b>ecuación</b> es una igualdad: los dos lados deben valer lo mismo.</p><p><b>La llave reúne condiciones.</b> Resolver un sistema significa encontrar los mismos valores que cumplen todas sus ecuaciones a la vez.</p><p><b>Eliminar una letra</b> significa cancelar sus términos al combinar ecuaciones. Por ejemplo, 3x menos 3x da cero. Esto no significa que x valga cero.</p><p><b>Sustituir</b> significa escribir el valor conocido donde estaba su letra. Si y vale 2, en x + 2y = 8 escribimos x + 2·2 = 8.</p><p><b>Cómo seguir cada lección:</b> lee qué buscamos, por qué hacemos la operación y qué cambia en la tabla. Después comprueba lo conseguido. Puedes pausar, volver atrás o usar la barra de pasos.</p><p><b>En los teóricos:</b> un ejemplo ayuda a entender la idea; una demostración debe justificarla para todos los casos que pide el enunciado. Por eso se explican también la ida y la vuelta de cada argumento.</p>`);$('summary').onclick=()=>{const wrap=document.createElement('div');wrap.className='result-list';for(const d of DATA){const p=document.createElement('p');p.textContent=`${d.seccion} / ${d.id}. ${d.resultado}`;wrap.append(p)}$('dialogbody').replaceChildren();const h=document.createElement('h2');h.textContent='Respuestas para repasar';$('dialogbody').append(h,wrap);$('dialog').showModal()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();clearMatrixClock()}});document.addEventListener('keydown',e=>{if(!$('home').hidden||$('dialog').open||/INPUT|SELECT|BUTTON|TEXTAREA/.test(e.target.tagName))return;if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
const VIEWS={};
function state(d){if(!VIEWS[d.clave])VIEWS[d.clave]={yaw:35,pitch:24,param:d.actividad?d.actividad.inicial:0};return VIEWS[d.clave]}
function valuePoint(a,t){return a.origen.map((v,i)=>v+a.direccion[i]*t)}
function controls3D(host,d,redraw){const view=state(d),box=document.createElement('div');box.className='camera';for(const [key,label,min,max] of [['yaw','Girar planos',-180,180],['pitch','Elevar vista',-75,75]]){const lab=document.createElement('label');lab.textContent=label;const slider=document.createElement('input');slider.type='range';slider.min=min;slider.max=max;slider.value=view[key];slider.setAttribute('aria-label',label);slider.oninput=()=>{view[key]=Number(slider.value);view.plotCamera=null;redraw()};lab.append(slider);box.append(lab)}host.append(box)}
function activityPanel(host,d,redraw,enabled){const a=d.actividad;if(!a||a.tipo==='parabola')return;if(!enabled&&a.tipo==='familia'){const note=document.createElement('p');note.className='graph-note';note.textContent='Al obtener la familia de soluciones podrás mover su parámetro y comprobar cada punto.';host.append(note);return}const box=document.createElement('div');box.className='parameter';const lab=document.createElement('label');lab.textContent=(a.tipo==='familia'?'Explora la familia: ':'Cambia el valor de ')+(a.etiqueta||'t');const slider=document.createElement('input');slider.type='range';slider.min=a.min;slider.max=a.max;slider.step=a.paso;slider.value=state(d).param;slider.setAttribute('aria-label','Parámetro '+(a.etiqueta||'t'));const out=document.createElement('output'),check=document.createElement('div');check.className='check-table';const update=()=>{const t=state(d).param;if(a.tipo==='compatibilidad'){out.textContent=`t = ${t}: ${Math.abs(t-10)<1e-8?'las rectas coinciden; infinitas soluciones.':'las rectas son paralelas distintas; no hay solución.'}`;check.textContent=`Eliminación: 0 = ${t-10}.`}else{const point=valuePoint(a,t);out.textContent=`${a.etiqueta} = ${t} → (${point.map(x=>Number(x.toFixed(3))).join(', ')})`;check.replaceChildren();a.ecuaciones.forEach((row,i)=>{const lhs=row.slice(0,-1).reduce((sum,x,j)=>sum+x*point[j],0),rhs=row[row.length-1],ok=Math.abs(lhs-rhs)<1e-6;const line=document.createElement('p');line.className=ok?'pass':'fail';line.textContent=`Ecuación ${i+1}: ${Number(lhs.toFixed(3))} ${ok?'=':'≠'} ${rhs} · ${ok?'Cumple':'No cumple'}`;check.append(line)})}};slider.oninput=()=>{state(d).param=Number(slider.value);if(a.origen){state(d).probe=valuePoint(a,state(d).param);if(d._updateProbe)d._updateProbe()}update();redraw()};lab.append(slider);box.append(lab,out,check);host.append(box);update()}
function visual(d){if(d.kolman){chapterLab(d);return;}if(d.laboratorio&&d.laboratorio.tipo==='producto13'){const host=$('visual');host.hidden=false;$('lessongrid').classList.add('hasvisual');productLab13(host,d);return}clearMatrixClock();const host=$('visual');host.replaceChildren();const stage=d.pasos[st];const reveal=showAnswer||st===d.pasos.length-1||/Reunimos la respuesta|La respuesta cumple|Escribimos el conjunto|Interpretamos|Conclusión formal/.test(stage.titulo);d._showSolution=reveal;host.hidden=false;$('lessongrid').classList.add('hasvisual');const lab=d.laboratorio||{};if(lab.tipo==='leccion'){lessonWorkshop(host,d);return}if(lab.tipo==='matrices'){if(lab.modo==='operaciones')operationLab12(host,d);else lessonWorkshop(host,d);return}if(lab.tipo==='teoria'){theoryIterationLab(host,d);return}if(lab.tipo==='figuras'){figuresLab(host,d);return}if(lab.tipo==='combinacion'){combinationIterationLab(host,d);return}if(d.actividad?.tipo==='candidato'){candidateIterationLab(host,d);return}if(d.actividad&&d.actividad.tipo==='parabola'){parabolaIterationLab(host,d);return}let rows=(d.matriz||d.actividad&&d.actividad.ecuaciones);if(rows){rows=rows.map(r=>r.slice());if(d.actividad&&d.actividad.tipo==='compatibilidad')rows=[[2,-1,5],[4,-2,state(d).param]];plotSystem(host,d,rows);return}host.hidden=true;$('lessongrid').classList.remove('hasvisual')}
function svgEl(tag,attrs={},text){const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(text!==undefined)n.textContent=text;return n}
function drawPlanes(host,d,shown,allowActivity){plotCartesian3D(host,d,shown)}
function drawGraph(host,d,shown){plotCartesian2D(host,d,shown)}

/* Gráficos cartesianos con coordenadas reales, ejes numerados e interacción local. */
const CHART_COLORS=['#2563eb','#d97706','#9333ea'];
const CHART_POOL=new Map();
function plotTheme(){const s=getComputedStyle(document.documentElement);return {ink:s.getPropertyValue('--ink').trim(),muted:s.getPropertyValue('--muted').trim(),paper:s.getPropertyValue('--paper').trim(),grid:s.getPropertyValue('--border').trim(),accent:s.getPropertyValue('--accent').trim(),bg:s.getPropertyValue('--tint').trim()}}
function chartBounds(values){const a=values.filter(Number.isFinite),min=Math.min(0,...a),max=Math.max(0,...a),span=Math.max(4,max-min),pad=span*.16,raw=(span+2*pad)/6,power=10**Math.floor(Math.log10(raw)),ratio=raw/power,step=(ratio<=1?1:ratio<=2?2:ratio<=2.5?2.5:ratio<=5?5:10)*power;return {range:[Math.floor((min-pad)/step)*step,Math.ceil((Math.max(max,min+4)+pad)/step)*step],step}}
function chartAxis(title,bounds,c){return {title:{text:title,font:{size:15,color:c.ink}},range:bounds.range,dtick:bounds.step,tick0:0,tickfont:{size:12,color:c.ink},showgrid:true,gridcolor:c.grid,gridwidth:1,zeroline:true,zerolinecolor:c.muted,zerolinewidth:1.3,showline:true,linecolor:c.grid,linewidth:1,ticks:'outside',ticklen:4,tickcolor:c.muted,automargin:true,showspikes:false}}
function chartConfig(){return {responsive:true,displaylogo:false,displayModeBar:true,locale:'es',scrollZoom:false,toImageButtonOptions:{format:'png',filename:'algebra_grafico',scale:2},modeBarButtonsToRemove:['select2d','lasso2d','sendDataToCloud','toggleSpikelines']}}
function schedulePlot(host,traces,layout,key='cartesian'){
 host.classList.add('chart-host');host._plotSpecification={traces,layout};host.dataset.traces=String(traces.length);host.dataset.ready='pending';
 let item=CHART_POOL.get(key);if(!item){item={node:document.createElement('div'),frame:null,owner:null,request:null,revision:0};item.node.className='plotly-chart';CHART_POOL.set(key,item)}
 if(item.node.parentElement!==host){host.replaceChildren(item.node);item.node.style.visibility='hidden'}item.owner=host;item.request={traces,layout};const revision=++item.revision;
 if(item.frame!==null)cancelAnimationFrame(item.frame);
 item.frame=requestAnimationFrame(async()=>{item.frame=null;if(item.owner!==host||!host.isConnected)return;try{
  await Plotly.react(item.node,traces,layout,chartConfig());if(item.owner===host&&revision===item.revision){host.dataset.ready='true';host.dataset.error='';item.node.style.visibility='visible';}
 }catch(error){if(item.owner!==host||revision!==item.revision||!host.isConnected)return;host.dataset.error=error.message;host.dataset.ready='error';const p=document.createElement('p');p.className='chart-error';p.textContent='No se pudo dibujar el gráfico. Comprueba que el navegador tiene habilitada la representación WebGL.';host.append(p);console.error(error)}});
}
function purgeCharts(){for(const item of CHART_POOL.values()){if(item.frame!==null)cancelAnimationFrame(item.frame);if(window.Plotly)Plotly.purge(item.node)}CHART_POOL.clear()}
function plotLayout(d,height=400){const c=plotTheme();return {height,autosize:true,paper_bgcolor:c.paper,plot_bgcolor:c.paper,font:{family:'Inter, Segoe UI, Arial, sans-serif',size:12,color:c.ink},margin:{l:52,r:20,t:18,b:52},hovermode:'closest',hoverlabel:{bgcolor:c.paper,bordercolor:c.grid,font:{color:c.ink,size:12}},modebar:{bgcolor:c.paper,color:c.muted,activecolor:c.accent},legend:{orientation:'h',x:0,y:-.2,font:{size:11},bgcolor:'rgba(0,0,0,0)'},uirevision:d.clave||'plot',showlegend:true}}
function plotCartesian2D(host,d,shown){
 const rows=d.matriz,source=d._originalRows||rows,xs=[0],ys=[0];for(const [a,b,c]of source){if(a)xs.push(c/a);if(b)ys.push(c/b)}if(d.tipo==='unica'&&d.solucion){xs.push(rational(d.solucion[0]));ys.push(rational(d.solucion[1]))}if(d._probe){xs.push(d._probe[0]);ys.push(d._probe[1])}
 if(d._construction)for(const p of d._construction.points){xs.push(rational(p[0]));ys.push(rational(p[1]))}const bx=chartBounds(xs),by=chartBounds(ys),c=plotTheme(),traces=[];
 rows.forEach(([a,b,k],i)=>{if(!shown[i]||(!a&&!b))return;let x,y;if(b){x=bx.range;y=x.map(v=>(k-a*v)/b)}else{x=[k/a,k/a];y=by.range}traces.push({type:'scatter',mode:'lines',x,y,name:`E${i+1}: ${equationText(rows[i],d.variables)}`,line:{color:CHART_COLORS[i%3],width:d._changedRows?.[i]?3.5:2.7},hovertemplate:`E${i+1}<br>${d.variables[0]} = %{x:.5g}<br>${d.variables[1]} = %{y:.5g}<extra></extra>`,uid:'equation'+i})});
 addConstruction(traces,d,2);
 if(d._showSolution&&d.tipo==='unica'&&d.solucion)traces.push({type:'scatter',mode:'markers+text',x:[rational(d.solucion[0])],y:[rational(d.solucion[1])],text:[`S (${d.solucion.join(', ')})`],textposition:'top right',textfont:{size:12,color:c.accent},name:'Solución S',marker:{color:c.accent,size:11,line:{width:2,color:c.paper}},hovertemplate:'Solución S<br>%{x}, %{y}<extra></extra>',uid:'solution'});
 if(d._probe)traces.push({type:'scatter',mode:'markers',x:[d._probe[0]],y:[d._probe[1]],name:'Punto de prueba T',marker:{color:'#a855f7',size:9,symbol:'diamond'},uid:'probe'});
 const layout={...plotLayout(d),xaxis:chartAxis(d.variables[0],bx,c),yaxis:{...chartAxis(d.variables[1],by,c),scaleanchor:'x',scaleratio:1}};host.dataset.dimension='2';host.dataset.solution=d._showSolution&&d.solucion?d.solucion.join(','):'';schedulePlot(host,traces,layout);
}
function clippedPlane(row,center,scale){
 const dots=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const n=Math.hypot(...a);return a.map(x=>x/n)};
 const corners=[];for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1])corners.push([x,y,z]);const vertices=[],normal=row.slice(0,3).map((x,i)=>x*scale[i]),rhs=row[3]-dots(row.slice(0,3),center);if(Math.hypot(...normal)<1e-12)return [];
 for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){const a=corners[i],b=corners[j];if(a.filter((x,k)=>x!==b[k]).length!==1)continue;const diff=sub(b,a),den=dots(normal,diff);if(Math.abs(den)<1e-12)continue;const t=(rhs-dots(normal,a))/den;if(t>=-1e-9&&t<=1+1e-9){const p=a.map((x,k)=>x+t*diff[k]);if(!vertices.some(q=>Math.hypot(...sub(p,q))<1e-7))vertices.push(p)}}
 if(vertices.length<3)return [];const mid=[0,1,2].map(k=>vertices.reduce((s,p)=>s+p[k],0)/vertices.length),nn=unit(normal),u=unit(cross(nn,Math.abs(nn[0])<.8?[1,0,0]:[0,1,0])),v=cross(nn,u);vertices.sort((a,b)=>Math.atan2(dots(sub(a,mid),v),dots(sub(a,mid),u))-Math.atan2(dots(sub(b,mid),v),dots(sub(b,mid),u)));return vertices.map(p=>p.map((x,k)=>center[k]+x*scale[k]));
}
function plotCartesian3D(host,d,shown){
 const rows=d.matriz,view=state(d),c=plotTheme(),center=d._plotCenter?.slice()||(d.tipo==='unica'&&d.solucion?d.solucion.map(rational):[0,0,0]),scale=d._plotScale?.slice()||center.map(x=>Math.max(6,Math.abs(x)*.6+3));
 if(d._probe)for(let k=0;k<3;k++)scale[k]=Math.max(scale[k],Math.abs(d._probe[k]-center[k])*1.2);
 if(d._construction)for(const p of d._construction.points)for(let k=0;k<3;k++)scale[k]=Math.max(scale[k],Math.abs(rational(p[k])-center[k])+2);
 const traces=[];rows.forEach((row,i)=>{if(!shown[i])return;const points=clippedPlane(row,center,scale);if(points.length<3)return;const ii=[],jj=[],kk=[];for(let k=1;k<points.length-1;k++){ii.push(0);jj.push(k);kk.push(k+1)}traces.push({type:'mesh3d',x:points.map(p=>p[0]),y:points.map(p=>p[1]),z:points.map(p=>p[2]),i:ii,j:jj,k:kk,color:CHART_COLORS[i%3],opacity:.28,flatshading:true,lighting:{ambient:.8,diffuse:.5,specular:.08,roughness:.9},name:`E${i+1}: ${equationText(row,d.variables)}`,showlegend:true,uid:'plane'+i,hovertemplate:`E${i+1}<br>${d.variables[0]} = %{x:.5g}<br>${d.variables[1]} = %{y:.5g}<br>${d.variables[2]} = %{z:.5g}<extra></extra>`});const outline=[...points,points[0]];traces.push({type:'scatter3d',mode:'lines',x:outline.map(p=>p[0]),y:outline.map(p=>p[1]),z:outline.map(p=>p[2]),line:{color:CHART_COLORS[i%3],width:2},showlegend:false,hoverinfo:'skip',uid:'border'+i})});
 addConstruction(traces,d,3);
 if(d.linea){const p=[-4,4].map(t=>d.linea.origen.map((x,k)=>x+t*d.linea.direccion[k]));traces.push({type:'scatter3d',mode:'lines',x:p.map(q=>q[0]),y:p.map(q=>q[1]),z:p.map(q=>q[2]),line:{color:c.accent,width:6},name:'Recta de intersección'})}
 if(d._showSolution&&d.tipo==='unica'&&d.solucion){const p=d.solucion.map(rational);traces.push({type:'scatter3d',mode:'markers+text',x:[p[0]],y:[p[1]],z:[p[2]],text:[`S (${d.solucion.join(', ')})`],textposition:'top center',marker:{size:5.5,color:c.accent,line:{color:c.paper,width:1}},textfont:{color:c.ink,size:12},name:'Solución S',uid:'solution'})}
 if(d._probe)traces.push({type:'scatter3d',mode:'markers',x:[d._probe[0]],y:[d._probe[1]],z:[d._probe[2]],marker:{size:5,color:'#a855f7',symbol:'diamond'},name:'Punto de prueba T',uid:'probe'});
 const axes=center.map((v,k)=>{const bounds={range:[Math.floor((v-scale[k])/chartBounds([-scale[k],scale[k]]).step)*chartBounds([-scale[k],scale[k]]).step,Math.ceil((v+scale[k])/chartBounds([-scale[k],scale[k]]).step)*chartBounds([-scale[k],scale[k]]).step],step:chartBounds([-scale[k],scale[k]]).step};return {...chartAxis(d.variables[k],bounds,c),showbackground:true,backgroundcolor:c.paper,showspikes:false,nticks:6,gridcolor:c.grid,zerolinecolor:c.muted}});
 const yaw=view.yaw*Math.PI/180,pitch=view.pitch*Math.PI/180,camera=view.plotCamera||{eye:{x:1.9*Math.cos(yaw)*Math.cos(pitch),y:1.9*Math.sin(yaw)*Math.cos(pitch),z:1+Math.sin(pitch)}};
 const layout={...plotLayout(d,470),margin:{l:20,r:20,t:12,b:65},scene:{xaxis:axes[0],yaxis:axes[1],zaxis:axes[2],aspectmode:'cube',camera,dragmode:'orbit'},uirevision:d.clave+':'+view.yaw+':'+view.pitch};host.dataset.dimension='3';host.dataset.solution=d._showSolution&&d.solucion?d.solucion.join(','):'';schedulePlot(host,traces,layout);
}
function plotProductProgress(host,row,col,phase,count,produced,terms,binary=false,finished=false){
 const c=plotTheme(),completed=terms.slice(0,count),sums=[0];for(const value of completed)sums.push(sums.at(-1)+value);const b=chartBounds([0,...terms,...terms.map((_,i)=>terms.slice(0,i+1).reduce((a,b)=>a+b,0))]);
 const traces=[{type:'bar',x:terms.map((_,i)=>i+1),y:terms.map((value,i)=>i<produced?value:null),name:'Producto de la pareja',marker:{color:CHART_COLORS[0]},hovertemplate:'Pareja %{x}<br>Producto: %{y}<extra></extra>'},{type:'scatter',mode:'lines+markers',x:sums.map((_,i)=>i),y:sums,name:binary?'Suma usual acumulada':'Suma acumulada',line:{color:c.accent,width:2.5},marker:{size:7},hovertemplate:'%{x} parejas sumadas<br>Total: %{y}<extra></extra>'}];
 if(binary&&finished){const raw=terms.reduce((a,b)=>a+b,0);traces.push({type:'scatter',mode:'markers',x:[terms.length],y:[((raw%2)+2)%2],name:'Resultado módulo 2',marker:{color:CHART_COLORS[2],size:11,symbol:'diamond'}})}
 const layout={...plotLayout({clave:'producto'},300),xaxis:{...chartAxis('Parejas procesadas',{range:[-.35,terms.length+.5],step:1},c)},yaxis:chartAxis('Valor',b,c),bargap:.5,margin:{l:47,r:12,t:12,b:70},legend:{orientation:'h',x:0,y:-.4,font:{size:10}}};schedulePlot(host,traces,layout,'product-bars');
}
function plotVectors(host,row,col){
 const c=plotTheme(),n=row.length,vecs=[row,col],traces=vecs.map((q,i)=>({type:n===3?'scatter3d':'scatter',mode:'lines+markers',x:[0,q[0]],y:[0,q[1]],...(n===3?{z:[0,q[2]]}:{}),name:i===0?'Vector de la fila':'Vector de la columna',line:{color:CHART_COLORS[i],width:n===3?6:3},marker:{size:n===3?4:7}}));const bounds=Array.from({length:n},(_,i)=>chartBounds([0,row[i],col[i]]));
 const layout=plotLayout({clave:'vectores'},360);if(n===3)layout.scene={xaxis:chartAxis('x',bounds[0],c),yaxis:chartAxis('y',bounds[1],c),zaxis:chartAxis('z',bounds[2],c),aspectmode:'cube',camera:{eye:{x:1.6,y:1.6,z:1.3}}};else{layout.xaxis=chartAxis('x',bounds[0],c);layout.yaxis={...chartAxis('y',bounds[1],c),scaleanchor:'x',scaleratio:1}}schedulePlot(host,traces,layout,'vectors');
}
function rational(value){if(typeof value==='number')return value;const s=String(value).trim().replaceAll('−','-'),parts=s.split('/');return parts.length===2?Number(parts[0])/Number(parts[1]):Number(s)}
function drawParabolaActivity(host,d,reveal){
 const a=d.actividad,v=state(d),plot=document.createElement('div');plot.className='system-plot';host.append(plot);const evaluation=document.createElement('p');evaluation.className='graph-note';host.append(evaluation);
 function draw(){
  const c=plotTheme(),pts=a.puntos.slice(0,d._visiblePoints??a.puntos.length),traces=[];
  if(pts.length)traces.push({type:'scatter',mode:'markers+text',x:pts.map(p=>p[0]),y:pts.map(p=>p[1]),text:pts.map(p=>`(${p.join(', ')})`),textposition:'top center',marker:{color:CHART_COLORS[0],size:9},textfont:{size:11},name:'Puntos del enunciado'});
  if(reveal){const x=Array.from({length:161},(_,i)=>-1.7+4.4*i/160);traces.push({type:'scatter',mode:'lines',x,y:x.map(t=>5*t*t-3*t-7),line:{color:c.accent,width:2.7},name:'p(x) = 5x² − 3x − 7'});const t=v.param;traces.push({type:'scatter',mode:'markers',x:[t],y:[5*t*t-3*t-7],marker:{color:CHART_COLORS[2],size:9,symbol:'diamond'},name:'Punto móvil sobre la curva'});evaluation.textContent=`x = ${fmt(t)}; p(x) = ${fmt(5*t*t-3*t-7)}. La curva pasa por los tres puntos dados.`}
  else evaluation.textContent=`Puntos añadidos: ${pts.length} de 3. La curva se dibuja después de calcular a, b y c.`;
  schedulePlot(plot,traces,{...plotLayout(d),xaxis:chartAxis('x',{range:[-2,3],step:1},c),yaxis:chartAxis('p(x)',{range:[-10,20],step:5},c)});
 }
 draw();if(reveal)sliderControl(host,'Mover un punto: coordenada x',v.param,a.min,a.max,a.paso,x=>{v.param=x;draw()});
}

function addConstruction(traces,d,n){
 const c=d._construction;if(!c?.points.length)return;const p=c.points.map(q=>q.map(rational)),connected=c.connect&&p.length>=3,coords={x:p.map(q=>q[0]),y:p.map(q=>q[1]),...(n===3?{z:p.map(q=>q[2])}:{})};
 traces.push({type:n===3?'scatter3d':'scatter',mode:'markers+text',...coords,text:p.map((q,i)=>`P${i+1}`),textposition:p.map((_,i)=>['top center','bottom center','middle left'][i%3]),marker:{size:n===3?5:9,color:CHART_COLORS[c.row%3],line:{color:plotTheme().paper,width:1}},textfont:{size:11,color:plotTheme().ink},name:`Puntos calculados de E${c.row+1}`,uid:'construction-points',hovertemplate:'Punto calculado<br>%{x}, %{y}'+(n===3?', %{z}':'')+'<extra></extra>'});
 if(connected){const q=[...p,p[0]];traces.push({type:'scatter3d',mode:'lines',x:q.map(a=>a[0]),y:q.map(a=>a[1]),z:q.map(a=>a[2]),name:'Tres puntos no alineados',line:{width:4,color:CHART_COLORS[c.row%3]},uid:'construction-triangle'})}
}

/* Aritmética racional exacta para cada operación de fila del laboratorio. */
function lr(value){
 let s=String(value);if(typeof value==='number'&&(!Number.isInteger(value)))s=value.toFixed(12).replace(/0+$/,'').replace(/\.$/,'');
 const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r}return a||1n};
 let n,d;if(s.includes('/')){const p=s.split('/');n=BigInt(p[0]);d=BigInt(p[1])}else if(s.includes('.')){const places=s.length-s.indexOf('.')-1;n=BigInt(s.replace('.',''));d=10n**BigInt(places)}else{n=BigInt(s);d=1n}
 if(d===0n)throw Error('División entre cero');if(d<0n){n=-n;d=-d}const g=gcd(n,d);return {n:n/g,d:d/g};
}
const la=(a,b)=>lr(`${a.n*b.d+b.n*a.d}/${a.d*b.d}`),ls=(a,b)=>lr(`${a.n*b.d-b.n*a.d}/${a.d*b.d}`),lm=(a,b)=>lr(`${a.n*b.n}/${a.d*b.d}`),ld=(a,b)=>lr(`${a.n*b.d}/${a.d*b.n}`),lz=a=>a.n===0n,lf=a=>a.d===1n?String(a.n):`${a.n}/${a.d}`,ln=a=>Number(a.n)/Number(a.d);
function buildSystemTimeline(original,vs){
 const M=original.map(r=>r.map(lr)),n=vs.length,snap=()=>M.map(r=>r.map(lf)),steps=[];
 const push=(title,text,extra={})=>steps.push({title,text,rows:snap(),shown:M.length,...extra});
 push('Inicio: todavía no hemos dibujado las ecuaciones','Pulsa «Siguiente en laboratorio». Primero aparecerá una ecuación a la vez. Después haremos las operaciones y al final comprobaremos la solución.',{shown:0});
 for(let i=0;i<M.length;i++){
  const row=M[i],pivot=row.slice(0,n).findIndex(a=>!lz(a));
  if(pivot<0){push('Leemos una condición sin incógnitas',`La condición E${i+1} es 0 = ${lf(row[n])}. ${lz(row[n])?'Todos los puntos la cumplen.':'Ningún punto la cumple.'} No dibujamos una recta o plano ficticio.`,{shown:i+1});continue}
  const free=Array.from({length:n},(_,k)=>k).filter(k=>k!==pivot),points=[],total=n;
  push(`Construimos E${i+1} desde sus puntos`,`${n===2?'Una recta queda determinada por dos puntos distintos.':'Un plano queda determinado por tres puntos que no estén en una misma recta.'} Vamos a calcular sus coordenadas con la ecuación, no a adivinarlas. E${i+1}: ${labEquation(row.map(lf),vs)}`,{shown:i,focus:i,construction:{row:i,points:[]}});
  for(let t=0;t<total;t++){
   const p=Array(n).fill(null).map(()=>lr(0));if(t>0)p[free[t-1]]=lr(n===2?2:3);
   const known=free.map(k=>lm(row[k],p[k])),sum=known.reduce(la,lr(0)),right=ls(row[n],sum);p[pivot]=ld(right,row[pivot]);
   const given=free.map(k=>`${vs[k]} = ${lf(p[k])}`).join(', '),origin=points.map(q=>q.slice());
   push(`Punto ${t+1}: elegimos ${given}`,`Podemos elegir ${n===2?'una coordenada':'dos coordenadas'} libremente para encontrar un punto de esta superficie. La coordenada ${vs[pivot]} se debe calcular. Estas elecciones construyen puntos del dibujo; todavía no son la solución del sistema completo.`,{shown:i,focus:i,construction:{row:i,points:origin},calculation:given});
   push(`Punto ${t+1}: sustituimos en E${i+1}`,`Multiplicamos los coeficientes por las coordenadas elegidas. La suma de los términos conocidos es ${lf(sum)}. Restamos esa suma de ambos miembros para dejar solo el término con ${vs[pivot]}.`,{shown:i,focus:i,construction:{row:i,points:origin},calculation:`${free.map(k=>`(${lf(row[k])}) × (${lf(p[k])})`).join(' + ')} = ${lf(sum)}\n(${lf(row[pivot])})${vs[pivot]} = ${lf(row[n])} − (${lf(sum)}) = ${lf(right)}`});
   push(`Punto ${t+1}: despejamos ${vs[pivot]}`,`Dividimos ambos miembros entre el coeficiente ${lf(row[pivot])}, que es distinto de cero. Así obtenemos la coordenada que faltaba.`,{shown:i,focus:i,construction:{row:i,points:origin},calculation:`${vs[pivot]} = (${lf(right)}) / (${lf(row[pivot])}) = ${lf(p[pivot])}`});
   points.push(p.map(lf));push(`Marcamos P${i+1}.${t+1} = (${p.map(lf).join(', ')})`,`${vs.map((v,k)=>v+' = '+lf(p[k])).join('; ')}. Al sustituir en E${i+1} obtenemos ${lf(row[n])} = ${lf(row[n])}. El punto cumple esta ecuación. ${t+1<total?'Necesitamos otro punto para construir la superficie.':'Ya tenemos los puntos necesarios; en el siguiente avance trazaremos la superficie.'}`,{shown:i,focus:i,construction:{row:i,points:points.map(q=>q.slice())}});
  }
  if(n===3)push(`Unimos los tres puntos de E${i+1}`,`Los dos desplazamientos desde el primer punto tienen direcciones distintas: cambiamos una coordenada libre cada vez. Por eso los tres puntos no están alineados. El triángulo permite ver una parte del plano.`,{shown:i,focus:i,construction:{row:i,points:points.map(q=>q.slice()),connect:true}});
  push(n===2?`Trazamos y prolongamos la recta E${i+1}`:`Extendemos el plano E${i+1}`,n===2?'Unimos los dos puntos calculados y prolongamos en ambos sentidos. Todos los puntos de esta recta cumplen la ecuación.':'El plano pasa por los tres puntos y continúa en todas las direcciones dentro de su superficie. El borde que ves solo recorta la ventana de dibujo; el plano no termina allí.',{shown:i+1,focus:i,construction:{row:i,points:points.map(q=>q.slice())}});
 }

 const pivots=[];
 function replaceRow(i,r,factor,reason){
  const u=lr(String(factor.d)),v=lr(String(factor.n)),old=M[i].slice(),pivot=M[r].slice(),result=old.map((a,j)=>ls(lm(u,a),lm(v,pivot[j]))),label=`E${i+1} ← (${lf(u)})E${i+1} − (${lf(v)})E${r+1}`;
  push(reason,`Conservamos E${r+1}. Multiplicamos TODA E${i+1} por ${lf(u)} y le restamos ${lf(v)} veces TODA E${r+1}. Así cancelamos la letra usando múltiplos enteros. Mientras calculamos, la gráfica conserva la condición anterior.`,{operation:label,focus:i});
  const work=[];
  for(let j=0;j<=n;j++){
   const expr=`(${lf(u)}) × (${lf(old[j])}) − (${lf(v)}) × (${lf(pivot[j])})`;
   work.push({column:j<n?vs[j]:'Lado derecho',expression:expr,result:lf(result[j])});
   push(`Calculamos ${j<n?'el coeficiente de '+vs[j]:'el lado derecho de la nueva ecuación'}`,`Usamos únicamente los números de la misma columna. Primero hacemos las dos multiplicaciones; después restamos sus productos. ${j<n?'Este será el nuevo coeficiente de '+vs[j]+'.':'Incluimos el lado derecho para conservar la igualdad.'}`,{operation:label,work:work.slice(),calculation:expr+` = (${lf(lm(u,old[j]))}) − (${lf(lm(v,pivot[j]))}) = ${lf(result[j])}`,focus:i});
  }
  M[i]=result;push(`Guardamos la nueva ecuación ${i+1}`,'Reemplazamos la ecuación completa. Conservamos las demás condiciones: el punto o conjunto común sigue siendo el mismo.',{operation:label,work,focus:i,saved:true});
  if(result.every(q=>q.d===1n)&&result.slice(0,n).filter(q=>!lz(q)).length>1){
   const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r}return a};const g=result.reduce((a,q)=>gcd(a,q.n),0n);
   if(g>1n){const div=lr(String(g));M[i]=M[i].map(q=>ld(q,div));push('Simplificamos la ecuación completa',`Todos sus coeficientes y su lado derecho son múltiplos de ${g}. Dividimos toda la igualdad entre ${g}; describe exactamente la misma superficie con números más pequeños.`,{operation:`E${i+1} ← E${i+1} / (${g})`,focus:i,saved:true})}
  }
 }

 let row=0;
 for(let col=0;col<n&&row<M.length;col++){
  let k=-1;for(let i=row;i<M.length;i++)if(!lz(M[i][col])&&(k<0||Math.abs(ln(M[i][col]))<Math.abs(ln(M[k][col]))))k=i;
  if(k<0)continue;
  if(k!==row){[M[row],M[k]]=[M[k],M[row]];push('Cambiamos el orden de dos ecuaciones','Las condiciones son las mismas. Solamente elegimos una ecuación más cómoda para empezar.',{operation:`E${row+1} ↔ E${k+1}`,saved:true})}
  pivots.push([row,col]);
  for(let i=row+1;i<M.length;i++)if(!lz(M[i][col]))replaceRow(i,row,ld(M[i][col],M[row][col]),`Eliminaremos ${vs[col]} de E${i+1}`);
  row++;
 }
 const impossible=M.some(r=>r.slice(0,n).every(lz)&&!lz(r[n]));
 if(!impossible){
  for(const [r,col] of pivots.slice().reverse()){
   const divisor=M[r][col];
   if(lf(divisor)!=='1'){
    const old=M[r].slice();push(`Despejamos ${vs[col]}: dividimos la ecuación ${r+1}`,`Dividimos TODOS los coeficientes y el lado derecho entre ${lf(divisor)}. La condición equivalente describe el mismo conjunto de puntos.`,{operation:`E${r+1} ← E${r+1} / (${lf(divisor)})`});
    M[r]=M[r].map(x=>ld(x,divisor));push(`Ya podemos leer ${vs[col]}`,`La ecuación ${r+1} quedó dividida entre ${lf(divisor)}. Si la recta o plano no se mueve, es correcto: solo simplificamos la escritura de la misma condición.`,{operation:`E${r+1} ← E${r+1} / (${lf(divisor)})`,work:old.map((x,j)=>({column:j<n?vs[j]:'Lado derecho',expression:`(${lf(x)}) / (${lf(divisor)})`,result:lf(M[r][j])})),focus:r,saved:true});
   }
   for(let i=0;i<r;i++)if(!lz(M[i][col]))replaceRow(i,r,M[i][col],`Sustituimos lo conocido para despejar ${vs[i]||'otra incógnita'}`);
  }
 }
 const kind=impossible?'ninguna':pivots.length===n?'unica':'infinita';let solution=null;
 if(kind==='unica'){solution=Array(n);for(const [r,col]of pivots)solution[col]=lf(M[r][n])}
 const finalRows=original.map(r=>r.map(x=>lf(lr(x))));
 push(kind==='unica'?'Solución: marcamos el punto correcto':kind==='ninguna'?'Resultado: no existe un punto común':'Resultado: hay infinitas soluciones',kind==='unica'?`Volvemos a las ecuaciones ORIGINALES y marcamos S = (${solution.join(', ')}). Este punto debe cumplirlas todas. No es un punto de prueba.`:kind==='ninguna'?'Mostramos las condiciones originales. La contradicción encontrada impide que todas se cumplan a la vez; por eso no dibujamos un punto como solución.':'Volvemos a las condiciones originales. La intersección contiene más de un punto; no presentamos un punto aislado como si fuera la única solución.',{rows:finalRows,final:true,kind,solution});
 let reference=null;if(!impossible){reference=Array(n).fill('0');for(const [r,col]of pivots)reference[col]=lf(M[r][n])}return {steps,kind,solution,reference,original:finalRows,reduced:snap()};
}
function labEquation(row,vs){let out='';for(let i=0;i<vs.length;i++){const value=row[i];if(value==='0')continue;const negative=value.startsWith('-'),mag=negative?value.slice(1):value,term=(mag==='1'?'':mag.includes('/')?'('+mag+')':mag)+vs[i];out+=(out?(negative?' − ':' + '):(negative?'−':''))+term}return (out||'0')+' = '+row.at(-1)}
function systemIterationLab(host,d,rows,options={}){
 const parent=host;host=document.createElement('section');host.className='system-laboratory';parent.append(host);
 const vs=d.variables||['x','y','z'].slice(0,rows[0].length-1),view=state(d),signature=JSON.stringify([rows,vs]);
 if(view.systemSignature!==signature){view.systemSignature=signature;view.systemTimeline=options.timelineFactory?options.timelineFactory(rows,vs):buildSystemTimeline(rows,vs);view.systemIndex=0;view.probeActive=false}
 const timeline=view.systemTimeline;
 const footprints=rows.filter(r=>r.slice(0,-1).some(x=>Number(rational(x))!==0)).map(r=>{const a=r.slice(0,-1).map(rational),b=rational(r.at(-1)),norm=a.reduce((sum,x)=>sum+x*x,0);return a.map(x=>b*x/norm)}).concat(timeline.steps.flatMap(s=>(s.construction?.points||[]).map(p=>p.map(rational)))),center=timeline.reference?timeline.reference.map(rational):vs.map((_,i)=>footprints.length?footprints.reduce((sum,p)=>sum+p[i],0)/footprints.length:0),scale=vs.map((_,i)=>Math.max(6,...footprints.map(p=>Math.abs(p[i]-center[i])*1.3+2)));
 const title=document.createElement('h3');title.textContent=vs.length===2?'Laboratorio: construimos las rectas y resolvemos':'Laboratorio: construimos los planos y resolvemos';host.append(title);
 if(options.nota)note(host,options.nota,'graph-note');
 const controls=document.createElement('div');controls.className='system-controls guided-controls';host.append(controls);
 const prev=document.createElement('button');prev.textContent='← Anterior en laboratorio';const next=document.createElement('button');next.textContent='Siguiente en laboratorio →';next.className='primary system-next';const reset=document.createElement('button');reset.textContent='Reiniciar laboratorio';const count=document.createElement('output');count.className='system-counter';controls.append(prev,next,reset,count);
 if(d.actividad?.tipo==='compatibilidad'){const choices=document.createElement('div');choices.className='case-route';for(const [text,value]of [['Inciso (a): t = 10',10],['Inciso (b): t = 0',0]]){const b=document.createElement('button');b.textContent=text;b.onclick=()=>{view.param=value;view.systemSignature=null;visual(d)};choices.append(b)}host.append(choices)}
 const body=document.createElement('div');body.className='system-stage';host.append(body);
 let scene;
 const draw=()=>{
  body.replaceChildren();const index=view.systemIndex,stage=timeline.steps[index],numeric=stage.rows.map(r=>r.map(rational));
  const instruction=document.createElement('section');instruction.className='system-instruction';const h=document.createElement('h4');h.textContent=stage.title;const p=document.createElement('p');p.textContent=stage.text;instruction.append(h,p);
  if(stage.operation){const op=document.createElement('p');op.className='worked-equation';op.textContent=stage.operation;instruction.append(op)}
  if(stage.calculation){const calc=document.createElement('p');calc.className='worked-equation current-calculation';calc.textContent=stage.calculation;instruction.append(calc)}
  body.append(instruction);
  const grid=document.createElement('div');grid.className='system-board';const equations=document.createElement('div'),plot=document.createElement('div');plot.className='system-plot';grid.append(equations,plot);body.append(grid);
  const colors=CHART_COLORS;numeric.forEach((r,i)=>{const line=document.createElement('p');line.className='current-equation';line.style.borderLeftColor=colors[i%colors.length];line.textContent=`E${i+1}: ${labEquation(stage.rows[i],vs)}`;if(i>=stage.shown){line.classList.add('not-drawn');line.textContent+=' · aún no dibujada'}equations.append(line)});
  if(stage.final){const result=document.createElement('p');result.className='system-result';result.textContent=stage.resultText||(stage.kind==='unica'?`S = (${stage.solution.join(', ')})`:stage.kind==='ninguna'?'Sin solución':'Infinitas soluciones');equations.append(result)}
  scene={...d,variables:vs,matriz:numeric,_originalRows:timeline.original.map(r=>r.map(rational)),_plotCenter:center,_plotScale:scale,tipo:timeline.kind,solucion:timeline.solution,_showSolution:!!stage.final&&timeline.kind==='unica',_probe:null,_construction:stage.construction,_changedRows:numeric.map((r,i)=>r.some((x,j)=>Math.abs(x-Number(rational(timeline.original[i][j])))>1e-9))};
  if(!stage.final){delete scene.actividad;delete scene.linea}else if(d.actividad?.tipo==='candidato')scene.linea={origen:d.actividad.origen,direccion:d.actividad.direccion};
  const shown=numeric.map((_,i)=>i<stage.shown);
  const redraw=()=>{scene._probe=stage.candidateProbe|| (view.probeActive?view.probe:null);if(stage.candidateLine)scene.linea=stage.candidateLine;if(vs.length===3)drawPlanes(plot,scene,shown,!!stage.final);else if(vs.length===2)drawGraph(plot,scene,shown);else{plot.replaceChildren();note(plot,'Se muestran las operaciones de la matriz aumentada; no se representa este sistema como si tuviera solo dos o tres incógnitas.');matrixGrid(plot,'Matriz aumentada',stage.rows,null,null)}plot.dataset.iteration=index;plot.dataset.solution=stage.final&&stage.solution?stage.solution.join(','):'';plot.dataset.drawn=String(stage.shown)};
  redraw();note(body,vs.length===3?'Arrastra para girar la vista. Los tres ejes están numerados; usa las herramientas del gráfico para acercar o restablecer la cámara.':'Pasa el puntero para leer coordenadas. Las herramientas del gráfico permiten acercar y restablecer los ejes.','graph-note');
  if(vs.length===3)controls3D(body,scene,redraw);
  if(stage.work){const details=document.createElement('details');details.className='iteration-work';details.open=true;const summary=document.createElement('summary');summary.textContent='Cuentas de esta operación';const table=document.createElement('table');table.className='teaching-table';table.innerHTML='<thead><tr><th>Columna</th><th>Cuenta</th><th>Resultado</th></tr></thead>';const tb=document.createElement('tbody');for(const q of stage.work){const tr=document.createElement('tr');[q.column,q.expression||`(${q.before}) − (${q.factor}) × (${q.pivot})`,q.result].forEach(x=>{const td=document.createElement('td');td.textContent=x;tr.append(td)});tb.append(tr)}table.append(tb);const wrap=document.createElement('div');wrap.className='teaching-table-wrap';wrap.append(table);details.append(summary,wrap);body.append(details)}
  if(stage.final){
   const checks=document.createElement('section');checks.className='solution-checks';body.append(checks);
   if(stage.solution)residuals(checks,rows,stage.solution.map(rational),'Comprobamos S en las ecuaciones originales');else if(stage.resultText)note(checks,stage.text);else note(checks,stage.kind==='ninguna'?'Una igualdad del tipo 0 = número distinto de 0 explica la contradicción.':'Las condiciones no fijan todas las incógnitas; quedan variables libres.');
   if(options.probe!==false){const optional=document.createElement('details');const summary=document.createElement('summary');summary.textContent='Exploración opcional: probar otro punto';const label=document.createElement('label'),cb=document.createElement('input');cb.type='checkbox';cb.checked=!!view.probeActive;cb.setAttribute('aria-label','Mostrar punto de prueba');cb.onchange=()=>{view.probeActive=cb.checked;redraw()};label.append(cb,document.createTextNode(' Mostrar punto de prueba T (no es la solución S)'));optional.append(summary,label);probePanel(optional,scene,rows,redraw);body.append(optional)}
   if(d.actividad&&['familia','candidato','compatibilidad'].includes(d.actividad.tipo)){const extras=document.createElement('details'),sum=document.createElement('summary');sum.textContent='Explorar el parámetro de este ejercicio';extras.append(sum);activityPanel(extras,scene,()=>{view.probeActive=true;if(d.actividad.tipo==='compatibilidad'){const changed=rows.map(r=>r.slice());changed[1][changed[1].length-1]=view.param;view.systemSignature=null;host.replaceChildren();systemIterationLab(host,d,changed,options)}else redraw()},true);body.append(extras)}
  }
  prev.disabled=index===0;next.disabled=index===timeline.steps.length-1;count.textContent=`Laboratorio: ${index+1} / ${timeline.steps.length}`;
 };
 prev.onclick=()=>{view.systemIndex=Math.max(0,view.systemIndex-1);draw()};next.onclick=()=>{view.systemIndex=Math.min(timeline.steps.length-1,view.systemIndex+1);draw()};reset.onclick=()=>{purgeCharts();view.systemIndex=0;view.probeActive=false;draw()};draw();return {get scene(){return scene},redraw:draw};
}

function parabolaIterationLab(host,d){
 const v=state(d);v.parabolaIndex=v.parabolaIndex??0;v.parabolaTimeline=v.parabolaTimeline||buildSystemTimeline(d.matriz,d.variables);const timeline=v.parabolaTimeline,last=timeline.steps.length+3;
 const h=document.createElement('h3');h.textContent='Laboratorio: de los puntos a la parábola';host.append(h);
 const controls=document.createElement('div');controls.className='system-controls guided-controls';const prev=document.createElement('button');prev.textContent='← Anterior en laboratorio';const next=document.createElement('button');next.className='primary';next.textContent='Siguiente en laboratorio →';const reset=document.createElement('button');reset.textContent='Reiniciar laboratorio';const counter=document.createElement('output');counter.className='system-counter';controls.append(prev,next,reset,counter);host.append(controls);
 const body=document.createElement('div');host.append(body);
 function draw(){
  body.replaceChildren();const index=v.parabolaIndex,done=index===last;let title,text,stage;
  if(index===0){title='Inicio: solo los ejes';text='Añadiremos los tres puntos uno por uno. La parábola aparecerá únicamente al terminar de calcular sus coeficientes.'}
  else if(index<=3){title=`Añadimos el punto ${index}`;text=`El punto (${d.actividad.puntos[index-1].join(', ')}) es un dato del enunciado. Cada punto impone una ecuación a los coeficientes a, b y c.`}
  else{stage=timeline.steps[index-4];title=stage.title;text=stage.text;if(stage.final){title='Resultado: la parábola que pasa por los tres puntos';text='Con a = 5, b = −3 y c = −7, dibujamos p(x) = 5x² − 3x − 7. La curva pasa por los mismos tres puntos que añadimos al principio.'}}
  const intro=document.createElement('section');intro.className='system-instruction';const head=document.createElement('h4');head.textContent=title;const p=document.createElement('p');p.textContent=text;intro.append(head,p);if(stage?.calculation)note(intro,stage.calculation,'worked-equation');if(stage?.operation)note(intro,stage.operation,'worked-equation');body.append(intro);
  if(stage){const eq=document.createElement('div');eq.className='lab-equations';note(eq,'Sistema de los coeficientes a, b y c. No son los ejes x e y del gráfico de la curva.');stage.rows.forEach((r,i)=>note(eq,'E'+(i+1)+': '+labEquation(r,d.variables),'equation-label'));body.append(eq)}
  const plot=document.createElement('div');plot.className='system-plot';body.append(plot);drawParabolaActivity(plot,{...d,_visiblePoints:Math.min(index,3)},done);
  if(done){const answer=document.createElement('p');answer.className='system-result';answer.textContent='p(x) = 5x² − 3x − 7';body.append(answer)}
  prev.disabled=index===0;next.disabled=done;counter.textContent=`Laboratorio: ${index+1} / ${last+1}`;
 }
 prev.onclick=()=>{v.parabolaIndex=Math.max(0,v.parabolaIndex-1);draw()};next.onclick=()=>{v.parabolaIndex=Math.min(last,v.parabolaIndex+1);draw()};reset.onclick=()=>{purgeCharts();v.parabolaIndex=0;draw()};draw();
}

function geometryPrefix(rows,vs){const t=buildSystemTimeline(rows,vs),last=t.steps.findLastIndex(s=>s.construction);return {steps:t.steps.slice(0,last+1),reference:t.reference,original:t.original,reduced:t.original}}
function candidateIterationLab(host,d){
 const a=d.actividad,vs=d.variables;
 systemIterationLab(host,d,a.ecuaciones,{probe:false,nota:'La pregunta exige un punto de la forma indicada. Resolver las ecuaciones sin esa restricción no responde la pregunta.',timelineFactory:(rows)=>{
  const t=geometryPrefix(rows,vs),base={rows:t.original,shown:rows.length},values=[];const line={origen:a.origen,direccion:a.direccion};
  t.steps.push({...base,title:'Ahora imponemos la forma del candidato',text:`El punto debe ser (${a.origen.map((v,i)=>a.direccion[i]?'r':v).join(', ')}). La recta oscura representa solamente esos candidatos; estar en ella no garantiza cumplir las ecuaciones.`,candidateLine:line});
  rows.forEach((row,i)=>{
   const known=row.slice(0,-1).reduce((s,x,k)=>la(s,lm(lr(x),lr(a.origen[k]))),lr(0)),coef=row.slice(0,-1).reduce((s,x,k)=>la(s,lm(lr(x),lr(a.direccion[k]))),lr(0)),right=ls(lr(row.at(-1)),known);
   t.steps.push({...base,title:`Sustituimos el candidato en E${i+1}`,text:'Reemplazamos las coordenadas fijas por sus valores y conservamos r en la coordenada desconocida. Calculamos las multiplicaciones antes de sumar.',calculation:`${lf(known)} + (${lf(coef)})r = ${row.at(-1)}\n(${lf(coef)})r = ${row.at(-1)} − (${lf(known)}) = ${lf(right)}`,candidateLine:line});
   if(!lz(coef)){const r=ld(right,coef);values.push(r);const point=a.origen.map((x,k)=>ln(la(lr(x),lm(r,lr(a.direccion[k])))));t.steps.push({...base,title:`E${i+1} exige r = ${lf(r)}`,text:`Dividimos ambos miembros entre ${lf(coef)}. El punto T que marcamos cumple esta ecuación. Falta comparar con las exigencias de las demás.`,calculation:`r = (${lf(right)}) / (${lf(coef)}) = ${lf(r)}`,candidateLine:line,candidateProbe:point})}
  });
  const equal=values.length&&values.every(x=>lz(ls(x,values[0]))),solution=equal?a.origen.map((x,k)=>lf(la(lr(x),lm(values[0],lr(a.direccion[k]))))):null;
  t.kind=equal?'unica':'ilustracion';t.solution=solution;
  t.steps.push({...base,final:true,kind:t.kind,solution,candidateLine:line,title:equal?'El mismo valor sirve en todas las ecuaciones':'Las exigencias son incompatibles',text:equal?`Todas exigen r = ${lf(values[0])}. Comprobamos el punto en las ecuaciones originales.`:`Las ecuaciones requieren estos valores de r: ${values.map(lf).join(', ')}. Una misma r no puede tomar valores distintos a la vez. Por tanto no existe un punto de la forma pedida que cumpla todo el sistema.`,resultText:equal?`r = ${lf(values[0])}; S = (${solution.join(', ')})`:'No existe un valor de r que cumpla las tres condiciones.'});return t;
 }});
}
function combinationIterationLab(host,d){
 const vectors=[{name:'u',point:[1,-1,-1]},{name:'v',point:[-2,2,2]}],sum=vectors[0].point.map((x,i)=>x+vectors[1].point[i]),triple=sum.map(x=>3*x),vs=d.variables;
 systemIterationLab(host,d,d.matriz,{probe:false,nota:'Primero construimos los dos planos. Después comprobamos los dos vectores, calculamos su suma y el triple de esa suma, componente por componente.',timelineFactory:(rows)=>{
  const t=geometryPrefix(rows,vs),base={rows:t.original,shown:rows.length};
  const check=(name,point)=>rows.forEach((row,i)=>t.steps.push({...base,title:`Comprobamos ${name} en E${i+1}`,text:`Sustituimos las tres coordenadas del mismo vector. Primero multiplicamos y después sumamos. El resultado debe coincidir con el lado derecho ${row.at(-1)}.`,calculation:row.slice(0,-1).map((a,k)=>`(${a}) × (${point[k]})`).join(' + ')+' = '+row.slice(0,-1).reduce((s,a,k)=>s+a*point[k],0),candidateProbe:point}));
  for(const v of vectors)check(v.name,v.point);
  for(let k=0;k<3;k++)t.steps.push({...base,title:`Suma: calculamos la coordenada ${vs[k]}`,text:'Sumar vectores significa sumar coordenadas que ocupan la misma posición. No mezclamos una coordenada x con una y.',calculation:`(${vectors[0].point[k]}) + (${vectors[1].point[k]}) = ${sum[k]}`});check('u + v',sum);
  for(let k=0;k<3;k++)t.steps.push({...base,title:`Triple: multiplicamos la coordenada ${vs[k]} por 3`,text:'Multiplicar un vector por 3 exige multiplicar cada una de sus tres coordenadas por ese número.',calculation:`3 × (${sum[k]}) = ${triple[k]}`});check('3(u + v)',triple);
  t.kind='infinita';t.solution=null;t.steps.push({...base,final:true,kind:'infinita',title:'La suma y el triple también son soluciones',text:'Cada vector comprobado cumple las dos ecuaciones. La razón general es que los lados derechos son cero: al sumar o multiplicar soluciones, el resultado sigue dando cero. La justificación formal está en la solución escrita.',resultText:`u + v = (${sum.join(', ')}); 3(u + v) = (${triple.join(', ')})`,candidateProbe:triple});return t;
 }});
}
function theoryIterationLab(host,d){
 const homogeneous=d.id==='T.4',rows=homogeneous?[[1,1,0],[2,-1,0]]:[[1,2,8],[3,-4,4]],vs=['x','y'];
 systemIterationLab(host,{...d,variables:vs},rows,{probe:false,nota:'Ejemplo numérico para comprender el teorema. La demostración escrita justifica el resultado para cualquier sistema que cumpla las hipótesis; este dibujo por sí solo no lo demuestra.',timelineFactory:()=>{
  const t=geometryPrefix(rows,vs),copy=rows.map(r=>r.map(String)),solution=homogeneous?['0','0']:['4','2'];let transformed=copy.map(r=>r.slice());const push=(title,text,extra={})=>t.steps.push({title,text,rows:copy,shown:rows.length,...extra});
  if(d.id==='T.1'){
   push('Intercambiamos el orden de las dos condiciones','E1 pasará al lugar de E2 y E2 al de E1. No modificamos ningún coeficiente ni ningún lado derecho. Cumplir las dos condiciones no depende del orden en que se escriben.');transformed=[copy[1],copy[0]];
  }else if(d.id==='T.2'){
   push('Elegimos un multiplicador permitido: α = 2','El teorema exige α distinto de cero. Usamos 2 para mostrar qué significa multiplicar una ecuación completa. Debemos multiplicar ambos lados y todos los términos.');
   for(let j=0;j<3;j++)push(`Multiplicamos ${j<2?'el coeficiente de '+vs[j]:'el lado derecho'}`,`Tomamos el valor ${rows[0][j]} de E1 y lo multiplicamos por 2. La ecuación completa se actualizará después de calcular sus tres entradas.`,{calculation:`2 × (${rows[0][j]}) = ${2*rows[0][j]}`});transformed[0]=rows[0].map(x=>String(2*x));
  }else if(d.id==='T.3'){
   push('Reemplazaremos E2 por E2 + 2E1','Conservamos E1. Para cada columna sumaremos el valor de E2 con el doble del valor de E1. La operación será reversible porque podremos restar ese mismo doble.');
   for(let j=0;j<3;j++)push(`Calculamos ${j<2?'el coeficiente de '+vs[j]:'el lado derecho'}`,`Usamos únicamente los valores de la misma columna. Incluimos el lado derecho de la igualdad.`,{calculation:`(${rows[1][j]}) + 2 × (${rows[0][j]}) = ${rows[1][j]+2*rows[0][j]}`});transformed[1]=rows[1].map((x,j)=>String(x+2*rows[0][j]));
  }else{
   for(let i=0;i<2;i++)push(`Probamos x=0, y=0 en E${i+1}`,'Cualquier coeficiente multiplicado por cero da cero. Sumamos los dos productos y comprobamos el lado derecho.',{calculation:`(${rows[i][0]}) × 0 + (${rows[i][1]}) × 0 = 0 + 0 = 0`});
  }
  push('Observamos las condiciones después de la operación',homogeneous?'El origen cumple las dos ecuaciones del ejemplo. La prueba escrita usa coeficientes arbitrarios para establecer lo mismo en todos los sistemas homogéneos.':'Las ecuaciones transformadas conservan el punto común (4, 2). '+(d.id==='T.2'?'La recta escalada coincide con la original: cambió la escritura de la igualdad, no los puntos que la cumplen.':d.id==='T.1'?'Las rectas intercambiaron sus etiquetas, pero sus puntos no cambiaron.':'La segunda recta cambió, pero sigue pasando por la intersección con la recta conservada.'),{rows:transformed});
  push('Cómo deshacer el cambio',homogeneous?'La demostración no requiere encontrar los coeficientes: basta usar que a·0=0 para cualquier a.':'Para probar equivalencia hay que poder volver al sistema original. '+(d.id==='T.1'?'Intercambiamos otra vez las dos ecuaciones.':d.id==='T.2'?'Dividimos la ecuación transformada entre 2. Como 2 no es cero, recuperamos la igualdad original.':'Restamos 2E1 a la nueva E2; lo añadido y lo restado se cancelan.'),{rows:transformed});
  t.kind='unica';t.solution=solution;push('Comprobación del ejemplo',homogeneous?'El origen es una solución del ejemplo; la prueba general establece que siempre existe la solución nula, sin afirmar que sea la única.':'Volvemos al sistema original y comprobamos el mismo punto en sus dos condiciones. La demostración de la izquierda explica por qué la operación conserva todas las soluciones.',{final:true,kind:'unica',solution,resultText:homogeneous?'El ejemplo admite (0, 0). La existencia de otras soluciones depende de los coeficientes.':'El punto común del ejemplo sigue siendo S = (4, 2).'});return t;
 }});
}

// Laboratories share the same exact source rows used by the worked solutions.
const fmt=x=>Math.abs(x)<1e-9?'0':Number(x.toFixed(4)).toString();
function note(host,text,cls='graph-note'){const p=document.createElement('p');p.className=cls;p.textContent=text;host.append(p);return p}
function sliderControl(host,label,value,min,max,step,change){const lab=document.createElement('label');lab.className='lab-control';const title=document.createElement('span');title.textContent=label;const range=document.createElement('input');range.type='range';Object.assign(range,{min,max,step,value});range.setAttribute('aria-label',label);const out=document.createElement('output');out.textContent=fmt(Number(value));range.oninput=()=>{out.textContent=fmt(Number(range.value));change(Number(range.value))};lab.append(title,range,out);host.append(lab);return range}
function equationText(row,vs){let parts=[];row.slice(0,-1).forEach((v,i)=>{if(!v)return;parts.push((parts.length?(v<0?' − ':' + '):(v<0?'−':''))+(Math.abs(v)===1?'':fmt(Math.abs(v)))+vs[i])});return (parts.join('')||'0')+' = '+fmt(row.at(-1))}
function equationsBox(host,rows,vs,title){const box=document.createElement('div');box.className='lab-equations';if(title){const h=document.createElement('b');h.textContent=title;box.append(h)}rows.forEach((r,i)=>note(box,(i+1)+'. '+equationText(r,vs),'equation-label'));host.append(box);return box}
function residuals(host,rows,point,title){host.replaceChildren();if(title){const b=document.createElement('b');b.textContent=title;host.append(b)}let all=true;rows.forEach((row,i)=>{const terms=row.slice(0,-1).map((v,j)=>v*point[j]),lhs=terms.reduce((a,b)=>a+b,0),rhs=row.at(-1),ok=Math.abs(lhs-rhs)<1e-7;all=all&&ok;note(host,`Ecuación ${i+1}: ${row.slice(0,-1).map((v,j)=>'('+fmt(v)+')·('+fmt(point[j])+')').join(' + ')} = ${fmt(lhs)}. Se exige ${fmt(rhs)}. ${ok?'Cumple':'No cumple'} (diferencia: ${fmt(lhs-rhs)}).`,ok?'check pass':'check fail')});note(host,all?'Este punto cumple TODAS las ecuaciones: es una solución.':'Este punto no cumple todo el sistema: todavía no es una solución.',all?'takeaway pass':'takeaway fail');return all}
function probePanel(host,d,rows,redraw){const view=state(d),n=rows[0].length-1;if(!view.probe||view.probe.length!==n)view.probe=Array(n).fill(0);d._probe=view.probe;const box=document.createElement('section');box.className='probe-lab';const h=document.createElement('h3');h.textContent='Prueba un punto: ¿cumple todas las condiciones?';box.append(h);note(box,'Mueve cada coordenada. El punto T es una prueba opcional; abajo se sustituyen sus valores en cada ecuación. No es el marcador S de la solución. Estar sobre una sola superficie no basta.');const fields=[],ranges=[],checks=document.createElement('div');checks.setAttribute('aria-live','polite');const update=()=>{d._probe=view.probe;fields.forEach((q,i)=>q.value=fmt(view.probe[i]));ranges.forEach((q,i)=>{q.value=view.probe[i];q.parentElement.querySelector('output').textContent=fmt(view.probe[i])});residuals(checks,rows,view.probe,'Comprobación del punto móvil');redraw()};for(let i=0;i<n;i++){const known=d.solucion&&d.tipo==='unica'?rational(d.solucion[i]):0,extent=Math.max(5,Math.abs(known)*1.5+2),label=(d.variables||['x','y','z'])[i];const r=sliderControl(box,'Coordenada '+label,view.probe[i],-extent,extent,extent>100?1:.1,v=>{view.probe[i]=v;update()});ranges.push(r);const input=document.createElement('input');input.type='number';input.step='any';input.value=view.probe[i];input.setAttribute('aria-label','Valor exacto de '+label);input.oninput=()=>{const v=Number(input.value);if(input.value!==''&&Number.isFinite(v)){view.probe[i]=v;r.min=Math.min(Number(r.min),v);r.max=Math.max(Number(r.max),v);update()}};input.onchange=input.oninput;fields.push(input);box.append(input)}const origin=document.createElement('button');origin.textContent='Probar el origen';origin.onclick=()=>{view.probe=Array(n).fill(0);update()};box.append(origin);if(d._showSolution&&d.tipo==='unica'){const solved=document.createElement('button');solved.textContent='Situar el punto en la solución calculada';solved.onclick=()=>{view.probe=d.solucion.map(rational);update()};box.append(solved)}box.append(checks);host.append(box);d._updateProbe=update;update()}
function plotSystem(host,d,rows,options={}){return systemIterationLab(host,d,rows,options)}

function figuresLab(host,d){const view=state(d),lab=d.laboratorio,key=st+':'+micro;if(view.figureStep!==key){view.figureStep=key;const inc=d.pasos[st].titulo.match(/Inciso \(([abc])\)/);if(inc)view.case='abc'.indexOf(inc[1])}const select=document.createElement('select');select.setAttribute('aria-label','Inciso de la figura');lab.casos.forEach((c,i)=>{const op=document.createElement('option');op.value=i;op.textContent=c.nombre;select.append(op)});select.value=view.case||0;const label=document.createElement('label');label.textContent='Elige el inciso que quieres explorar ';label.append(select);host.append(label);note(host,'Reconstrucción cualitativa de la figura del libro: estas ecuaciones se eligen para reproducir el tipo de intersección. El enunciado no proporciona coordenadas ni ecuaciones de sus planos.');const body=document.createElement('div');host.append(body);const draw=()=>{body.replaceChildren();const c=lab.casos[view.case||0],scene={...d,...c,variables:['x','y','z'],_showSolution:true};if(c.linea)scene.linea=c.linea;plotSystem(body,scene,c.matriz,{nota:c.nota});if(c.linea){sliderControl(body,'Parámetro t sobre la recta común',view.lineParam||0,-4,4,.1,t=>{view.lineParam=t;view.probeActive=true;view.probe=c.linea.origen.map((x,i)=>x+t*c.linea.direccion[i]);draw()})}if(d.imagen){const details=document.createElement('details'),summary=document.createElement('summary'),img=document.createElement('img');summary.textContent='Comparar con la figura original del libro';img.src=d.imagen;img.alt='Figura original del ejercicio '+d.id;details.append(summary,img);body.append(details)}};select.onchange=()=>{view.case=Number(select.value);view.probe=[0,0,0];draw()};draw()}

let matrixClock=null;
function clearMatrixClock(){if(matrixClock!==null)clearInterval(matrixClock);matrixClock=null}
const mxNumber=v=>typeof v==='number'?v:rational(v);
const mxCopy=M=>M.map(r=>r.map(mxNumber));
const mxT=M=>M[0].map((_,j)=>M.map(r=>r[j]));
const mxScale=(k,M)=>M.map(r=>r.map(x=>k*x));
function mxSum(A,B,subtract=false,binary=false){if(A.length!==B.length||A[0].length!==B[0].length)throw Error(`La operación no está definida: ${A.length} por ${A[0].length} y ${B.length} por ${B[0].length}.`);return A.map((r,i)=>r.map((x,j)=>{let q=x+(subtract?-1:1)*B[i][j];return binary?((q%2)+2)%2:q}))}
function mxTree(t,sources){if(t.op==='mat')return mxCopy(sources[t.nombre]);let ms=t.args.map(x=>mxTree(x,sources));if(t.op==='transpose')return mxT(ms[0]);if(t.op==='scale')return mxScale(mxNumber(t.k),ms[0]);return mxSum(ms[0],ms[1],['sub','binsub'].includes(t.op),['binadd','binsub'].includes(t.op))}
function matrixGrid(host,title,M,selected,click,formatter){
 const box=document.createElement('figure');box.className='matrix-figure';const caption=document.createElement('figcaption');caption.textContent=title+` · ${cantidad(M.length,'fila','filas')}, ${cantidad(M[0].length,'columna','columnas')}`;box.append(caption);
 const wrap=document.createElement('div');wrap.className='numbered-matrix';const cols=document.createElement('div');cols.className='matrix-column-numbers';cols.style.gridTemplateColumns=`repeat(${M[0].length},minmax(40px,1fr))`;M[0].forEach((_,j)=>{const x=document.createElement('span');x.textContent=j+1;cols.append(x)});const rows=document.createElement('div');rows.className='matrix-row-numbers';M.forEach((_,i)=>{const x=document.createElement('span');x.textContent=i+1;rows.append(x)});
 const frame=document.createElement('div');frame.className='matrix-board';frame.style.gridTemplateColumns=`repeat(${M[0].length},minmax(40px,1fr))`;
 M.forEach((r,i)=>r.forEach((x,j)=>{const cell=document.createElement(click?'button':'span');cell.className='matrix-cell'+(selected&&selected[0]===i&&selected[1]===j?' selected':'');cell.dataset.row=i;cell.dataset.col=j;cell.textContent=formatter?formatter(x):typeof x==='number'?fmt(x):String(x).replaceAll('sqrt(2)','√2').replaceAll('*','·');cell.setAttribute('aria-label',`${title}, fila ${i+1}, columna ${j+1}: ${cell.textContent}`);if(click)cell.onclick=()=>click(i,j);frame.append(cell)}));wrap.append(cols,rows,frame);box.append(wrap);host.append(box);return box
}
function labSelect(host,label,choices,value,onChange){const lab=document.createElement('label');lab.className='lab-select';lab.textContent=label+' ';const select=document.createElement('select');select.setAttribute('aria-label',label);choices.forEach(([key,text])=>{const o=document.createElement('option');o.value=key;o.textContent=text;select.append(o)});select.value=value;select.onchange=()=>onChange(select.value);lab.append(select);host.append(lab);return select}

/* Recorrido docente continuo: la misma flecha cubre TODOS los casos y casillas.
   Los valores y las cuentas provienen del cálculo exacto de Python. */
function teachingNavigation(host,d,timeline,key,drawStage,cases){
 const v=state(d);v[key]=v[key]??0;v[key]=Math.min(v[key],timeline.length-1);host.dataset.labKind=key;host.dataset.labTotal=timeline.length;
 const header=document.createElement('header');header.className='workshop-header';note(header,'LABORATORIO GUIADO','eyebrow');const h=document.createElement('h3');h.textContent='Lo hacemos juntos, desde el principio';header.append(h);note(header,'Lee la explicación y pulsa Siguiente. La misma flecha continúa por todas las cuentas, casillas e incisos. Puedes volver atrás para revisar cada cambio.');host.append(header);
 const tabs=document.createElement('div');tabs.className='case-route';tabs.setAttribute('aria-label','Todos los casos del laboratorio');host.append(tabs);
 const controls=document.createElement('div');controls.className='workshop-controls';const prev=document.createElement('button'),next=document.createElement('button'),reset=document.createElement('button'),status=document.createElement('output');prev.textContent='← Anterior';next.className='primary workshop-next';next.textContent='Siguiente →';reset.textContent='Empezar de nuevo';status.setAttribute('aria-live','polite');controls.append(prev,next,reset,status);host.append(controls);
 const body=document.createElement('div');body.className='workshop-body';host.append(body);
 function draw(){
  const index=v[key],s=timeline[index];host.dataset.labIndex=index;host.dataset.case=s.case??0;host.dataset.phase=s.phase||s.kind;prev.disabled=index===0;next.disabled=index===timeline.length-1;status.textContent=`Avance ${index+1} de ${timeline.length}`;next.textContent=index===timeline.length-1?'Recorrido terminado':s.kind==='caseEnd'?'Continuar con el siguiente caso →':'Siguiente →';
  tabs.replaceChildren();(cases||[]).forEach((c,k)=>{const start=timeline.findIndex(q=>q.case===k),end=timeline.findLastIndex(q=>q.case===k),b=document.createElement('button');b.textContent=`${k+1}. ${c.nombre} ${index>end?'✓':''}`;b.className='case-tab';b.setAttribute('aria-current',s.case===k?'step':'false');b.onclick=()=>{v[key]=Math.max(0,start);draw()};tabs.append(b)});
  body.replaceChildren();const step=document.createElement('section');step.className='workshop-explanation';const tag=document.createElement('p');tag.className='eyebrow';tag.textContent=s.label||'Una operación, una razón';const title=document.createElement('h4');title.textContent=s.title;const text=document.createElement('p');text.textContent=s.text;step.append(tag,title,text);if(s.formula){const eq=document.createElement('div');eq.className='worked-equation';eq.textContent=s.formula;step.append(eq)}body.append(step);drawStage(body,s,index,timeline);
  if(s.check){const why=document.createElement('div');why.className='takeaway';why.textContent=s.check;body.append(why)}
 }
 prev.onclick=()=>{v[key]=Math.max(0,v[key]-1);draw()};next.onclick=()=>{v[key]=Math.min(timeline.length-1,v[key]+1);draw()};reset.onclick=()=>{v[key]=0;purgeCharts();draw()};draw();
}
function cantidad(n,uno,varios){return n+' '+(n===1?uno:varios)}
function productLab13(host,d){
 clearMatrixClock();host.replaceChildren();const lab=d.laboratorio;
 if(lab.modo==='suma'){lessonWorkshop(host,d);return}
 const cases=d.detalle_productos||[],timeline=[];
 for(let k=0;k<cases.length;k++){
  const c=cases[k],A=c.A,B=c.B,put=(kind,title,text,extra={})=>timeline.push({case:k,kind,title,text,label:c.nombre,...extra});
  put('dimensions','Primero comprobamos si este producto existe',`El primer factor tiene ${cantidad(A.length,'fila','filas')} y ${cantidad(A[0].length,'columna','columnas')}. El segundo tiene ${cantidad(B.length,'fila','filas')} y ${cantidad(B[0].length,'columna','columnas')}. Deben coincidir las columnas del primero con las filas del segundo.`,{formula:`${A.length} × ${A[0].length}   por   ${B.length} × ${B[0].length}`,check:c.error?c.error:`Sí coinciden: ${A[0].length} = ${B.length}. El resultado tendrá ${cantidad(A.length,'fila','filas')} y ${cantidad(B[0].length,'columna','columnas')}.`});
  if(c.error){put('caseEnd','Este producto no está definido',c.error+' No hay una casilla que podamos calcular. El siguiente avance continúa con el siguiente caso.');continue}
  for(let q=0;q<c.cuentas.length;q++){
   const entry=c.cuentas[q],i=entry.i-1,j=entry.j-1,n=entry.pares.length,ctx={cell:q,i,j};
   put('select',`Buscamos la casilla (${i+1}, ${j+1})`,`La fila ${i+1} del primer factor se lee de izquierda a derecha. La columna ${j+1} del segundo se lee de arriba abajo. Las marcas muestran exactamente de dónde tomaremos los números. La casilla de destino sigue pendiente.`,{...ctx,formula:`Fila ${i+1}: [ ${A[i].join(' ; ')} ]
Columna ${j+1}: [ ${B.map(r=>r[j]).join(' ; ')} ]`,check:'La fila elegida determina la fila del resultado; la columna elegida determina su columna. Empezamos una suma nueva desde cero.'});
   let accumulated=lr(0); // valores racionales; para raíces se usa la expansión exacta en texto.
   for(let t=0;t<n;t++){
    const [a,b,p]=entry.pares[t];let before,after;
    try{before=lf(accumulated);accumulated=la(accumulated,lr(p));after=lf(accumulated)}catch(e){before=t===0?'0':entry.pares.slice(0,t).map(x=>'('+x[2]+')').join(' + ');after=t===n-1?entry.total:entry.pares.slice(0,t+1).map(x=>'('+x[2]+')').join(' + ')}
    put('multiply',`Multiplicamos la pareja ${t+1} de ${n}`,`Tomamos la entrada (${i+1}, ${t+1}) del primer factor: ${a}. Su pareja es la entrada (${t+1}, ${j+1}) del segundo: ${b}. Solo multiplicamos esos dos números.`,{...ctx,term:t,formula:`(${a}) × (${b}) = ${p}`,before,after,check:`El producto ${p} aún no está sumado. La suma anterior era ${before}.`});
    put('accumulate',`Añadimos ${p} a lo que llevamos`,`Multiplicar y sumar son acciones distintas. Ya calculamos el producto de esta pareja; ahora lo añadimos al acumulado. ${t<n-1?'Después repetiremos la regla con la pareja siguiente.':'Ya procesamos todas las parejas de esta casilla.'}`,{...ctx,term:t,formula:`${before} + (${p}) = ${after}`,before,after});
   }
   if(c.binario)put('modulo','Convertimos la suma usual en un bit',`La suma de productos es ${entry.total}. Dividimos ese entero entre 2 y guardamos el resto. Un total par tiene resto 0; uno impar tiene resto 1.`,{...ctx,formula:`${entry.total} = 2 × ${Math.floor(Number(entry.total)/2)} + ${entry.valor}
Resto = ${entry.valor}`,check:'La suma usual y el resto son números distintos cuando el total es mayor que 1. El resultado binario es el resto.'});
   put('save',`Escribimos ${entry.valor} en (${i+1}, ${j+1})`,`Terminamos las ${n} multiplicaciones y sus sumas. Guardamos el resultado únicamente en esta posición. ${q<c.cuentas.length-1?'El siguiente avance escogerá la siguiente casilla.':'La matriz de este caso ya está completa.'}`,{...ctx,formula:`Resultado[${i+1}, ${j+1}] = ${entry.valor}`});
  }
  put('caseEnd','Revisamos el resultado completo',`Completamos las ${c.cuentas.length} entradas de ${c.nombre}. ${c.binario?'Cada entrada es un resto módulo 2.':''} ${lab.casos[k]?.nota||''}`,{check:k<cases.length-1?'Todavía quedan casos: pulsa la misma flecha para continuar.':'Has recorrido todos los casos del laboratorio. Compara con la conclusión del desarrollo.'});
 }
 timeline.push({case:cases.length-1,kind:'exerciseEnd',label:'Conclusión del ejercicio',title:'Respondemos lo que pide el enunciado',text:d.resultado,check:'Este es el resultado del ejercicio completo. Compara cada inciso con las cuentas que acabamos de recorrer.'});
 teachingNavigation(host,d,timeline,'productIndex',(body,s,index)=>{
  if(s.kind==='exerciseEnd')return;
  const c=cases[s.case],A=c.A,B=c.B,completed=timeline.slice(0,index+1).filter(q=>q.case===s.case&&q.kind==='save'),partial=A.map(()=>B[0].map(()=>'?'));
  for(const q of completed)partial[q.i][q.j]=c.cuentas[q.cell].valor;
  const inputs=document.createElement('div');inputs.className='factor-pair';body.append(inputs);const ga=matrixGrid(inputs,'Primer factor',A,null,null),symbol=document.createElement('div');symbol.className='factor-symbol';symbol.textContent='×';inputs.append(symbol);const gb=matrixGrid(inputs,'Segundo factor',B,null,null);
  if(s.i!==undefined){for(const el of ga.querySelectorAll('.matrix-cell')){const r=Number(el.dataset.row),col=Number(el.dataset.col);el.classList.toggle('row-active',r===s.i);el.classList.toggle('pair-focus',r===s.i&&col===s.term)}for(const el of gb.querySelectorAll('.matrix-cell')){const r=Number(el.dataset.row),col=Number(el.dataset.col);el.classList.toggle('col-active',col===s.j);el.classList.toggle('pair-focus',r===s.term&&col===s.j)}}
  if(!c.error){matrixGrid(body,'Resultado · las casillas pendientes llevan ?',partial,s.i!==undefined?[s.i,s.j]:null,null);if(s.i!==undefined){const entry=c.cuentas[s.cell],ledger=document.createElement('section');ledger.className='calculation-ledger';const h=document.createElement('h4');h.textContent='Cuaderno de esta casilla';ledger.append(h);for(let t=0;t<entry.pares.length;t++){const p=entry.pares[t],computed=s.kind==='save'||s.kind==='modulo'||t<(s.term??-1)||t===s.term,added=s.kind==='save'||s.kind==='modulo'||t<(s.term??-1)||(t===s.term&&s.kind==='accumulate');note(ledger,`${t+1}. (${p[0]}) × (${p[1]}) = ${computed?p[2]:'?'}${added?' · ya sumado':computed?' · falta añadirlo a la suma':''}`)}body.append(ledger)}}
 },cases);
}
function operationLab12(host,d){
 clearMatrixClock();host.replaceChildren();const cases=d.programa_matrices||[],timeline=[];
 for(let k=0;k<cases.length;k++){
  const c=cases[k],put=(kind,title,text,extra={})=>timeline.push({case:k,kind,title,text,label:c.nombre,...extra});
  put('dimensions','Leemos la expresión y sus paréntesis','Cada operación se hará con las matrices del enunciado. Primero terminamos lo que está dentro de los paréntesis; después usamos ese resultado en la operación siguiente.',{formula:c.nombre});
  if(c.error){put('caseEnd','Aquí se detiene el cálculo',c.error,{check:'No se añaden ceros ni se recortan matrices para forzar una suma. La expresión no está definida.'});continue}
  for(let n=0;n<c.nodos.length;n++){
   const node=c.nodos[n];
   put('node',`Operación ${n+1}: ${node.nombre}`,node.op==='transpose'?'Transponer cambia las posiciones: cada fila se convierte en columna. Los valores se conservan.':node.op==='scale'?'Un escalar es un número. Debemos multiplicar todas las entradas de la matriz por ese número.':'Sumar o restar matrices exige el mismo tamaño. Usamos siempre las dos entradas de una misma posición.',{node:n});
   for(let q=0;q<node.cuentas.length;q++){
    const cell=node.cuentas[q],extra={node:n,cell:q,i:cell.i,j:cell.j};
    put('select',`Elegimos la casilla (${cell.i+1}, ${cell.j+1})`,'Los índices indican la posición de destino. Las marcas muestran las entradas que necesitamos para calcularla.',{...extra,formula:cell.expresion});
    put('calculate','Efectuamos la operación con sus signos',node.op==='transpose'?'El número no cambia: solo intercambiamos fila y columna.':cell.binario?'Primero obtenemos el total usual; luego lo convertimos en su resto entre 2.':'Conservamos los signos de cada entrada. Los paréntesis distinguen el signo de un número del signo de la operación.',{...extra,formula:cell.expresion+' = '+cell.usual+(cell.binario?' → resto módulo 2: '+cell.valor:'')});
    put('save',`Guardamos ${cell.valor}`,`Escribimos ${cell.valor} en la fila ${cell.i+1}, columna ${cell.j+1}. Las casillas pendientes se mantienen con ?.`,{...extra});
   }
  }
  put('caseEnd','Comprobamos este inciso','La matriz final conserva las posiciones calculadas y el tamaño que corresponde a la operación. '+(k<cases.length-1?'La misma flecha continúa con el siguiente inciso.':'Ya revisamos todos los incisos.'));
 }
 teachingNavigation(host,d,timeline,'matrixIndex',(body,s,index)=>{
  const c=cases[s.case];if(c.error){for(const [name,M]of Object.entries(d.laboratorio.fuentes))matrixGrid(body,name,M,null,null);return}
  const n=s.node??(s.kind==='caseEnd'?c.nodos.length-1:0),node=c.nodos[n];if(!node)return;const cell=node.cuentas[s.cell??0];const inputs=document.createElement('div');inputs.className='input-matrices';body.append(inputs);for(const entry of node.entradas)matrixGrid(inputs,entry.nombre,entry.filas,s.cell!==undefined?cell.origen:null,null);
  const partial=node.resultado.map(r=>r.map(()=>'?'));for(const step of timeline.slice(0,index+1))if(step.case===s.case&&step.node===n&&step.kind==='save')partial[step.i][step.j]=node.cuentas[step.cell].valor;
  matrixGrid(body,'Resultado que construimos',partial,s.i!==undefined?[s.i,s.j]:null,null);
 },cases);
}
function lessonWorkshop(host,d){
 clearMatrixClock();host.replaceChildren();const timeline=[];
 d.pasos.filter(s=>!s.solo_web).forEach((s,i)=>{
  timeline.push({kind:'read',title:s.titulo,text:s.texto,step:i,html:'',label:'Trabajamos con el enunciado de este ejercicio'});
  // Cada bloque enseña una acción real del desarrollo, en el orden en que se resuelve.
  const holder=document.createElement('div');holder.innerHTML=s.html;for(const child of holder.children){
   if(child.classList.contains('teaching-table-wrap')){const head=child.querySelector('thead').outerHTML;for(const tr of child.querySelectorAll('tbody tr'))timeline.push({kind:'detail',title:s.titulo,text:'Leemos una fila de la cuenta: localizamos los datos, efectuamos la operación y comparamos su resultado.',step:i,html:'<table class="teaching-table">'+head+'<tbody>'+tr.outerHTML+'</tbody></table>'});}
   else timeline.push({kind:'detail',title:s.titulo,text:'Seguimos el desarrollo del mismo ejercicio. Lee la explicación de esta operación antes de avanzar.',step:i,html:child.outerHTML});
  }
 });
 if(!timeline.length)timeline.push({kind:'read',title:'Leemos el ejercicio',text:d.enunciado});
 timeline.push({kind:'caseEnd',title:'Cerramos el recorrido',text:d.resultado,check:'La conclusión debe responder todas las condiciones del enunciado. Puedes volver atrás para revisar cualquiera de las operaciones.'});
 teachingNavigation(host,d,timeline,'lessonIndex',(body,s)=>{if(s.html){const panel=document.createElement('div');panel.className='lesson-lab-content';panel.innerHTML=s.html;for(const x of panel.querySelectorAll('details'))x.open=true;body.append(panel)}},[]);
}

function renderStatement(d){
 const host=$('statementtext'),parts=d.enunciado.split(/(\([a-z]\))/g);
 host.replaceChildren();
 if(parts.length<5){host.textContent=d.enunciado;return}
 const intro=document.createElement('span');intro.textContent=parts[0];host.append(intro);
 const list=document.createElement('ol');list.type='a';list.className='inciso-list';
 for(let i=1;i<parts.length;i+=2){const li=document.createElement('li');li.textContent=(parts[i+1]||'').trim();list.append(li)}host.append(list);
}
let lessonNavigationKey=null;
function updateLessonNavigation(d){
 if(lessonNavigationKey!==d.clave){
  lessonNavigationKey=d.clave;
  $('stepselect').replaceChildren();$('incisoselect').replaceChildren();
  const base=document.createElement('option');base.value=0;base.textContent='Desde el principio';$('incisoselect').append(base);
  const seen=new Set();
  d.pasos.forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=`${i+1}. ${s.titulo}`;$('stepselect').append(o);const inc=s.inciso??s.caso;if(inc!==undefined&&inc!==null&&!seen.has(String(inc))){seen.add(String(inc));const opt=document.createElement('option');opt.value=i;opt.textContent=s.inciso?`Inciso (${s.inciso})`:`Inciso ${Number(inc)+1}`;$('incisoselect').append(opt)}});
  if($('incisoselect').options.length>1&&$('incisoselect').options[1].value==='0')$('incisoselect').options[0].remove();
  $('complete').open=false;
 }
 $('stepselect').value=st;
 const active=[...$('incisoselect').options].filter(o=>Number(o.value)<=st).at(-1);if(active)$('incisoselect').value=active.value;
}
$('stepselect').onchange=()=>{stop();st=Number($('stepselect').value);micro=0;render();$('stepcard').scrollTop=0};
$('incisoselect').onchange=()=>{stop();st=Number($('incisoselect').value);micro=0;render();$('stepcard').scrollTop=0};
window.addEventListener('hashchange',()=>{const k=location.hash.slice(1);if(k==='inicio'){if($('home').hidden)showHome();return}const i=DATA.findIndex(d=>d.clave===k);if(i>=0&&(i!==ex||!$('home').hidden))choose(i)});

/* El contenido se descubre de una cuenta a la vez y conserva el estado previo. */
let micro=0,guidedKey=null,guidedCount=1;
function guidedUnits(host){
 const units=[];
 for(const child of host.children){
  if(child.classList.contains('teaching-table-wrap')){
   const rows=[...child.querySelectorAll('tbody tr')];
   if(rows.length){for(const row of rows)units.push({el:row,parent:child});continue}
  }
  units.push({el:child});
 }
 return units;
}
function renderGuidedLesson(d){
 const s=d.pasos[st],host=$('stepmath'),full=$('readingmode').value==='full';guidedCount=1;micro=0;
 const key=d.clave+':'+(full?'full':st);if(guidedKey!==key){guidedKey=key;host.replaceChildren();
  if(full){d.pasos.forEach((p,i)=>{const article=document.createElement('article');article.className='teacher-step';article.dataset.step=i;const number=document.createElement('p');number.className='eyebrow';number.textContent=`Paso ${i+1} de ${d.pasos.length}`;const title=document.createElement('h3');title.textContent=p.titulo;const text=document.createElement('p');text.textContent=p.texto;const detail=document.createElement('div');detail.innerHTML=p.html;for(const x of detail.querySelectorAll('details'))x.open=true;article.append(number,title,text,detail);host.append(article)})}
  else{host.innerHTML=s.html;for(const x of host.querySelectorAll('details'))x.open=true}
 }
 if(full){$('steptitle').textContent='Solución completa, explicada desde cero';$('steptext').textContent='Todos los pasos y casos están a la vista. Lee en orden; cada cuenta explica de dónde salen los números. El laboratorio de la derecha permite repetir las operaciones con una sola flecha.'}
 $('guidecontext').replaceChildren();$('microstatus').textContent=full?'Lectura completa: no hay cuentas ni casos ocultos.':'Este paso se muestra completo. Pulsa Siguiente para continuar.';$('allstep').hidden=true;
 $('prev').disabled=st===0;$('next').disabled=st===d.pasos.length-1;$('counter').textContent=`Paso ${st+1} de ${d.pasos.length}`;$('next').textContent='Siguiente paso →';$('stepcard').dataset.micro='0';
 host.querySelectorAll('.teacher-step').forEach((el,i)=>el.classList.toggle('current-reading',i===st));
}
$('readingmode').onchange=()=>{guidedKey=null;render()};

function advanceGuided(delta){
 if(delta>0){if(micro<guidedCount-1)micro++;else if(st<DATA[ex].pasos.length-1){st++;micro=0}}
 else if(micro>0)micro--;else if(st>0){st--;micro=Infinity}
 render();if($('readingmode').value==='full')$('stepmath').querySelector('[data-step="'+st+'"]')?.scrollIntoView({block:'start'});
}
$('allstep').onclick=()=>{stop();micro=guidedCount-1;render()};

function renderTheoryFramework(d){
 const host=$('theoryframework');host.hidden=false;host.innerHTML=(d.formula?'<figure class="formula-card"><img src="'+d.formula.path+'" alt="'+escapeChapter(d.formula.alt)+'"><figcaption>'+escapeChapter(d.formula.alt)+'</figcaption></figure>':'')+'<details class="chapter-theory"><summary>Teoría de la sección '+d.seccion+' · conceptos para resolver</summary>'+window.KOLMAN_THEORY[d.seccion].map(([title,text])=>'<h3>'+escapeChapter(title)+'</h3><p>'+escapeChapter(text)+'</p>').join('')+'</details>';
}

$('timeline').oninput=()=>{stop();st=Number($('timeline').value);micro=0;render()};$('speed').onchange=stop;

let codeKey=null;
function renderMatlabCode(d){const host=$('matlabcode');$('matlabzip').hidden=d.seccion==='3.3';if(codeKey===d.clave)return;codeKey=d.clave;host.replaceChildren();if(!d.codigo_matlab)return;const h=document.createElement('h3');h.textContent='Código para MATLAB: '+d.archivo_matlab;const note=document.createElement('p');note.textContent='Puedes descargar este script o el paquete completo. Cada script incluye sus funciones auxiliares al final del archivo. Guarda el nombre original, abre su carpeta en MATLAB y pulsa Run. Los cálculos de MATLAB usan doble precisión; el PDF muestra el desarrollo exacto.';const link=document.createElement('a');link.className='download primary';link.textContent='Descargar '+d.archivo_matlab;link.href=URL.createObjectURL(new Blob([d.codigo_matlab],{type:'text/plain;charset=utf-8'}));urls.push(link.href);link.download=d.archivo_matlab;const details=document.createElement('details'),summary=document.createElement('summary'),pre=document.createElement('pre');summary.textContent='Ver código MATLAB';pre.textContent=d.codigo_matlab;details.append(summary,pre);host.append(h,note,link,details)}
function showHome(){if(chapterFrame)chapterFrame.contentWindow?.postMessage({type:'kolman-pause'},'*');stop();purgeCharts();clearMatrixClock();$('home').hidden=false;$('exerciseview').hidden=true;$('matlabzip').hidden=false;location.hash='inicio';window.scrollTo({top:0,behavior:'auto'})}
$('homebutton').onclick=showHome;
function sectionCards(){const box=$('sectioncards');for(const sec of [...new Set(DATA.map(d=>d.seccion))]){const ds=DATA.filter(d=>d.seccion===sec),card=document.createElement('article');card.className='card section-card';const title=document.createElement('h2');title.textContent='Sección '+sec;const p=document.createElement('p');p.textContent=({'3.1':'Definición y propiedades: 25 didácticos, 19 teóricos y cinco MATLAB.','3.2':'Cofactores y aplicaciones: 17 didácticos, 12 teóricos y tres MATLAB de las imágenes enviadas.','3.3':'Determinantes y cálculo: 18 didácticos y nueve teóricos. Sin MATLAB.'})[sec];const meta=document.createElement('p');meta.textContent=ds.length+' ejercicios con solución, simulación y PDF.';const link=document.createElement('a');link.className='download primary';link.href='#'+ds[0].clave;link.textContent='Entrar a la sección '+sec;link.onclick=e=>{e.preventDefault();choose(DATA.indexOf(ds[0]))};const pdfLink=document.createElement('a');pdfLink.className='download';pdfLink.textContent='PDF de la sección';bindCompactDownload(pdfLink,ASSETS.secciones[sec],'seccion-'+sec);card.append(title,p,meta,link,pdfLink);box.append(card)}}

function escapeChapter(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
let chapterFrame=null,chapterKey=null;
function resetChapterLab(){if(chapterFrame)chapterFrame.contentWindow?.postMessage({type:'kolman-reset'},'*');}
function chapterLab(d){
 const host=$('visual');host.hidden=false;$('lessongrid').classList.add('hasvisual');
 if(chapterKey!==d.clave||!chapterFrame?.isConnected){
  chapterKey=d.clave;host.replaceChildren();
  const h=document.createElement('h2');h.textContent='Laboratorio iterativo';
  const p=document.createElement('p');p.className='graph-note';p.textContent='Recorre las operaciones de este ejercicio. Puedes elegir un paso, avanzar, retroceder y reiniciar; el gráfico admite rotación.';
  chapterFrame=document.createElement('iframe');chapterFrame.className='chapter-lab-frame';chapterFrame.title='Laboratorio iterativo del ejercicio '+d.id;chapterFrame.src='laboratorio.html#'+d.clave;
  chapterFrame.onload=()=>chapterFrame.contentWindow?.postMessage({type:'kolman-step',step:st,theme:document.documentElement.dataset.theme},'*');
  host.append(h,p,chapterFrame);
 }
 chapterFrame.contentWindow?.postMessage({type:'kolman-step',step:st,theme:document.documentElement.dataset.theme},'*');
}
window.addEventListener('message',e=>{if(e.source!==chapterFrame?.contentWindow)return;if(e.data?.type==='kolman-height'&&Number.isFinite(e.data.height))chapterFrame.style.height=Math.min(3200,Math.max(580,e.data.height))+'px';});
$('source-statement').onclick=()=>{
 const d=DATA[ex];dialog('<h2>Enunciado original · Sección '+d.seccion+' · Ejercicio '+escapeChapter(d.id)+'</h2><p>Captura que enviaste del libro. Puedes ampliar la imagen; algunas capturas incluyen ejercicios vecinos.</p>'+d.sourceImages.map(src=>'<a href="'+src+'" target="_blank"><img class="source-page" src="'+src+'" alt="Enunciado y figuras originales del libro"></a>').join(''));
};
$('help').onclick=()=>dialog('<h2>Cómo estudiar con esta página</h2><ol><li>Lee el bloque Enunciado completo. El botón Ver enunciado del libro abre la captura original con sus figuras e incisos.</li><li>Elige leer toda la solución o estudiar un paso por vez.</li><li>Usa Siguiente, Anterior, el selector de incisos o la barra para recorrer la solución.</li><li>En el Laboratorio iterativo recorre inversiones, términos del determinante, menores, cofactores, adjuntas o cocientes de Cramer. Cada cuenta muestra los datos utilizados.</li><li>Reiniciar borra la ejecución actual y recupera los datos del ejercicio.</li><li>Puedes descargar el PDF general, por sección y de cada ejercicio.</li></ol>');
sectionCards();

const key=location.hash.slice(1)||DATA[0].clave,initial=DATA.findIndex(d=>d.clave===key);ex=initial<0?0:initial;nav();render();if(!location.hash||location.hash==='#inicio')showHome();
