
const jobs=[
['Tenaga Nasional Berhad','Aug 2025 – Present','Kuala Lumpur','Senior UX Designer (Contract)',['Engineered the end-to-end user experience for enterprise e-invoice and Auto-Pay modules while successfully navigating complex system constraints across multiple user segments.','Spearheaded cross-functional alignment between product, design, and engineering teams to deploy 3 scalable product lines.']],
['Petronas Digital Berhad','May 2024 – Jan 2025','Kuala Lumpur','Senior UX Designer (Contract)',['Accelerated user story development by designing detailed wireframes and user flows for faster team alignment.','Translated complex data insights into interactive Figma prototypes, optimising task completion efficiency.']],
['Recruitopia Sdn. Bhd.','Jul 2022 – Nov 2023','Selangor','Senior UX Designer (Full-Time)',['Led UX research and strategy initiatives including user segmentation, global surveys, and usability testing to uncover core user behaviours to reduce product churn.','Defined UX frameworks aligned with company and product OKRs.','Collaborated directly with the CEO and Product Managers to drive strategic product direction, resulting in lift in post-launch user engagement.','Mentored and managed a junior design team of 2, establishing standardised UI design methodologies that enhanced team production speed.']],
['Billennium IT Services (M) Sdn. Bhd.','Dec 2021 – Jun 2022','Selangor','Senior UI/UX Designer (Full-Time)',['Designed a customised CMS user experience for a breast cancer directory and knowledge platform, boosting information accessibility scores.','Collaborated with engineering teams and corporate clients to deliver WCAG 2.1 compliance alignment, highly accessible, and user-friendly web interfaces, expanding reach to vulnerable demographic segments.']],
['WHIP Mobility Sdn. Bhd.','Aug 2020 – Nov 2021','Selangor','Senior UI/UX Designer (Full-Time)',['Designed dual-sided SaaS platforms for B2C (Sales & After-Sales) and B2B (Operations) modules, improving platform interaction rates and reducing processing times.','Delivered end-to-end UX solutions for hybrid mobile applications utilised daily by sales and service advisors.','Partnered with the Chief Product Officer (CPO), business analysts, and engineering teams to transform raw business requirements into polished interactive designs.','Design handoff / specification was documented in a Functional Requirement Document.']],
['IslamicMarkets Limited','Dec 2019 – Jul 2020','Kuala Lumpur','Senior UI/UX Designer (Full-Time)',['Designed core SaaS platform features, including learning management systems, live webinars, real-time messaging, and data intelligence tools.','Delivered tailored UX solutions for global B2B users across tier-1 banks and financial institutions.']],
['Forest Interactive Sdn. Bhd.','Jul 2019 – Nov 2019','Kuala Lumpur','UI/UX Designer (Full-Time)',['Revamped UI/UX for wallet-codes.com to improve usability and engagement.','Conducted qualitative user testing sessions, gathering actionable insights that will eliminate major navigation and friction bottlenecks.']],
['MaxMoney Sdn. Bhd.','Feb 2018 – Jun 2019','Kuala Lumpur','UI/UX Designer (Full-Time)',['Involved on-site observation and conducted heuristic evaluations to isolate usability errors, boosting cross-device responsiveness, optimising usability, and decreasing technical support tickets.','Redesigned maxmoney.com and produced digital marketing design assets that lifted web conversion rates.','Collaborated closely with C-level stakeholders and technical development teams to translate strategic company goals into product enhancements.']],
['Akademi Magnet Sukses Sdn. Bhd.','Jan 2016 – Jan 2018','Kuala Lumpur','Creative Designer & Web Designer (Full-Time)',['Built, customised, and maintained high-traffic WordPress websites, improving page loading speeds and boosting search engine visibility.','Managed end-to-end website design and digital campaigns across social media platforms, resulting in a 25% growth in digital lead generation compared to month-over-month growth.','Produced, shot, and edited high-converting marketing videos, directly scaling digital advertisement engagement rates.']],
['Golfreserv Sdn. Bhd.','May 2015 – Aug 2015','Selangor','UI/UX Designer (Full-Time)',['Designed mobile and responsive web applications from the ground up, reducing engineering turnaround times by creating clear specification layouts.','Conducted on-ground, guerrilla usability testing and user interviews at active golf courses, translating physical real-world feedback into immediate digital product.','Design handoff / specification was documented in a doc file.']]];
const options=[['','Not specified / hide'],['Voluntary Separation Scheme (VSS)','VSS'],['Mutual Separation Scheme (MSS)','MSS'],['Voluntary Separation Scheme (VSS) due to organisational restructuring','VSS – Organisational restructuring'],['Mutual Separation Scheme (MSS) due to organisational restructuring','MSS – Organisational restructuring'],['Retrenchment','Retrenchment'],['Seeking new career opportunities','Seeking New Career Opportunities'],['Completion of contractual employment','Contract Completion'],['Currently employed','Currently Employed']];
const $=id=>document.getElementById(id), defaults=[0,1,2,4,7];let featured=new Set(defaults), selected=jobs.map(()=> '');const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const advice=[["Replace \u201cEngineered\u201d with a direct description of your UX contribution to e-invoice and AutoPay.", "Separate module design from cross-functional delivery; lead with the enterprise scope.", "Retain the three product lines; verify any additional impact metrics before adding them."], ["Clarify what the wireframes and user flows helped teams align on.", "Put the Figma prototype and user-flow deliverables first; avoid dense phrasing.", "Add verified task completion or delivery evidence if available, rather than implying a measured gain."], ["Distinguish research methods, strategic decisions and team leadership.", "Lead with strategy and leadership; group research methods in one bullet.", "Keep the team size of two; quantify engagement or churn only if evidence exists."], ["Clarify the distinction between accessibility alignment and certified compliance.", "Lead with the healthcare CMS and accessibility work.", "Specify verified accessibility findings or scope if available; avoid unsupported compliance claims."], ["Explain B2B and B2C modules in familiar terms.", "Group platform design and mobile workflows separately from handoff.", "Retain functional requirement documentation; add verified processing-time evidence if available."], ["Name the learning, webinar, messaging and data features plainly.", "Group related SaaS features into a concise bullet.", "Keep the banking and financial institution audience; add verified adoption evidence if available."], ["Describe the usability testing and navigation findings without promising future outcomes.", "Lead with the wallet-codes redesign, then testing.", "Distinguish observed friction from verified improvements."], ["Separate heuristic evaluation findings from redesign outcomes.", "Lead with research and usability work, then website redesign.", "Add verified support-ticket or conversion figures only if available."], ["Separate website maintenance, campaigns and video production.", "Lead with web design and keep marketing achievements concise.", "Verify the baseline and period for the stated 25% lead growth before using it."], ["Clarify how field interviews informed the mobile and web designs.", "Group design deliverables and field research into separate bullets.", "Retain documented handoff; quantify turnaround only with evidence."]];
let edits=jobs.map(()=>null);let openSuggestion=-1;
function suggestion(i){return `<button type="button" class="suggestBtn" data-suggest="${i}" aria-expanded="${openSuggestion===i}">✦ Suggestions · 3 frameworks</button>${openSuggestion===i?`<div class="suggestPanel"><h4>Heuristic Evaluation · clarity & accuracy</h4><p>${esc(advice[i][0])}</p><h4>UX Laws · hierarchy & chunking</h4><p>${esc(advice[i][1])}</p><h4>FIRST · reliable & tailored</h4><p>${esc(advice[i][2])}</p><p class="muted">Editorial guidance, not measured usability results. Summary entries show dates and roles only; feature the company to display its bullets. Edit one bullet per line; verify claims before applying.</p><label for="edit-${i}">Proposed experience wording</label><textarea id="edit-${i}">${esc((edits[i]||jobs[i][4]).join('\n'))}</textarea><div class="toolbar"><button class="primary" data-apply="${i}">Apply wording</button><button data-original="${i}">Restore original</button><button data-suggest="${i}">Close</button></div></div>`:''}`;}
function fields(){ $('fields').innerHTML=jobs.map((j,i)=>`<div class="field"><label><input type="checkbox" data-feature="${i}" ${featured.has(i)?'checked':''}>${esc(j[0])}</label><small>${j[1]}</small><select aria-label="Reason for leaving ${esc(j[0])}" data-reason="${i}" ${$('reasons').checked?'':'hidden'}>${options.map(([v,l])=>`<option value="${esc(v)}" ${selected[i]===v?'selected':''}>${esc(l)}</option>`).join('')}</select></div>`).join('');}
function job(i,compact){const [name,date,place,role,bullets]=jobs[i];let r=$('reasons').checked&&selected[i]?`<p class="reason"><b>${selected[i]==='Currently employed'?'Employment status':'Reason for leaving'}:</b> ${esc(selected[i])}</p>`:'';return `<div class="job ${compact?'compact':''}"><h3>${esc(name)}</h3><p class="meta">${date} · ${esc(role)}${compact?'':' · '+place+', Malaysia'}</p>${compact?'':`<ul>${(edits[i]||bullets).map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`}${r}${suggestion(i)}</div>`;}
let imported=null;
function importedMarkup(value){let out='',list=false,first=true;for(let raw of value.split(/\r?\n/)){let line=raw.trim();if(!line){if(list){out+='</ul>';list=false;}continue;}if(/^[-*•]\s+/.test(line)){if(!list){out+='<ul>';list=true;}out+='<li>'+esc(line.replace(/^[-*•]\s+/,''))+'</li>';continue;}if(list){out+='</ul>';list=false;}if(first){out+='<h1>'+esc(line.replace(/^#+\s*/,''))+'</h1>';first=false;}else if(/^#{1,3}\s+/.test(line)||/^(professional summary|summary|core competencies|professional experience|work experience|employment history|technical skills|skills|education|certifications)$/i.test(line)){out+='<h2>'+esc(line.replace(/^#+\s*/,''))+'</h2>';}else{out+='<p>'+esc(line)+'</p>';}}return out+(list?'</ul>':'');}
function render(){if(imported!==null){$('cv').innerHTML=importedMarkup(imported);$('count').textContent='Imported CV';if($('cvScores').dataset.ready)renderCVSummary();return;}let full=[],short=[];jobs.forEach((j,i)=>{if(featured.has(i)||$('remaining').value==='full')full.push(i);else if($('remaining').value==='summary')short.push(i)});$('count').textContent=`${full.length} detailed · ${short.length} summarised`;let executive=$('mode').value==='executive';$('cv').innerHTML=`<h1>Muhammad Firdhaus bin Ahmad</h1><p class="subtitle">Senior UI/UX Designer</p><p class="contact">Kuala Lumpur, Malaysia · +60123798441 · <a href="mailto:firdhauscreative@gmail.com">firdhauscreative@gmail.com</a><br><a href="https://linkedin.com/in/firdhaus-ahmad">linkedin.com/in/firdhaus-ahmad</a> · <a href="https://firdhaus-ahmad.framer.website">firdhaus-ahmad.framer.website</a></p><h2>Professional Summary</h2><p class="summary">${executive?'Senior UI/UX Designer specialising in scalable, user-centred B2B and B2C SaaS platforms, responsive web applications and mobile products. Experienced in translating complex business requirements into intuitive digital experiences, improving usability, simplifying workflows and establishing scalable design systems. Skilled in end-to-end UX research, journey mapping, wireframing, prototyping and cross-functional collaboration.':'Result-driven Senior UI/UX Designer with over 11 years of experience specialising in scalable, user-centred B2B and B2C SaaS platforms, responsive web applications, and mobile products. Experienced in translating complex business requirements and user needs into intuitive, functional, and engaging digital experiences. Skilled in improving product usability, simplifying complex workflows, and establishing scalable design systems that promote consistency and streamline design-to-development collaboration. Strong expertise in end-to-end UX research, user journey mapping, wireframing, prototyping, and interface design. Adept at collaborating with cross-functional teams and stakeholders to deliver user-focused design solutions aligned with product objectives and business goals.'}</p><h2>Core Competencies</h2><div class="skills"><p><b>Design & Strategy:</b> UI/UX Design, Product Design, UX Strategy, Information Architecture, User Journey Mapping</p><p><b>Research & Testing:</b> User Research, Usability Testing, Qualitative User Testing, User Segmentation, Surveys</p><p><b>Interface & Systems:</b> Design Systems, Wireframing, Rapid Prototyping, Dashboard Design, Responsive Web Design</p><p><b>Collaboration:</b> Stakeholder Management, Cross-functional Collaboration, Mentoring & Leadership</p></div>${full.length?'<h2>Featured Professional Experience</h2>'+full.map(i=>job(i,false)).join(''):''}${short.length?'<h2>Additional Professional Experience</h2>'+short.map(i=>job(i,true)).join(''):''}<h2>Technical Skills</h2><div class="skills"><p><b>Design Tools:</b> Figma, Adobe XD, Photoshop, Illustrator</p><p><b>Web Systems:</b> WordPress, CMS User Experience</p></div><h2>Education</h2><div class="education"><p><b>Bachelor of Science in Architecture (2010–2014)</b><br>International Islamic University Malaysia</p><p><b>Foundation in Architecture (2008–2010)</b><br>International Islamic University Malaysia</p></div>`;if($('cvScores').dataset.ready)renderCVSummary();}
$('cv').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.suggest!==undefined){const i=+b.dataset.suggest;openSuggestion=openSuggestion===i?-1:i;render();if(openSuggestion===i)$('edit-'+i).focus();return;}const key=b.dataset.apply!==undefined?'apply':b.dataset.original!==undefined?'original':null;if(!key)return;const i=+b.dataset[key],before=edits[i];if(key==='apply'){const lines=$('edit-'+i).value.split(/\n/).map(x=>x.trim()).filter(Boolean);if(!lines.length){$('edit-'+i).focus();return;}edits[i]=lines;}else edits[i]=null;openSuggestion=-1;render();offerUndo('Experience wording updated.',()=>{edits[i]=before;render();});$('status').textContent='Experience updated. Save to keep your changes.';});
$('fields').addEventListener('change' ,e=>{if(e.target.dataset.feature!==undefined){let i=+e.target.dataset.feature;e.target.checked?featured.add(i):featured.delete(i)}if(e.target.dataset.reason!==undefined)selected[+e.target.dataset.reason]=e.target.value;render()});$('remaining').onchange=render;$('reasons').onchange=()=>{rememberReasonPreference();fields();render()};$('mode').onchange=()=>{let m=$('mode').value;featured=new Set(m==='executive'?defaults:jobs.map((_,i)=>i));$('remaining').value=m==='executive'?'summary':'full';fields();render()};$('reset').onclick=()=>{const before={edits:JSON.parse(JSON.stringify(edits)),mode:$('mode').value,remaining:$('remaining').value,reasons:$('reasons').checked,featured:[...featured],selected:[...selected]};offerUndo('CV configuration reset.',()=>{edits=before.edits;openSuggestion=-1;$('mode').value=before.mode;$('remaining').value=before.remaining;$('reasons').checked=before.reasons;rememberReasonPreference();featured=new Set(before.featured);selected=[...before.selected];fields();render();$('status').textContent='Previous CV configuration restored.';if(active!=='cv')auditRender()});$('mode').value='executive';$('remaining').value='summary';$('reasons').checked=false;rememberReasonPreference();featured=new Set(defaults);selected=jobs.map(()=> '');edits=jobs.map(()=>null);openSuggestion=-1;fields();render();$('status').textContent='Default configuration restored.'};$('print').onclick=()=>window.print();function cleanCV(){const c=$('cv').cloneNode(true);c.querySelectorAll('.suggestBtn,.suggestPanel').forEach(n=>n.remove());return c;} 
$('copy').onclick = async () => {
  const text = activityCVText();
  try {
    await navigator.clipboard.writeText(text);
    $('status').textContent = 'CV text copied.';
  } catch {
    // Keep manual text selection inside the modal if clipboard access is unavailable.
    let box = $('copyFallback');
    if (!box) {
      box = document.createElement('textarea');
      box.id = 'copyFallback';
      box.readOnly = true;
      box.setAttribute('aria-label','CV text for copying');
      $('drawerBody').append(box);
    }
    box.value = text;
    box.focus();
    box.select();
    $('status').textContent = 'CV text selected. Use Copy or press Ctrl+C / Cmd+C.';
  }
};
fields();render();
const frameworks={h:{title:"Heuristic Evaluation",scope:"Generator usability — Nielsen’s 10 heuristics",items:[
["Visibility of system status",4,"Live preview and employment count are present.","Verify feedback after export and every configuration change."],
["Match between system and real world",4,"Familiar CV terminology and separation reasons.","Test labels with job seekers."],
["User control and freedom",4,"Reset, hide and change options are available, with a 30-second undo for resets.","Verify undo recovery with keyboard and mobile users."],
["Consistency and standards",4,"Consistent form controls and document styling.","Check browser and mobile consistency."],
["Error prevention",3,"Reasons default to blank; dates are fixed.","Prevent current-employment status on former jobs and warn before hiding all jobs."],
["Recognition rather than recall",4,"Company names and dates appear beside controls.","Keep selection context visible on small screens."],
["Flexibility and efficiency of use",4,"Three presets and copy/export controls.","Consider saved configurations."],
["Aesthetic and minimalist design",4,"Separate controls and CV preview.","Check density on narrow screens."],
["Help users recognise, diagnose and recover from errors",3,"Copy fallback provides recovery instructions.","Add explicit export troubleshooting."],
["Help and documentation",3,"Basic status guidance is present.","Add a short print and PDF guide inside the app."]]},u:{title:"UX Laws Assessment",scope:"Generated CV readability and generator interaction",items:[
["Hick’s Law",4,"Presets reduce configuration decisions.","Keep advanced options secondary."],
["Jakob’s Law",4,"Familiar CV sections and standard controls.","Validate with recruiter scanning tasks."],
["Fitts’s Law",4,"Buttons and native form controls have padding.","Measure touch targets on mobile."],
["Law of Proximity",4,"Experience details are grouped by employer.","Check printed spacing between roles."],
["Law of Similarity",4,"Repeated company headings and metadata styles.","Keep dates and titles visually consistent."],
["Law of Common Region",4,"Controls and preview occupy separate regions.","Maintain clear boundaries on mobile."],
["Law of Prägnanz",4,"Simple text hierarchy and restrained styling.","Avoid unnecessary decorative elements."],
["Miller’s Law / chunking",4,"Featured and additional experience are grouped.","Avoid overloading any one section; this is a qualitative chunking check."],
["Serial Position Effect",4,"Recent featured roles appear early.","Keep strongest relevant achievements near the top."],
["Aesthetic-Usability Effect",4,"Consistent typography and whitespace.","Validate perceived readability with recruiters."]]},f:{title:"FIRST Principles",scope:"Generator workflow and CV presentation",items:[
["Fast",4,"Instant local preview and preset formats.","Measure task completion and PDF export time."],
["Intuitive",4,"Named modes, company selections and visible preview.","Test first-time use without instructions."],
["Reliable",3,"Original employment dates and local processing retained.","Verify PDF pagination, source accuracy and browser compatibility."],
["Simple",4,"Select, review and export workflow.","Keep optional controls hidden until needed."],
["Tailored",4,"Featured employers and separation reasons are configurable.","Consider job-specific CV presets."]]}};
Object.assign(frameworks,{"ch": {"title": "CV — Heuristic Evaluation", "scope": "Recruiter-facing content review; adapted Nielsen heuristics, not an interface usability test.", "items": [["Visibility of information", null, "Check whether role, employer and dates are immediately visible.", "Put role and dates beside each employer."], ["Match with real world", null, "Check recruiter-friendly language.", "Explain unfamiliar acronyms and technical terms."], ["User control and freedom (adapted)", null, "Check whether readers can navigate sections easily.", "Use clear section headings and selectable text."], ["Consistency and standards", null, "Check date, title and bullet formatting.", "Use consistent month-year dates."], ["Error prevention", null, "Check factual accuracy and unsupported claims.", "Verify dates, metrics and separation reasons."], ["Recognition rather than recall", null, "Check whether skills are evident in context.", "Connect skills to concrete project examples."], ["Flexibility and efficiency (adapted)", null, "Check suitability for quick and detailed reading.", "Lead with achievements; retain relevant context."], ["Aesthetic and minimalist design", null, "Check redundant or dense descriptions.", "Remove repetition and preserve whitespace."], ["Error recognition (adapted)", null, "Check ambiguous employment gaps or claims.", "Clarify contract status and scope where accurate."], ["Help and documentation (adapted)", null, "Check contact and portfolio information.", "Verify links and provide relevant portfolio context."]]}, "cu": {"title": "CV — UX Laws Assessment", "scope": "Qualitative application of UX laws to recruiter reading; not measured user behaviour.", "items": [["Hick’s Law", null, "Check competing information and choices.", "Prioritise relevant achievements."], ["Jakob’s Law", null, "Check familiar CV conventions.", "Use standard section labels."], ["Fitts’s Law (digital CV only)", null, "Check clickable portfolio and contact links; leave unrated if not applicable.", "Ensure links are easy to select."], ["Law of Proximity", null, "Check grouping of employer, dates and achievements.", "Keep each experience together."], ["Law of Similarity", null, "Check repeated role formatting.", "Use consistent headings and bullets."], ["Law of Common Region", null, "Check separation between roles.", "Use whitespace to distinguish experiences."], ["Law of Prägnanz", null, "Check sentence clarity.", "Use concise action-led statements."], ["Miller’s Law / chunking", null, "Check information grouping, not a fixed memory limit.", "Group related responsibilities."], ["Serial Position Effect", null, "Check placement of strongest relevant evidence.", "Lead with relevant achievements."], ["Aesthetic-Usability Effect", null, "Check visual polish and legibility.", "Maintain readable type and balanced spacing."]]}, "cf": {"title": "CV — FIRST Principles", "scope": "Recruiter-facing CV effectiveness using the FIRST framework.", "items": [["Fast", null, "Check whether strengths are quickly identifiable.", "Lead with role, expertise and relevant achievements."], ["Intuitive", null, "Check whether career progression is understandable.", "Use clear chronological dates and familiar headings."], ["Reliable", null, "Check factual claims and employment history.", "Verify metrics and avoid extending dates."], ["Simple", null, "Check unnecessary jargon and repetition.", "Use concise, plain language."], ["Tailored", null, "Check relevance to the intended vacancy.", "Compare featured experience with the job description."]]}});
let ratings={},notes={};for(const k in frameworks){ratings[k]=frameworks[k].items.map(x=>x[1]);notes[k]=frameworks[k].items.map(()=>"")};let active='cv';

// Automated content checks operate on the exportable CV only.
function evaluateContent(){if(imported!==null){const c=cleanCV(), bullets=[...c.querySelectorAll('li')], short=bullets.filter(b=>b.textContent.trim().split(/\s+/).length<=30).length, heads=c.querySelectorAll('h2').length;const manual={v:null,e:'Imported free-form CV requires manual review for this criterion.',r:'Check the current CV and exported document.'}, clarity={v:bullets.length?Math.round(5*short/bullets.length):null,e:`${short}/${bullets.length} marked bullets contain at most 30 words.`,r:'Use concise bullet points.'}, structure={v:heads?Math.min(5,heads):null,e:`${heads} recognised section headings.`,r:'Use clear section headings; verify their relevance.'};return {ch:[manual,clarity,structure,manual,manual,manual,manual,clarity,manual,manual],cu:[clarity,structure,manual,manual,manual,manual,clarity,manual,manual,manual],cf:[manual,structure,manual,clarity,manual]};}
 const c=cleanCV(), q=x=>Array.from(c.querySelectorAll(x)), jobs=q('.job'), detailed=q('.job:not(.compact)'), bullets=q('.job li').map(x=>x.textContent.trim()), words=x=>x.trim().split(/\s+/).filter(Boolean).length;
 const avg=bullets.length?Math.round(bullets.reduce((a,b)=>a+words(b),0)/bullets.length):0, long=bullets.filter(b=>words(b)>30).length, short=bullets.filter(b=>words(b)<=30).length, action=bullets.filter(b=>/^(led|designed|developed|conducted|created|managed|collaborated|delivered|engineered|spearheaded|improved|established|implemented|facilitated|performed|worked|supported|executed|oversaw|defined|translated|built|produced|initiated|utilized|applied|partnered|contributed|mentored|revamped|redesigned|drove|coordinated|responsible)\b/i.test(b)).length;
 const numeric=bullets.filter(b=>/\b\d+\b|\b(one|two|three|four|five)\b/i.test(b)).length, headings=q('h2').map(x=>x.textContent), summary=c.querySelector('.summary')?.textContent||'', links=q('.contact a[href]'), meta=jobs.filter(j=>j.querySelector('h3')&&/\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{4}/.test(j.querySelector('.meta')?.textContent||'')).length;
 const ratio=(n,d)=>d?Math.round(5*n/d):null, R=(v,e,r)=>({v,e,r}), manual=(e,r)=>R(null,e,r), density=ratio(short,bullets.length), actions=ratio(action,bullets.length), groups=ratio(meta,jobs.length), sections=ratio(['Professional Summary','Core Competencies','Technical Skills','Education'].filter(x=>headings.includes(x)).length,4), summaryScore=words(summary)<=85&&words(summary)>=25?5:3;
 const clear=R(density,`${long} of ${bullets.length} experience bullets exceed 30 words; average ${avg} words.`, 'Split long bullets into concise action and outcome statements.');
 const structure=R(sections,`${headings.length} section headings; standard summary, competencies, skills and education checked.`, 'Keep standard section headings and clear experience sections.');
 const grouping=R(groups,`${meta}/${jobs.length} visible employers have a heading and month-year metadata.`, 'Keep company, role and dates together.');
 const evidence=R(actions,`${action}/${bullets.length} bullets begin with a recognised action verb; ${numeric} contain a number or number word. Numbers are not verified outcomes.`, 'Lead with a specific action and add verified outcomes where available.');
 const reliability=manual('Employment claims, metrics and reasons cannot be independently verified by this offline tool.', 'Check against original employment records and evidence.');
 const result={ch:[grouping,clear,structure,grouping,reliability,evidence,R(summaryScore,`Summary contains ${words(summary)} words.`, 'Keep summary focused on seniority, expertise and value.'),clear,manual('Employment gaps and contract context require human interpretation.','Review dates and explain gaps only where appropriate.'),R(ratio(links.length,3),`${links.length} contact or portfolio links present; destinations not verified.`, 'Verify contact and portfolio links.')],cu:[clear,structure,manual('Click target size in the exported PDF is not measured.','Check links in the actual PDF.'),grouping,grouping,R(ratio(jobs.filter(j=>j.classList.contains('job')).length,jobs.length),`${jobs.length} visible employers use separate job containers.`, 'Inspect spacing and page breaks in exported PDF.'),clear,R(ratio(detailed.filter(j=>j.querySelectorAll('li').length<=5).length,detailed.length),`${detailed.length} detailed roles; ${detailed.filter(j=>j.querySelectorAll('li').length>5).length} have more than five bullets (editorial guideline).`, 'Group related responsibilities and prioritise achievements.'),manual('Strongest achievement depends on the intended role.','Compare first bullets with vacancy priorities.'),manual('Visual polish and actual PDF legibility require inspection.','Review exported PDF at normal zoom.')],cf:[R(summaryScore,`Summary contains ${words(summary)} words; ${jobs.length} employers visible.`, 'Lead with relevant expertise and outcomes.'),structure,reliability,clear,manual('No target job description has been supplied.','Compare CV with the intended vacancy.')]};
 return result;
}
function autoRefresh(){const results=evaluateContent();for(const k of ['ch','cu','cf']){ratings[k]=results[k].map(x=>x.v);frameworks[k].items.forEach((x,i)=>{x[2]=results[k][i].e;x[3]=results[k][i].r;});}}

function score(k){let a=ratings[k].filter(x=>x!==null);return a.length?Math.round(a.reduce((s,x)=>s+x,0)/(a.length*5)*100):null}
function metrics(){return Object.keys(frameworks).filter(k=>k.startsWith('c')===active.startsWith('c')).map(k=>{let v=score(k);return `<div class="metric"><small>${frameworks[k].title}</small><strong>${v===null?'Not rated':v+'%'}</strong><small>${ratings[k].filter(x=>x!==null).length}/${ratings[k].length} rated</small><div class="track"><span style="width:${v||0}%"></span></div></div>`}).join('')}
function auditRender(){if(active.startsWith('c'))autoRefresh();let k=active,f=frameworks[k];$('audit').innerHTML=`<div class="auditintro"><h2>${f.title}</h2><p>${f.scope}</p><p class="muted">${k.startsWith('c')?'Automatically evaluated from the current exportable CV. Scores are editorial rule-based proxies, not recruiter testing or factual verification. Unrated items require manual review; use evaluator notes to record findings.':'Initial ratings are provisional expert estimates from the V4 implementation, not user testing. Review again after changing its configuration.'}</p><p>Scale: 0 = not met · 1 = poor · 2 = weak · 3 = adequate · 4 = good · 5 = excellent. Unrated criteria are excluded. Equal weighting within each framework; percentage = earned points / available points × 100.</p></div><div class="scoregrid" id="metrics">${metrics()}</div><p class="muted" id="context"></p>${f.items.map((x,i)=>`<div class="auditrow"><div><h3>${i+1}. ${x[0]}</h3><p>${x[2]}</p><p class="muted"><b>Recommendation:</b> ${x[3]}</p></div><div><label for="rating-${i}">Rating (0–5)</label><select id="rating-${i}" data-rating="${i}" ${k.startsWith('c')?'disabled':''}>${['Unrated',0,1,2,3,4,5].map(v=>`<option value="${v==='Unrated'?'':v}" ${(v==='Unrated'?ratings[k][i]===null:ratings[k][i]===v)?'selected':''}>${v}</option>`).join('')}</select></div><div class="notes"><label for="note-${i}">Evaluator notes</label><textarea id="note-${i}" data-note="${i}" placeholder="Add observations or evidence">${esc(notes[k][i])}</textarea></div></div>`).join('')}<div class="auditactions"><button id="auditreset">${k.startsWith('c')?'Re-evaluate CV':'Restore estimated ratings'}</button><button id="auditclear" ${k.startsWith('c')?'hidden':''}>Clear ratings</button><button class="primary" id="auditexport">Download assessment report</button></div>`;$('context').textContent='Current CV: '+$('mode').selectedOptions[0].text+' · '+$('count').textContent+' · Reasons '+($('reasons').checked?'visible':'hidden');$('auditreset').onclick=()=>{if(k.startsWith('c')){auditRender();return;}rememberRatings(k,k.startsWith('c')?'Content ratings reset.':'Estimated ratings restored.');ratings[k]=f.items.map(x=>x[1]);auditRender()};$('auditclear').onclick=()=>{rememberRatings(k,'Assessment ratings cleared.');ratings[k]=f.items.map(()=>null);auditRender()};$('auditexport').onclick=exportAudit;}
function exportAudit(){autoRefresh();let report='CV Studio V22 — Assessment report\n'+($('mode').selectedOptions[0].text+' · '+$('count').textContent)+'\nGenerator estimates and automated rule-based CV content ratings; not validated user testing. Unrated criteria require manual review.\nScale 0–5, equal weighting, unrated excluded.\n';for(let k in frameworks){report+='\n'+frameworks[k].title+': '+(score(k)===null?'Not rated':score(k)+'%')+'\n';frameworks[k].items.forEach((x,i)=>{report+=`${x[0]}: ${ratings[k][i]===null?'Unrated':ratings[k][i]+'/5'}\nObservation: ${x[2]}\nRecommendation: ${x[3]}\nEvaluator notes: ${notes[k][i]}\n\n`})}let url=URL.createObjectURL(new Blob([report],{type:'text/plain'}));let a=document.createElement('a');a.href=url;a.download='CV_Assessment_Report.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$('audit').addEventListener('change',e=>{if(e.target.dataset.rating!==undefined){ratings[active][+e.target.dataset.rating]=e.target.value===''?null:+e.target.value;$('metrics').innerHTML=metrics()}});$('audit').addEventListener('input',e=>{if(e.target.dataset.note!==undefined)notes[active][+e.target.dataset.note]=e.target.value});
function switchTab(k){active='cv';$('workspace').hidden=false;$('audit').hidden=true;}
switchTab('cv');

function renderCVSummary(){autoRefresh();const root=$('cvScores');const opened=[...root.querySelectorAll('details[open]')].map(d=>d.dataset.framework);root.innerHTML=['ch','cu','cf'].map(k=>{const f=frameworks[k],v=score(k),rated=ratings[k].filter(x=>x!==null).length;return `<div class="rhsMetric"><div class="metricLine"><h3>${f.title.replace('CV — ','')}</h3><strong class="rhsScore">${v===null?'Not rated':v+'%'}</strong></div><small>${rated}/${f.items.length} rated · ${f.items.length-rated} manual checks</small><div class="track"><span style="width:${v||0}%"></span></div><details data-framework="${k}" ${opened.includes(k)?'open':''}><summary>Findings &amp; recommendations<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg></summary>${f.items.map((x,i)=>`<div class="rhsCriterion"><b>${x[0]} · ${ratings[k][i]===null?'Manual review':ratings[k][i]+'/5'}</b><p>${esc(x[2])}</p><p><b>Recommendation:</b> ${esc(x[3])}</p><label for="rhs-${k}-${i}">Evaluator notes</label><textarea id="rhs-${k}-${i}" data-framework="${k}" data-index="${i}" rows="2">${esc(notes[k][i])}</textarea></div>`).join('')}</details></div>`}).join('');}
$('cvScores').addEventListener('input',e=>{if(e.target.matches('textarea[data-framework]'))notes[e.target.dataset.framework][+e.target.dataset.index]=e.target.value;});
$('refreshCV').onclick=()=>{renderCVSummary();$('rhsStatus').textContent='CV assessment updated.';};
$('exportCVAssessment').onclick=exportAudit;
$('cvScores').dataset.ready='true';renderCVSummary();

let pendingUndo=null, undoTimer=null;
function closeUndo(){clearInterval(undoTimer);undoTimer=null;pendingUndo=null;$('undoPanel').hidden=true;document.body.classList.remove('undo-open');}
function updateUndo(){if(!pendingUndo)return;const ms=pendingUndo.deadline-Date.now();if(ms<=0){closeUndo();return;}$('undoSeconds').textContent=Math.ceil(ms/1000);$('undoBar').style.width=(ms/30000*100)+'%';}
function offerUndo(message,restore){closeUndo();pendingUndo={deadline:Date.now()+30000,restore};$('undoMessage').textContent=message;$('undoPanel').hidden=false;document.body.classList.add('undo-open');updateUndo();undoTimer=setInterval(updateUndo,100);}
function rememberRatings(k,message){const before=[...ratings[k]];offerUndo(message,()=>{ratings[k]=[...before];if(active!=='cv')auditRender();});}
$('undoButton').onclick=()=>{if(!pendingUndo||Date.now()>=pendingUndo.deadline){closeUndo();return;}const restore=pendingUndo.restore;closeUndo();restore();($('customizer').open ? $('saveCv') : (mobileLayout.matches && document.body.dataset.view === 'assessment' ? $('assessmentNav') : $('customizeCV'))).focus({preventScroll:true});};
document.addEventListener('visibilitychange',updateUndo);

const SAVE_KEY='cv-studio-v7-draft';
const REASON_KEY='cv-studio-reason-visibility';
function rememberReasonPreference(){try{localStorage.setItem(REASON_KEY,JSON.stringify($('reasons').checked));}catch(e){$('status').textContent='Visibility changed for this session; browser storage is unavailable.';}}
function restoreReasonPreference(){try{const v=localStorage.getItem(REASON_KEY);if(v==='true'||v==='false'){$('reasons').checked=v==='true';fields();render();}}catch(e){}}

let savedDraft=null;

function syncImport() {
  const usingImport = imported !== null;
  $('importEditor').value = imported || '';
  $('editorPanel').hidden = !usingImport;
  $('originalControls').hidden = usingImport;
  $('importControls').hidden = !usingImport;
  $('importStatus').textContent = usingImport ? 'Imported CV active.' : 'Original CV active.';
  $('importStatus').classList.toggle('srOnly', !usingImport);
  $('reset').hidden = usingImport;
  for (const el of document.querySelectorAll('#originalControls select, #originalControls input, #reset')) {
    el.disabled = usingImport;
  }
}
async function loadCVFile(f){if(!f)return;$('importStatus').classList.remove('srOnly');const ext=f.name.split('.').pop().toLowerCase();if(!['txt','md','pdf','docx'].includes(ext)||f.size>10000000){$('importStatus').textContent='Choose PDF, DOCX, TXT or MD up to 10 MB.';return;} $('importStatus').textContent='Reading your CV…';try{let text;if(ext==='txt'||ext==='md')text=await f.text();else if(ext==='pdf'){const pdfjs=await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs');pdfjs.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';const doc=await pdfjs.getDocument({data:await f.arrayBuffer()}).promise;try{let pages=[];for(let i=1;i<=doc.numPages;i++){const page=await doc.getPage(i);const content=await page.getTextContent();pages.push(content.items.map(x=>x.str+(x.hasEOL?'\n':' ')).join(''));}text=pages.join('\n\n');}finally{await doc.destroy();}}else{await new Promise((resolve,reject)=>{if(window.mammoth)return resolve();const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/mammoth@1.9.0/mammoth.browser.min.js';script.onload=resolve;script.onerror=reject;document.head.append(script);});text=(await mammoth.extractRawText({arrayBuffer:await f.arrayBuffer()})).value;}if(!text.trim())throw Error('No selectable text found. Scanned PDFs need OCR; paste extracted text instead.');$('importEditor').value=text;$('editorPanel').hidden=false;$('importStatus').textContent=f.name+' loaded. Review extracted text before applying.';}catch(e){$('importStatus').textContent='Unable to read CV. '+(e.message||'Try pasting the text.');}}
$('chooseCV').onclick=()=>$('cvFile').click();$('cvFile').onchange=()=>{loadCVFile($('cvFile').files[0]);$('cvFile').value='';};const dz=$('dropZone');dz.ondragover=e=>{e.preventDefault();dz.classList.add('dragging');};dz.ondragleave=()=>dz.classList.remove('dragging');dz.ondrop=e=>{e.preventDefault();dz.classList.remove('dragging');loadCVFile(e.dataTransfer.files[0]);};$('closeEditor').onclick=()=>$('editorPanel').hidden=true;

$('applyImport').onclick=()=>{const value=$('importEditor').value.trim();if(!value){$('importStatus').textContent='Enter CV content first.';return;}const before=imported;imported=value;syncImport();render();offerUndo('Imported CV applied.',()=>{imported=before;syncImport();render();saveStatus();});};
$('useOriginal').onclick=()=>{const before=imported;imported=null;syncImport();render();offerUndo('Original CV restored.',()=>{imported=before;syncImport();render();saveStatus();});};
function snapshot(){autoRefresh();return {imported,edits:JSON.parse(JSON.stringify(edits)),mode:$('mode').value,remaining:$('remaining').value,reasons:$('reasons').checked,featured:[...featured].sort((a,b)=>a-b),selected:[...selected],ratings:JSON.parse(JSON.stringify(ratings)),notes:JSON.parse(JSON.stringify(notes)),active};}
function validDraft(d){return d&&d.version===1&&Number.isFinite(d.savedAt)&&d.state&&['executive','full','hr'].includes(d.state.mode)&&['summary','full','hide'].includes(d.state.remaining)&&typeof d.state.reasons==='boolean'&&Array.isArray(d.state.featured)&&d.state.featured.every(i=>Number.isInteger(i)&&i>=0&&i<jobs.length)&&Array.isArray(d.state.selected)&&d.state.selected.length===jobs.length&&d.state.selected.every(v=>options.some(o=>o[0]===v))&&['cv','h','u','f','ch','cu','cf'].includes(d.state.active)&&Object.keys(frameworks).every(k=>Array.isArray(d.state.ratings?.[k])&&d.state.ratings[k].length===frameworks[k].items.length&&d.state.ratings[k].every(v=>v===null||(Number.isInteger(v)&&v>=0&&v<=5))&&Array.isArray(d.state.notes?.[k])&&d.state.notes[k].length===frameworks[k].items.length&&d.state.notes[k].every(v=>typeof v==='string'));}
function dirty(){return savedDraft?JSON.stringify(snapshot())!==JSON.stringify(savedDraft.state):JSON.stringify(snapshot())!==initialState;}
function saveStatus(){ $('loadSaved').disabled=!savedDraft;const msg=dirty()?'Unsaved changes':savedDraft?'Saved · '+new Date(savedDraft.savedAt).toLocaleString():'Not saved yet';if($('saveStatus').textContent!==msg)$('saveStatus').textContent=msg;}
function applyDraft(s){imported=typeof s.imported==='string'?s.imported:null;syncImport();edits=Array.isArray(s.edits)&&s.edits.length===jobs.length?s.edits.map(v=>Array.isArray(v)&&v.every(x=>typeof x==='string')?v:null):jobs.map(()=>null);openSuggestion=-1;$('mode').value=s.mode;$('remaining').value=s.remaining;$('reasons').checked=s.reasons;featured=new Set(s.featured);selected=[...s.selected];ratings=JSON.parse(JSON.stringify(s.ratings));notes=JSON.parse(JSON.stringify(s.notes));fields();syncImport();render();switchTab(s.active);saveStatus();}
const initialState=JSON.stringify(snapshot());
let saveToastTimer;
function closeSaveToast(){clearTimeout(saveToastTimer);$('saveToast').hidden=true;}
function showSaveToast(ok){clearTimeout(saveToastTimer);const title=ok?'CV is Saved':'Unable to save CV';const detail=ok?'Your progress has been saved successfully.':'Browser storage is unavailable or full. Your current changes are still open. Please try again.';$('saveToast').dataset.kind=ok?'success':'error';$('saveToastIcon').textContent=ok?'✓':'!';$('saveToastTitle').textContent=title;$('saveToastDetail').textContent=detail;$('saveToast').hidden=false;$('saveToastLive').textContent=title+'. '+detail;if(ok)saveToastTimer=setTimeout(closeSaveToast,5000);}
$('saveToastClose').onclick=closeSaveToast;
function saveDraft(){rememberReasonPreference();const draft={version:1,savedAt:Date.now(),state:snapshot()};try{localStorage.setItem(SAVE_KEY,JSON.stringify(draft));savedDraft=draft;saveStatus();if($('customizer').open)closeCustomizer();showSaveToast(true);activityRecord("CV saved",true);}catch(e){$('saveStatus').textContent='Unable to save: browser storage unavailable or full.';if($('customizer').open)$('status').textContent='Unable to save. Browser storage is unavailable or full.';else showSaveToast(false);}}
$('save').onclick=saveDraft;
$('saveCv').onclick=saveDraft;
$('loadSaved').onclick=()=>{if(!savedDraft)return;const before=snapshot();applyDraft(savedDraft.state);rememberReasonPreference();offerUndo('Saved configuration restored.',()=>{applyDraft(before);rememberReasonPreference();});};
try{const raw=localStorage.getItem(SAVE_KEY);if(raw){const d=JSON.parse(raw);if(d?.state?.ratings&&d?.state?.notes){for(const k of ['ch','cu','cf']){if(!(k in d.state.ratings))d.state.ratings[k]=frameworks[k].items.map(()=>null);if(!(k in d.state.notes))d.state.notes[k]=frameworks[k].items.map(()=>'');}}if(validDraft(d)){if(!d.state.edits)d.state.edits=jobs.map(()=>null);d.state.active='cv';if(!('imported' in d.state))d.state.imported=null;savedDraft=d;applyDraft(d.state);}else throw Error('Invalid draft');}saveStatus();}catch(e){$('saveStatus').textContent='Saved draft unavailable. You can try saving again.';$('loadSaved').disabled=true;}
restoreReasonPreference();syncImport();saveStatus();
for(const event of ['input','change','click'])document.addEventListener(event,e=>{if(e.target.closest('#save,#loadSaved,#mobileNav,#customizeCV,#customizeClose,#moreActions'))return;saveStatus();});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();saveDraft();}});
window.addEventListener('beforeunload',e=>{if(dirty()){e.preventDefault();e.returnValue='';}});

function makeCVPDF(){
 const cv=cleanCV(), W=595.28,H=841.89,M=44, width=W-2*M;let pages=[],ops=[],y=H-M;
 const ctx=document.createElement('canvas').getContext('2d');
 function bytes(s){return Array.from(s,c=>{const n=c.codePointAt(0),map={'–':150,'—':151,'‘':145,'’':146,'“':147,'”':148,'•':149,'…':133,'·':183,'€':128};return map[c]??(n<=255?n:63)});}
 function hex(s){return bytes(s).map(n=>n.toString(16).padStart(2,'0')).join('');}
 function newPage(){if(ops.length)pages.push(ops.join('\n'));ops=[];y=H-M;}
 function lines(s,size,bold,w){ctx.font=`${bold?'bold ':''}${size}px Arial`;let out=[];for(const para of s.split('\n')){let line='';for(const word of para.split(/\s+/)){if(!word)continue;let test=line?line+' '+word:word;if(ctx.measureText(test).width>w&&line){out.push(line);line=word;}else line=test;while(ctx.measureText(line).width>w&&line.length>1){let k=1;while(k<line.length&&ctx.measureText(line.slice(0,k+1)).width<=w)k++;out.push(line.slice(0,k));line=line.slice(k);}}if(line)out.push(line);}return out;}
 function ensure(h){if(y-h< M)newPage();}
 function text(s,size=10,bold=false,indent=0,gap=3,color='0.12 0.17 0.22'){let ls=lines(s,size,bold,width-indent);for(const l of ls){ensure(size*1.35);ops.push(`BT /${bold?'F2':'F1'} ${size} Tf ${color} rg 1 0 0 1 ${M+indent} ${y-size} Tm <${hex(l)}> Tj ET`);y-=size*1.35;}y-=gap;}
 function content(el){let s=el.innerText||el.textContent; if(el.tagName==='H1'){text(s,22,true,0,4);return;}if(el.tagName==='H2'){ensure(55);y-=9;text(s,12,true,0,4,'0.09 0.23 0.36');ops.push(`0.7 0.76 0.82 RG 0.5 w ${M} ${y} m ${W-M} ${y} l S`);y-=7;return;}if(el.classList.contains('job')){ensure(65);y-=5;for(const c of el.children)content(c);y-=8;return;}if(el.tagName==='H3'){text(s,11,true,0,2);return;}if(el.tagName==='UL'){for(const li of el.children)text('• '+li.textContent,10,false,10,4);return;}if(el.tagName==='P'){s=Array.from(el.childNodes).map(n=>n.nodeName==='BR'?'\n':n.textContent).join('');text(s,el.classList.contains('subtitle')?13:el.classList.contains('meta')||el.classList.contains('contact')?9:10,el.classList.contains('subtitle'),0,4);return;}for(const c of el.children)content(c);}
 for(const el of cv.children)content(el);newPage();
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];let kids=[];pages.forEach((p,i)=>{p+=`\nBT /F1 8 Tf 0.4 0.4 0.4 rg 1 0 0 1 ${W-M-35} 24 Tm (${i+1} / ${pages.length}) Tj ET`;let id=objects.length+1;kids.push(`${id} 0 R`);objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${id+1} 0 R >>`,`<< /Length ${p.length} >>\nstream\n${p}\nendstream`);});objects[1]=`<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${kids.length} >>`;let pdf='%PDF-1.4\n',offsets=[0];objects.forEach((o,i)=>{offsets.push(pdf.length);pdf+=`${i+1} 0 obj\n${o}\nendobj\n`;});let x=pdf.length;pdf+=`xref\n0 ${offsets.length}\n0000000000 65535 f \n`+offsets.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF\n`;return new Blob([pdf],{type:'application/pdf'});
}
$('print').onclick=()=>{$('exportDialog').showModal();};
$('downloadPDF').onclick=()=>{try{const blob=makeCVPDF(),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Muhammad_Firdhaus_CV.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);$('exportDialog').close();exportMessage('PDF generated. Check your browser downloads.');}catch(e){exportMessage('Unable to generate PDF. Try Print / Save as PDF.');}};
$('browserPrint').onclick=()=>{$('exportDialog').close();window.print();};


let aiSource=null;function aiText(){const c=cleanCV();return (c.innerText||c.textContent).trim();}function aiInvalidate(){if(aiSource!==null&&aiSource!==aiText()+'\n'+$('targetRole').value){$('aiResults').replaceChildren();$('aiStatus').textContent='CV or target role changed. Run AI review again.';aiSource=null;}}new MutationObserver(aiInvalidate).observe($('cv'),{childList:true,subtree:true,characterData:true});$('targetRole').addEventListener('input',aiInvalidate);$('aiReview').onclick=async()=>{if(!$('aiConsent').checked){$('aiStatus').textContent='Please consent before sending CV content.';return;}const cv=aiText(),target=$('targetRole').value,source=cv+'\n'+target;const btn=$('aiReview');btn.disabled=true;$('aiResults').replaceChildren();$('aiStatus').textContent='Analysing CV…';try{const res=await fetch('/api/assess',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({cv,target,consent:true})});const data=await res.json();if(!res.ok)throw Error(data.error||'AI unavailable');if(source!==aiText()+'\n'+$('targetRole').value)throw Error('CV changed during review. Run again.');for(const [key,title] of [['ch','Heuristic Evaluation'],['cu','UX Laws Assessment'],['cf','FIRST Principles']]){const section=document.createElement('details');section.open=true;const head=document.createElement('summary');head.textContent=title+' — AI findings';section.append(head);for(const item of data[key]){const p=document.createElement('p');p.style.margin='10px 0';p.textContent=item.criterion+': '+item.observation+' Recommendation: '+item.recommendation;section.append(p);} $('aiResults').append(section);}aiSource=source;$('aiStatus').textContent='AI review complete. Local scores remain separate.';}catch(e){$('aiStatus').textContent='AI review unavailable: '+e.message+'. Local assessment remains available.';}finally{btn.disabled=false;}};

// Version history: separate from the manually saved draft.
const ACTIVITY_KEY='cv-studio-activity-v20', ACTIVITY_LIMIT=30, ACTIVITY_BUDGET=1800000;
let activityEntries=[], activitySelection=null, activityStorageWarning='', activityNoteTimer=null;
function activityFingerprint(s){return JSON.stringify(s);}
function activityCVText(){
 const c=cleanCV();
 c.querySelectorAll('br').forEach(br=>br.replaceWith('\n'));
 return [...c.querySelectorAll('h1,h2,h3,p,li')].map(n=>(n.tagName==='LI'?'• ':'')+(n.textContent||'').trim()).filter(Boolean).join('\n\n');
}
function activityPersist(){
 const next=activityEntries.slice(0,ACTIVITY_LIMIT);
 while(next.length>1&&JSON.stringify(next).length>ACTIVITY_BUDGET)next.pop();
 activityEntries=next;
 try{localStorage.setItem(ACTIVITY_KEY,JSON.stringify(next));activityStorageWarning='';}
 catch(e){activityStorageWarning='Browser storage is full or unavailable. Recent checkpoints may be available only until this page closes.';}
 $('historyStatus').textContent=activityStorageWarning;
 if(activityStorageWarning)$('status').textContent=activityStorageWarning;
}
function activityRecord(action,force=false){
 const state=snapshot();
 if(!force&&activityEntries.length&&activityFingerprint(activityEntries[0].state)===activityFingerprint(state))return;
 const entry={id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),at:Date.now(),action,state,preview:activityCVText()};
 activityEntries.unshift(entry);activityPersist();
 if($('activityDialog').open){activitySelection=entry.id;activityDraw();}
}
function activityInit(){
 try{const raw=localStorage.getItem(ACTIVITY_KEY);if(raw){const data=JSON.parse(raw);if(!Array.isArray(data))throw Error('Invalid history');activityEntries=data.filter(e=>e&&typeof e.id==='string'&&typeof e.action==='string'&&Number.isFinite(e.at)&&typeof e.preview==='string'&&validDraft({version:1,savedAt:e.at,state:e.state})).slice(0,ACTIVITY_LIMIT);}}
 catch(e){activityStorageWarning='Previous activity history could not be read. New checkpoints will be recorded.';}
 if(!activityEntries.length)activityRecord(savedDraft?'Saved draft available at upgrade':'Starting CV',true);
 else activityRecord('CV reopened');
}
function activityDraw(){
 const list=$('historyItems');list.replaceChildren();const currentState=activityFingerprint(snapshot());
 $('historyCount').textContent=activityEntries.length+' checkpoint'+(activityEntries.length===1?'':'s');
 if(!activityEntries.some(e=>e.id===activitySelection))activitySelection=activityEntries[0]?.id;
 for(const entry of activityEntries){
  const b=document.createElement('button');b.type='button';b.className='historyItem';b.setAttribute('aria-pressed',String(entry.id===activitySelection));
  const title=document.createElement('strong');title.textContent=entry.action;
  const time=document.createElement('small');time.textContent=new Date(entry.at).toLocaleString();
  b.append(title,time);
  if(activityFingerprint(entry.state)===currentState){const current=document.createElement('small');current.textContent='Matches current CV';b.append(current);}
  b.onclick=()=>{activitySelection=entry.id;activityDraw();const chosen=[...list.children].find(el=>el.getAttribute('aria-pressed')==='true');chosen?.focus();};list.append(b);
 }
 const e=activityEntries.find(x=>x.id===activitySelection);
 $('activityRestore').disabled=!e||activityFingerprint(e.state)===currentState;
 $('historyAction').textContent=e?.action||'No activity yet';
 $('historyTime').textContent=e?new Date(e.at).toLocaleString():'';
 const meta=$('historyMeta');meta.replaceChildren();
 if(e){const entries=e.state.imported!==null?['Imported CV']:['Format: '+({executive:'Executive',full:'Comprehensive',hr:'HR Screening'}[e.state.mode]),'Featured companies: '+e.state.featured.length,'Other employment: '+({summary:'Summarised',full:'Full details',hide:'Hidden'}[e.state.remaining]),'Reasons for leaving: '+(e.state.reasons?'Shown':'Hidden')];for(const value of entries){const span=document.createElement('span');span.textContent=value;meta.append(span);}}
 $('historyCV').textContent=e?.preview||'No CV preview available.';
 $('historyCV').scrollTop=0;$('historyStatus').textContent=activityStorageWarning;
}
$('activityOpen').onclick=()=>{clearTimeout(activityNoteTimer);activityRecord('Working CV checkpoint');activitySelection=activityEntries[0]?.id;activityDraw();$('activityDialog').showModal();};
$('activityClose').onclick=()=>$('activityDialog').close();
$('activityRestore').onclick=()=>{
 const entry=activityEntries.find(e=>e.id===activitySelection);if(!entry)return;
 const before=snapshot();if(activityFingerprint(before)===activityFingerprint(entry.state))return;
 activityRecord('Before restoring previous version',true);
 applyDraft(JSON.parse(JSON.stringify(entry.state)));rememberReasonPreference();
 activityRecord('Restored: '+entry.action,true);
 $('activityDialog').close();
 $('status').textContent='Previous CV version restored. Save to keep this as your main draft.';
 offerUndo('Previous CV version restored.',()=>{applyDraft(before);rememberReasonPreference();});
 $('saveStatus').textContent=dirty()?'Unsaved changes — restored version':$('saveStatus').textContent;
};
document.addEventListener('change',e=>{
 const t=e.target;
 let action= t.id==='mode'?'CV format changed':t.id==='remaining'?'Employment history display changed':t.id==='reasons'?'Reason visibility changed':t.dataset.feature!==undefined?'Featured companies changed: '+jobs[+t.dataset.feature][0]:t.dataset.reason!==undefined?'Reason for leaving updated: '+jobs[+t.dataset.reason][0]:t.matches('#cvScores textarea[data-framework]')?'Assessment notes updated':null;
 if(action){clearTimeout(activityNoteTimer);activityRecord(action);}
});
document.addEventListener('input',e=>{if(e.target.matches('#cvScores textarea[data-framework]')){clearTimeout(activityNoteTimer);activityNoteTimer=setTimeout(()=>activityRecord('Assessment notes updated'),650);}});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const action={reset:'Defaults reset',loadSaved:'Latest saved draft restored',applyImport:'Imported CV applied',useOriginal:'Original CV restored',undoButton:'Undo applied'}[b.id]||(b.dataset.apply!==undefined?'Experience wording updated: '+jobs[+b.dataset.apply][0]:b.dataset.original!==undefined?'Original experience wording restored: '+jobs[+b.dataset.original][0]:null);
 if(action){clearTimeout(activityNoteTimer);activityRecord(action);}
});
window.addEventListener('pagehide',()=>{clearTimeout(activityNoteTimer);activityRecord('Working CV checkpoint');});
activityInit();

/* V22: These controls change the view only. They never replace CV or note nodes. */
const mobileLayout = window.matchMedia('(max-width: 850px)');
// The save status can wrap at narrow widths or large text sizes. Measure only
// when the toolbar changes size, so scrolling never needs a layout measurement.
const studioHeader = $('studioHeader');
function syncHeaderHeight() {
  if (!mobileLayout.matches) {
    document.documentElement.style.removeProperty('--mobile-header-height');
    return;
  }
  const height = Math.ceil(studioHeader.getBoundingClientRect().height);
  if (height > 0) {
    document.documentElement.style.setProperty('--mobile-header-height', height + 'px');
  }
}
if (typeof ResizeObserver !== 'undefined') {
  const headerObserver = new ResizeObserver(syncHeaderHeight);
  headerObserver.observe(studioHeader, {box: 'border-box'});
} else {
  window.addEventListener('resize', syncHeaderHeight, {passive:true});
}
mobileLayout.addEventListener('change', syncHeaderHeight);
syncHeaderHeight();

const pageScroll = { home: 0, assessment: 0 };
const customizer = $('customizer');
const paintButton = $('customizeCV');
const more = $('moreActions');
const mobileDestinations = {home: $('homeNav'), assessment: $('assessmentNav')};

function setMoreMenu(open) {
  more.setAttribute('aria-expanded', String(open && mobileLayout.matches));
}
more.addEventListener('click', () => setMoreMenu(more.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', e => {
  if (!more.contains(e.target)) {
    const restoring = mobileLayout.matches && $('loadSaved').contains(e.target);
    setMoreMenu(false);
    if (restoring) more.focus({preventScroll:true});
  }
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.actions')) setMoreMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && more.getAttribute('aria-expanded') === 'true') {
    setMoreMenu(false);
    more.focus({preventScroll:true});
  }
});
for (const modal of [$('activityDialog'), $('exportDialog')]) {
  modal.addEventListener('close', () => {
    if (mobileLayout.matches) more.focus({preventScroll:true});
  });
}

function updatePaintButton() {
  paintButton.classList.toggle('compact', mobileLayout.matches && window.scrollY > 64);
}
function navigateCV(destination) {
  if (!mobileLayout.matches || !Object.prototype.hasOwnProperty.call(mobileDestinations, destination)) return;
  setMoreMenu(false);
  const current = document.body.dataset.view;
  if (destination !== current) {
    pageScroll[current] = window.scrollY;
    document.body.dataset.view = destination;
    for (const [key, button] of Object.entries(mobileDestinations)) {
      if (key === destination) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    }
    window.scrollTo(0, pageScroll[destination]);
  } else {
    window.scrollTo(0, 0);
  }
  updatePaintButton();
}
for (const [key, button] of Object.entries(mobileDestinations)) {
  button.addEventListener('click', () => navigateCV(key));
}
function onLayoutChange() {
  setMoreMenu(false);
  if (mobileLayout.matches && document.body.dataset.view === 'assessment') {
    window.scrollTo(0, pageScroll.assessment);
  }
  updatePaintButton();
}
mobileLayout.addEventListener('change', onLayoutChange);
window.addEventListener('scroll', updatePaintButton, {passive:true});
window.addEventListener('pageshow', updatePaintButton);
updatePaintButton();

function openCustomizer() {
  if (customizer.open) return;
  setMoreMenu(false);
  closeSaveToast();
  $('drawerUndo').append($('undoPanel'));
  $('status').textContent = activityStorageWarning ||
    (imported !== null ? 'Save keeps the applied CV in this browser.' : 'Changes appear in the preview immediately.');
  paintButton.setAttribute('aria-expanded','true');
  customizer.showModal();
  customizer.scrollTop = 0;
  $('drawerBody').scrollTop = 0;
  $('customizeClose').focus({preventScroll:true});
}
function closeCustomizer() {
  if (customizer.open) customizer.close();
}
paintButton.addEventListener('click', openCustomizer);
$('customizeClose').addEventListener('click', closeCustomizer);
let editAfterClose = false;
$('editImported').addEventListener('click', () => {
  editAfterClose = true;
  closeCustomizer();
});
customizer.addEventListener('close', () => {
  if (customizer.open) return;
  $('normalUndo').append($('undoPanel'));
  paintButton.setAttribute('aria-expanded','false');
  $('copyFallback')?.remove();
  if (editAfterClose) {
    editAfterClose = false;
    if (mobileLayout.matches && document.body.dataset.view !== 'home') navigateCV('home');
    $('editorPanel').hidden = false;
    $('importEditor').focus({preventScroll:true});
    $('editorPanel').scrollIntoView({block:'start'});
  } else {
    const target = mobileLayout.matches && document.body.dataset.view === 'assessment' ? $('assessmentNav') : paintButton;
    target.focus({preventScroll:true});
  }
});
// Only a press that both starts and ends on the backdrop closes the sheet.
function outsideCustomizer(event) {
  if (event.target !== customizer) return false;
  const r = customizer.getBoundingClientRect();
  return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
}
let beganOutside = false;
customizer.addEventListener('pointerdown', event => { beganOutside = outsideCustomizer(event); });
customizer.addEventListener('click', event => {
  if (beganOutside && outsideCustomizer(event)) closeCustomizer();
  beganOutside = false;
});
let exportTimer;
function exportMessage(message) {
  clearTimeout(exportTimer);
  $('exportStatus').textContent = message;
  exportTimer = setTimeout(() => { $('exportStatus').textContent = ''; }, 5000);
}
