/* Final recruiter approval, congratulations screen, HR transfer */
const HR_KEY='nexus-hr-records',NOTIF_KEY='nexus-hr-notifications';
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const COMPANY='NEXUS AI';
document.body.insertAdjacentHTML('beforeend','<div class="sel-back" id="selBack" role="dialog" aria-modal="true"><div class="sel-box" id="selBox"></div></div>');
let picked=null;
const closeSel=()=>$('#selBack').classList.remove('show');
$('#selBack').addEventListener('click',e=>{if(e.target.id==='selBack')closeSel()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSel()});
$('#records').addEventListener('click',e=>{
  const id=Number(e.target.dataset.sel);if(!id)return;
  picked=candidates.find(c=>c.id===id);
  if(ld(HR_KEY,[]).some(r=>r.id===id)){toast(picked.name+' is already selected.');return}
  $('#selBox').innerHTML=`<h2>Final approval</h2><p>${escapeHTML(picked.name)} · match ${picked.match}% · ${picked.experience} yr experience</p><label>Job role offered<br><input id="selRole" value="${escapeHTML(picked.role)}"></label><p><label><input type="checkbox" id="selOk"> I confirm final recruiter approval for this candidate.</label></p><div class="row"><button id="selGo">Approve and select</button><button id="selNo">Cancel</button></div>`;
  $('#selBack').classList.add('show');$('#selNo').onclick=closeSel;$('#selGo').onclick=approve;
});
function letterFor(r){
  return `${COMPANY}\nDate: ${new Date(r.selectedAt).toLocaleDateString()}\n\nDear ${r.name},\n\nWe are pleased to confirm that you have been selected for the position of ${r.role}.\n\nOur HR team will contact you at ${r.email||'your registered contact'} with your offer details and joining date. This letter confirms your selection only; the formal offer follows from HR.\n\nCongratulations and welcome.\n\nRecruitment Team, ${COMPANY}`;
}
function approve(){
  if(!$('#selOk').checked){toast('Tick the confirmation box to approve.');return}
  const role=$('#selRole').value.trim()||picked.role;
  const rec={id:picked.id,name:picked.name,role,email:picked.email||'',experience:picked.experience,score:picked.match,skills:picked.skills,selectedAt:Date.now(),feedback:[],offer:{status:'Not started',salary:'',joining:''},onboarding:{}};
  const all=ld(HR_KEY,[]);all.push(rec);localStorage.setItem(HR_KEY,JSON.stringify(all));
  const n=ld(NOTIF_KEY,[]);n.unshift({at:Date.now(),read:false,text:`${rec.name} was selected for ${rec.role}. Record transferred to HR.`});localStorage.setItem(NOTIF_KEY,JSON.stringify(n));
  pipelineStatus[picked.id]='Selected';localStorage.setItem('nexus-candidate-stage-status',JSON.stringify(pipelineStatus));window.dispatchEvent(new CustomEvent('nexus:candidate-stage',{detail:{id:picked.id,stage:'Selected'}}));
  $('#selBox').innerHTML=`<h2>Congratulations, ${escapeHTML(rec.name)}!</h2><p>Selected as <strong>${escapeHTML(role)}</strong> at ${COMPANY}.</p><pre>${escapeHTML(letterFor(rec))}</pre><p><strong>HR notified.</strong> The candidate record is now in the HR Portal.</p><p><strong>Next steps:</strong> 1. HR sends the offer. 2. Candidate accepts and confirms the joining date. 3. Documents and onboarding begin.</p><div class="row"><button id="selDl">Download letter</button><button id="selHr">Open HR Portal</button><button id="selClose">Close</button></div>`;
  $('#selDl').onclick=()=>download(`selection-letter-${rec.name.replace(/\s+/g,'-')}.txt`,letterFor(rec));
  $('#selHr').onclick=()=>closeSel();setView('hr');window.hrRefresh&&hrRefresh();$('#selClose').onclick=closeSel;
}
