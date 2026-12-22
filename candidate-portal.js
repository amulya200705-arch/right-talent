/* Candidate Portal + DSA-backed recruitment workflow.
   Demo persistence is browser-local; production use requires a secured backend. */
(function(){
  const $cp=s=>document.querySelector(s);
  const QUEUE_KEY='nexus-screening-fifo-queue';
  const STATUS_KEY='nexus-candidate-stage-status';
  const HISTORY_KEY='nexus-candidate-stage-linked-list';
  const safeRead=(key,fallback)=>{try{const value=JSON.parse(localStorage.getItem(key));return value??fallback}catch{return fallback}};
  let screeningQueue=safeRead(QUEUE_KEY,[]);
  const savedStatuses=safeRead(STATUS_KEY,{});
  Object.keys(savedStatuses).forEach(k=>{pipelineStatus[k]=savedStatuses[k]});
  let historyHead=null,historyTail=null;
  const stageLabels=['Application received','Resume parsed','Screening','Shortlisted','Interview','Final decision','HR onboarding'];
  const saveQueue=()=>localStorage.setItem(QUEUE_KEY,JSON.stringify(screeningQueue));
  const saveStatuses=()=>localStorage.setItem(STATUS_KEY,JSON.stringify(pipelineStatus));
  const persistHistory=()=>{
    const rows=[];let node=historyHead;
    while(node){rows.push({id:node.id,name:node.name,stage:node.stage,at:node.at});node=node.next}
    localStorage.setItem(HISTORY_KEY,JSON.stringify(rows));
  };
  function appendHistory(candidate,stage){
    const node={id:candidate.id,name:candidate.name,stage,at:new Date().toLocaleString(),next:null};
    if(!historyHead)historyHead=node;else historyTail.next=node;
    historyTail=node;persistHistory();
  }
  function restoreHistory(){
    const rows=safeRead(HISTORY_KEY,[]);
    rows.forEach(row=>{
      const node={...row,next:null};
      if(!historyHead)historyHead=node;else historyTail.next=node;
      historyTail=node;
    });
  }
  restoreHistory();
  // Queue imported non-demo applications that have not entered screening yet.
  candidates.forEach(c=>{
    const stage=pipelineStatus[c.id]||'New';
    if(c.source!=='Demo profile'&&stage==='New'&&!screeningQueue.some(id=>String(id)===String(c.id)))screeningQueue.push(c.id);
  });
  saveQueue();
  // Hash map: average O(1) candidate lookup by normalized email.
  function buildCandidateHash(){
    const map=new Map();
    candidates.forEach(c=>{if(c.email)map.set(String(c.email).trim().toLowerCase(),c)});
    return map;
  }
  // Binary max-heap: highest role-match score has the highest review priority.
  function buildMaxHeap(items){
    const heap=[...items];
    const siftDown=(i)=>{
      while(true){
        let largest=i,left=2*i+1,right=2*i+2;
        if(left<heap.length&&heap[left].match>heap[largest].match)largest=left;
        if(right<heap.length&&heap[right].match>heap[largest].match)largest=right;
        if(largest===i)break;
        [heap[i],heap[largest]]=[heap[largest],heap[i]];i=largest;
      }
    };
    for(let i=Math.floor(heap.length/2)-1;i>=0;i--)siftDown(i);
    const result=[];
    while(heap.length){
      result.push(heap[0]);
      const last=heap.pop();
      if(heap.length){heap[0]=last;siftDown(0)}
    }
    return result;
  }
  function renderDSAWorkflow(){
    const qv=$cp('#screenQueueView'),qc=$cp('#screenQueueCount'),hv=$cp('#priorityHeapView'),hist=$cp('#dsaHistoryView');
    if(!qv)return;
    const queued=screeningQueue.map(id=>candidates.find(c=>String(c.id)===String(id))).filter(Boolean);
    qc.textContent=`${queued.length} application${queued.length===1?'':'s'} waiting · FIFO`;
    qv.innerHTML=queued.length?queued.slice(0,7).map((c,i)=>`<span class="dsa-mini-chip"><b>${i+1}</b>${escapeHTML(c.name)}</span>`).join(''):'<span class="micro-note">No applications waiting. New candidate submissions join this queue.</span>';
    const priority=buildMaxHeap(candidates.filter(c=>!['Selected','Not proceeding'].includes(pipelineStatus[c.id]||'New')));
    hv.innerHTML=priority.length?priority.slice(0,5).map((c,i)=>`<span class="dsa-mini-chip"><b>${i+1}</b>${escapeHTML(c.name)} <em>${c.match}%</em></span>`).join(''):'<span class="micro-note">No candidates available.</span>';
    const recent=[];let node=historyHead;while(node){recent.push(node);node=node.next}
    hist.innerHTML=recent.length?recent.slice(-6).reverse().map(n=>`<div class="dsa-history-item"><b>${escapeHTML(n.stage)}</b><span>${escapeHTML(n.name)}</span><small>${escapeHTML(n.at)}</small></div>`).join(''):'<span class="micro-note">Stage updates will appear here as a linked-list history.</span>';
  }
  const baseRenderPipeline=renderPipeline;
  renderPipeline=function(){baseRenderPipeline();renderDSAWorkflow()};
  const baseSetView=setView;
  setView=function(name){baseSetView(name);if(name==='candidate'){}if(name==='pipeline')renderDSAWorkflow()};
  // Keep candidate status changes in a persistent stage map and append to linked-list history.
  $cp('#pipelineList')?.addEventListener('change',e=>{
    const select=e.target.closest('[data-pipeline-id]');if(!select)return;
    const id=select.dataset.pipelineId;
    setTimeout(()=>{
      const candidate=candidates.find(c=>String(c.id)===String(id));
      if(candidate){saveStatuses();appendHistory(candidate,select.value);renderDSAWorkflow()}
    },0);
  },true);
  $cp('#processNextApplication')?.addEventListener('click',()=>{
    while(screeningQueue.length&&!candidates.some(c=>String(c.id)===String(screeningQueue[0])))screeningQueue.shift();
    if(!screeningQueue.length){saveQueue();renderDSAWorkflow();toast('The screening queue is empty.');return}
    const id=screeningQueue.shift(),candidate=candidates.find(c=>String(c.id)===String(id));
    pipelineStatus[id]='Screening';saveQueue();saveStatuses();appendHistory(candidate,'Screening');
    renderAll();renderDSAWorkflow();toast(`${candidate.name} moved into resume screening.`);
  });
  $cp('#buildPriorityHeap')?.addEventListener('click',()=>{renderDSAWorkflow();toast('Max-heap rebuilt using candidate match scores.')});
  $cp('#dsaLookupBtn')?.addEventListener('click',()=>{
    const email=$cp('#dsaLookupEmail').value.trim().toLowerCase();
    const found=buildCandidateHash().get(email);
    $cp('#dsaLookupResult').textContent=found?`${found.name} · ${found.match}% match · ${pipelineStatus[found.id]||'New'}`:'No candidate found for that email.';
  });
  window.addEventListener('nexus:candidate-stage',e=>{
    const c=candidates.find(item=>String(item.id)===String(e.detail?.id));
    if(c){pipelineStatus[c.id]=e.detail.stage;saveStatuses();appendHistory(c,e.detail.stage);renderAll();renderDSAWorkflow()}
  });
  // Candidate self-service application form.
  $cp('#candidateApplicationForm')?.addEventListener('submit',async e=>{
    e.preventDefault();
    const form=e.currentTarget,btn=$cp('#submitCandidateApplication'),feedback=$cp('#candidateApplyFeedback');
    const name=$cp('#cpName').value.trim(),email=$cp('#cpEmail').value.trim().toLowerCase(),file=$cp('#cpResume').files[0];
    if(!file){feedback.textContent='Please attach a PDF, DOCX or TXT resume.';return}
    if(candidates.some(c=>String(c.email||'').trim().toLowerCase()===email)){feedback.textContent='An application with this email already exists. Use the tracker to check its status.';return}
    btn.disabled=true;btn.textContent='Parsing resume…';feedback.textContent='Reading your resume and preparing the application…';
    try{
      const resumeText=await readFile(file);
      if(!resumeText.trim())throw new Error('No readable text was found in this resume.');
      const parsed=buildCandidateFromText(file.name,resumeText);
      const typedSkills=$cp('#cpSkills').value.split(',').map(x=>x.trim()).filter(Boolean);
      const candidate=scoreCandidate({
        ...parsed,id:Date.now(),name,email,phone:$cp('#cpPhone').value.trim(),
        location:$cp('#cpLocation').value.trim(),role:$cp('#cpRole').value.trim()||role.title,
        experience:Number($cp('#cpExperience').value)||0,education:$cp('#cpEducation').value.trim(),
        skills:[...new Set([...typedSkills,...parsed.skills])],
        summary:$cp('#cpSummary').value.trim()||parsed.summary,
        source:`Candidate Portal · ${file.name}`
      });
      candidates.push(candidate);
      pipelineStatus[candidate.id]='New';
      screeningQueue.push(candidate.id);saveQueue();saveStatuses();
      appendHistory(candidate,'Application received');
      appendHistory(candidate,'Resume parsed');
      renderAll();renderDSAWorkflow();
      feedback.innerHTML=`<strong>Application submitted successfully.</strong><br>Application ID: ${candidate.id}<br>Initial role-skill overlap: ${candidate.match}%. This is an informational score, not a selection decision.`;
      $cp('#cpTrackEmail').value=email;
      form.reset();$cp('#cpExperience').value='0';$cp('#cpRole').value=role.title;
      $cp('#cpTrackResult').innerHTML=`<div class="cp-status-card"><span class="dsa-tag">APPLICATION RECEIVED</span><h4>Thank you, ${escapeHTML(name)}.</h4><p>Your application is now in the screening queue.</p><b>Application ID: ${candidate.id}</b><small>Use this email to check progress.</small></div>`;
      toast('Candidate application added to the FIFO screening queue.');
    }catch(err){feedback.textContent=`Could not submit application: ${err.message}`}
    finally{btn.disabled=false;btn.textContent='Submit application ↗'}
  });
  function trackCandidate(){
    const email=$cp('#cpTrackEmail').value.trim().toLowerCase(),host=$cp('#cpTrackResult');
    if(!email){host.textContent='Enter the email used in your application.';return}
    const c=buildCandidateHash().get(email);
    if(!c){host.innerHTML='<p class="micro-note">No application was found for this email in this browser demo.</p>';return}
    const confirmed=safeRead('nexus-hr-records',[]).some(r=>String(r.id)===String(c.id));
    const stage=confirmed?'Selected':(pipelineStatus[c.id]||'New');
    const selected=confirmed;
    host.innerHTML=selected?`<div class="cp-status-card cp-selected"><span class="dsa-tag">SELECTION CONFIRMED</span><h3>🎉 Congratulations, ${escapeHTML(c.name)}!</h3><p>You have been selected for <b>${escapeHTML(c.role)}</b>.</p><p>Your details have been sent to the HR Portal for the next steps.</p></div>`:`<div class="cp-status-card"><span class="dsa-tag">APPLICATION STATUS</span><h4>${escapeHTML(stage)}</h4><p>${stage==='New'?'Your application has been received and is waiting for screening.':stage==='Screening'?'Your resume is being reviewed against the job requirements.':stage==='Shortlisted'?'You have been shortlisted. The recruitment team will contact you about the next step.':stage==='Interview'?'Your application is in the interview stage.':stage==='On hold'?'Your application is currently on hold.':stage==='Selected'?'The recruiter has marked your application selected; final approval and HR transfer are still pending.':'The recruiter has updated your application status.'}</p><small>Application ID: ${c.id}</small></div>`;
  }
  $cp('#cpTrackBtn')?.addEventListener('click',trackCandidate);
  $cp('#cpTrackEmail')?.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();trackCandidate()}});
  // Refresh the pipeline after restoring browser-local application stages.
  if($cp('#cpRole'))$cp('#cpRole').value=role.title;
  renderPipeline();renderDSAWorkflow();
})();
