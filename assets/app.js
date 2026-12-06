(() => {
  'use strict';
  const D = window.PORTFOLIO, $ = id => document.getElementById(id);
  const esc = (value = '') => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeUrl = value => { try { const u = new URL(value); return u.protocol === 'https:' ? esc(u.href) : ''; } catch { return ''; } };
  const text = (id, value) => { $(id).textContent = value; };
  const rows = n => D.tables[n].slice(1);
  const table = n => {
    const [headers, ...records] = D.tables[n];
    return '<div class="data-table" role="region" aria-label="'+esc(headers[0])+' table" tabindex="0"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+records.map(r=>'<tr>'+r.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  };
  const icons = ['✦','◎','◇','▣','⟡','≋'];
  const card = (title, description, icon='✦', label='') => '<article class="card reveal"><span class="card-icon" aria-hidden="true">'+icon+'</span>'+(label?'<span class="tag" style="margin-left:8px">'+esc(label)+'</span>':'')+'<h3>'+esc(title)+'</h3><p>'+esc(description)+'</p></article>';
  const renderCards = (id, list) => { $(id).innerHTML=list.map((r,i)=>card(r[0],r[1],icons[i%icons.length],r[2]||'')).join(''); };
  text('bio',D.leadership[0].description);
  renderCards('leadership',D.leadership.slice(1).map(x=>[x.title,x.description]));
  $('leadership-evidence').innerHTML='<div class="detail-content"><p>Evidence to retain for school review and curriculum leadership:</p>'+table(1)+'</div>';
  text('award-title',D.mentorship[0].title); text('award-desc',D.mentorship[0].description);
  const achievements=[...D.mentorship.map(x=>[x.title,x.description,'Mentorship']),...rows(12).map(r=>[r[0],r[1],'Professional impact'])];
  function filterAchievements(){
    const q=$('achievement-search').value.trim().toLowerCase();
    const filtered=achievements.filter((a,i)=>(q||i>0)&&a.join(' ').toLowerCase().includes(q));
    renderCards('achievement-grid',filtered);
    $('achievement-empty').hidden=!!filtered.length;
    observeNew();
  }
  $('achievement-search').addEventListener('input',filterAchievements);
  const art = ['universe.svg','uae.svg','vr.svg','nova.svg','ai-orbit.svg'];
  const projectTags = ['School-wide initiative','National identity','Immersive learning','Gamified learning','Inclusive education'];
  const projectNotes = ['A proposed platform concept and development initiative; explore its educational design rather than treating the illustration as a live screenshot.','The portfolio provides a browser-based demonstration link for the UAE Unity experience.','Virtual experiences are paired with age-appropriate discussion, reflection and off-screen learning.','The described design supports student choice, feedback and independent practice.','Resources support flexible access, responsible digital citizenship and thoughtful AI use.'];
  $('project-grid').innerHTML=D.projects.map((p,i)=>'<article class="project reveal"><div class="project-media"><img class="project-img" loading="lazy" src="assets/images/'+art[i]+'" alt="'+esc(p.title)+' — original concept illustration"><small>Concept illustration</small></div><div class="project-body"><span class="tag">'+projectTags[i]+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.description)+'</p><details><summary>Explore project context</summary><p>'+esc(projectNotes[i])+'</p></details>'+(i===1?'<a class="button secondary" target="_blank" rel="noopener noreferrer" href="https://br3khawlabanydomi-rgb.github.io/uae-ai-powered-vr-union/">Open UAE Unity demo</a>':'')+'</div></article>').join('');
  $('engineering').innerHTML='<div class="detail-content">'+rows(14).map(r=>'<h3>'+esc(r[0])+'</h3><p>'+esc(r[1])+'</p>').join('<br>')+'</div>';
  const gallery=[
    {src:'ics-logo.webp',caption:'Official ICS Khalifa City logo — extracted from the portfolio',label:'ICS branding',auth:true},
    {src:'ai-orbit.svg',caption:'AI-inspired network orbit — original illustration',label:'AI leadership'},
    {src:'universe.svg',caption:'Future Learning Universe — conceptual illustration',label:'Future Learning Universe'},
    {src:'uae.svg',caption:'UAE heritage and national identity — original illustration',label:'UAE Unity'},
    {src:'vr.svg',caption:'Virtual learning — original concept illustration',label:'VR experiences'},
    {src:'nova.svg',caption:'NOVA AI Buddy — illustrative robot, not a product screenshot',label:'NOVA AI Buddy'}
  ];
  $('gallery').innerHTML=gallery.map((g,i)=>'<button type="button" data-image="'+i+'"><img loading="lazy" src="assets/images/'+g.src+'" class="'+(g.auth?'authentic':'')+'" alt="'+esc(g.caption)+'"><span>'+esc(g.label)+'</span></button>').join('');
  let imageIndex=0, previousFocus=null;
  function showImage(i){imageIndex=(i+gallery.length)%gallery.length;const g=gallery[imageIndex];$('lightbox-img').src='assets/images/'+g.src;$('lightbox-img').alt=g.caption;text('lightbox-caption',g.caption+' · '+(imageIndex+1)+' of '+gallery.length);}
  $('gallery').addEventListener('click',e=>{const b=e.target.closest('[data-image]');if(!b)return;previousFocus=b;showImage(+b.dataset.image);$('lightbox').showModal();$('lightbox-close').focus();});
  $('lightbox-close').addEventListener('click',()=>$('lightbox').close());
  $('lightbox').addEventListener('click',e=>{if(e.target===$('lightbox'))$('lightbox').close();});
  $('lightbox').addEventListener('close',()=>previousFocus?.focus());
  $('prev-image').addEventListener('click',()=>showImage(imageIndex-1));$('next-image').addEventListener('click',()=>showImage(imageIndex+1));
  $('lightbox').addEventListener('keydown',e=>{if(e.key==='ArrowLeft')showImage(imageIndex-1);if(e.key==='ArrowRight')showImage(imageIndex+1);});
  $('degrees').innerHTML=rows(8).map((r,i)=>card(r[0],r[1]+'\n\n'+r[2],i?'◇':'✦','Academic qualification')).join('');
  $('timeline').innerHTML=rows(9).map((r,i)=>'<details class="reveal" '+(i===0?'open':'')+'><summary><time>'+esc(r[1])+'</time><span class="role">'+esc(r[0])+'</span></summary><p>'+esc(r[2])+'</p></details>').join('');
  $('research').innerHTML='<div class="detail-content"><h3>Academic and research experience</h3>'+table(15)+'<h3>University training</h3>'+table(16)+'</div>';
  const skills=rows(10);
  $('skill-controls').innerHTML=skills.map((r,i)=>'<button class="skill-tab" data-skill="'+i+'" aria-selected="'+(i===0)+'" role="tab" aria-controls="skill-display" id="skill-tab-'+i+'">'+esc(r[0])+' <span aria-hidden="true">◈</span></button>').join('');
  $('skill-controls').setAttribute('role','tablist');$('skill-controls').setAttribute('aria-label','Technical skill areas');$('skill-display').setAttribute('role','tabpanel');
  function selectSkill(i){[...$('skill-controls').children].forEach((b,j)=>{b.setAttribute('aria-selected',String(i===j));b.tabIndex=i===j?0:-1;});$('skill-display').setAttribute('aria-labelledby','skill-tab-'+i);const s=skills[i];$('skill-display').innerHTML='<span class="card-icon" aria-hidden="true">'+icons[i]+'</span><h3>'+esc(s[0])+'</h3><p>'+esc(s[1])+'</p><div class="skill-chips">'+s[1].split(/[;,]/).map(x=>x.trim().replace(/\.$/,'')).filter(Boolean).map((x,j)=>'<span style="animation-delay:'+Math.min(j*35,300)+'ms">'+esc(x)+'</span>').join('')+'</div>';}
  $('skill-controls').addEventListener('click',e=>{const b=e.target.closest('[data-skill]');if(b)selectSkill(+b.dataset.skill);});
  $('skill-controls').addEventListener('keydown',e=>{const b=e.target.closest('[data-skill]'); if(!b)return;let n=+b.dataset.skill;if(['ArrowDown','ArrowRight','ArrowUp','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();n=e.key==='Home'?0:e.key==='End'?skills.length-1:(n+(e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1)+skills.length)%skills.length;selectSkill(n);$('skill-tab-'+n).focus();}});
  selectSkill(0);renderCards('training',rows(4)); 
  const records=[
    ...rows(11).filter(r=>r[0]!=='Language').map(r=>({category:'credential',title:r[1],meta:r[0],description:r[2],status:'Listed credential'})),
    ...rows(3).map(r=>({category:'cpd',title:r[0],meta:r[1]+' · '+r[2],description:'Recorded in the supplied CPD tracker. Check underlying attendance and duration records.',status:'CPD record'})),
    ...rows(4).map(r=>({category:'training',title:r[0],meta:'Training area reported',description:r[1],status:'Applied training'})),
    ...D.bootcamps.map(p=>({...p,category:'opportunity',meta:'Attendance not confirmed',status:'Research opportunity'}))
  ];
  let currentFilter='all', cpdLimit=9;
  const showMore=document.createElement('button');showMore.type='button';showMore.className='button secondary';showMore.textContent='Show more records';showMore.style.marginTop='20px';$('cpd-grid').after(showMore);
  function filterCPD(){
    const q=$('cpd-search').value.toLowerCase().trim();
    const filtered=records.filter(r=>(currentFilter==='all'||r.category===currentFilter)&&Object.values(r).join(' ').toLowerCase().includes(q));
    $('cpd-grid').innerHTML=filtered.slice(0,cpdLimit).map(r=>'<article class="card cpd-card reveal"><span class="tag">'+esc(r.status)+'</span><h3>'+esc(r.title)+'</h3><div class="record-meta">'+esc(r.meta)+'</div><p>'+esc(r.description||'')+'</p>'+(r.url?'<a class="text-link" target="_blank" rel="noopener noreferrer" href="'+safeUrl(r.url)+'">Official course details</a>':'')+'</article>').join('');
    if(!filtered.length)$('cpd-grid').innerHTML='<p class="empty">No matching professional learning records.</p>';
    text('cpd-count','Showing '+Math.min(cpdLimit,filtered.length)+' of '+filtered.length+' records');showMore.hidden=filtered.length<=cpdLimit;observeNew();
  }
  document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{currentFilter=b.dataset.filter;cpdLimit=9;document.querySelectorAll('.filter').forEach(v=>{const selected=v===b;v.classList.toggle('active',selected);v.setAttribute('aria-pressed',String(selected));});filterCPD();}));
  $('cpd-search').addEventListener('input',()=>{cpdLimit=9;filterCPD();});showMore.addEventListener('click',()=>{cpdLimit+=9;filterCPD();});
  $('durations').innerHTML='<div class="detail-content">'+table(17)+'</div>';
  const langs=rows(11).filter(r=>r[0]==='Language'); const languageBox=document.createElement('article');languageBox.className='card reveal';languageBox.innerHTML='<h3>Languages</h3><div class="skill-chips">'+langs.map(r=>'<span>'+esc(r[1]+' · '+r[2])+'</span>').join('')+'</div>';$('degrees').after(languageBox);languageBox.style.marginTop='18px';
  const philosophy=D.sections[6].content;
  $('philosophy').innerHTML=philosophy.filter((p,i)=>i>0).map(p=>p.kind==='heading'?'<h3>'+esc(p.text)+'</h3>':'<p>'+esc(p.text)+'</p>').join('');
  const goals=rows(5)[0];
  $('goals').innerHTML='<article class="card reveal"><span class="goal-num">01</span><h3>SMART goals</h3><p>'+esc(goals[0])+'</p></article><article class="card reveal"><span class="goal-num">02</span><h3>Desired outcomes</h3><p>'+esc(goals[1])+'</p></article>';
  $('reflection').innerHTML='<div class="detail-content"><h3>Strategies</h3>'+table(6)+'<p>'+esc(D.sections[7].content.at(-1).text)+'</p><br><h3>Classroom and student indicators &amp; reflection</h3>'+table(7)+'<h3>Evidence cycle</h3><p>'+esc(D.sections[8].content.at(-1).text)+'</p></div>';
  renderCards('stem',rows(13));
  // Source-grounded FAQ: no external API, credentials, or free-form claims.
  const guided=[
    {keys:/achievement|award|top\s?10|winner|competition|stem|adu|prize/i,answer:D.mentorship[0].description+' The portfolio also records UAE Hackathon and AI Hackathon mentoring.'},
    {keys:/hackathon|masar|mawthooq|mentor/i,answer:D.mentorship.slice(1,3).map(x=>x.title+': '+x.description).join('\n\n')},
    {keys:/vr|unity|immersive|virtual|game/i,answer:D.projects.slice(1,3).map(x=>x.title+': '+x.description).join('\n\n')},
    {keys:/qualification|degree|education|master|bachelor|university/i,answer:rows(8).map(r=>r[0]+' — '+r[1].replace('\n',', ')+'. '+r[2]).join('\n\n')},
    {keys:/cpd|training|workshop|bootcamp|certificate|certification/i,answer:'The portfolio contains '+rows(3).length+' CPD tracker records, '+rows(4).length+' reported applied training areas and '+D.bootcamps.length+' researched course/event listings. Researched listings are not confirmed attendance. Use the CPD gallery to view exact titles and dates.'},
    {keys:/leadership|curriculum|adek|responsib|ai lead/i,answer:D.leadership.slice(1).map(x=>x.title+': '+x.description).join('\n\n')},
    {keys:/initiative|platform|nova|universe|project/i,answer:D.projects.map(x=>x.title+': '+x.description).join('\n\n')},
    {keys:/philosophy|inclusion|sen|teach/i,answer:D.philosophy.map(x=>x.title+': '+x.description).join('\n\n')},
    {keys:/experience|career|journey|job|work/i,answer:D.leadership[0].description+'\n\n'+rows(9).map(r=>r[0]+' — '+r[1]).join('\n')},
    {keys:/skills|programming|language|python|engineering/i,answer:skills.map(r=>r[0]+': '+r[1]).join('\n\n')},
    {keys:/contact|email|phone|address/i,answer:'Khawla Banydomi is listed as AI Lead at International Community Schools, Khalifa City, Branch 3, UAE. No email address or telephone number is supplied; please use the school’s official channels.'}
  ];
  function guideQuestion(q){
    q=q.trim();if(!q)return;
    const msg=document.createElement('p');msg.className='guide-user';msg.textContent=q;$('guide-messages').append(msg);
    let match=guided.find(g=>g.keys.test(q));let reply=match?.answer;
    if(!reply){const words=q.toLowerCase().split(/\W+/).filter(w=>w.length>3);const candidates=[...D.leadership,...D.mentorship,...D.projects,...D.bootcamps,...records];const rank=candidates.map(r=>({r,score:words.reduce((n,w)=>n+((r.title+' '+r.description).toLowerCase().includes(w)?1:0),0)})).sort((a,b)=>b.score-a.score);if(rank[0]?.score>0){const r=rank[0].r;reply=r.title+': '+(r.description||'See the portfolio section.')+(r.meta?'\n'+r.meta:'');}}
    if(!reply)reply='I could not locate a verified answer in the supplied portfolio. Try asking about leadership, student awards, qualifications, teaching philosophy or professional development.';
    const answer=document.createElement('p');answer.className='guide-reply';answer.textContent=reply;$('guide-messages').append(answer);$('guide-messages').scrollTop=$('guide-messages').scrollHeight;
  }
  function toggleGuide(open){$('guide-panel').hidden=!open;$('guide-toggle').setAttribute('aria-expanded',String(open));if(open)$('guide-input').focus();else $('guide-toggle').focus();}
  $('guide-toggle').addEventListener('click',()=>toggleGuide($('guide-panel').hidden));$('guide-close').addEventListener('click',()=>toggleGuide(false));$('guide-form').addEventListener('submit',e=>{e.preventDefault();guideQuestion($('guide-input').value);$('guide-input').value='';});document.querySelectorAll('[data-question]').forEach(b=>b.addEventListener('click',()=>guideQuestion(b.dataset.question)));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('guide-panel').hidden&&!$('lightbox').open)toggleGuide(false);});
  // Theme and motion preferences, safe when localStorage is unavailable.
  const getPref=k=>{try{return localStorage.getItem(k);}catch{return null;}};
  const setPref=(k,v)=>{try{localStorage.setItem(k,v);}catch{}};
  const validThemes=['gold','neon','aurora','light','midnight','heritage'];
  const preferred=getPref('khawla-theme');if(validThemes.includes(preferred))document.documentElement.dataset.theme=preferred;
  $('theme').value=document.documentElement.dataset.theme;$('theme').addEventListener('change',()=>{document.documentElement.dataset.theme=$('theme').value;setPref('khawla-theme',$('theme').value);});
  const motionMedia=window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced=getPref('khawla-reduce')===null?motionMedia.matches:getPref('khawla-reduce')==='true';
  function setMotion(){document.documentElement.dataset.reduced=String(reduced);$('motion').setAttribute('aria-pressed',String(reduced));$('motion').title=reduced?'Enable motion':'Reduce motion';$('motion').textContent=reduced?'Ⅱ':'✧';if(reduced)document.querySelectorAll('.reveal').forEach(v=>v.classList.add('visible'));}
  setMotion();$('motion').addEventListener('click',()=>{reduced=!reduced;setPref('khawla-reduce',String(reduced));setMotion();});
  $('menu').addEventListener('click',()=>{const open=$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open));});
  $('nav').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false');}));
  $('top').addEventListener('click',()=>window.scrollTo({top:0,behavior:reduced?'instant':'smooth'}));
  const scroll=()=>{const h=document.documentElement.scrollHeight-window.innerHeight;const y=window.scrollY;$('progress').style.width=(h?Math.min(y/h*100,100):0)+'%';$('top').classList.toggle('visible',y>500);document.documentElement.style.setProperty('--hero-parallax',reduced||motionMedia.matches?'0px':Math.min(y*.055,30)+'px');};
  window.addEventListener('scroll',scroll,{passive:true});scroll();
  let revealObserver=null;
  if('IntersectionObserver'in window){
    revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target);}}),{threshold:.04});
    document.body.classList.add('js-motion');
    const sectionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){$('nav').querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id));}}),{rootMargin:'-20% 0px -55% 0px'});
    document.querySelectorAll('main section[id]').forEach(s=>sectionObserver.observe(s));
    const counts=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,target=+el.dataset.count;counts.unobserve(el);if(reduced||motionMedia.matches)return;const start=performance.now();const frame=t=>{const f=Math.min((t-start)/1000,1);el.textContent=Math.round(target*(1-Math.pow(1-f,3))).toLocaleString('en-US');if(f<1&&!reduced)requestAnimationFrame(frame);else el.textContent=target.toLocaleString('en-US');};requestAnimationFrame(frame);}),{threshold:.25});document.querySelectorAll('[data-count]').forEach(el=>counts.observe(el));
  }
  function observeNew(){document.querySelectorAll('.reveal:not(.visible)').forEach(el=>{if(!revealObserver||reduced||motionMedia.matches)el.classList.add('visible');else revealObserver.observe(el);});}
  filterAchievements();filterCPD();observeNew();
  // Lightweight canvas neural network, capped density and disabled away from hero.
  const canvas=$('neural'), ctx=canvas.getContext('2d');let w=0,h=0,nodes=[],heroVisible=true,last=0;
  function size(){const r=canvas.getBoundingClientRect();w=r.width;h=r.height;const dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const n=Math.min(42,Math.max(14,Math.round(w/29)));nodes=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22}));}
  function network(t){requestAnimationFrame(network);if(!heroVisible||reduced||motionMedia.matches){ctx.clearRect(0,0,w,h);return;}if(t-last<34)return;last=t;ctx.clearRect(0,0,w,h);const color=getComputedStyle(document.documentElement).getPropertyValue('--accent2').trim();ctx.fillStyle=color;ctx.strokeStyle=color;for(let i=0;i<nodes.length;i++){const a=nodes[i];a.x=(a.x+a.vx+w)%w;a.y=(a.y+a.vy+h)%h;ctx.globalAlpha=.8;ctx.beginPath();ctx.arc(a.x,a.y,2.2,0,Math.PI*2);ctx.fill();for(let j=i+1;j<nodes.length;j++){const b=nodes[j],dist=Math.hypot(a.x-b.x,a.y-b.y);if(dist<155){ctx.globalAlpha=(1-dist/155)*.6;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}}ctx.globalAlpha=1;}
  if(ctx){size();window.addEventListener('resize',size,{passive:true});if('IntersectionObserver'in window)new IntersectionObserver(entries=>heroVisible=entries[0].isIntersecting).observe(canvas);requestAnimationFrame(network);}
})();
