const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const palette = ['#53e3f4','#8e9cff','#b39aff','#ffad70','#6be0b1','#6f9dff'];
const demoCandidates = [
 {id:1,name:'Aarav Mehta',role:'Frontend Developer',experience:3,location:'Bengaluru, India',email:'aarav.demo@example.com',skills:['JavaScript','React','HTML','CSS','Git','REST API','TypeScript','Figma'],summary:'Frontend engineer focused on accessible interfaces and reusable components.',education:'B.E. Computer Science',source:'Demo profile'},
 {id:2,name:'Isha Rao',role:'UI Engineer',experience:2,location:'Mysuru, India',email:'isha.demo@example.com',skills:['HTML','CSS','JavaScript','React','Figma','Responsive Design','Git'],summary:'UI-focused developer with experience translating design systems into responsive web experiences.',education:'B.Tech Information Science',source:'Demo profile'},
 {id:3,name:'Kabir Shah',role:'Full Stack Developer',experience:4,location:'Hyderabad, India',email:'kabir.demo@example.com',skills:['JavaScript','React','Node.js','REST API','MongoDB','Git','HTML','CSS'],summary:'Full-stack developer experienced in building APIs and modern web applications.',education:'B.E. Information Technology',source:'Demo profile'},
 {id:4,name:'Mira Nair',role:'Software Developer',experience:1,location:'Kochi, India',email:'mira.demo@example.com',skills:['Python','Java','SQL','HTML','CSS','Problem Solving'],summary:'Early-career developer with strong fundamentals and an interest in frontend engineering.',education:'B.Sc Computer Science',source:'Demo profile'},
 {id:5,name:'Dev Patel',role:'Frontend Intern',experience:0.8,location:'Pune, India',email:'dev.demo@example.com',skills:['JavaScript','HTML','CSS','React','Git','Responsive Design'],summary:'Aspiring frontend developer who has built responsive academic and personal projects.',education:'B.E. Computer Engineering',source:'Demo profile'},
 {id:6,name:'Sara Khan',role:'Web Developer',experience:3,location:'Chennai, India',email:'sara.demo@example.com',skills:['JavaScript','Angular','TypeScript','HTML','CSS','REST API','Git','SQL'],summary:'Web developer experienced with component-based applications and API integration.',education:'B.Tech Computer Science',source:'Demo profile'}
];
let candidates = demoCandidates.map(c=>({...c,match:0,matched:[],missing:[],recommendations:[]}));
let role = {title:'Frontend Developer',department:'Product Engineering',type:'Full-time',skills:['JavaScript','React','HTML','CSS','Git','REST API'],description:'Build accessible, responsive web applications. Collaborate with design and backend teams, write maintainable code and improve user experience.'};
let charts = {};
let selectedFiles = [];
<<<<<<< HEAD
let currentView='dsa';
=======
let currentView='overview';
>>>>>>> 561dd2087d87bf6b89d5300343fd27e35ad45b44

function normalize(s){return (s||'').toLowerCase().replace(/[^a-z0-9+#.]/g,' ').replace(/\s+/g,' ').trim()}
function canonicalSkill(s){return normalize(s).replace(/\bjs\b/g,'javascript').replace(/\breactjs\b/g,'react').replace(/\bnodejs\b/g,'node js')}
function unique(a){return [...new Set(a)]}
function scoreCandidate(c){
 const req=role.skills.map(canonicalSkill).filter(Boolean);
 const skills=c.skills.map(canonicalSkill);
 const matched=role.skills.filter(s=>skills.some(x=>x===canonicalSkill(s)||x.includes(canonicalSkill(s))||canonicalSkill(s).includes(x)));
 const missing=role.skills.filter(s=>!matched.includes(s));
 const score=req.length?Math.round((matched.length/req.length)*100):0;
 const rec=[];
 if(missing.length)rec.push(`Consider developing: ${missing.slice(0,4).join(', ')}.`);
 if(!c.skills.length)rec.push('Add clearly labeled technical skills to improve profile analysis.');
 if(c.experience<1)rec.push('Highlight practical projects, internships and demonstrable work.');
 else rec.push('Add measurable project outcomes and links to relevant work.');
 return {...c,match:score,matched,missing,recommendations:rec};
}
function refreshScores(){candidates=candidates.map(scoreCandidate);renderAll()}
function initials(n){return n.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase()}
function escapeHTML(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2800)}
<<<<<<< HEAD
function setView(name){currentView=name;$$('.view').forEach(v=>v.classList.toggle('active',v.id===`view-${name}`));$$('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.view===name));$('#crumb').textContent=({hr:'HR Portal',dsa:'DSA Lab',overview:'Overview',candidates:'Candidates',matching:'Talent matching',insights:'Insights',job:'Job requirements',reports:'Reports & exports',leaderboard:'Smart leaderboard',skillgap:'Skill gap analyzer',compare:'Compare candidates',interview:'Interview studio',resumecoach:'Resume assistant',pipeline:'Pipeline tracker',assistant:'Recruiter assistant',candidate:'Candidate Portal'})[name]||'Overview';$('#sidebar').classList.remove('open');if(name==='insights')renderInsights();if(name==='matching'){renderMatchAnalysis();renderExplainableEvidence()}if(name==='leaderboard')renderLeaderboard();if(name==='skillgap')renderSkillGaps();if(name==='compare'){renderCompareSelectors();renderComparison()}if(name==='resumecoach')renderCoachCandidates();if(name==='pipeline')renderPipeline()}
=======
function setView(name){currentView=name;$$('.view').forEach(v=>v.classList.toggle('active',v.id===`view-${name}`));$$('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.view===name));$('#crumb').textContent=({overview:'Overview',candidates:'Candidates',matching:'Talent matching',insights:'Insights',job:'Job requirements',reports:'Reports & exports',leaderboard:'Smart leaderboard',skillgap:'Skill gap analyzer',compare:'Compare candidates',interview:'Interview studio',resumecoach:'Resume assistant',pipeline:'Pipeline tracker',assistant:'Recruiter assistant'})[name]||'Overview';$('#sidebar').classList.remove('open');if(name==='insights')renderInsights();if(name==='matching'){renderMatchAnalysis();renderExplainableEvidence()}if(name==='leaderboard')renderLeaderboard();if(name==='skillgap')renderSkillGaps();if(name==='compare'){renderCompareSelectors();renderComparison()}if(name==='resumecoach')renderCoachCandidates();if(name==='pipeline')renderPipeline()}
>>>>>>> 561dd2087d87bf6b89d5300343fd27e35ad45b44
$$('.nav-link').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.view)));
$$('[data-goto]').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.goto)));
$('#mobileMenu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
$('#themeToggle').addEventListener('click',()=>document.body.classList.toggle('light-mode'));
$('#goUpload').addEventListener('click',openUpload);$('#candidateUploadBtn').addEventListener('click',openUpload);

function renderAll(){renderStats();renderTopCandidates();renderDirectory();renderDemand();renderMatchAnalysis();renderCharts();renderLeaderboard();renderSkillGaps();renderCompareSelectors();renderCoachCandidates();renderPipeline();renderExplainableEvidence()}
function renderStats(){
 $('#statTotal').textContent=String(candidates.length).padStart(2,'0');
 $('#statStrong').textContent=String(candidates.filter(c=>c.match>=75).length).padStart(2,'0');
 $('#statAverage').textContent=(candidates.length?Math.round(candidates.reduce((a,c)=>a+c.match,0)/candidates.length):0)+'%';
 $('#statSkills').textContent=unique(candidates.flatMap(c=>c.skills.map(canonicalSkill))).length;
 $('#navCandidateCount').textContent=String(candidates.length).padStart(2,'0');
 $('#activeRoleTitle').textContent=role.title;
 $('#activeRoleMeta').textContent=`${role.department} · ${role.type} · Role matching active`;
}
function renderTopCandidates(){
 const top=[...candidates].sort((a,b)=>b.match-a.match).slice(0,4);
 $('#topCandidates').innerHTML=top.map(c=>`<tr><td><div class="person-cell"><div class="person-avatar">${initials(c.name)}</div>${escapeHTML(c.name)}</div></td><td><div class="skill-pills">${c.skills.slice(0,3).map(s=>`<span class="skill-pill">${escapeHTML(s)}</span>`).join('')}</div></td><td>${c.experience} yrs</td><td><span class="score">${c.match}%</span></td><td><span class="status-pill ${c.match<50?'low':c.match<75?'potential':''}">${c.match>=75?'Strong match':c.match>=50?'Potential':'Review'}</span></td></tr>`).join('');
}
function renderDemand(){
 const counts={};role.skills.forEach(s=>counts[s]=candidates.filter(c=>c.skills.some(x=>canonicalSkill(x)===canonicalSkill(s))).length);
 $('#skillDemand').innerHTML=Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([s,n])=>`<div class="demand-row"><span>${escapeHTML(s)}</span><div class="bar-track"><div class="bar-fill" style="width:${candidates.length?n/candidates.length*100:0}%"></div></div><b>${n}</b></div>`).join('');
}
function renderDirectory(){
 const q=normalize($('#candidateSearch').value),filter=$('#matchFilter').value,sort=$('#sortCandidates').value;
 let list=candidates.filter(c=>normalize([c.name,c.role,c.skills.join(' ')].join(' ')).includes(q));
 if(filter==='high')list=list.filter(c=>c.match>=75);if(filter==='medium')list=list.filter(c=>c.match>=50&&c.match<75);if(filter==='low')list=list.filter(c=>c.match<50);
 list.sort((a,b)=>sort==='name'?a.name.localeCompare(b.name):sort==='experience'?b.experience-a.experience:b.match-a.match);
 $('#directoryCount').textContent=`${list.length} candidate${list.length===1?'':'s'} found`;
 $('#candidateGrid').innerHTML=list.length?list.map(c=>`<article class="candidate-card" data-id="${c.id}"><div class="candidate-card-top"><div class="person-avatar">${initials(c.name)}</div><div><h3>${escapeHTML(c.name)}</h3><div class="role">${escapeHTML(c.role)}</div></div><div class="match-bubble">${c.match}%</div></div><p>${escapeHTML(c.summary||'Candidate profile imported for evaluation.')}</p><div class="card-skills">${c.skills.slice(0,5).map(s=>`<span class="skill-pill">${escapeHTML(s)}</span>`).join('')}${c.skills.length>5?`<span class="skill-pill">+${c.skills.length-5}</span>`:''}</div><div class="card-bottom"><span>${c.experience} years experience</span><strong>${c.match>=75?'STRONG FIT':c.match>=50?'POTENTIAL':'REVIEW'}</strong></div></article>`).join(''):'<div class="empty-state">No candidates match your search. Try another name or filter.</div>';
 $$('#candidateGrid .candidate-card').forEach(el=>el.addEventListener('click',()=>showCandidate(Number(el.dataset.id))));
}
$('#candidateSearch').addEventListener('input',renderDirectory);$('#matchFilter').addEventListener('change',renderDirectory);$('#sortCandidates').addEventListener('change',renderDirectory);
function renderCharts(){
 if(!window.Chart)return;
 const dist=[candidates.filter(c=>c.match>=75).length,candidates.filter(c=>c.match>=50&&c.match<75).length,candidates.filter(c=>c.match<50).length];
 const common={responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{color:'rgba(140,165,200,.08)'},ticks:{color:'#7f92ad',font:{size:9}}},y:{beginAtZero:true,grid:{color:'rgba(140,165,200,.08)'},ticks:{color:'#7f92ad',font:{size:9},precision:0}}}};
 if(charts.distribution)charts.distribution.destroy();
 charts.distribution=new Chart($('#distributionChart'),{type:'bar',data:{labels:['Strong · 75%+','Potential · 50–74%','Review · <50%'],datasets:[{data:dist,backgroundColor:['#53e3f4','#8e9cff','#b39aff'],borderRadius:7,maxBarThickness:42}]},options:common});
}
function renderInsights(){
 if(!window.Chart)return;
 const counts={};candidates.flatMap(c=>c.skills).forEach(s=>counts[s]=(counts[s]||0)+1);
 const top=Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,8);
 ['skills','experience'].forEach(k=>{if(charts[k])charts[k].destroy()});
 charts.skills=new Chart($('#skillsChart'),{type:'bar',data:{labels:top.map(x=>x[0]),datasets:[{data:top.map(x=>x[1]),backgroundColor:palette,borderRadius:6}]},options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{beginAtZero:true,grid:{color:'rgba(140,165,200,.08)'},ticks:{color:'#8296b1',precision:0}},y:{grid:{display:false},ticks:{color:'#9aacc5',font:{size:9}}}}}});
 const bins=['<1 year','1–2 years','3–4 years','5+ years'],vals=[candidates.filter(c=>c.experience<1).length,candidates.filter(c=>c.experience>=1&&c.experience<3).length,candidates.filter(c=>c.experience>=3&&c.experience<5).length,candidates.filter(c=>c.experience>=5).length];
 charts.experience=new Chart($('#experienceChart'),{type:'doughnut',data:{labels:bins,datasets:[{data:vals,backgroundColor:palette,borderColor:'#101a2d',borderWidth:4,hoverOffset:5}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{color:'#9aacc5',padding:15,font:{size:9}}}}}});
 $('#insightNotes').innerHTML=`<div class="insight-note"><strong>${top[0]?.[0]||'—'}</strong><span>Most frequently listed skill in this candidate pool.</span></div><div class="insight-note"><strong>${Math.round(candidates.reduce((a,c)=>a+c.match,0)/(candidates.length||1))}%</strong><span>Average role match across evaluated profiles.</span></div><div class="insight-note"><strong>${candidates.filter(c=>c.match>=75).length}</strong><span>Profiles currently meeting the strong-match threshold.</span></div>`;
}
function renderMatchAnalysis(){
 const sorted=[...candidates].sort((a,b)=>b.match-a.match),top=sorted[0];
 if(!top){$('#matchSummary').innerHTML='<p>No candidates yet.</p>';return}
 $('#matchSummary').innerHTML=`<div class="big-score">${top.match}%</div><div><strong>Highest current role alignment</strong><p>${escapeHTML(top.name)} · ${escapeHTML(role.title)}</p></div>`;
 $('#matchBreakdown').innerHTML=`<div class="breakdown-title">TOP PROFILE · ${escapeHTML(top.name.toUpperCase())}</div><div class="skill-breakdown">${top.matched.map(s=>`<div class="breakdown-chip good">${escapeHTML(s)}</div>`).join('')}${top.missing.map(s=>`<div class="breakdown-chip missing">${escapeHTML(s)}</div>`).join('')}</div><div class="breakdown-title">WHY THIS MATCH?</div><div class="recommendation">${top.matched.length} of ${role.skills.length} required skills were found in the extracted profile. ${top.missing.length?`The profile does not currently show: ${escapeHTML(top.missing.join(', '))}.`:'All listed role skills were found.'} Review the original resume and interview evidence before making decisions.</div>`;
}
function showCandidate(id){
 const c=candidates.find(x=>x.id===id);if(!c)return;
 $('#candidateDetail').innerHTML=`<div class="eyebrow"><span class="eyebrow-line"></span> CANDIDATE PROFILE</div><div class="detail-header"><div class="person-avatar">${initials(c.name)}</div><div><h2>${escapeHTML(c.name)}</h2><p>${escapeHTML(c.role)} · ${c.experience} years experience</p></div><div class="detail-score">${c.match}%</div></div><div class="detail-section"><h4>Profile overview</h4><p>${escapeHTML(c.summary||'No summary extracted.')}</p><p>${escapeHTML(c.location||'Location not provided')} · ${escapeHTML(c.education||'Education not provided')}</p><p>${escapeHTML(c.email||'Contact details not provided')}</p></div><div class="detail-section"><h4>Extracted skills</h4><div class="card-skills">${c.skills.map(s=>`<span class="skill-pill">${escapeHTML(s)}</span>`).join('')||'No skills detected'}</div></div><div class="detail-section"><h4>Role match evidence</h4><div class="skill-breakdown">${c.matched.map(s=>`<div class="breakdown-chip good">${escapeHTML(s)}</div>`).join('')}${c.missing.map(s=>`<div class="breakdown-chip missing">${escapeHTML(s)}</div>`).join('')}</div></div><div class="detail-section"><h4>Development suggestions</h4><p>${c.recommendations.map(escapeHTML).join('<br>')}</p></div><div class="micro-note">This score is a transparent skill-overlap indicator, not an assessment of overall ability or a hiring recommendation.</div>`;
 $('#candidateModal').classList.add('show');
}
$$('[data-close]').forEach(b=>b.addEventListener('click',()=>$('#'+b.dataset.close).classList.remove('show')));
$$('.modal-backdrop').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('show')}));
function parseSkills(text){
 const catalog=['JavaScript','TypeScript','React','Angular','Vue','Node.js','HTML','CSS','Python','Java','C++','C#','SQL','MongoDB','PostgreSQL','REST API','Git','Figma','Docker','AWS','Machine Learning','Data Analysis','Communication','Problem Solving','Responsive Design','UI/UX','Express.js','Flask','Django','PHP','Bootstrap','Tailwind CSS','Firebase','Supabase','Linux'];
 const lower=text.toLowerCase();return catalog.filter(s=>lower.includes(s.toLowerCase()));
}
function extractField(text,patterns){for(const p of patterns){const m=text.match(p);if(m&&m[1])return m[1].trim().split(/\n/)[0].slice(0,100)}return ''}
function buildCandidateFromText(filename,text){
 const lines=text.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 let name=lines.find(x=>/^[A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,3}$/.test(x))||filename.replace(/\.[^.]+$/,'').replace(/[_-]/g,' ');
 const email=(text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)||[])[0]||'';
 const phone=(text.match(/(?:\+?\d[\d\s()-]{8,}\d)/)||[])[0]||'';
 const skills=parseSkills(text);
 const expMatch=text.match(/(\d+(?:\.\d+)?)\s*\+?\s*years?\s+(?:of\s+)?experience/i);
 const experience=expMatch?Number(expMatch[1]):0;
 const education=lines.find(x=>/b\.?e\.?|b\.?tech|bachelor|master|m\.?tech|bsc|mca|degree/i.test(x))||'Not specified';
 const roleText=lines.find(x=>/developer|engineer|designer|analyst|intern/i.test(x)&&x.length<90)||'Candidate';
 return {id:Date.now()+Math.floor(Math.random()*10000),name,role:roleText,experience,location:'Not specified',email,phone,skills,summary:lines.slice(1,4).join(' ').slice(0,230)||'Resume imported for evaluation.',education,source:filename,rawText:text};
}
async function readFile(file){
 const ext=file.name.split('.').pop().toLowerCase();
 if(ext==='txt')return await file.text();
 if(ext==='docx'){
  if(!window.mammoth)throw new Error('DOCX reader library did not load. Check your internet connection.');
  const buf=await file.arrayBuffer();const result=await mammoth.extractRawText({arrayBuffer:buf});return result.value;
 }
 if(ext==='pdf'){
  if(!window.pdfjsLib)throw new Error('PDF reader library did not load. Check your internet connection.');
  pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  const pdf=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise;let out='';
  for(let i=1;i<=pdf.numPages;i++){const page=await pdf.getPage(i);const content=await page.getTextContent();out+=content.items.map(x=>x.str).join(' ')+'\n'}
  return out;
 }
 throw new Error('Unsupported file type.');
}
function openUpload(){$('#uploadModal').classList.add('show');selectedFiles=[];$('#uploadProgress').innerHTML='';$('#resumeFiles').value=''}
$('#dropzone').addEventListener('click',()=>$('#resumeFiles').click());
$('#resumeFiles').addEventListener('change',e=>{selectedFiles=[...e.target.files];showSelected()});
['dragenter','dragover'].forEach(ev=>$('#dropzone').addEventListener(ev,e=>{e.preventDefault();$('#dropzone').classList.add('dragover')}));
['dragleave','drop'].forEach(ev=>$('#dropzone').addEventListener(ev,e=>{e.preventDefault();$('#dropzone').classList.remove('dragover')}));
$('#dropzone').addEventListener('drop',e=>{selectedFiles=[...e.dataTransfer.files].filter(f=>/\.(pdf|docx|txt)$/i.test(f.name));showSelected()});
function showSelected(){$('#uploadProgress').innerHTML=selectedFiles.length?selectedFiles.map(f=>`<div class="upload-item">◈ ${escapeHTML(f.name)} · ${(f.size/1024).toFixed(0)} KB</div>`).join(''):'<div class="micro-note">No files selected yet.</div>'}
$('#processFiles').addEventListener('click',async()=>{
 if(!selectedFiles.length){toast('Choose at least one resume first.');return}
 const btn=$('#processFiles');btn.disabled=true;btn.textContent='Analyzing…';let added=0,errors=[];
 for(const f of selectedFiles){try{const text=await readFile(f);if(!text.trim())throw new Error('No readable text found.');const c=buildCandidateFromText(f.name,text);candidates.push(scoreCandidate(c));added++}catch(e){errors.push(`${f.name}: ${e.message}`)}}
 renderAll();btn.disabled=false;btn.textContent='Analyze resumes ↗';$('#uploadModal').classList.remove('show');
 toast(`${added} resume${added===1?'':'s'} analyzed${errors.length?`; ${errors.length} could not be read`:''}.`);
 if(errors.length)console.warn('Resume import issues:',errors);
});

// NEXUS AI FEATURE EXTENSIONS — transparent local demo tools.
const pipelineStages = ['New','Screening','Shortlisted','Interview','Selected','On hold','Not proceeding'];
const pipelineStatus = {};
let compareIds = [];

function renderLeaderboard(){
  const host=$('#leaderboardList'); if(!host)return;
  const list=[...candidates].sort((a,b)=>b.match-a.match||a.name.localeCompare(b.name));
  host.innerHTML=list.length?list.map((c,i)=>`<div class="feature-row"><div class="rank-number">${String(i+1).padStart(2,'0')}</div><div class="feature-main"><strong>${escapeHTML(c.name)}</strong><small>${escapeHTML(c.role)} · ${c.matched.length}/${role.skills.length} required skills found</small><div class="mini-track"><i style="width:${c.match}%"></i></div></div><b class="feature-score">${c.match}%</b><button class="text-btn" data-open-candidate="${c.id}">View profile</button></div>`).join(''):'<div class="empty-state">Upload resumes to build the leaderboard.</div>';
  host.querySelectorAll('[data-open-candidate]').forEach(b=>b.addEventListener('click',()=>showCandidate(Number(b.dataset.openCandidate))));
}
function renderSkillGaps(){
  const host=$('#skillGapContent'); if(!host)return;
  const items=role.skills.map(skill=>({skill,count:candidates.filter(c=>c.skills.some(s=>canonicalSkill(s)===canonicalSkill(skill))).length}));
  host.innerHTML=items.length?items.map(x=>`<div class="feature-row"><div class="skill-status ${x.count?'covered':'gap'}">${x.count?'✓':'!'}</div><div class="feature-main"><strong>${escapeHTML(x.skill)}</strong><small>${x.count} of ${candidates.length} profiles list this skill</small><div class="mini-track"><i style="width:${candidates.length?x.count/candidates.length*100:0}%"></i></div></div><span class="feature-tag ${x.count?'good-tag':'gap-tag'}">${x.count?'Available':'Pool gap'}</span></div>`).join(''):'<div class="empty-state">Add required skills in Job Requirements to see coverage.</div>';
}
function renderCompareSelectors(){
  const host=$('#compareSelectors');if(!host)return;
  if(!compareIds.length)compareIds=candidates.slice(0,Math.min(2,candidates.length)).map(c=>c.id);
  compareIds=compareIds.filter(id=>candidates.some(c=>c.id===id)).slice(0,3);
  host.innerHTML=[0,1,2].map((n)=>`<label>PROFILE ${n+1}<select data-compare-index="${n}"><option value="">${n===2?'Optional candidate':'Choose candidate'}</option>${candidates.map(c=>`<option value="${c.id}" ${compareIds[n]===c.id?'selected':''}>${escapeHTML(c.name)}</option>`).join('')}</select></label>`).join('');
  host.querySelectorAll('select').forEach(s=>s.addEventListener('change',()=>{const i=Number(s.dataset.compareIndex),id=Number(s.value);compareIds[i]=id||null;compareIds=compareIds.filter(Boolean);renderComparison()}));
}
function renderComparison(){
  const host=$('#compareResults');if(!host)return;
  const chosen=compareIds.map(id=>candidates.find(c=>c.id===id)).filter(Boolean);
  host.innerHTML=chosen.length?chosen.map(c=>`<div class="compare-card"><div class="compare-card-head"><div><strong>${escapeHTML(c.name)}</strong><small>${escapeHTML(c.role)}</small></div><b>${c.match}%</b></div><p>${c.experience} years experience</p><h4>Skills found</h4><div class="card-skills">${c.matched.map(s=>`<span class="skill-pill">${escapeHTML(s)}</span>`).join('')||'<span class="micro-note">No required skills detected</span>'}</div><h4>Skills not shown</h4><div class="card-skills">${c.missing.map(s=>`<span class="skill-pill gap-pill">${escapeHTML(s)}</span>`).join('')||'<span class="micro-note">No listed gaps</span>'}</div></div>`).join(''):'<div class="empty-state">Choose at least one candidate to compare.</div>';
}
function renderCoachCandidates(){
  const select=$('#coachCandidate');if(!select)return;
  const previous=select.value;
  select.innerHTML=candidates.map(c=>`<option value="${c.id}">${escapeHTML(c.name)}</option>`).join('');
  if(candidates.some(c=>String(c.id)===previous))select.value=previous;
  if(candidates.length)showResumeCoach();
}
function showResumeCoach(){
  const host=$('#resumeCoachResults'),select=$('#coachCandidate');if(!host||!select)return;
  const c=candidates.find(x=>x.id===Number(select.value));
  if(!c){host.innerHTML='<div class="empty-state">No candidate profiles available.</div>';return}
  const suggestions=[];
  if(c.missing.length)suggestions.push(`If the candidate genuinely has experience with ${c.missing.join(', ')}, add specific project or work examples showing that experience. Do not add skills that are not supported.`);
  if(!c.summary||c.summary.length<45)suggestions.push('Consider adding a concise professional summary describing relevant work, projects and strengths.');
  if(!c.experience||c.experience<1)suggestions.push('Highlight academic projects, internships, practical assignments and links to demonstrable work where applicable.');
  suggestions.push('Use measurable outcomes where possible, such as performance improvements, users supported or project scope.');
  suggestions.push('Check that project descriptions explain the candidate’s contribution, tools used and result.');
  host.innerHTML=`<div class="coach-score">${c.match}% <small>current role skill overlap</small></div><div class="feature-list">${suggestions.map((s,i)=>`<div class="recommendation"><strong>Suggestion ${i+1}</strong><br>${escapeHTML(s)}</div>`).join('')}</div><p class="micro-note">Suggestions are based on extracted text and role requirements. Review the original resume; the tool cannot verify whether a claim is true.</p>`;
}
function renderPipeline(){
  const host=$('#pipelineList');if(!host)return;
  host.innerHTML=candidates.length?candidates.map(c=>`<div class="pipeline-row"><div class="person-avatar">${initials(c.name)}</div><div class="feature-main"><strong>${escapeHTML(c.name)}</strong><small>${escapeHTML(c.role)} · ${c.match}% role-skill overlap</small></div><select data-pipeline-id="${c.id}">${pipelineStages.map(s=>`<option ${((pipelineStatus[c.id]||'New')===s)?'selected':''}>${s}</option>`).join('')}</select></div>`).join(''):'<div class="empty-state">No candidates in the pipeline yet.</div>';
  host.querySelectorAll('[data-pipeline-id]').forEach(s=>s.addEventListener('change',()=>{pipelineStatus[s.dataset.pipelineId]=s.value;toast('Pipeline stage updated for this session.')})); 
}
function renderExplainableEvidence(){
  const host=$('#explainableEvidence');if(!host)return;
  const c=[...candidates].sort((a,b)=>b.match-a.match)[0];
  if(!c){host.innerHTML='';return}
  host.innerHTML=`<div class="breakdown-title">EXPLAINABLE MATCH EVIDENCE</div><div class="feature-row"><div class="skill-status covered">✓</div><div class="feature-main"><strong>Scoring method</strong><small>Matched required skills ÷ total required skills × 100</small></div><b class="feature-score">${c.match}%</b></div><div class="recommendation">The score is based only on detected skill-name overlap. It does not measure proficiency, quality of work, communication, potential or suitability. Similar-looking skill names may require manual verification.</div>`;
}
function makeInterviewQuestions(){
  const host=$('#interviewQuestions');if(!host)return;
  const focus=$('#interviewFocus').value,skills=role.skills;
  const technical=skills.map(s=>`Explain a project or task where you used ${s}. What was your contribution and what challenges did you solve?`);
  const behavioral=['Describe a time you received feedback on your work. How did you respond?','Tell us about a time you collaborated with someone who had a different approach.','How do you plan and prioritize tasks when several deadlines overlap?'];
  const scenario=skills.slice(0,4).map(s=>`A project requirement involving ${s} changes late in development. How would you assess the impact and communicate your plan?`);
  let questions=focus==='technical'?technical:focus==='behavioral'?behavioral:focus==='scenario'?scenario:[...technical.slice(0,4),...behavioral.slice(0,2),...scenario.slice(0,2)];
  host.innerHTML=`<div class="breakdown-title">QUESTION SET · ${escapeHTML(role.title.toUpperCase())}</div>${questions.map((q,i)=>`<div class="feature-row"><div class="rank-number">${String(i+1).padStart(2,'0')}</div><div class="feature-main"><strong>${escapeHTML(q)}</strong><small>${focus==='behavioral'?'Behavioral':focus==='scenario'?'Scenario':'Role-related'}</small></div></div>`).join('')}<p class="micro-note">Use consistent questions and evaluation criteria for all candidates. These are suggested prompts, not an automated assessment.</p>`;
}
function answerRecruiterQuestion(question){
  const q=normalize(question),top=[...candidates].sort((a,b)=>b.match-a.match);
  if(!q)return 'Type a question about the current role or candidate pool.';
  if(q.includes('how many')||q.includes('count')||q.includes('total'))return `There are ${candidates.length} candidate profiles in this browser session for the ${role.title} role.`;
  if(q.includes('top')||q.includes('best')||q.includes('highest'))return top.length?`The highest skill-overlap profile is ${top[0].name} at ${top[0].match}%. Skills found: ${top[0].matched.join(', ')||'none detected'}. Please verify the original evidence.`:'There are no candidate profiles yet.';
  if(q.includes('missing')||q.includes('gap')){const gaps=role.skills.filter(s=>!candidates.some(c=>c.skills.some(x=>canonicalSkill(x)===canonicalSkill(s))));return gaps.length?`Skills not currently found in any profile: ${gaps.join(', ')}.`:'Every listed role skill appears in at least one candidate profile.'}
  if(q.includes('skill')||q.includes('requirement'))return `The current ${role.title} role requires: ${role.skills.join(', ')}.`;
  if(q.includes('interview'))return 'Open Interview Studio to generate technical, behavioral and scenario-based prompts from the current role skills.';
  if(q.includes('pipeline')||q.includes('stage'))return `Pipeline stages available: ${pipelineStages.join(', ')}. Open Pipeline Tracker to update a candidate stage.`;
  return 'I can summarize candidate counts, highest skill-overlap profiles, role requirements, skill gaps, interview prompts and pipeline stages. Try asking one of those.';
}
$('#generateInterview')?.addEventListener('click',makeInterviewQuestions);
$('#coachCandidate')?.addEventListener('change',showResumeCoach);
$('#runResumeCoach')?.addEventListener('click',showResumeCoach);
$('#chatForm')?.addEventListener('submit',e=>{
  e.preventDefault();const input=$('#chatInput'),message=input.value.trim();if(!message)return;
  const host=$('#chatMessages');host.insertAdjacentHTML('beforeend',`<div class="chat-bubble user">${escapeHTML(message)}</div><div class="chat-bubble bot">${escapeHTML(answerRecruiterQuestion(message))}</div>`);
  input.value='';host.scrollTop=host.scrollHeight;
});

function syncRoleFields(){
 $('#jobTitle').value=role.title;$('#jobDepartment').value=role.department;$('#jobType').value=role.type;$('#jobSkills').value=role.skills.join(', ');$('#jobDescription').value=role.description;
 $('#matchJobTitle').value=role.title;$('#matchSkills').value=role.skills.join(', ');$('#matchDescription').value=role.description;
}
function saveRole(fromMatch=false){
 const title=(fromMatch?$('#matchJobTitle').value:$('#jobTitle').value).trim();
 const skills=(fromMatch?$('#matchSkills').value:$('#jobSkills').value).split(',').map(x=>x.trim()).filter(Boolean);
 const description=(fromMatch?$('#matchDescription').value:$('#jobDescription').value).trim();
 if(!title||!skills.length){toast('Add a job title and at least one required skill.');return}
 role={...role,title,skills,description,department:fromMatch?role.department:$('#jobDepartment').value.trim(),type:fromMatch?role.type:$('#jobType').value};
 syncRoleFields();refreshScores();toast('Role requirements saved and matches recalculated.');
}
$('#saveJob').addEventListener('click',()=>saveRole(false));$('#runMatching').addEventListener('click',()=>saveRole(true));
function download(name,content,type='text/plain'){
 const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.click();URL.revokeObjectURL(url);
}
$('#exportCSV').addEventListener('click',()=>{
 const rows=[['Name','Role','Experience (years)','Email','Match score','Matched skills','Missing skills','All skills']];
 candidates.forEach(c=>rows.push([c.name,c.role,c.experience,c.email,c.match,c.matched.join('; '),c.missing.join('; '),c.skills.join('; ')]));
 const csv=rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\n');
 download('nexus-ai-candidates.csv',csv,'text/csv');toast('Candidate CSV exported.');
});
$('#exportReport').addEventListener('click',()=>{
 const lines=[`NEXUS AI — CANDIDATE EVALUATION REPORT`,`Role: ${role.title}`,`Required skills: ${role.skills.join(', ')}`,`Generated: ${new Date().toLocaleString()}`,'','IMPORTANT: Skill-overlap scores are decision-support indicators only. Review original evidence and assess candidates consistently.',''];
 [...candidates].sort((a,b)=>b.match-a.match).forEach((c,i)=>{lines.push(`${i+1}. ${c.name} — ${c.match}% match`,`Role: ${c.role}`,`Experience: ${c.experience} years`,`Matched skills: ${c.matched.join(', ')||'None detected'}`,`Missing skills: ${c.missing.join(', ')||'None'}`,`Suggestions: ${c.recommendations.join(' ')}`,'')});
 download('nexus-ai-evaluation-report.txt',lines.join('\n'));toast('Evaluation report downloaded.');
});
$('#profileMenu').addEventListener('click',()=>toast('NEXUS AI demo workspace · Local session'));
syncRoleFields();refreshScores();
