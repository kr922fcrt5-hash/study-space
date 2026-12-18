'use strict';
const paths={
 book:'<path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 7v12"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 list:'<rect x="4" y="4" width="16" height="17" rx="3"/><path d="M8 9h8M8 13h8M8 17h5"/>',
 file:'<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v6h5M9 13h7M9 17h5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 sliders:'<path d="M4 7h10m4 0h2M4 17h2m4 0h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
 moon:'<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 chevron:'<path d="m9 18 6-6-6-6"/>', down:'<path d="m6 9 6 6 6-6"/>',
 flame:'<path d="M12 22c-5 0-8-3-8-7 0-3 2-6 5-8 0 3 1 4 2 5 2-3 3-6 2-10 5 3 8 8 8 13 0 4-4 7-9 7z"/><path d="M12 21c-3 0-4-2-4-4 0-2 2-4 4-6 0 3 4 4 4 7 0 2-2 3-4 3z"/>',
 check:'<path d="m5 12 5 5L20 6"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 chart:'<path d="M4 20h16M7 16v-5m5 5V5m5 11V8"/>',
 play:'<path d="m8 5 12 7-12 7z"/>',pause:'<path d="M9 5v14m6-14v14"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
 grip:'<path d="M9 5h.1M15 5h.1M9 12h.1M15 12h.1M9 19h.1M15 19h.1" stroke-width="3"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 10v7m4-7v7"/>',
 external:'<path d="M13 5h6v6m0-6-9 9"/><path d="M10 5H5v14h14v-5"/>',
 heart:'<path d="M12 21 4.5 13.5C-1 8 6 1 12 7c6-6 13 1 7.5 6.5z"/>',
 spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',
 atom:'<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(55 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-55 12 12)"/><circle cx="12" cy="12" r="1"/>',
 calc:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2m-8 3h2"/>',
 pen:'<path d="m4 20 4-1 12-12-3-3L5 16zM14 7l3 3"/>',
 reset:'<path d="M4 10a8 8 0 1 1 2 8M4 4v6h6"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'
};
const icon=n=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(paths[n]||'')+'</svg>';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const streams={
 'Class 10':['Mathematics','Science','English','Social Science'],
 'Class 11 · Science':['Physics','Chemistry','Mathematics','English'],
 'Class 11 · Commerce':['Accountancy','Business Studies','Economics','English'],
 'Class 11 · Humanities':['History','Political Science','Geography','English'],
 'Class 12 · Science':['Physics','Chemistry','Mathematics','English'],
 'Class 12 · Commerce':['Accountancy','Business Studies','Economics','English'],
 'Class 12 · Humanities':['History','Political Science','Geography','English']
};
const subjectStyle=s=>/math|account/i.test(s)?['lav','calc']:/science|physics|chemistry/i.test(s)?['mint','atom']:/english|history|political/i.test(s)?['peach','book']:['sky','pen'];
function initial(){return {name:'Student',stream:'Class 10',dark:false,liked:false,tasks:[
 {id:uid(),name:'Solve quadratic equations',subject:'Mathematics',done:false},
 {id:uid(),name:'Revise chemical reactions',subject:'Science',done:false},
 {id:uid(),name:'Read English literature notes',subject:'English',done:false}
],subjects:Object.fromEntries(streams['Class 10'].map(s=>[s,{done:0,total:10}])),minutes:0,sessions:0,history:[],timer:null,mode:25,swipe:true};}
let state;try{state=JSON.parse(localStorage.getItem('studyspace-v1'))||initial()}catch{state=initial()}
const save=()=>{try{localStorage.setItem('studyspace-v1',JSON.stringify(state))}catch{toast('Browser storage is unavailable')}};
let page='Overview',searchOpen=false,searchTerm='',paperClass='10',paperYear='2025',paperSubject='All subjects',menuEl=null;
const navItems=[['Overview','grid'],['Study plan','list'],['CBSE papers','file'],['Focus room','clock'],['Settings','sliders']];
const art=`<svg viewBox="0 0 330 245" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs><linearGradient id="cover" x2="1" y2="1"><stop stop-color="#d0bcff"/><stop offset="1" stop-color="#8d70ed"/></linearGradient><linearGradient id="cover2" x2="1" y2="1"><stop stop-color="#a4f1df"/><stop offset="1" stop-color="#50bdba"/></linearGradient><linearGradient id="cover3" x2="1" y2="1"><stop stop-color="#ffe1a2"/><stop offset="1" stop-color="#f6a96b"/></linearGradient><filter id="blur"><feGaussianBlur stdDeviation="7"/></filter></defs>
<ellipse cx="173" cy="205" rx="112" ry="15" fill="#241450" opacity=".35" filter="url(#blur)"/>
<g fill="none" stroke="#e3d7ff" opacity=".38"><ellipse cx="169" cy="126" rx="143" ry="69" transform="rotate(-24 169 126)"/><ellipse cx="169" cy="126" rx="119" ry="88" transform="rotate(29 169 126)" stroke-dasharray="3 6"/></g>
<g transform="translate(49 115) rotate(-7 120 55)"><path d="M16 51 150 24 240 60 105 93z" fill="#6a4bc4"/><path d="M19 53 105 88 236 57 236 70 105 103 19 67z" fill="#5136a3"/><path d="m25 53 80 32 128-29v10L105 96 25 64z" fill="#e4d9ff"/><path d="m27 58 78 32 125-29" fill="none" stroke="#b4a5e0" stroke-width="1.4"/><path d="M15 48 147 19 241 55 105 87z" fill="url(#cover)"/></g>
<g transform="translate(57 92) rotate(5 115 50)"><path d="M16 51 150 24 240 60 105 93z" fill="#389895"/><path d="M19 53 105 88 236 57 236 70 105 103 19 67z" fill="#25847d"/><path d="m25 53 80 32 128-29v10L105 96 25 64z" fill="#d9f7ed"/><path d="m27 58 78 32 125-29" fill="none" stroke="#9acfc7" stroke-width="1.4"/><path d="M15 48 147 19 241 55 105 87z" fill="url(#cover2)"/></g>
<g transform="translate(60 60) rotate(-9 115 50)"><path d="M16 51 150 24 240 60 105 93z" fill="#dc8954"/><path d="M19 53 105 88 236 57 236 70 105 103 19 67z" fill="#bf6a48"/><path d="m25 53 80 32 128-29v10L105 96 25 64z" fill="#fff0ca"/><path d="m27 58 78 32 125-29" fill="none" stroke="#e5c399" stroke-width="1.4"/><path d="M15 48 147 19 241 55 105 87z" fill="url(#cover3)"/><path d="m81 48 63-15 44 17-63 16z" fill="#fff1c9" opacity=".7"/><path d="m120 78 11-3v20l-6-4-5 7z" fill="#ee719d"/></g>
<g transform="translate(215 17) rotate(13)"><rect width="39" height="39" rx="12" fill="#b49af8"/><path d="m10 21 6 6 13-15" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>
<g fill="#ffe4aa"><path d="m50 46 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="m282 107 2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></g><circle cx="39" cy="104" r="4" fill="#b4a0ff"/><circle cx="278" cy="67" r="3" fill="#a9f1dc"/>
</svg>`;
const artHero=()=>`<section class="hero"><div class="hero-copy"><span class="eyebrow">${icon('spark')} Study workspace</span><h2>Make study time count.</h2><p>Plan your subjects, practise CBSE papers, and build focus one session at a time.</p><button class="btn" data-act="go" data-page="Focus room">${icon('play')} Start focusing</button></div><div class="hero-art">${art}</div></section>`;
function num(n){return `<span class="num odometer">${esc(n)}</span>`}
function stats(){let done=state.tasks.filter(t=>t.done).length;let vals=[['clock','lav',state.minutes+' min','Focused time'],['check','mint',done+'/'+state.tasks.length,'Tasks completed'],['target','peach',state.sessions,'Focus sessions']];return `<div class="stats">${vals.map(([ic,c,v,l])=>`<div class="stat"><div class="stat-icon ${c}">${icon(ic)}</div><div><div class="stat-value">${num(v)}</div><div class="stat-label">${l}</div></div></div>`).join('')}</div>`}
function taskRow(t){let [c,ic]=subjectStyle(t.subject);return `<div class="task ${t.done?'done':''}" data-id="${t.id}"><button class="draghandle" aria-label="Drag to reorder" title="Drag to reorder">${icon('grip')}</button><button class="check ${t.done?'checked':''}" data-act="check" data-id="${t.id}" aria-label="${t.done?'Mark incomplete':'Complete task'}" aria-pressed="${t.done}">${t.done?icon('check'):''}</button><div class="task-text"><div class="task-name">${esc(t.name)}</div><div class="task-meta">${esc(t.subject)}</div></div><button class="more" data-act="menu" data-id="${t.id}" aria-label="Task actions">${icon('more')}</button></div>`}
function taskCard(full=false){return `<section class="card"><div class="card-head"><div><h2>${full?'Your tasks':'Study plan'}</h2><p class="sub">${full?'Manage and reorder your study tasks.':'Your current study tasks'}</p></div>${full?'':`<button class="linkbtn" data-act="go" data-page="Study plan">View all ›</button>`}</div><div class="task-list">${state.tasks.length?state.tasks.map(taskRow).join(''):'<div class="empty">No tasks yet. Add your first task below.</div>'}</div><button class="add-task" data-act="add">${icon('plus')} Add study task</button></section>`}
function subjectCard(){return `<section class="card"><div class="card-head"><div><h2>Subject progress</h2><p class="sub">${esc(state.stream)}</p></div><div style="display:flex;gap:10px"><button class="linkbtn" data-act="add-subject">Add</button><button class="linkbtn" data-act="progress">Update</button></div></div><div class="subjects">${Object.entries(state.subjects).map(([s,v])=>{let [c,ic]=subjectStyle(s);let pct=Math.round(v.done/v.total*100);return `<div class="subject-row"><div class="subject-icon ${c}">${icon(ic)}</div><div class="subject-content"><div class="subject-line"><span>${esc(s)}</span><span>${pct}%</span></div><div class="bar"><i style="width:${pct}%;background:${({lav:'#8069eb',mint:'#43a98b',peach:'#e6a35e',sky:'#6b98df'})[c]||'#8069eb'}"></i></div></div></div>`}).join('')}</div></section>`}
function remaining(){return state.timer?Math.max(0,Math.ceil((state.timer.end-Date.now())/1000)):state.mode*60}
function timeString(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function timerCard(){let r=remaining(),modes=[25,45,5],idx=modes.indexOf(state.mode),p=1-r/(state.mode*60);return `<section class="card timer-card"><div class="card-head"><div><h2>Focus timer</h2><p class="sub">One session at a time</p></div><div class="subject-icon lav">${icon('clock')}</div></div><div class="timer-ring"><svg viewBox="0 0 160 160"><circle class="ring-track" cx="80" cy="80" r="69" fill="none" stroke-width="9"/><circle class="ring-progress" cx="80" cy="80" r="69" fill="none" stroke-width="9" stroke-dasharray="433.54" stroke-dashoffset="${433.54*p}"/></svg><div><div class="timer-number" id="timer-number">${timeString(r)}</div><div class="timer-caption">${state.timer?'In progress':state.mode===5?'Short break':'Ready to focus'}</div></div></div><div class="pills"><div class="indicator" style="transform:translateX(${idx*100}%)"></div>${modes.map((m,i)=>`<button class="${m===state.mode?'selected':''}" data-act="mode" data-mode="${m}">${['25 min','45 min','Break'][i]}</button>`).join('')}</div><button class="btn timer-btn ${state.timer?'hold':'progress-btn'}" data-act="${state.timer?'hold-end':'timer'}" aria-label="${state.timer?'Hold for one second to end session':'Start timer'}">${icon(state.timer?'pause':'play')} ${state.timer?'Hold to end':'Start timer'}</button></section>`}
function heading(title,sub){return `<div class="pagehead"><h1 class="decode">${title}</h1><p class="sub">${sub}</p></div>`}
function overview(){return heading('Study dashboard','Your study plan, focus time, and progress in one place.')+artHero()+stats()+`<div class="dashboard-grid"><div class="stack">${taskCard()} ${subjectCard()}</div><div class="stack">${timerCard()}${quickCard()}</div></div>`}
function quickCard(){return `<section class="card"><div class="card-head"><div><h2>CBSE paper library</h2><p class="sub">Official previous-year papers</p></div><div class="subject-icon sky">${icon('file')}</div></div><p class="mini-note">Find past board papers by class, year and subject on the CBSE archive.</p><button class="btn secondary" style="margin-top:12px;width:100%" data-act="go" data-page="CBSE papers">Browse papers ${icon('chevron')}</button></section>`}
function papers(){let cls=paperClass==='10'?'Class X':'Class XII';
let available=paperLinks[paperClass],years=paperYear==='All years'?Object.keys(available).reverse():[paperYear];
let entries=years.flatMap(y=>Object.entries(available[y]||{}).filter(([s])=>paperSubject==='All subjects'||s===paperSubject).map(([s,url])=>({s,url,y})));
return heading('CBSE paper library','Explore official previous-year board papers and sample papers.')+`<div class="page-section"><section class="card"><div class="card-head"><div><h2>Previous-year papers</h2><p class="sub">Filter the official CBSE paper downloads.</p></div><div class="subject-icon sky">${icon('file')}</div></div><div class="filters"><select id="paper-class" aria-label="Class"><option value="10" ${paperClass==='10'?'selected':''}>Class 10</option><option value="12" ${paperClass==='12'?'selected':''}>Class 12</option></select><select id="paper-year" aria-label="Year">${['All years','2025','2024','2023','2022','2026'].map(y=>`<option ${y===paperYear?'selected':''}>${y}</option>`).join('')}</select><select id="paper-subject" aria-label="Subject">${['All subjects',...Object.keys(available['2025'])].map(s=>`<option ${s===paperSubject?'selected':''}>${esc(s)}</option>`).join('')}</select></div><div class="stack">${entries.length?entries.map(({s,url,y})=>`<a class="paper-link" href="${url}" target="_blank" rel="noopener noreferrer"><span>${esc(s)}<small>${cls} · ${y} · Official ZIP download${paperClass==='10'&&s==='Mathematics'?' · Standard':''}</small></span>${icon('external')}</a>`).join(''):'<p class="empty">No direct downloads listed for this selection. Check the full CBSE archive.</p>'}</div><a class="btn secondary" style="margin-top:15px;text-decoration:none" href="https://www.cbse.gov.in/cbsenew/question-paper.html" target="_blank" rel="noopener noreferrer">Full official archive ${icon('external')}</a></section><section class="card"><h2>More practice resources</h2><div class="stack" style="margin-top:14px"><a class="paper-link" href="https://www.cbse.gov.in/cbsenew/samplepaper.html" target="_blank" rel="noopener noreferrer"><span>Sample question papers<small>Official sample papers and marking schemes</small></span>${icon('external')}</a><a class="paper-link" href="https://www.cbse.gov.in/cbsenew/Question_Bank.html" target="_blank" rel="noopener noreferrer"><span>CBSE question bank<small>Additional official practice resources</small></span>${icon('external')}</a></div></section></div>`}
function focusPage(){return heading('Focus room','Set a session length and put your attention on one task.')+focusCarousel()+`<div class="section-grid">${timerCard()}<section class="card"><h2>Session history</h2><p class="sub">Completed focus sessions saved on this device.</p><div class="subjects" style="margin-top:16px">${state.history.length?state.history.slice(0,12).map(h=>`<div class="subject-row"><div class="subject-icon mint">${icon('check')}</div><div><h3>${h.minutes} min focus</h3><p class="mini-note">${esc(new Date(h.date).toLocaleString())}</p></div></div>`).join(''):'<p class="empty">Your completed sessions will appear here.</p>'}</div></section></div>`}
function focusCarousel(){return `<div class="carousel" aria-label="Focus session styles">${[[25,'Classic focus','A balanced study session.','target'],[45,'Deep focus','For longer problems and reading.','book'],[5,'Short break','Take a moment between sessions.','clock']].map(([m,n,d,i])=>`<button class="card carousel-card" data-act="mode" data-mode="${m}" aria-pressed="${state.mode===m}"><div class="subject-icon ${state.mode===m?'lav':'mint'}">${icon(i)}</div><h3>${n}</h3><p class="mini-note">${d}</p><span class="pill">${m} min</span></button>`).join('')}</div>`}
function settings(){return heading('Settings','Personalise your study workspace.')+`<div class="section-grid"><section class="card"><h2>Student profile</h2><div class="field"><label for="student-name">Display name</label><input id="student-name" maxlength="30" value="${esc(state.name)}"></div><div class="field"><label for="stream">Class and stream</label><select id="stream">${Object.keys(streams).map(s=>`<option ${s===state.stream?'selected':''}>${esc(s)}</option>`).join('')}</select></div><p class="mini-note">Changing stream replaces subject progress with the new subject list. Existing tasks are kept.</p><button class="btn" style="margin-top:14px" data-act="profile">Save profile</button></section><section class="card"><h2>Preferences</h2><div class="setting-row"><span>Dark mode</span><button class="toggle" role="switch" aria-label="Dark mode" aria-checked="${state.dark}" data-act="theme"><i></i></button></div><div class="setting-row"><span>Swipe task actions</span><button class="toggle" role="switch" aria-label="Swipe task actions" aria-checked="${state.swipe}" data-act="swipe"><i></i></button></div><p class="mini-note" style="margin-top:12px">Your data stays in this browser. Clearing browser data removes it.</p></section><section class="card"><div class="card-head"><h2>Study tip</h2><button class="heart ${state.liked?'liked':''}" data-act="heart" aria-label="Save study tip" aria-pressed="${state.liked}">${icon('heart')}</button></div><p class="mini-note">Try a focused 25-minute session, then take a short break.</p></section></div>`}
function render(){document.body.classList.toggle('dark',state.dark);let content=page==='Overview'?overview():page==='Study plan'?heading('Study plan','Organise tasks and track subject completion.')+ `<div class="dashboard-grid"><div class="stack">${taskCard(true)}</div><div class="stack">${subjectCard()}</div></div>`:page==='CBSE papers'?papers():page==='Focus room'?focusPage():settings();
document.getElementById('app').innerHTML=`<div class="shell"><aside class="sidebar"><div class="brand"><div class="brandmark">${icon('book')}</div><span>Studyspace</span></div><div class="nav-label">WORKSPACE</div><nav class="nav">${navItems.map(([n,i])=>`<button class="${page===n?'active':''}" data-act="go" data-page="${n}" title="${n}">${icon(i)}<span>${n}</span></button>`).join('')}</nav><div class="side-bottom"><div class="side-note"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:9px"><div class="avatar-fan">${Object.keys(state.subjects).slice(0,4).map((s,i)=>`<span class="avatar ${subjectStyle(s)[0]}" title="${esc(s)}">${esc(s.slice(0,1))}</span>`).join('')}</div><button class="heart ${state.liked?'liked':''}" data-act="heart" aria-label="Save study tip" aria-pressed="${state.liked}">${icon('heart')}</button></div><b>Study tip</b><small>Try a focused 25-minute session, then take a short break.</small></div><button class="profile" data-act="go" data-page="Settings"><span class="avatar">${esc(state.name.slice(0,2).toUpperCase())}</span><span class="profile-text"><b>${esc(state.name)}</b><small>${esc(state.stream)}</small></span>${icon('down')}</button></div></aside><main><header class="topbar"><div class="crumb">Workspace ${icon('chevron')} <strong>${page}</strong></div><div class="tools"><div class="searchbox ${searchOpen?'open':''}"><button data-act="search" aria-label="Expand search">${icon('search')}</button><input id="search-input" tabindex="${searchOpen?0:-1}" placeholder="Search workspace" value="${esc(searchTerm)}" aria-label="Search workspace"></div><button class="iconbtn" data-act="theme" aria-label="Switch color theme">${icon(state.dark?'sun':'moon')}</button></div></header>${content}</main><nav class="mobile-nav">${navItems.map(([n,i])=>`<button class="${page===n?'active':''}" data-act="go" data-page="${n}">${icon(i)}<span>${n==='CBSE papers'?'Papers':n==='Study plan'?'Plan':n==='Focus room'?'Focus':n}</span></button>`).join('')}</nav></div>`;
bindGestures();closeMenu();}
function toast(message){let el=document.createElement('div');el.className='toast';el.innerHTML=icon('check')+'<span>'+esc(message)+'</span>';document.getElementById('toasts').append(el);setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),220)},2800)}
function go(p){page=p;searchOpen=false;searchTerm='';closeModal();render();window.scrollTo({top:0,behavior:'smooth'})}
function modal(title,body,actions=''){closeModal();closeMenu();document.getElementById('overlay-root').innerHTML=`<div class="modal-back"><section class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="card-head"><h2>${esc(title)}</h2><button class="iconbtn" data-act="close" aria-label="Close">×</button></div>${body}<div class="modal-actions">${actions}</div></section></div>`;document.querySelector('.modal input,.modal select,.modal button')?.focus()}
function closeModal(){document.getElementById('overlay-root').innerHTML=''}
function addTask(id){let t=state.tasks.find(x=>x.id===id);modal(t?'Edit task':'Add study task',`<div class="field"><label for="task-name">Task name</label><input id="task-name" maxlength="100" placeholder="e.g. Revise trigonometry" value="${esc(t?.name||'')}"></div><div class="field"><label for="task-subject">Subject</label><select id="task-subject">${Object.keys(state.subjects).map(s=>`<option ${s===t?.subject?'selected':''}>${esc(s)}</option>`).join('')}</select></div>`,`<button class="btn ghost" data-act="close">Cancel</button><button class="btn" data-act="save-task" data-id="${id||''}">Save task</button>`)}
function progressModal(){modal('Update subject progress','<div class="skeleton-block"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div>');let current=document.querySelector('.modal');setTimeout(()=>{if(current&&!current.isConnected)return;progressForm()},180)}
function progressForm(){modal('Update subject progress',Object.entries(state.subjects).map(([s,v],i)=>`<div class="field"><label>${esc(s)} · completed / total chapters</label><div style="display:flex;gap:8px"><input type="number" min="0" max="999" data-prog-d="${i}" value="${v.done}" aria-label="${esc(s)} completed"><input type="number" min="1" max="999" data-prog-t="${i}" value="${v.total}" aria-label="${esc(s)} total"></div></div>`).join(''),'<button class="btn" data-act="save-progress">Save progress</button>')}
function closeMenu(){menuEl?.remove();menuEl=null}
function showMenu(btn,id){closeMenu();let r=btn.getBoundingClientRect();menuEl=document.createElement('div');menuEl.className='menu';menuEl.style.left=Math.max(8,Math.min(innerWidth-150,r.right-135))+'px';menuEl.style.top=(r.bottom+100>innerHeight?Math.max(8,r.top-95):r.bottom+4)+'px';menuEl.style.setProperty('--ox',r.bottom+100>innerHeight?'bottom right':'top right');menuEl.innerHTML=`<button data-act="edit" data-id="${id}">${icon('pen')} Edit</button><button class="danger" data-act="delete" data-id="${id}">${icon('trash')} Delete</button>`;document.body.append(menuEl)}
function removeTask(id){let row=document.querySelector(`.task[data-id="${id}"]`);if(row){row.style.height=row.offsetHeight+'px';requestAnimationFrame(()=>row.classList.add('removing'))}state.tasks=state.tasks.filter(t=>t.id!==id);save();setTimeout(()=>{render();toast('Task deleted')},310)}
function finishTimer(){let elapsed=Math.max(0,Math.min(state.mode*60,Math.round((Date.now()-state.timer.start)/1000)));let isFocus=state.mode!==5;if(isFocus&&elapsed>=60){let minutes=Math.floor(elapsed/60);state.minutes+=minutes;state.sessions++;state.history.unshift({minutes,date:Date.now()})}state.timer=null;save();render();toast(isFocus?(elapsed>=60?'Focus session saved':'Session ended before one minute'):'Break finished')}
function theme(btn){let r=btn.getBoundingClientRect();let w=document.createElement('div');w.className='wipe '+(state.dark?'light':'');w.style.setProperty('--wx',r.left+r.width/2+'px');w.style.setProperty('--wy',r.top+r.height/2+'px');document.body.append(w);state.dark=!state.dark;save();setTimeout(()=>{render()},220);setTimeout(()=>w.remove(),600)}
document.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(!b){closeMenu();if(e.target.classList.contains('modal-back'))closeModal();return}let a=b.dataset.act,id=b.dataset.id;if(a!=='menu')closeMenu();
switch(a){
case 'go':go(b.dataset.page);break;
case 'theme':theme(b);break;
case 'swipe':state.swipe=!state.swipe;save();render();toast('Swipe actions '+(state.swipe?'enabled':'disabled'));break;
case 'search':searchOpen=!searchOpen;document.querySelector('.searchbox').classList.toggle('open',searchOpen);document.getElementById('search-input').tabIndex=searchOpen?0:-1;if(searchOpen){document.getElementById('search-input').focus();showSearch('')}else{document.getElementById('search-results')?.remove();searchTerm=''}break;
case 'heart':state.liked=!state.liked;save();render();toast(state.liked?'Study tip saved':'Study tip removed');break;
case 'hold-end':break;
case 'check':{let t=state.tasks.find(t=>t.id===id);if(t){t.done=!t.done;save();render();toast(t.done?'Task completed':'Task marked incomplete')}break}
case 'add':addTask();break;case 'edit':addTask(id);break;
case 'menu':showMenu(b,id);break;
case 'delete':removeTask(id);break;
case 'close':closeModal();break;
case 'save-task':{let name=document.getElementById('task-name').value.trim(),subject=document.getElementById('task-subject').value;if(!name){document.getElementById('task-name').focus();break}let t=state.tasks.find(t=>t.id===id);if(t)Object.assign(t,{name,subject});else state.tasks.push({id:uid(),name,subject,done:false});save();closeModal();render();toast('Study task saved');break}
case 'add-subject':modal('Add subject','<div class="field"><label for="new-subject">Subject name</label><input id="new-subject" maxlength="45" placeholder="e.g. Biology"></div><div class="field"><label for="new-total">Total chapters</label><input id="new-total" type="number" min="1" max="999" value="10"></div>','<button class="btn" data-act="save-subject">Add subject</button>');break;
case 'save-subject':{let name=document.getElementById('new-subject').value.trim(),total=Math.max(1,Math.min(999,Math.floor(+document.getElementById('new-total').value||1)));if(!name)break;if(Object.keys(state.subjects).some(s=>s.toLowerCase()===name.toLowerCase())||['__proto__','constructor','prototype'].includes(name)){toast('Subject already exists or is unavailable');break}state.subjects[name]={done:0,total};save();closeModal();render();toast('Subject added');break}
case 'progress':progressModal();break;
case 'save-progress':{Object.keys(state.subjects).forEach((s,i)=>{let total=Math.max(1,Math.min(999,Math.floor(+document.querySelector(`[data-prog-t="${i}"]`).value||1)));let done=Math.max(0,Math.min(total,Math.floor(+document.querySelector(`[data-prog-d="${i}"]`).value||0)));state.subjects[s]={done,total}});save();closeModal();render();toast('Subject progress updated');break}
case 'mode':if(state.timer){toast('End the current session before changing mode');break}state.mode=+b.dataset.mode;save();render();break;
case 'timer':if(!state.timer){state.timer={start:Date.now(),end:Date.now()+state.mode*60000};save();b.disabled=true;b.innerHTML='<span class="fill"></span>'+icon('play')+' Starting…';requestAnimationFrame(()=>{b.querySelector('.fill').style.transition='transform .35s ease';b.querySelector('.fill').style.transform='scaleX(1)'});setTimeout(()=>{render();toast('Timer started')},380)}break;
case 'profile':{let name=document.getElementById('student-name').value.trim()||'Student',stream=document.getElementById('stream').value;state.name=name;if(stream!==state.stream){state.stream=stream;state.subjects=Object.fromEntries(streams[stream].map(s=>[s,{done:0,total:10}]))}save();render();toast('Profile saved');break}
}});
document.addEventListener('change',e=>{if(e.target.id==='paper-class'){paperClass=e.target.value;paperSubject='All subjects';render()}if(e.target.id==='paper-year'){paperYear=e.target.value;render()}if(e.target.id==='paper-subject'){paperSubject=e.target.value;render()}});
function showSearch(q){let out=document.getElementById('search-results');if(!out){out=document.createElement('div');out.id='search-results';out.className='search-results';document.querySelector('.tools').append(out)}
q=q.trim().toLowerCase();let pages=navItems.filter(([n])=>n.toLowerCase().includes(q));let tasks=q?state.tasks.filter(t=>(t.name+' '+t.subject).toLowerCase().includes(q)):[];out.innerHTML=`${pages.map(([n,i])=>`<button data-act="go" data-page="${n}">${icon(i)} ${n}</button>`).join('')}${tasks.map(t=>`<button data-act="edit" data-id="${t.id}">${icon('list')} ${esc(t.name)}</button>`).join('')}${!pages.length&&!tasks.length?'<p class="empty">No matching pages or tasks.</p>':''}`}
document.addEventListener('input',e=>{if(e.target.id==='search-input'){searchTerm=e.target.value;showSearch(searchTerm)}});
document.addEventListener('click',e=>{if(!e.target.closest('.tools')){document.getElementById('search-results')?.remove();if(searchOpen){searchOpen=false;document.getElementById('search-results')?.remove();document.querySelector('.searchbox')?.classList.remove('open');document.getElementById('search-input').tabIndex=-1}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();closeMenu();if(searchOpen){searchOpen=false;document.getElementById('search-results')?.remove();document.querySelector('.searchbox')?.classList.remove('open');document.getElementById('search-input').tabIndex=-1}}});
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let holdTimeout=null,holdButton=null;
function stopHold(){clearTimeout(holdTimeout);holdTimeout=null;holdButton?.classList.remove('holding');holdButton=null}
function startHold(b){if(holdTimeout)return;holdButton=b;b.classList.add('holding');holdTimeout=setTimeout(()=>{stopHold();if(state.timer)finishTimer()},1000)}
document.addEventListener('pointerdown',e=>{let b=e.target.closest('.hold');if(b){b.setPointerCapture(e.pointerId);startHold(b)}});
document.addEventListener('pointerup',stopHold);
document.addEventListener('pointercancel',stopHold);
document.addEventListener('keydown',e=>{if(e.target.matches('.hold')&&(e.key===' '||e.key==='Enter')){e.preventDefault();if(!e.repeat)startHold(e.target)}});
document.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')stopHold()});
function bindGestures(){
 document.querySelectorAll('.task').forEach(row=>{
  let start=null,dx=0;
  row.addEventListener('pointerdown',e=>{
   let drag=!!e.target.closest('.draghandle');
   if(!drag&&(!state.swipe||e.target.closest('button')))return;
   start={x:e.clientX,y:e.clientY,drag,id:e.pointerId};dx=0;
   row.setPointerCapture(e.pointerId);if(drag)row.classList.add('dragging');
  });
  row.addEventListener('pointermove',e=>{
   if(!start)return;dx=e.clientX-start.x;
   if(start.drag){let target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.task');if(target&&target!==row){let a=state.tasks.findIndex(t=>t.id===row.dataset.id),b=state.tasks.findIndex(t=>t.id===target.dataset.id);if(a>=0&&b>=0){let [item]=state.tasks.splice(a,1);state.tasks.splice(b,0,item);target.parentNode.insertBefore(row,a<b?target.nextSibling:target)}}}
   else if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(e.clientY-start.y)){row.style.transform='translateX('+Math.max(-90,Math.min(90,dx))+'px)';row.style.opacity=String(1-Math.abs(dx)/450)}
  });
  const end=()=>{if(!start)return;let drag=start.drag;start=null;row.classList.remove('dragging');row.style.transform='';row.style.opacity='';if(drag){save();return}if(Math.abs(dx)>70){if(dx>0){let t=state.tasks.find(t=>t.id===row.dataset.id);if(t){t.done=!t.done;save();render();toast(t.done?'Task completed':'Task marked incomplete')}}else{showMenu(row.querySelector('.more'),row.dataset.id)}}};
  row.addEventListener('pointerup',end);row.addEventListener('pointercancel',()=>{start=null;row.classList.remove('dragging');row.style.transform='';row.style.opacity=''});
 });
 let carousel=document.querySelector('.carousel');if(carousel){const depth=()=>{let r=carousel.getBoundingClientRect();carousel.querySelectorAll('.carousel-card').forEach(c=>{let cr=c.getBoundingClientRect(),d=Math.min(1,Math.abs((cr.left+cr.width/2)-(r.left+r.width/2))/r.width);c.style.transform='perspective(700px) rotateY('+((cr.left+cr.width/2<r.left+r.width/2)?1:-1)*d*5+'deg) scale('+(1-d*.035)+')'})};carousel.addEventListener('scroll',depth,{passive:true});depth()}
 let art=document.querySelector('.hero-art');if(art&&!reduced()){let last=null,lastTime=0,vel=0;art.addEventListener('pointermove',e=>{let now=performance.now();vel=last===null?0:Math.max(-12,Math.min(12,(e.clientX-last)/Math.max(8,now-lastTime)*8));last=e.clientX;lastTime=now;art.style.transform='perspective(600px) rotateY('+vel+'deg)'});art.addEventListener('pointerleave',()=>{art.style.transform='';last=null})}
}
function updateClock(){
 if(!state.timer)return;
 if(remaining()===0){finishTimer();return}
 let n=document.getElementById('timer-number');if(n)n.textContent=timeString(remaining());
 let ring=document.querySelector('.ring-progress');if(ring)ring.style.strokeDashoffset=String(433.54*(1-remaining()/(state.mode*60)));
}
setInterval(updateClock,250);
if(state.timer&&remaining()===0){finishTimer()}
render();
// Animate changed dashboard values and headings while keeping their final text accessible.
let previousNumbers=[];
function animateValues(){
 let nodes=[...document.querySelectorAll('.odometer')];
 nodes.forEach((el,i)=>{
  let final=el.textContent,match=final.match(/^([0-9]+)(.*)$/);if(!match)return;
  let n=+match[1],old=previousNumbers[i];previousNumbers[i]=n;
  if(reduced()||old===undefined||old===n)return;
  let digits=match[1],before=String(old).padStart(digits.length,'0').slice(-digits.length);
  el.setAttribute('aria-label',final);el.innerHTML='';
  [...digits].forEach((d,j)=>{
   let windowEl=document.createElement('span'),reel=document.createElement('span');
   windowEl.className='digit-window';windowEl.setAttribute('aria-hidden','true');reel.className='digit-reel';
   for(let k=0;k<10;k++){let cell=document.createElement('span');cell.textContent=k;reel.append(cell)}
   reel.style.transform='translateY(-'+Number(before[j]||0)*1.12+'em)';
   windowEl.append(reel);el.append(windowEl);
   requestAnimationFrame(()=>requestAnimationFrame(()=>{reel.style.transition='transform .5s cubic-bezier(.2,.8,.2,1)';reel.style.transform='translateY(-'+Number(d)*1.12+'em)'}));
  });
  el.append(document.createTextNode(match[2]));
 });
}
let lastHeading='';
function decodeHeading(){let h=document.querySelector('h1.decode');if(!h)return;let final=h.textContent;if(final===lastHeading)return;lastHeading=final;if(reduced())return;
 let start=performance.now(),chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ';h.setAttribute('aria-label',final);
 function tick(now){if(!h.isConnected)return;let t=Math.min(1,(now-start)/320),count=Math.floor(t*final.length);h.textContent=final.slice(0,count)+[...final.slice(count)].map(c=>c===' '?' ':chars[Math.floor(Math.random()*chars.length)]).join('');if(t<1)requestAnimationFrame(tick);else h.textContent=final}requestAnimationFrame(tick);
}
const originalRender=render;
render=function(){originalRender();animateValues();decodeHeading();bindMagnetic()};
function bindMagnetic(){document.querySelectorAll('.hold,.hero .btn').forEach(b=>{
 if(reduced())return;
 b.addEventListener('pointermove',e=>{if(e.buttons)return;let r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.08)+'px '+((e.clientY-r.top-r.height/2)*.12)+'px'});
 b.addEventListener('pointerleave',()=>{b.style.translate=''});
})}
animateValues();decodeHeading();bindMagnetic();
