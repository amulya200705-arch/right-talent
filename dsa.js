/* DSA Lab: sorting (Bubble, Merge), candidate CRUD and LocalStorage */
const STORE='nexus-dsa-candidates';
const COMPLEXITY={bubble:['Bubble Sort','O(n)','O(n²)','O(n²)','O(1)'],merge:['Merge Sort','O(n log n)','O(n log n)','O(n log n)','O(n)']};
let run={steps:[],i:0,timer:null};

// LocalStorage: save after every re-render
const baseRender=renderAll;
renderAll=function(){baseRender();try{localStorage.setItem(STORE,JSON.stringify(candidates))}catch(e){toast('Could not save: browser storage is full or blocked.')}renderRecords()};

const keyOf=c=>{const k=$('#sortKey').value;return k==='name'?c.name.toLowerCase():Number(c[k])};

// Each algorithm records a snapshot for every comparison and move
function recorder(){
  const s={steps:[],comparisons:0,swaps:0,writes:0};
  s.log=(a,active,note)=>s.steps.push({a:[...a],active,note,c:s.comparisons,s:s.swaps,w:s.writes});
  return s;
}
function bubbleSort(input){
  const a=[...input],r=recorder();r.log(a,[],'Start');
  for(let end=a.length-1;end>0;end--){
    let swapped=false;
    for(let j=0;j<end;j++){
      r.comparisons++;r.log(a,[j,j+1],`Compare ${a[j].name} and ${a[j+1].name}`);
      if(keyOf(a[j])>keyOf(a[j+1])){[a[j],a[j+1]]=[a[j+1],a[j]];r.swaps++;r.writes+=2;swapped=true;r.log(a,[j,j+1],'Swap them')}
    }
    if(!swapped)break;
  }
  r.log(a,[],'Sorted');return r;
}
function mergeSort(input){
  const a=[...input],r=recorder();r.log(a,[],'Start');
  (function sort(lo,hi){
    if(hi-lo<2)return;
    const mid=(lo+hi)>>1;sort(lo,mid);sort(mid,hi);
    const L=a.slice(lo,mid),R=a.slice(mid,hi);let i=0,j=0,k=lo;
    while(i<L.length||j<R.length){
      let left=j>=R.length;
      if(i<L.length&&j<R.length){r.comparisons++;left=keyOf(L[i])<=keyOf(R[j])}
      const pick=left?L[i++]:R[j++];a[k]=pick;r.writes++;
      // show unmerged items after the written one so no record appears twice
      const view=[...a.slice(0,k+1),...L.slice(i),...R.slice(j),...a.slice(hi)];
      r.log(view,[k],`Merge positions ${lo+1}–${hi}: place ${pick.name}`);k++;
    }
  })(0,a.length);
  r.log(a,[],'Sorted');return r;
}

function show(){
  const st=run.steps[run.i];if(!st){$('#bars').innerHTML='<p>Add a candidate to start sorting.</p>';return}
  const byName=$('#sortKey').value==='name';
  const max=Math.max(1,...st.a.map(c=>byName?1:keyOf(c)));
  $('#bars').innerHTML=st.a.map((c,i)=>`<div class="bar ${st.active.includes(i)?'on':''} ${st.note==='Sorted'?'done':''}"><b>${byName?'':keyOf(c)}</b><i style="height:${byName?40:Math.max(4,keyOf(c)/max*150)}px"></i><span>${escapeHTML(c.name.split(' ')[0])}</span></div>`).join('');
  $('#stepNote').textContent=st.note;
  $('#stats').innerHTML=[['Comparisons',st.c],['Swaps',st.s],['Array writes',st.w],['Step',`${run.i+1} / ${run.steps.length}`]].map(([k,v])=>`<div><strong>${v}</strong>${k}</div>`).join('');
}
function pause(){clearInterval(run.timer);run.timer=null;$('#play').textContent='Play'}
function prepare(){
  pause();const algo=$('#algo').value;
  const res=candidates.length?(algo==='bubble'?bubbleSort:mergeSort)(candidates):{steps:[]};
  run={steps:res.steps,i:0,timer:null};show();
  const [name,best,avg,worst,space]=COMPLEXITY[algo];
  $('#complexity').innerHTML=`<h3>${name} complexity</h3><p>Best ${best}<br>Average ${avg}<br>Worst ${worst}<br>Extra space ${space}</p><small>Figures describe the algorithm. The visualizer stores extra snapshots for replay.</small>`;
  const rows=[['bubble',bubbleSort],['merge',mergeSort]].map(([k,f])=>{const r=f(candidates);return `<tr><td>${COMPLEXITY[k][0]}</td><td>${r.comparisons}</td><td>${r.swaps}</td><td>${r.writes}</td><td>${r.steps.length}</td><td>${COMPLEXITY[k][3]}</td></tr>`});
  $('#compareRows').innerHTML=rows.join('');
}
const move=d=>{run.i=Math.max(0,Math.min(run.steps.length-1,run.i+d));show()};

// Candidate CRUD
function renderRecords(){
  if(!$('#records'))return;
  $('#records').innerHTML=candidates.map(c=>`<tr><td>${escapeHTML(c.name)}</td><td>${escapeHTML(c.role)}</td><td>${c.experience}</td><td>${c.match}%</td><td><button data-edit="${c.id}">Edit</button> <button data-sel="${c.id}">Select</button> <button data-del="${c.id}">Delete</button></td></tr>`).join('')||'<tr><td colspan="5">No records yet. Add one above.</td></tr>';
  prepare();
}
function resetForm(){$('#crud').reset();$('#cid').value='';$('#saveBtn').textContent='Add candidate'}
$('#crud').addEventListener('submit',e=>{
  e.preventDefault();
  const id=Number($('#cid').value),old=candidates.find(c=>c.id===id);
  const data={name:$('#cname').value.trim(),role:$('#crole').value.trim(),experience:Number($('#cexp').value),skills:$('#cskills').value.split(',').map(x=>x.trim()).filter(Boolean)};
  if(!data.name||!data.role){toast('Enter a name and a role.');return}
  const rec=scoreCandidate({location:'Not specified',email:'',summary:'Added manually.',education:'Not specified',...old,...data,id:old?id:Date.now()});
  candidates=old?candidates.map(c=>c.id===id?rec:c):[...candidates,rec];
  resetForm();renderAll();toast(old?'Candidate updated.':'Candidate added.');
});
$('#records').addEventListener('click',e=>{
  const {edit,del}=e.target.dataset;
  if(edit){const c=candidates.find(x=>x.id===Number(edit));$('#cid').value=c.id;$('#cname').value=c.name;$('#crole').value=c.role;$('#cexp').value=c.experience;$('#cskills').value=c.skills.join(', ');$('#saveBtn').textContent='Save changes';$('#cname').focus()}
  if(del&&confirm('Delete this candidate?')){candidates=candidates.filter(x=>x.id!==Number(del));compareIds=compareIds.filter(x=>Number(x)!==Number(del));resetForm();renderAll()}
});
$('#cancelBtn').addEventListener('click',resetForm);
$('#restore').addEventListener('click',()=>{if(confirm('Replace all records with the demo candidates?')){candidates=demoCandidates.map(c=>scoreCandidate({...c}));resetForm();renderAll()}});
$('#algo').addEventListener('change',prepare);$('#sortKey').addEventListener('change',prepare);
$('#next').addEventListener('click',()=>{pause();move(1)});$('#prev').addEventListener('click',()=>{pause();move(-1)});$('#reset').addEventListener('click',prepare);
$('#play').addEventListener('click',()=>{
  if(run.timer)return pause();
  if(run.i>=run.steps.length-1)run.i=0;
  $('#play').textContent='Pause';run.timer=setInterval(()=>{move(1);if(run.i>=run.steps.length-1)pause()},Number($('#speed').value)||500);
});

try{const saved=JSON.parse(localStorage.getItem(STORE));if(Array.isArray(saved))candidates=saved}catch(e){}
refreshScores();
