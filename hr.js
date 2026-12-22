(()=>{
const $=s=>document.querySelector(s);
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const HR='nexus-hr-records',NF='nexus-hr-notifications',DB='nexus-dsa-candidates';
const save=r=>localStorage.setItem(HR,JSON.stringify(r));
const TABS=['Dashboard','Selected','Feedback','Offers','Onboarding','Analytics','Database'];
const STEPS=['Documents verified','Laptop and ID issued','Orientation scheduled','Buddy assigned','Accounts created'];
const OFFER=['Not started','Draft','Sent','Accepted','Declined'];
let tab='Dashboard',sel=null;
const ok=()=>sessionStorage.getItem('hr-in')==='1';
function gate(){loginMode();$('#hrLogin').classList.toggle('hide',ok());$('#hrApp').classList.toggle('hide',!ok());if(ok())draw()}
const AK='nexus-hr-account';
const hash=async(pw,salt)=>{const d=new TextEncoder().encode(salt+pw);if(window.crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',d);return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}let h=5381;for(const c of salt+pw)h=(h*33^c.charCodeAt(0))>>>0;return String(h)};
function loginMode(){const a=ld(AK,null);$('#lt').textContent=a?'HR Portal sign in':'Create your HR account';$('#ls').textContent=a?'Enter your username and password.':'First time here? Choose a username and a password of at least 6 characters. You will use them to sign in next time.';$('#cfw').classList.toggle('hide',!!a);$('#lb').textContent=a?'Sign in':'Create account and sign in';$('#le').textContent=''}
$('#lf').addEventListener('submit',async e=>{e.preventDefault();const u=$('#u').value.trim(),p=$('#p').value,a=ld(AK,null);
 if(!a){if(!u||p.length<6){$('#le').textContent='Enter a username and a password of at least 6 characters.';return}if(p!==$('#p2').value){$('#le').textContent='The passwords do not match.';return}const salt=[...crypto.getRandomValues(new Uint8Array(8))].join('');localStorage.setItem(AK,JSON.stringify({user:u,salt,hash:await hash(p,salt)}))}
 else if(u!==a.user||await hash(p,a.salt)!==a.hash){$('#le').textContent='Wrong username or password.';$('#p').value='';return}
 sessionStorage.setItem('hr-in','1');$('#lf').reset();gate()});
$('#out').onclick=()=>{sessionStorage.removeItem('hr-in');gate()};
function draw(){
  const recs=ld(HR,[]);if(!sel||!recs.some(r=>r.id===sel))sel=recs[0]?.id;
  $('#hrTabs').innerHTML=TABS.map(t=>`<button class="${t===tab?'on':''}" data-t="${t}">${t}</button>`).join('');
  const pick=`<select id="pick" aria-label="Candidate">${recs.map(r=>`<option value="${r.id}" ${r.id===sel?'selected':''}>${esc(r.name)}</option>`).join('')}</select>`;
  const r=recs.find(x=>x.id===sel),empty='<p class="muted">No selected candidates yet. Select one in the Recruiter Portal (DSA Lab, Select button).</p>';
  let h='';
  if(tab==='Dashboard'){
    const n=ld(NF,[]),acc=recs.filter(x=>x.offer.status==='Accepted').length,avg=recs.length?(recs.reduce((a,x)=>a+x.score,0)/recs.length).toFixed(0):0;
    h=`<div class="grid">${[['Selected',recs.length],['Offers sent',recs.filter(x=>['Sent','Accepted','Declined'].includes(x.offer.status)).length],['Accepted',acc],['Avg match',avg+'%']].map(([k,v])=>`<div class="panel"><strong>${v}</strong>${k}</div>`).join('')}</div><div class="panel"><h3>Notifications</h3>${n.map(x=>`<p ${x.read?'class="muted"':''}>${new Date(x.at).toLocaleString()}: ${esc(x.text)}</p>`).join('')||'<p class="muted">No notifications.</p>'}<button id="read">Mark all read</button></div>`}
  else if(tab==='Selected')h=`<div class="panel scroll">${recs.length?`<table><tr><th>Name</th><th>Role</th><th>Match</th><th>Experience</th><th>Email</th><th>Selected</th></tr>${recs.map(x=>`<tr><td>${esc(x.name)}</td><td>${esc(x.role)}</td><td>${x.score}%</td><td>${x.experience} yr</td><td>${esc(x.email)}</td><td>${new Date(x.selectedAt).toLocaleDateString()}</td></tr>`).join('')}</table>`:empty}</div>`;
  else if(!recs.length&&tab!=='Database')h=`<div class="panel">${empty}</div>`;
  else if(tab==='Feedback')h=`<div class="panel"><div class="row">${pick}</div><form id="ff" class="row"><input id="fr" placeholder="Round (e.g. Technical)" required><input id="fs" type="number" min="1" max="10" placeholder="Score /10" required><input id="fc" placeholder="Comment" size="30"><button>Add feedback</button></form><table><tr><th>Round</th><th>Score</th><th>Comment</th></tr>${r.feedback.map(f=>`<tr><td>${esc(f.round)}</td><td>${f.score}/10</td><td>${esc(f.comment)}</td></tr>`).join('')}</table><p>Average: <b>${r.feedback.length?(r.feedback.reduce((a,f)=>a+f.score,0)/r.feedback.length).toFixed(1)+'/10':'no scores yet'}</b></p></div>`;
  else if(tab==='Offers')h=`<div class="panel"><div class="row">${pick}</div><form id="of" class="row"><label>Status <select id="os">${OFFER.map(o=>`<option ${o===r.offer.status?'selected':''}>${o}</option>`).join('')}</select></label><label>Annual salary <input id="osal" value="${esc(r.offer.salary)}"></label><label>Joining date <input id="oj" type="date" value="${esc(r.offer.joining)}"></label><button>Save offer</button></form></div>`;
  else if(tab==='Onboarding'){const d=STEPS.filter(s=>r.onboarding[s]).length;h=`<div class="panel"><div class="row">${pick}</div>${STEPS.map(s=>`<p><label><input type="checkbox" data-s="${s}" ${r.onboarding[s]?'checked':''}> ${s}</label></p>`).join('')}<p>Progress: <b>${d} of ${STEPS.length}</b></p></div>`}
  else if(tab==='Analytics'){
    const cnt=OFFER.map(o=>[o,recs.filter(x=>x.offer.status===o).length]),roles={};recs.forEach(x=>roles[x.role]=(roles[x.role]||0)+1);
    const done=recs.filter(x=>['Accepted','Declined'].includes(x.offer.status)),rate=done.length?Math.round(done.filter(x=>x.offer.status==='Accepted').length/done.length*100)+'%':'n/a';
    const bars=o=>o.map(([k,v])=>`<div class="bar"><span style="width:130px">${esc(k)}</span><i style="width:${v*40+4}px"></i>${v}</div>`).join('');
    h=`<div class="panel"><h3>Offer status</h3>${bars(cnt)}<p>Offer acceptance rate (decided offers): <b>${rate}</b></p></div><div class="panel"><h3>Selected by role</h3>${bars(Object.entries(roles))}</div>`}
  else{const all=ld(DB,[]),ids=recs.map(x=>x.id);h=`<div class="panel scroll"><p class="muted">Shared candidate database, read-only here. Manage records in the Recruiter Portal.</p><table><tr><th>Name</th><th>Role</th><th>Years</th><th>Match</th><th>Status</th></tr>${all.map(c=>`<tr><td>${esc(c.name)}</td><td>${esc(c.role)}</td><td>${c.experience}</td><td>${c.match}%</td><td>${ids.includes(c.id)?'Selected':'In pool'}</td></tr>`).join('')||'<tr><td colspan="5">Open the Recruiter Portal once to create the database.</td></tr>'}</table></div>`}
  $('#hrMain').innerHTML=h;
}
document.addEventListener('click',e=>{const t=e.target.dataset;if(t.t){tab=t.t;draw()}if(e.target.id==='read'){localStorage.setItem(NF,JSON.stringify(ld(NF,[]).map(x=>({...x,read:true}))));draw()}});
document.addEventListener('change',e=>{
  if(e.target.id==='pick'){sel=Number(e.target.value);draw()}
  if(e.target.dataset.s){const a=ld(HR,[]),r=a.find(x=>x.id===sel);r.onboarding[e.target.dataset.s]=e.target.checked;save(a);draw()}
});
document.addEventListener('submit',e=>{
  const a=ld(HR,[]),r=a.find(x=>x.id===sel);
  if(e.target.id==='ff'){e.preventDefault();r.feedback.push({round:$('#fr').value,score:Number($('#fs').value),comment:$('#fc').value});save(a);draw()}
  if(e.target.id==='of'){e.preventDefault();r.offer={status:$('#os').value,salary:$('#osal').value,joining:$('#oj').value};save(a);draw()}
});
document.querySelectorAll('.nav-link[data-view=hr]').forEach(b=>b.addEventListener('click',()=>{if(ok())draw()}));
window.hrRefresh=()=>ok()&&draw();
gate();

})();