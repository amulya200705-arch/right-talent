/* DSA Lab part 2: searching, queue, heap, hash table */
const panel=`<div class="dsa-two">
<article class="panel"><h3>Searching: linear vs binary</h3><div class="row"><select id="sKey"><option value="name">Name</option><option value="match">Match score</option></select><input id="sVal" placeholder="Value to find" aria-label="Value to find"><button id="sGo">Search</button></div><div id="sOut"></div></article>
<article class="panel"><h3>Hash table (name lookup)</h3><div class="row"><input id="hVal" placeholder="Candidate name" aria-label="Candidate name"><button id="hGo">Lookup</button></div><p id="hOut"></p><div id="hTable"></div></article>
<article class="panel"><h3>Interview queue (FIFO)</h3><div class="row"><select id="qPick" aria-label="Candidate"></select><button id="qAdd">Enqueue</button><button id="qDel">Dequeue</button></div><div id="qOut" class="chips"></div><p id="qNote"></p></article>
<article class="panel"><h3>Max-heap (top match scores)</h3><div class="row"><button id="hpBuild">Build heap</button><button id="hpPop">Extract max</button></div><p id="hpNote"></p><div id="hpOut" class="chips"></div><div id="hpDone" class="chips"></div></article></div>`;
$('#view-dsa .panel:last-child').insertAdjacentHTML('beforebegin',panel);
const wrapRender=renderAll;
let queue=[],heap=[],popped=[];
renderAll=function(){wrapRender();drawHash();drawQueue();}
const chip=(t,cls='')=>`<span class="chip ${cls}">${escapeHTML(String(t))}</span>`;

// Searching
$('#sGo').addEventListener('click',()=>{
  const k=$('#sKey').value,raw=$('#sVal').value.trim().toLowerCase();if(!raw){toast('Enter a value to find.');return}
  const val=k==='name'?raw:Number(raw),key=c=>k==='name'?c.name.toLowerCase():c.match;
  let n=0,found=-1;for(let i=0;i<candidates.length;i++){n++;if(key(candidates[i])===val){found=i;break}}
  const sorted=[...candidates].sort((a,b)=>key(a)<key(b)?-1:key(a)>key(b)?1:0);
  let lo=0,hi=sorted.length-1,bn=0,bf=-1;const path=[];
  while(lo<=hi){const mid=(lo+hi)>>1;bn++;path.push(`[${lo}..${hi}] mid ${mid}`);if(key(sorted[mid])===val){bf=mid;break}key(sorted[mid])<val?lo=mid+1:hi=mid-1}
  $('#sOut').innerHTML=`<p>Linear search: ${found<0?'not found':'found at index '+found} after ${n} comparisons (O(n)).</p><p>Binary search on the sorted list: ${bf<0?'not found':'found at index '+bf} after ${bn} comparisons (O(log n)).</p><small>${path.join(' → ')}</small>`;
});

// Hash table: 7 buckets, separate chaining
const B=7,hashOf=s=>[...s.toLowerCase()].reduce((a,ch)=>a+ch.charCodeAt(0),0)%B;
function drawHash(){
  const t=Array.from({length:B},()=>[]);candidates.forEach(c=>t[hashOf(c.name)].push(c.name));
  $('#hTable').innerHTML=t.map((b,i)=>`<div class="bucket" id="b${i}"><b>${i}</b>${b.map(x=>chip(x)).join('')||'<em>empty</em>'}</div>`).join('');
}
$('#hGo').addEventListener('click',()=>{
  const name=$('#hVal').value.trim().toLowerCase(),i=hashOf(name),chain=candidates.filter(c=>hashOf(c.name)===i);
  const pos=chain.findIndex(c=>c.name.toLowerCase()===name);
  $('#hOut').textContent=`hash("${name}") = ${i}. `+(pos<0?`Not found after checking ${chain.length} item(s) in bucket ${i}.`:`Found after checking ${pos+1} item(s) in bucket ${i}.`);
  drawHash();$('#b'+i).classList.add('on');
});

// Queue
function drawQueue(){
  $('#qPick').innerHTML=candidates.map(c=>`<option value="${c.id}">${escapeHTML(c.name)}</option>`).join('');
  queue=queue.filter(id=>candidates.some(c=>c.id===id));
  $('#qOut').innerHTML=queue.map((id,i)=>chip(candidates.find(c=>c.id===id).name,i?'':'on')).join('')||'Queue is empty.';
}
$('#qAdd').addEventListener('click',()=>{const id=Number($('#qPick').value);if(!id)return;if(queue.includes(id)){toast('Already in the queue.');return}queue.push(id);drawQueue();$('#qNote').textContent='Enqueue adds at the rear: O(1).'});
$('#qDel').addEventListener('click',()=>{if(!queue.length){toast('The queue is empty.');return}const id=queue.shift();$('#qNote').textContent=`Next interview: ${candidates.find(c=>c.id===id).name}. Dequeue removes from the front: O(1).`;drawQueue()});

// Max-heap on match score
const hv=i=>heap[i].match;
function up(i,st){while(i>0){const p=(i-1)>>1;st.cmp++;if(hv(p)>=hv(i))break;[heap[p],heap[i]]=[heap[i],heap[p]];st.swap++;i=p}}
function down(i,st){for(;;){let m=i,l=2*i+1,r=l+1;if(l<heap.length){st.cmp++;if(hv(l)>hv(m))m=l}if(r<heap.length){st.cmp++;if(hv(r)>hv(m))m=r}if(m===i)break;[heap[m],heap[i]]=[heap[i],heap[m]];st.swap++;i=m}}
const drawHeap=()=>{$('#hpOut').innerHTML=heap.map((c,i)=>chip(`${i}: ${c.name.split(' ')[0]} ${c.match}%`,i?'':'on')).join('')||'Heap is empty.';$('#hpDone').innerHTML=popped.length?'Extracted: '+popped.map(c=>chip(c.name.split(' ')[0]+' '+c.match+'%')).join(''):''};
$('#hpBuild').addEventListener('click',()=>{heap=[];popped=[];const st={cmp:0,swap:0};candidates.forEach(c=>{heap.push(c);up(heap.length-1,st)});$('#hpNote').textContent=`Built by ${candidates.length} inserts: ${st.cmp} comparisons, ${st.swap} swaps. Insert is O(log n).`;drawHeap()});
$('#hpPop').addEventListener('click',()=>{if(!heap.length){toast('Build the heap first.');return}const st={cmp:0,swap:0};popped.push(heap[0]);const last=heap.pop();if(heap.length){heap[0]=last;down(0,st)}$('#hpNote').textContent=`Extract max: ${st.cmp} comparisons, ${st.swap} swaps. O(log n) each.`;drawHeap()});
renderAll();
