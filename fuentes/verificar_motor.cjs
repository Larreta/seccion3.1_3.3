// Executes the actual laboratory JavaScript with a minimal DOM adapter.
// This validates arithmetic and control handlers; it is not a browser layout test.
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.resolve(__dirname,'..');const all=JSON.parse(fs.readFileSync(path.join(root,'fuentes/contenido.json'),'utf8')).exercises;
const outputs=[];
for(const exercise of all){
 const elements=new Map();const get=id=>{if(!elements.has(id))elements.set(id,{id,value:'',innerHTML:'',textContent:'',hidden:false,className:'',style:{},getBoundingClientRect:()=>({width:450,height:700}),setPointerCapture:()=>{},click(){this.onclick?.({});},getContext:()=>new Proxy({},{get:()=>()=>{}})});return elements.get(id);};
 const document={getElementById:get,querySelectorAll:()=>[],querySelector:()=>get('query'),addEventListener:()=>{},createElement:()=>({click(){}})};
 const env={document,window:{ALGEBRA_DATA:all,addEventListener:()=>{}},location:{hash:'#'+exercise.clave},parent:{postMessage:()=>{}},devicePixelRatio:1,ResizeObserver:class{observe(){}},setTimeout:()=>{},setInterval:()=>1,clearInterval:()=>{},Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:()=>{}},console};
 vm.createContext(env);let js=fs.readFileSync(path.join(root,'laboratorio.js'),'utf8');js=js.replace('reset(true);',''); // load the real engine without initial control construction
 vm.runInContext(js,env);
 for(let ci=0;ci<exercise.lab.cases.length;ci++){
  const c=exercise.lab.cases[ci];env.caseInput=c;
  vm.runInContext(`activeCase=caseInput;workingA=caseInput.A&&!caseInput.encoded?rm(caseInput.A):[];workingB=caseInput.b&&!caseInput.encodedB?rm(caseInput.b):[];permutation=(caseInput.p||[]).slice();parameter=R.parse(caseInput.sample||0);method=caseInput.field===2?'permutation':caseInput.method||'elimination';build();`,env);
  const result=vm.runInContext(`({last:timeline.at(-1),steps:timeline.length,cofactors:timeline.findLast(s=>s.cofactors)?.cofactors,selectedCofactors:timeline.findLast(s=>s.selectedCofactors)?.selectedCofactors,adjugate:timeline.find(s=>s.adjugate)?.adjugate,inverse:timeline.find(s=>s.inverse)?.inverse})`,env);
  const plain=JSON.parse(JSON.stringify(result,(_,v)=>typeof v==='bigint'?String(v):v));
  function strings(A){return A?.map(r=>r.map(v=>v.d==='1'?v.n:v.n+'/'+v.d));}
  for(const key of ['cofactors','adjugate','inverse'])plain[key]=strings(plain[key]);
  if(plain.last.solution)plain.last.solution=strings(plain.last.solution);
  outputs.push({key:exercise.clave,case:ci,...plain});
  // Verify independent navigation and the newly added answer control.
  vm.runInContext(`idx=0;render();$('next').onclick();if(idx!==Math.min(1,timeline.length-1))throw Error('next');$('prev').onclick();if(idx!==0)throw Error('prev');$('final').onclick();if(idx!==timeline.length-1)throw Error('final');$('first').onclick();if(idx!==0)throw Error('first');`,env);
  if(exercise.lab.type==='determinant')for(const how of ['elimination','cofactor','permutation']){
   if(c.field===2&&how!=='permutation')continue;
   env.how=how;const ans=vm.runInContext(`timeline=[];detTimeline(workingA,how,activeCase.field||0).toString()`,env);
   if(ans!==plain.last.result)throw Error(exercise.clave+' method mismatch '+how);
  }
 }
}
fs.writeFileSync(path.join(root,'fuentes/verificacion_motor.json'),JSON.stringify(outputs,null,2));console.log('Motor JavaScript:',all.length,'ejercicios,',outputs.length,'casos. Navegación y métodos concordantes.');
