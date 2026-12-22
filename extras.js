/* One-site extras: jump chips, algorithm race, command palette, confetti, shortcuts */
// Jump chips for each DSA panel
const panels=$$('#view-dsa .panel');
panels.forEach((p,i)=>p.id='dsa-p'+i);
$('#view-dsa .page-heading').insertAdjacentHTML('afterend',`<div class="chips jump">${panels.map((p,i)=>`<button data-jump="dsa-p${i}">${escapeHTML(/complexity/.test(p.id+(p.querySelector('h3')?.textContent||''))?'Complexity':p.querySelector('h3')?.textContent.split(/[:(]/)[0].trim()||'Section')}</button>`).join('')}</div>`);
$('.jump').addEventListener('click',e=>{const j=e.target.dataset.jump;if(j)$('#'+j).scrollIntoView({behavior:'smooth',block:'start'})});

// Algorithm race: both sorts run side by side
$('#dsa-p0').insertAdjacentHTML('afterend',`<article class="panel" id="raceBox"><h3>Algorithm race</h3><div class="row"><button id="raceGo">Start race</button><span id="raceMsg">Bubble Sort and Merge Sort sort the same records at the same speed.</span></div><div class="dsa-two"><div><b>Bubble Sort</b><div class="lane"><i id="laneB"></i></div><small id="statB"></small></div><div><b>Merge Sort</b><div class="lane"><i id="laneM"></i></div><small id="statM"></small></div></div></article>`);
$('#raceBox').insertAdjacentHTML('beforebegin','');
let raceT=null;
$('#raceGo').addEventListener('click',()=>{
  if(!candidates.length){toast('Add candidates to race.');return}
  clearInterval(raceT);const B=bubbleSort(candidates),M=mergeSort(candidates);let t=0,winner='';
  const draw=(r,lane,stat)=>{const s=r.steps[Math.min(t,r.steps.length-1)];$(lane).style.width=(Math.min(t,r.steps.length-1)/(r.steps.length-1)*100)+'%';$(stat).textContent=`${s.c} comparisons, ${s.s} swaps, step ${Math.min(t+1,r.steps.length)}/${r.steps.length}`};
  raceT=setInterval(()=>{
    t++;draw(B,'#laneB','#statB');draw(M,'#laneM','#statM');
    if(!winner&&(t>=B.steps.length-1||t>=M.steps.length-1)){winner=t>=M.steps.length-1&&t<B.steps.length-1?'Merge Sort':t>=B.steps.length-1&&t<M.steps.length-1?'Bubble Sort':'Tie';$('#raceMsg').textContent=winner==='Tie'?'Tie: both took the same number of steps.':`${winner} finished first (${winner==='Merge Sort'?M.steps.length:B.steps.length} steps against ${winner==='Merge Sort'?B.steps.length:M.steps.length}).`}
    if(t>=Math.max(B.steps.length,M.steps.length)-1)clearInterval(raceT);
  },Math.max(40,Number($('#speed').value)/4));
});

// Command palette (Ctrl/Cmd+K or /)
document.body.insertAdjacentHTML('beforeend','<div class="sel-back" id="cmdBack" role="dialog" aria-modal="true" aria-label="Command palette"><div class="sel-box"><input id="cmdIn" placeholder="Go to a page or find a candidate" aria-label="Search" style="width:100%"><div id="cmdList"></div></div></div><button id="cmdBtn" title="Search and jump (Ctrl K)">Ctrl K</button>');
let cmds=[],ci=0;
function cmdDraw(){
  const q=normalize($('#cmdIn').value);
  const all=[...$$('.nav-link').map(b=>({t:'Go to '+b.textContent.replace(/^\S+\s/,'').replace(/\d+$/,'').trim(),f:()=>b.click()})),...candidates.map(c=>({t:'Candidate: '+c.name+' ('+c.match+'%)',f:()=>{setView('candidates');showCandidate(c.id)}}))];
  cmds=all.filter(c=>normalize(c.t).includes(q)).slice(0,9);ci=Math.min(ci,Math.max(0,cmds.length-1));
  $('#cmdList').innerHTML=cmds.map((c,i)=>`<button class="cmd ${i===ci?'on':''}" data-i="${i}">${escapeHTML(c.t)}</button>`).join('')||'<p>No matches.</p>';
}
function cmdOpen(){$('#cmdBack').classList.add('show');$('#cmdIn').value='';ci=0;cmdDraw();$('#cmdIn').focus()}
const cmdRun=i=>{$('#cmdBack').classList.remove('show');cmds[i]&&cmds[i].f()};
$('#cmdBtn').onclick=cmdOpen;$('#cmdIn').addEventListener('input',()=>{ci=0;cmdDraw()});
$('#cmdList').addEventListener('click',e=>{if(e.target.dataset.i)cmdRun(Number(e.target.dataset.i))});
$('#cmdBack').addEventListener('click',e=>{if(e.target.id==='cmdBack')e.target.classList.remove('show')});
$('#cmdIn').addEventListener('keydown',e=>{if(e.key==='ArrowDown'){ci=Math.min(cmds.length-1,ci+1);cmdDraw();e.preventDefault()}if(e.key==='ArrowUp'){ci=Math.max(0,ci-1);cmdDraw();e.preventDefault()}if(e.key==='Enter')cmdRun(ci);if(e.key==='Escape')$('#cmdBack').classList.remove('show')});

// Keyboard shortcuts
document.addEventListener('keydown',e=>{
  const typing=/INPUT|SELECT|TEXTAREA/.test(e.target.tagName);
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();cmdOpen();return}
  if(typing||currentView!=='dsa')return;
  if(e.key==='/'){e.preventDefault();cmdOpen()}
  if(e.key==='ArrowRight')$('#next').click();if(e.key==='ArrowLeft')$('#prev').click();
  if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();$('#play').click()}
});

// Confetti on selection
function confetti(){
  const colors=['#53e3f4','#ffad70','#6be0b1','#a78bfa','#ffd166'];
  for(let i=0;i<70;i++){const d=document.createElement('i');d.className='confetti';d.style.cssText=`left:${Math.random()*100}vw;background:${colors[i%5]};animation-delay:${Math.random()*.6}s;--dx:${Math.random()*120-60}px`;document.body.appendChild(d);setTimeout(()=>d.remove(),3200)}
}
const approveBase=approve;
approve=function(){approveBase();if(/Congratulations/.test($('#selBox').textContent))confetti()};
