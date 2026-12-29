/* No backend required: navigation, filtering, locale, and calendar progress run locally. */
let language;try{language=localStorage.getItem('hao-language')}catch{}
if(!['en','zh'].includes(language))language=navigator.language.toLowerCase().startsWith('zh')?'zh':'en';
const filters={query:'',region:'all',type:'all'};
const internshipFilters={query:'',region:'all',role:'all'};
const t=value=>Array.isArray(value)?value[language==='zh'?1:0]:value;
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const places={ny:['New York, United States','纽约，美国'],au:['Melbourne, Australia','墨尔本，澳大利亚'],us:['Charleston, SC, United States','查尔斯顿，南卡罗来纳州，美国'],cn:['Beijing, China','北京，中国'],remote:['Remote','远程']};
const types={personal:['Personal / learning','个人 / 学习'],academic:['Coursework','课程项目'],team:['Team / client collaboration','团队 / 客户合作'],industrial:['Industrial','工业项目']};
const internshipRegions={us:['United States','美国'],remote:['Remote','远程'],cn:['China','中国']};
const internshipRoles={'data-analytics':['Data analytics','数据分析'],'ai-technology':['AI technology','人工智能技术'],'software-development':['Software development','软件开发']};
const icons={linkedin:'M20 2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2ZM8 19H5V9h3ZM6.5 7.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-5.1c0-1.2-.3-2-1.4-2-1.3 0-1.6 1-1.6 2V19h-3V9h2.9v1.4c.5-.9 1.4-1.6 2.8-1.6 2.5 0 3.3 1.6 3.3 4Z',github:'M12 .8a11.4 11.4 0 0 0-3.6 22.2c.6.1.8-.2.8-.5v-2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.2 1.2a11.1 11.1 0 0 1 5.8 0C17 4.7 18 5 18 5c.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1.1.8 2.2v3.1c0 .3.2.6.8.5A11.4 11.4 0 0 0 12 .8Z',wechat:'M9 3C4.6 3 1 5.8 1 9.2c0 2 1.2 3.8 3.1 4.9l-.8 2.6 2.8-1.4 1.9.2c-.2-.6-.3-1.2-.3-1.8 0-3.6 3.4-6.4 7.6-6.4h1.1C15.8 4.8 12.7 3 9 3ZM6 8.1a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm6 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2ZM23 14c0-2.9-3.1-5.3-6.9-5.3S9.2 11.1 9.2 14s3.1 5.3 6.9 5.3l1.8-.2 2.5 1.3-.7-2.2C21.7 17.3 23 15.7 23 14Zm-9.2-.8a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Zm4.7 0a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z'};
icons.instagram='M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7Zm0 2h10c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3Zm5 3.5A4.5 4.5 0 1 0 12 16.5 4.5 4.5 0 0 0 12 7.5Zm0 2A2.5 2.5 0 1 1 12 14.5 2.5 2.5 0 0 1 12 9.5Zm5.2-3.3a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z';
const icon=name=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
const label=(en,zh)=>esc(t([en,zh]));
const bilingual=(en,zh)=>esc(en)+(language==='zh'?` <span class="annotation">（${esc(zh)}）</span>`:'');
function route(){const [page='overview',id]=location.hash.slice(1).split('/');return {page:['overview','education','internships','internship','projects','project','contact'].includes(page)?page:'overview',id};}
function profile(){document.querySelector('#profile').innerHTML=`<div class="avatar"><img src="assets/profile/hao-chen-avatar-512.webp" srcset="assets/profile/hao-chen-avatar-512.webp 512w, assets/profile/hao-chen-avatar-1024.webp 1024w" sizes="(max-width: 640px) 96px, (max-width: 900px) 145px, 165px" alt="${label('Portrait of Hao Chen','Hao Chen 的个人头像')}"></div><h1>Hao Chen</h1><div class="pronouns">he / him</div><div class="identity">${label('M.S. student','理学硕士在读')}<br>${bilingual('Computer Engineering','计算机工程')}<br>${bilingual('Columbia University','哥伦比亚大学')}</div><div class="contact-line">${label('New York, United States','纽约，美国')}${CONTENT.email?`<br><a href="mailto:${esc(CONTENT.email)}">${esc(CONTENT.email)}</a>`:''}</div><div class="socials">${CONTENT.linkedin?`<a href="${esc(CONTENT.linkedin)}" aria-label="LinkedIn" target="_blank" rel="noopener">${icon('linkedin')}</a>`:''}<a href="${esc(CONTENT.github)}" aria-label="GitHub" target="_blank" rel="noopener">${icon('github')}</a><div class="wechat"><button id="wechat-toggle" aria-label="WeChat" aria-controls="wechat-info" aria-expanded="false">${icon('wechat')}</button><div class="popover" id="wechat-info"><strong>WeChat</strong><br>${CONTENT.wechat?`${esc(CONTENT.wechat)} <button class="copy" data-copy="wechat">${label('Copy','复制')}</button>`:label('ID to be confirmed','微信号待确认')}</div></div></div><nav class="section-nav" aria-label="Overview sections">${[['about','About me','关于我'],['education','Education','教育经历'],['selected-internships','Selected internships','精选实习'],['selected','Selected projects','精选项目']].map(([id,en,zh])=>`<a href="#overview/${id}">${label(en,zh)}</a>`).join('')}</nav>`;
document.querySelector('#wechat-toggle').addEventListener('click',e=>{const open=e.currentTarget.parentElement.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(open));});}
const renderProfile=profile;
profile=()=>{
 renderProfile();
 if(!CONTENT.instagram)return;
 const socials=document.querySelector('#profile .socials');
 const wechat=socials.querySelector('.wechat');
 const instagram=document.createElement('a');
 instagram.href=CONTENT.instagram;
 instagram.setAttribute('aria-label','Instagram');
 instagram.setAttribute('target','_blank');
 instagram.setAttribute('rel','noopener');
 instagram.innerHTML=icon('instagram');
 socials.insertBefore(instagram,wechat);
};
function progress(){const now=new Date();const day=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());return Math.max(0,Math.min(100,100*(day-Date.UTC(2025,8,1))/(Date.UTC(2027,0,1)-Date.UTC(2025,8,1))));}
function education(){const pct=progress().toFixed(1);const {columbia,unimelb:school}=CONTENT.education;return `<section id="education"><h2>${label('Education','教育经历')}</h2><div class="degree"><div class="row"><h3><a class="school-link" href="#education/columbia">${bilingual(...columbia.name)}</a></h3><span class="meta">${label('New York, United States','纽约，美国')}</span></div><div class="degree-title">${bilingual(...columbia.degree)}</div><div class="progress-labels"><span>${label(...columbia.start)}</span><span>${label(...columbia.end)}</span></div><div class="track" role="progressbar" aria-label="${label('Master’s program timeline','硕士学习时间进度')}" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div id="ms-fill" class="fill" style="width:${pct}%"></div></div><div class="progress-labels"><span>${label('Program timeline','学习时间进度')}</span><span id="ms-pct">${pct}%</span></div></div><div class="degree"><div class="row"><h3><a class="school-link" href="#education/unimelb">${bilingual(...school.name)}</a></h3><span class="meta">${label('Melbourne, Australia','墨尔本，澳大利亚')}</span></div><div class="degree-title">${bilingual(...school.degree)}<br>${bilingual(`Major in ${school.major[0]}`,`${school.major[1]}专业`)}</div><div class="progress-labels"><span>${label(...school.start)}</span><span>${label(...school.end)}</span></div><div class="track" role="progressbar" aria-label="${label('Bachelor’s program timeline','本科学习时间进度')}" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100"><div class="fill" style="width:100%;background:#a9bcc8"></div></div><div class="progress-labels"><span>${label('Completed','已完成')}</span><span>100%</span></div></div></section>`;}
function schoolDetail(school){
 const back=`<a class="back" href="#overview/education"><svg aria-hidden="true" viewBox="0 0 24 24" focusable="false"><path d="M19 12H5m7-7-7 7 7 7"/></svg>${label('Back to education','返回教育经历')}</a>`;
 if(!school)return `${back}<h2 tabindex="-1">${label('School not found','未找到学校')}</h2>`;
 const stories=school.stories.map(({title,body,link,photo,figures})=>`
  <article class="school-story${photo?' school-story-illustrated':''}">
   <div>
   <h4>${esc(t(title))}</h4>
   <p>${esc(t(body))}</p>
   ${link?`<a class="school-link" href="${esc(link.href)}">${esc(t(link.label))}</a>`:''}
   </div>
   ${photo?`<div class="school-photo">${internshipImage(photo)}</div>`:''}
   ${figures ? `<div class="school-photo school-figures">${figures.map(internshipImage).join('')}</div>` : ''}
  </article>`).join('');
 const courses=school.courseGroups.map(({title,courses})=>`
  <div class="school-course-group">
   <h4>${esc(t(title))}</h4>
   <ul role="list">${courses.map(({name,year,semester,term,link})=>`
    <li><span><span lang="en">${esc(name)}</span>${link ? ` · <a class="school-link" href="${esc(link.href)}">${esc(t(link.label))}</a>` : ''}</span><span class="school-semester">${term ? label(...school.terms[term]) : label(`${year} Semester ${semester}`,`${year} 年第 ${semester} 学期`)}</span></li>`).join('')}
   </ul>
  </div>`).join('');
 return `
  <article class="school-detail">
   ${back}
   <h2 class="detail-heading" tabindex="-1">${bilingual(...school.name)}</h2>
   <dl class="school-credentials">
    <div><dt>${label('Degree','学位')}</dt><dd>${bilingual(...school.degree)}</dd></div>
    ${school.major ? `<div><dt>${label('Major','主修')}</dt><dd>${bilingual(...school.major)}</dd></div>` : ''}
    <div><dt>${label('Dates','就读时间')}</dt><dd>${label(...school.start)}–${label(...school.end)}</dd></div>
    <div><dt>${label(...school.gradeLabel)}</dt><dd>${esc(school.grade)}</dd></div>
   </dl>
   ${school.entrancePhoto ? `<div class="school-photo school-entrance">${internshipImage(school.entrancePhoto)}</div>` : ''}
   <p class="school-focus">${esc(t(school.focus))}</p>
   <section class="detail-section school-stories">
    <h3>${label('Learning experiences','学习经历')}</h3>
    ${stories}
   </section>
   ${school.cityPhoto ? `<div class="school-photo">${internshipImage(school.cityPhoto)}</div>` : ''}
   <section class="detail-section school-courses">
    <h3>${label(...school.courseworkHeading)}</h3>
    ${courses}
   </section>
  </article>`;
}
const projectTypes = {...types, personal:['Personal project','个人项目'], team:['Team project','团队项目']};

function projectContextFields(p) {
  return [p.context || places[p.region], p.course, p.typeLabel || projectTypes[p.type]].filter(Boolean);
}
function projectContext(p) {
  return projectContextFields(p).map(value => esc(t(value))).join(' · ');
}
function projectDate(p) {
  return `<span class="meta project-date">${esc(t(p.date))}</span>`;
}
function entry(p, description=p.summary) {
  const href = `#project/${esc(p.id)}`;
  const resources = [...projectLinks(p, true).values()].map(link =>
    `<a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(t(link.label))}<span aria-hidden="true"> ↗</span></a>`
  ).join('');
  return `<article class="entry project-entry">
    <div class="row"><h3><a href="${href}">${esc(t(p.name))}</a></h3>${projectDate(p)}</div>
    <div class="meta project-context">${projectContext(p)}</div>
    <p>${esc(t(description))}</p>
    <div class="tech">${esc(p.tech)}</div>
    <div class="entry-links"><a class="entry-link" href="${href}">${label('Project overview','项目详情')}</a>${resources}</div>
  </article>`;
}
function companyLogo(logo,className,{lazy=false}={}){if(!logo)return '';return `<img class="${className}" src="${esc(logo.src)}" width="${logo.width}" height="${logo.height}" alt="${esc(t(logo.alt))}" decoding="async"${lazy?' loading="lazy"':''}>`;}
function internshipEntry(i,description=i.excerpt){const body=`<div class="row"><h3><a href="#internship/${esc(i.id)}">${esc(t(i.company))}</a></h3><span class="meta">${esc(t(i.date))}</span></div><div class="meta">${esc(t(i.place))} · ${esc(t(i.role))}</div><p>${esc(t(description))}</p><div class="tech">${esc(i.tech)}</div><a class="entry-link" href="#internship/${esc(i.id)}">${label('Internship overview','实习详情')}</a>`;return i.logo?`<article class="entry entry-with-logo"><div class="entry-body">${body}</div>${companyLogo(i.logo,'entry-logo',{lazy:true})}</article>`:`<article class="entry">${body}</article>`;}
function photographyIntro(url){
 if(!url) return '';
 return `<p>${label('Outside of class, I enjoy taking photos and experimenting with light and color in Photoshop.','课余我喜欢用相机记录日常，也喜欢用 Photoshop 调整照片的光影和色彩。')}
 <br><a class="photography-link" href="${esc(url)}">${label('View my photography in Between Frames','浏览我的摄影集《取景之间》')} <span aria-hidden="true">→</span></a></p>`;
}
function overview(photographyUrl){const selectedInternships=CONTENT.selectedInternships.map(item=>{const internship=CONTENT.internships.find(i=>i.id===item.id);return internshipEntry(internship,item.description||internship.excerpt)}).join('');return `<section id="about" class="intro"><h2>${label('About me','关于我')}</h2><p>${label("I am a master's student in Computer Engineering at Columbia University. My interests include AI applications, full-stack software development, and data systems.",'我目前在 Columbia University（哥伦比亚大学）攻读 Computer Engineering（计算机工程）硕士，关注 AI 应用、全栈软件开发与数据系统。')}</p><p>${label('Before Columbia, I studied Computing and Software Systems at the University of Melbourne. My experience spans university projects and internships across China, Australia, and the United States.','此前，我在 The University of Melbourne（墨尔本大学）学习 Computing and Software Systems（计算与软件系统）。我的经历涵盖大学项目与实习，学习和工作足迹跨越中国、澳大利亚与美国。')}</p><p>${label('Here I share the projects I have worked on, my contributions, and what I learned along the way.','这里记录我参与的项目、具体贡献，以及一路积累的思考与经验。')}</p>${photographyIntro(photographyUrl)}</section>${education()}<section id="selected-internships"><div class="row"><h2>${label('Selected internships','精选实习')}</h2><a class="entry-link" href="#internships">${label('View all internships','查看所有实习')}</a></div>${selectedInternships}</section><section id="selected"><div class="row"><h2>${label('Selected projects','精选项目')}</h2><a class="entry-link" href="#projects">${label('View all projects','查看所有项目')}</a></div>${CONTENT.selected.map(s=>{const p=CONTENT.projects.find(p=>p.id===s.id);return entry(p,s.description||p.summary)}).join('')}</section>`;}
function internshipImage(item){const srcset=item.thumbnailWidth<item.width?` srcset="${esc(item.thumbnail)} ${item.thumbnailWidth}w, ${esc(item.src)} ${item.width}w"`:'';return `<figure><a href="${esc(item.src)}" data-gallery-preview aria-haspopup="dialog" aria-label="${label('Open larger image: ','查看大图：')}${esc(t(item.alt))}"><img src="${esc(item.thumbnail)}"${srcset} sizes="(max-width: 640px) calc(100vw - 44px), (max-width: 900px) 65vw, 800px" width="${item.width}" height="${item.height}" loading="lazy" decoding="async" alt="${esc(t(item.alt))}"></a><figcaption>${esc(t(item.caption))}</figcaption></figure>`;}
function selectOptions(values,current){return `<option value="all">${label('All','全部')}</option>`+Object.entries(values).map(([key,value])=>`<option value="${key}" ${current===key?'selected':''}>${esc(t(value))}</option>`).join('');}
function internships(){return `<section class="internships-page"><h2 tabindex="-1">${label('Internship experience','实习经历')}</h2><p class="page-intro">${label('Three internships across manufacturing data, applied AI, and software delivery in the United States, China, and remote collaboration. The summaries focus on work I can discuss publicly; internal code, customer information, and proprietary materials are intentionally excluded.','三段实习经历覆盖制造业数据、应用型 AI 与软件交付，工作场景横跨美国、中国与远程协作。以下内容只保留可公开讨论的高层成果，内部代码、客户信息与专有资料均不展示。')}</p><div class="search-field"><label for="internship-search">${label('Search internships','搜索实习')}</label><input id="internship-search" type="search" value="${esc(internshipFilters.query)}" placeholder="${label('Company, role, technology, or keyword…','公司、岗位、技术栈或关键词…')}" autocomplete="off"></div><div class="filters"><label>${label('Location','地点')}<select id="internship-region">${selectOptions(internshipRegions,internshipFilters.region)}</select></label><label>${label('Role','岗位')}<select id="internship-role">${selectOptions(internshipRoles,internshipFilters.role)}</select></label></div><div class="filter-status"><div id="internship-result-count" class="results" role="status" aria-live="polite"></div><button id="reset-internship-filters">${label('Clear filters','清除筛选')}</button></div><div id="internship-results"></div></section>`;}
function searchableStrings(value){if(typeof value==='string')return [value];if(Array.isArray(value))return value.flatMap(searchableStrings);if(value&&typeof value==='object')return Object.values(value).flatMap(searchableStrings);return [];}
function internshipMatches(i){const tokens=internshipFilters.query.normalize('NFKC').toLowerCase().trim().split(/\s+/).filter(Boolean);const text=[...searchableStrings(i),...searchableStrings(internshipRegions[i.region]),...searchableStrings(internshipRoles[i.roleKey])].join(' ').normalize('NFKC').toLowerCase();return (internshipFilters.region==='all'||internshipFilters.region===i.region)&&(internshipFilters.role==='all'||internshipFilters.role===i.roleKey)&&tokens.every(token=>text.includes(token));}
function updateInternshipResults(){const found=CONTENT.internships.filter(internshipMatches);document.querySelector('#internship-result-count').textContent=t([`${found.length} of ${CONTENT.internships.length} internships`,`${found.length} / ${CONTENT.internships.length} 段实习`]);document.querySelector('#internship-results').innerHTML=found.map(i=>internshipEntry(i)).join('')||`<p class="empty">${label('No matching internships. Try another keyword or clear the filters.','没有匹配的实习，请更换关键词或清除筛选。')}</p>`;}
function internshipWork(i){if(!i.work?.length)return '';return `<section class="detail-section internship-work"><h3>${label('Selected work','代表性工作')}</h3>${i.work.map((item,index)=>`<article class="internship-work-item"><header><p class="internship-work-label">${esc(t(item.label||[`${label('Project','项目')} ${String(index+1).padStart(2,'0')}`,`${label('Project','项目')} ${String(index+1).padStart(2,'0')}`]))}</p><h4>${esc(t(item.title))}</h4><p class="internship-work-summary">${esc(t(item.body))}</p></header>${item.challenge||item.role||item.validation||item.outcome?`<dl class="internship-case-facts">${item.challenge?`<div><dt>${label('Problem','问题')}</dt><dd>${esc(t(item.challenge))}</dd></div>`:''}${item.role?`<div><dt>${label('My role','我的职责')}</dt><dd>${esc(t(item.role))}</dd></div>`:''}${item.validation||item.outcome?`<div><dt>${label('Validation & result','验证与结果')}</dt><dd>${item.validation?esc(t(item.validation)):''}${item.validation&&item.outcome?' ':''}${item.outcome?esc(t(item.outcome)):''}</dd></div>`:''}</dl>`:''}${item.contributions?.length?`<div class="internship-contributions"><h5>${label('Implementation details','实现细节')}</h5><ul>${item.contributions.map(contribution=>`<li>${esc(t(contribution))}</li>`).join('')}</ul></div>`:''}</article>`).join('')}</section>`;}
function internshipAgentSkills(i){if(!i.agentSkills?.stages?.length)return '';return `<section class="internship-agent-skills"><div class="agent-skills-header"><p class="process-kicker">${esc(t(i.agentSkills.kicker))}</p><h3>${esc(t(i.agentSkills.heading))}</h3><p>${esc(t(i.agentSkills.intro))}</p></div>${i.agentSkills.examples?.length?`<div class="agent-skill-examples">${i.agentSkills.examples.map(example=>`<article class="agent-skill-example"><h4>${esc(t(example.title))}</h4><p>${esc(t(example.body))}</p></article>`).join('')}</div>`:''}<ol class="agent-skill-stages">${i.agentSkills.stages.map((stage,index)=>`<li class="agent-skill-stage"><span aria-hidden="true">${String(index+1).padStart(2,'0')}</span><h4>${esc(t(stage.title))}</h4><p>${esc(t(stage.body))}</p></li>`).join('')}</ol></section>`;}
function internshipDelivery(i){if(!i.delivery?.steps?.length)return '';return `<section class="internship-delivery"><div class="internship-delivery-header"><p class="process-kicker">${label('Cross-functional delivery','跨职能交付')}</p><h3>${esc(t(i.delivery.heading))}</h3><p>${esc(t(i.delivery.intro))}</p></div><ol>${i.delivery.steps.map((step,index)=>`<li class="internship-delivery-step"><span aria-hidden="true">${String(index+1).padStart(2,'0')}</span><h4>${esc(t(step.title))}</h4><p>${esc(t(step.body))}</p></li>`).join('')}</ol></section>`;}
function internshipDetail(id){const i=CONTENT.internships.find(item=>item.id===id);if(!i)return `<h2 tabindex="-1">${label('Internship not found','未找到实习')}</h2><a href="#internships">${label('Back to internships','返回实习列表')}</a>`;const background=i.background?`<section class="detail-section internship-background"><h3>${label('Background','项目背景')}</h3><p>${esc(t(i.background))}</p></section>`:'';const highlights=i.highlights?.length?`<section class="detail-section"><h3>${label('What I learned','关键收获')}</h3><ul class="internship-highlights">${i.highlights.map(item=>`<li>${esc(t(item))}</li>`).join('')}</ul></section>`:'';const gallery=i.gallery?.length?`<section class="detail-section"><h3>${label('Internship moments','实习记录')}</h3><div class="gallery-grid internship-gallery">${i.gallery.map(internshipImage).join('')}</div></section>`:'';const boundary=i.boundary?`<section class="detail-section internship-boundary"><h3>${label('Public case-study scope','公开案例范围')}</h3><p>${esc(t(i.boundary))}</p></section>`:'';const heading=i.logo?`<div class="detail-title-row"><h2 class="detail-heading" tabindex="-1">${esc(t(i.company))}</h2>${companyLogo(i.logo,'company-logo')}</div>`:`<h2 class="detail-heading" tabindex="-1">${esc(t(i.company))}</h2>`;return `<a class="back" href="#internships"><svg aria-hidden="true" viewBox="0 0 24 24" focusable="false"><path d="M19 12H5m7-7-7 7 7 7"/></svg>${label('Back to all internships','返回所有实习')}</a>${heading}<div class="detail-meta">${esc(t(i.date))}<br>${esc(t(i.place))} · ${esc(t(i.role))}${i.team?`<br>${label('Team','团队')}: ${esc(t(i.team))}`:''}<br>${esc(i.tech)}</div><p>${esc(t(i.summary))}</p>${background}${internshipWork(i)}${internshipAgentSkills(i)}${projectProcess(i)}${internshipDelivery(i)}${highlights}${gallery}${boundary}`;}
function projects(){const options=(values,current)=>`<option value="all">${label('All','全部')}</option>`+Object.entries(values).map(([k,v])=>`<option value="${k}" ${current===k?'selected':''}>${esc(t(v))}</option>`).join('');return `<section><h2>${label('Projects','项目作品')}</h2><p class="page-intro">${label('Explore projects by location, context, or technology.','按地点、项目类型或技术关键词浏览项目。')}</p><div class="search-field"><label for="project-search">${label('Search projects','搜索项目')}</label><input id="project-search" type="search" value="${esc(filters.query)}" placeholder="${label('Name, technology, or keyword…','名称、技术栈或关键词…')}" autocomplete="off"></div><div class="filters"><label>${label('Location','地点')}<select id="region">${options(places,filters.region)}</select></label><label>${label('Project type','项目类型')}<select id="type">${options(types,filters.type)}</select></label></div><div class="filter-status"><div id="result-count" class="results" role="status" aria-live="polite"></div><button id="reset-filters">${label('Clear filters','清除筛选')}</button></div><div id="project-results"></div></section>`;}
function matches(p){const tokens=filters.query.normalize('NFKC').toLowerCase().trim().split(/\s+/).filter(Boolean);const processText=(p.process?.stages||[]).flatMap(stage=>[...stage.label,...stage.title,...stage.body,...(stage.contribution||[]),...(stage.findings||[]).flat()]);const text=[...p.name,...p.summary,...Object.values(p.mda||{}).flat(),...(p.keywords||[]),p.tech,...(p.background||[]),...(p.work||[]).flat(),...processText,...(places[p.region] || []),...types[p.type],...projectContextFields(p).flat(),...p.date].join(' ').normalize('NFKC').toLowerCase();return (filters.region==='all'||filters.region===p.region)&&(filters.type==='all'||filters.type===p.type)&&tokens.every(token=>text.includes(token));}
function updateResults(){const found=CONTENT.projects.filter(matches);document.querySelector('#result-count').textContent=t([`${found.length} of ${CONTENT.projects.length} projects`,`${found.length} / ${CONTENT.projects.length} 个项目`]);document.querySelector('#project-results').innerHTML=found.map(p=>entry(p)).join('')||`<p class="empty">${label('No matching projects. Try another keyword or clear the filters.','没有匹配的项目，请更换关键词或清除筛选。')}</p>`;}
function journey(p){if(!p.journey?.length)return '';return `<section class="detail-section project-journey"><h3>${esc(t(p.journeyHeading||['Highlights & development','成果与实现']))}</h3>${p.journey.map(item=>`<article class="journey-entry"><h4>${esc(t(item.title))}</h4><p>${esc(t(item.body))}</p></article>`).join('')}</section>`;}
function memberByline(p){if(!p.members?.length)return '';return `<br>${label('Members: ','成员：')}<span class="team-members">${p.members.map(member=>{const name=esc(t(member.name));const url=member.github||member.url;return url?`<a class="team-member-link" href="${esc(url)}" target="_blank" rel="noopener">${name}</a>`:name}).join(' · ')}</span>`;}
function requestSequence(p){
 const diagram=p.sequence;
 if(!diagram)return '';
 const file=`assets/projects/${esc(p.id)}/card-request-${language}`;
 const title=label('One card recommendation, end to end','一次选牌请求的时序图');
 const actors=diagram.actors.map(actor=>esc(t(actor)));
 const phases=diagram.phases.map(phase=>`<h4>${esc(t(phase.title))}</h4><ol>${phase.messages.map(message=>
   `<li><strong>${actors[message.from]} → ${actors[message.to]}</strong> · ${esc(t(message.label))}</li>`).join('')}</ol>`).join('');
 return `<section class="detail-section request-sequence"><h3>${title}</h3>
   <a href="${file}.svg" data-gallery-preview aria-haspopup="dialog" aria-label="${label('Enlarge the sequence diagram','放大查看时序图')}"><img src="${file}.svg" alt="${title}" decoding="async"></a>
   <div class="sequence-links"><a href="${file}.svg" target="_blank" rel="noopener">${label('View full size','查看大图')} ↗</a>
   <a href="${file}.mmd" download>${label('Download Mermaid source','下载 Mermaid 源文件')}</a></div>
   <details><summary>${label('Read the sequence step by step','逐步阅读文字版')}</summary>${phases}</details></section>`;
}
function promptLibrary(p){
 if(!p.prompts?.length)return '';
 return `<section class="detail-section prompt-library"><h3>${label('Inside the prompts','展开看提示词')}</h3>${p.prompts.map(item=>`<details><summary>${esc(t(item.title))}</summary><p>${esc(t(item.why))}</p><pre dir="auto">${esc(item.original)}</pre></details>`).join('')}</section>`;
}
function architecture(p){if(!p.architecture?.length)return '';return `<section class="detail-section project-architecture"><h3>${label('Architecture','系统架构')}</h3>${p.architectureIntro?`<p>${esc(t(p.architectureIntro))}</p>`:''}<ol class="architecture-flow" role="list">${p.architecture.map(item=>`<li><h4>${esc(t(item.title))}</h4><p>${esc(t(item.body))}</p></li>`).join('')}</ol></section>`;}
function gallery(p,group){const items=(p.gallery||[]).filter(item=>item.group===group);if(!items.length)return '';const titles={product:['Project in action','作品展示'],engineering:['Design & delivery','设计与交付'],team:['Team & moments','团队与记录']};return `<section class="detail-section project-gallery"><h3>${esc(t(titles[group]))}</h3><div class="gallery-grid gallery-${group}">${items.map(item=>`<figure><a href="${esc(item.src)}" data-gallery-preview aria-haspopup="dialog" aria-label="${label('Open larger image: ','查看大图：')}${esc(t(item.alt))}"><img src="${esc(item.thumbnail)}" srcset="${esc(item.thumbnail)} ${item.thumbnailWidth}w, ${esc(item.src)} ${item.width}w" sizes="${group==='team'?'(max-width: 640px) calc(100vw - 44px), (max-width: 900px) 40vw, 360px':'(max-width: 640px) calc(100vw - 44px), (max-width: 900px) 65vw, 800px'}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async" alt="${esc(t(item.alt))}"></a><figcaption>${esc(t(item.caption))}</figcaption></figure>`).join('')}</div></section>`;}
function demoVideo(value){const d=value?.demo||value;if(!d?.src)return '';return `<figure class="project-demo"><video controls playsinline preload="none" poster="${esc(d.poster)}" width="${d.width}" height="${d.height}" aria-label="${esc(t(d.caption))}"><source src="${esc(d.src)}" type="video/mp4"><a href="${esc(d.src)}">${label('Watch the demo','观看演示')}</a></video><button type="button" class="video-enlarge" data-video-preview aria-haspopup="dialog"><span aria-hidden="true">⛶</span> ${label('Enlarge video','放大观看')}</button><figcaption>${esc(t(d.caption))}</figcaption></figure>`;}
function youtubeDemo(p) {
  const d = p.youtubeDemo;
  if (!d) return '';
  return `<section class="detail-section project-youtube-demo">
    <h3>${label('Demo','演示')}</h3>
    <div class="youtube-frame">
      <iframe width="560" height="315" src="${esc(d.embedUrl)}" title="${esc(t(d.title))}" loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure"
        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
    ${d.caption ? `<p class="media-caption">${esc(t(d.caption))}</p>` : ''}
    <a class="youtube-link" href="${esc(d.url)}" target="_blank" rel="noopener">${esc(t(d.linkLabel))}<span aria-hidden="true"> ↗</span></a>
  </section>`;
}
function featuredVideo(p){const video=p.featuredVideo;if(!video)return '';const media=video.embedUrl?`<div class="video-embed"><iframe src="${esc(video.embedUrl)}" title="${esc(t(video.caption))}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`:`<a class="video-poster" href="${esc(video.watchUrl)}" target="_blank" rel="noopener" aria-label="${label('Watch gameplay demo on YouTube','前往 YouTube 观看游戏演示')}"><img src="${esc(video.poster)}" width="${video.width}" height="${video.height}" alt="${esc(t(video.caption))}" decoding="async"><span aria-hidden="true"><b>▶</b> ${label('Watch Demo','观看演示')}</span></a>`;return `<section class="detail-section project-featured-video"><h3>${label('Gameplay demo','游戏演示')}</h3>${media}<p class="media-caption">${esc(t(video.caption))}</p><div class="project-actions"><a class="project-action" href="${esc(video.watchUrl)}" target="_blank" rel="noopener">${label('Watch Demo','观看演示')}</a>${p.play?`<a class="project-action project-action-primary" href="${esc(p.play.url)}" target="_blank" rel="noopener">${esc(t(p.play.label))}</a>`:''}</div></section>`;}
function credits(p){if(!p.credits?.length)return '';return `<section class="detail-section project-credits"><h3>${label('Credits & sources','素材来源与署名')}</h3><ul class="credit-list">${p.credits.map(item=>`<li><strong>${esc(t(item.title))}</strong><span>${esc(t(item.body))}</span>${item.url?`<a href="${esc(item.url)}" target="_blank" rel="noopener">${label('Source','来源')}</a>`:''}</li>`).join('')}</ul></section>`;}
function processMedia(item){
 const image=language==='en' && item.englishImage ? item.englishImage : item;
 return `<figure><a href="${esc(image.src)}" data-gallery-preview aria-haspopup="dialog" aria-label="${label('Open larger image: ','查看大图：')}${esc(t(item.alt))}"><img src="${esc(image.thumbnail)}" srcset="${esc(image.thumbnail)} ${image.thumbnailWidth}w, ${esc(image.src)} ${image.width}w" sizes="(max-width: 640px) calc(100vw - 44px), (max-width: 900px) 65vw, 800px" width="${image.width}" height="${image.height}" loading="lazy" decoding="async" alt="${esc(t(item.alt))}"></a><figcaption>${esc(t(item.caption))}</figcaption></figure>`;}
function projectMechanics(p){if(!p.mechanics?.steps?.length)return '';return `<section class="project-mechanics"><div class="mechanics-header"><p class="mechanics-kicker">${label('Core gameplay loop','核心玩法循环')}</p><h3>${esc(t(p.mechanics.heading))}</h3><p>${esc(t(p.mechanics.intro))}</p></div><ol class="mechanics-flow">${p.mechanics.steps.map((step,index)=>`<li id="mechanic-${esc(step.id)}"><span class="mechanics-index" aria-hidden="true">${String(index+1).padStart(2,'0')}</span><h4>${esc(t(step.title))}</h4><p>${esc(t(step.body))}</p></li>`).join('')}</ol></section>`;}
function challengeWheel() {
  // Short labels for the eleven clusters in the course's Motivation Atlas.
  const motivations = [
    ['Challenge','挑战'], ['Competition','竞争'], ['Progress','进展'], ['Discovery','探索'],
    ['Fantasy','幻想'], ['Expression','表达'], ['Fellowship','社交'], ['Sensation','感官'],
    ['Chance','运气'], ['Relaxation','放松'], ['Meaning','意义']
  ];
  const points = motivations.map((name, index) => {
    const angle = 2 * Math.PI * index / motivations.length;
    const x = Math.sin(angle), y = -Math.cos(angle);
    const anchor = index === 0 ? 'middle' : x > 0 ? 'start' : 'end';
    return `<g${index === 0 ? ' class="atlas-selected"' : ''}>
      <circle cx="${88*x}" cy="${88*y}" r="${index === 0 ? 7 : 4}"/>
      <text x="${104*x}" y="${104*y + 5}" text-anchor="${anchor}">${esc(t(name))}</text>
    </g>`;
  }).join('');
  return `<figure class="atlas">
    <svg viewBox="-187 -124 374 248" role="img" aria-label="${label('Challenge selected from eleven player motivations','从十一种玩家动机中选取挑战')}">
      <circle r="88" fill="none" stroke="#9fb5bf"/>
      <path d="M0 -81 V-38" stroke="#a05025" stroke-width="2"/>
      <text class="atlas-focus" text-anchor="middle" y="-4">${label('Challenge','挑战')}</text>
      <text text-anchor="middle" y="17">${label('and mastery','与掌握')}</text>
      ${points}
    </svg>
    <figcaption>${label('Simplified from ','简图参考')}<a href="https://github.com/columbia-university-ai-games/motivation-atlas" target="_blank" rel="noopener">${label('Columbia’s Motivation Atlas','哥大课程 Motivation Atlas')} ↗</a></figcaption>
  </figure>`;
}

function projectMda({mda}) {
  if (!mda) return '';
  const layers = [
    ['mechanics', 'Mechanics', '机制'],
    ['dynamics', 'Dynamics', '动态'],
    ['aesthetics', 'Aesthetics', '体验']
  ];
  return `<section class="project-mda">
    <a class="mda-source" href="https://users.cs.northwestern.edu/~hunicke/MDA.pdf#page=2" target="_blank" rel="noopener">${label('MDA framework','MDA 游戏设计框架')} ↗</a>
    <h3>${esc(t(mda.heading))}</h3>
    <div class="mda-layout">
      ${mda.atlasFocus === 'challenge' ? challengeWheel() : ''}
      <dl>${layers.map(([key,en,zh]) => `<div><dt>${label(en,zh)}</dt><dd>${esc(t(mda[key]))}</dd></div>`).join('')}</dl>
    </div>
  </section>`;
}

function processDiagram(diagram) {
  if (!diagram) return '';
  const src = esc(t(diagram.src));
  return `<figure class="process-diagram"><a href="${src}" data-gallery-preview aria-haspopup="dialog">
    <img src="${src}" alt="${esc(t(diagram.alt))}">
    <span>${label('Enlarge sequence diagram', '放大查看时序图')}</span>
  </a><figcaption>${esc(t(diagram.caption))}</figcaption></figure>`;
}
function projectProcess(p){if(!p.process?.stages?.length)return '';const copy=`<p class="process-kicker">${esc(t(p.process.kicker||['Design process','设计过程']))}</p><h3>${esc(t(p.process.heading))}</h3><p>${esc(t(p.process.intro))}</p>`;const header=p.process.badge?`<div class="process-header process-header-with-badge"><div class="process-header-copy">${copy}</div><img class="process-badge" src="${esc(p.process.badge.src)}" width="${p.process.badge.width}" height="${p.process.badge.height}" alt="${esc(t(p.process.badge.alt))}" decoding="async"></div>`:`<div class="process-header">${copy}</div>`;return `<section class="project-process">${header}${processDiagram(p.process.diagram)}<div class="process-stages">${p.process.stages.map((stage,index)=>`<article class="process-stage" id="process-${esc(stage.id)}"><div class="process-stage-marker" aria-hidden="true"><span>${String(index+1).padStart(2,'0')}</span></div><div class="process-stage-content"><p class="process-stage-label">${esc(t(stage.label))}</p><h4>${esc(t(stage.title))}</h4><p>${esc(t(stage.body))}</p>${stage.contribution?`<p class="process-contribution"><strong>${label('My contribution','我的贡献')}</strong><span>${esc(t(stage.contribution))}</span></p>`:''}${stage.findings?.length?`<ul class="process-findings">${stage.findings.map(finding=>`<li>${esc(t(finding))}</li>`).join('')}</ul>`:''}${stage.gallery?.length?`<div class="process-gallery">${stage.gallery.map(processMedia).join('')}</div>`:''}${demoVideo(stage.demo)}</div></article>`).join('')}</div></section>`;}
// Load each interactive example only when its detail view is opened.
const projectExamples = {
  'gnome-analysis': () => import('./assets/projects/gnome-heist/analysis.js'),
  'tank-analysis': () => import('./assets/projects/tank-maze/analysis.js'),
  'fit-lab': () => import('./assets/projects/job-search-workflow/fit-lab.js'),
  'workflow-tasks': () => import('./assets/projects/job-search-workflow/tasks.js'),
};
let jobExample = 'fit-lab';
function projectWorkflow(id) {
  if (id === 'meeting-transcribe') return `<section class="detail-section project-inline-demo"><h3>${label('Workflow demo','流程演示')}</h3><transcription-workflow lang="${language}"></transcription-workflow></section>`;
  const demos = {
    'gnome-heist': ['gnome-analysis'],
    'tank-maze': ['tank-analysis'],
    'job-search-workflow': ['fit-lab', 'workflow-tasks'],
  }[id];
  if (!demos) return '';
  const choices = demos.length > 1 ? `<div class="example-switch" role="group" aria-label="${label('Workflow examples','流程示例')}">
    <button type="button" aria-controls="fit-lab" aria-pressed="${jobExample === 'fit-lab'}">${label('Fit Lab','Fit Lab 岗位匹配')}</button>
    <button type="button" aria-controls="workflow-tasks" aria-pressed="${jobExample === 'workflow-tasks'}">${label('Task simulator','任务模拟')}</button>
  </div>` : '';
  return `<section class="detail-section project-examples">${choices}${demos.map(tag =>
    `<div id="${tag}" ${choices && jobExample !== tag ? 'hidden' : ''}><${tag} lang="${language}"></${tag}></div>`
  ).join('')}</section>`;
}
function setupProjectExamples() {
  const section = document.querySelector('.project-examples');
  if (!section) return;
  const panels = section.querySelectorAll(':scope > [id]');
  const buttons = section.querySelectorAll('.example-switch button');
  for (const panel of panels) {
    projectExamples[panel.id]().catch(() => {
      panel.textContent = t(['Example unavailable. Reload the page to try again.', '示例加载失败，请刷新页面重试。']);
    });
  }
  for (const button of buttons) {
    button.addEventListener('click', () => {
      jobExample = button.getAttribute('aria-controls');
      for (const choice of buttons) choice.setAttribute('aria-pressed', String(choice === button));
      for (const panel of panels) panel.hidden = panel.id !== jobExample;
    });
  }
}
function detailSections(p){
 const sections={
  mda:()=>projectMda(p),
  video:()=>featuredVideo(p),background:()=>`<div class="detail-section"><h3>${label('Background','项目背景')}</h3><p>${esc(t(p.background))}</p>${p.backgroundLink?`<a class="background-link" href="${esc(p.backgroundLink.url)}" target="_blank" rel="noopener">${esc(t(p.backgroundLink.label))}<span aria-hidden="true"> ↗</span></a>`:''}</div>`,mechanics:()=>projectMechanics(p),process:()=>projectProcess(p),
  product:()=>gallery(p,'product'),contributions:()=>p.work.length?`<div class="detail-section"><h3>${esc(t(p.workHeading||['Work & contribution','工作与贡献']))}</h3><ul>${p.work.map(w=>`<li>${esc(t(w))}</li>`).join('')}</ul></div>`:'',
  demo:()=>demoVideo(p),youtube:()=>youtubeDemo(p),journey:()=>journey(p),architecture:()=>architecture(p),sequence:()=>requestSequence(p),prompts:()=>promptLibrary(p),workflow:()=>projectWorkflow(p.id),engineering:()=>gallery(p,'engineering'),team:()=>gallery(p,'team'),credits:()=>credits(p),
  resources:()=>p.links?.length?`<div class="detail-section"><h3>${label('Resources','项目资源')}</h3>${p.links.map(link=>`<a href="${esc(link.url)}" target="_blank" rel="noopener">${esc(t(link.label))}</a>`).join(' · ')}</div>`:'',
  scope:()=>p.boundary?`<div class="detail-section"><h3>${label('Scope','展示范围')}</h3><p>${esc(t(p.boundary))}</p></div>`:''
 };
 const order=p.sectionOrder||(p.process?['background','workflow','process','resources','scope']:['background','workflow','contributions','product','demo','youtube','journey','architecture','engineering','team','resources','scope']);
 return order.map(key=>sections[key]()).join('');
}
function detail(id) {
  const p = CONTENT.projects.find(x => x.id === id);
  if (!p) return `<h2>${label('Project not found','未找到项目')}</h2><a href="#projects">${label('Back to projects','返回项目列表')}</a>`;
  const location = p.context && places[p.region] ? `<br>${esc(t(places[p.region]))}` : '';
  const logo = p.logo ? `<img class="project-logo" src="${esc(p.logo.src)}" width="${p.logo.width}" height="${p.logo.height}" alt="${esc(t(p.logo.alt))}" decoding="async">` : '';
  return `<a class="back" href="#projects"><svg aria-hidden="true" viewBox="0 0 24 24" focusable="false"><path d="M19 12H5m7-7-7 7 7 7"/></svg>${label('Back to all projects','返回所有项目')}</a>
    <div class="detail-title-row">
      <div class="row project-heading"><h2 class="detail-heading" tabindex="-1">${esc(t(p.name))}</h2>${projectDate(p)}</div>${logo}
    </div>
    <div class="detail-meta">${projectContext(p)}${location}${p.team?`<br>${label('Team','团队')}: ${esc(t(p.team))}`:''}${memberByline(p)}<br>${esc(p.tech)}</div>
    <p>${esc(t(p.summary))}</p>${projectDetailsContent(p)}`;
}
function projectLinks(p, compact = false) {
  const links = p.links || [];
  const video = p.youtubeDemo
    ? { url: p.youtubeDemo.url, label: p.youtubeDemo.linkLabel }
    : p.featuredVideo && { url: p.featuredVideo.watchUrl, label: ['Watch Demo on YouTube', '在 YouTube 观看演示'] };
  const recording = p.demo || p.process?.stages.find(stage => stage.demo)?.demo;
  const candidates = [p.play, links[0], video];
  if (!compact) candidates.push(
    recording && { url: recording.src, label: ['Watch the local demo', '观看站内演示'] },
    ...links.slice(1), p.backgroundLink
  );
  // Preserve the order of projects that already curate their own top bar.
  const ordered = p.linkPlacement === 'top' && links.length ? links : candidates;
  const top = new Map();
  for (const link of ordered) {
    if (link && !top.has(link.url)) top.set(link.url, link);
    if (top.size === 4) break;
  }
  return top;
}
function projectDetailsContent(p) {
  const top = projectLinks(p);
  if (!top.size) return detailSections(p);
  const buttons = [...top.values()].map(link => {
    const sameTab = link === p.play && !p.featuredVideo;
    const target = sameTab ? '' : ' target="_blank" rel="noopener"';
    return `<a href="${esc(link.url)}"${target}><span aria-hidden="true">${sameTab ? '→' : '↗'}</span>${esc(t(link.label))}</a>`;
  }).join('');
  const bar = `<nav class="project-link-bar" aria-label="${label('Project links','项目链接')}">${buttons}</nav>`;
  return bar + detailSections({
    ...p,
    links: (p.links || []).filter(link => !top.has(link.url)),
    play: top.has(p.play?.url) ? undefined : p.play,
    backgroundLink: top.has(p.backgroundLink?.url) ? undefined : p.backgroundLink
  });
}
function contact(){const items=[['Email',CONTENT.email,CONTENT.email?'mailto:'+CONTENT.email:''],['LinkedIn',CONTENT.linkedin,CONTENT.linkedin],['GitHub',CONTENT.github,CONTENT.github],['Instagram',CONTENT.instagram,CONTENT.instagram,CONTENT.instagramHandle||'@jarrettchen7'],['WeChat',CONTENT.wechat,'']];return `<section><h2>${label('Contact','联系我')}</h2><p>${label('Feel free to get in touch about software engineering, AI applications, or opportunities to collaborate.','欢迎就软件工程、AI 应用或合作机会与我联系。')}</p><div class="contact-list">${items.map(([name,value,url,display])=>`<div class="contact-item"><strong>${name}</strong><div>${value?(url?`<a href="${esc(url)}" target="_blank" rel="noopener">${esc(display||value.replace('https://www.','').replace('https://',''))}</a>`:`${esc(value)}<button class="copy" data-copy="wechat">${label('Copy','复制')}</button>`):label('To be added','待补充')}</div></div>`).join('')}</div></section>`;}
function render({focusRoute=false}={}){
 const {page,id}=route();
 const school=page==='education'&&Object.hasOwn(CONTENT.education,id)?CONTENT.education[id]:undefined;
 const projectTitle=CONTENT.projects.find(p=>p.id===id)?.name||['Project','项目'];
 const internshipTitle=CONTENT.internships.find(i=>i.id===id)?.company||['Internship','实习经历'];
 const pageTitles={overview:['Overview','个人概览'],education:school?.name||['School not found','未找到学校'],internships:['Internship','实习经历'],projects:['Projects','项目作品'],contact:['Contact','联系我']};
 document.documentElement.lang=language;
 document.title=`${t(page==='project'?projectTitle:page==='internship'?internshipTitle:pageTitles[page])} | Hao Chen`;
 const active = {education:'overview', internship:'internships', project:'projects'}[page] || page;
 const photographyUrl = document.querySelector('meta[name="photography-preview"]')?.content || CONTENT.photographyUrl;
 document.querySelector('#topnav').innerHTML=[
  ['overview','Overview','个人概览'],
  ['internships','Internship','实习经历'],
  ['projects','Projects','项目作品'],
  ...(photographyUrl ? [['photography','Photography','课外摄影集']] : []),
  ['contact','Contact','联系我']
 ].map(([key,en,zh])=>`<a href="${key==='photography'?esc(photographyUrl):'#'+key}" ${active===key?'aria-current="page"':''}>${label(en,zh)}</a>`).join('');
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===language)));
 document.querySelector('.skip').textContent=t(['Skip to content','跳至正文']);
 profile();
 document.querySelector('#main').innerHTML=page==='education'?schoolDetail(school):page==='internships'?internships():page==='internship'?internshipDetail(id):page==='projects'?projects():page==='project'?detail(id):page==='contact'?contact():overview(photographyUrl);
 document.querySelector('#footer').textContent=t(['Hao Chen · Personal website preview','Hao Chen · 个人网站预览']);
 if(page==='project')setupProjectExamples();
 if(page==='internships'){
  updateInternshipResults();
  document.querySelector('#internship-search').addEventListener('input',e=>{internshipFilters.query=e.target.value;updateInternshipResults()});
  document.querySelector('#internship-region').addEventListener('change',e=>{internshipFilters.region=e.target.value;updateInternshipResults()});
  document.querySelector('#internship-role').addEventListener('change',e=>{internshipFilters.role=e.target.value;updateInternshipResults()});
  document.querySelector('#reset-internship-filters').addEventListener('click',()=>{Object.assign(internshipFilters,{query:'',region:'all',role:'all'});render();document.querySelector('#internship-search').focus()});
 }
 if(page==='projects'){updateResults();document.querySelector('#project-search').addEventListener('input',e=>{filters.query=e.target.value;updateResults()});for(const key of ['region','type'])document.querySelector('#'+key).addEventListener('change',e=>{filters[key]=e.target.value;updateResults()});document.querySelector('#reset-filters').addEventListener('click',()=>{Object.assign(filters,{query:'',region:'all',type:'all'});render();document.querySelector('#project-search').focus()});}
 if(page==='overview'&&id)requestAnimationFrame(()=>{const target=document.getElementById(id);target?.scrollIntoView();if(focusRoute){target?.setAttribute('tabindex','-1');target?.focus({preventScroll:true});}});
 if(focusRoute&&(page==='education'||page==='internship'||page==='internships'))requestAnimationFrame(()=>document.querySelector('#main h2')?.focus({preventScroll:page!=='education'}));
}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{language=b.dataset.lang;try{localStorage.setItem('hao-language',language)}catch{}render()}));
document.addEventListener('click',async e=>{const copy=e.target.closest('[data-copy]');if(copy&&CONTENT.wechat){try{await navigator.clipboard.writeText(CONTENT.wechat);copy.textContent=t(['Copied','已复制'])}catch{copy.textContent=t(['Select and copy the ID','请选中微信号复制'])}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const wc=document.querySelector('.wechat');wc?.classList.remove('open');document.querySelector('#wechat-toggle')?.setAttribute('aria-expanded','false');if(wc?.contains(document.activeElement))document.activeElement.blur()}});
document.querySelector('.skip').addEventListener('click',event=>{event.preventDefault();document.querySelector('#main').focus();document.querySelector('#main').scrollIntoView()});
window.addEventListener('hashchange', event => {
  render({focusRoute:true});
  const {page, id} = route();
  if (page === 'overview' && id) return;
  window.scrollTo(0, 0);
  if (page === 'project') {
    document.querySelector('#main .detail-heading')?.focus({preventScroll:true});
    if (window.matchMedia('(max-width: 640px)').matches) document.querySelector('#main')?.scrollIntoView();
  }
  if (page === 'projects') {
    const previous = new URL(event.oldURL).hash;
    const card = Array.from(document.querySelectorAll('#project-results h3 a')).find(a => a.hash === previous);
    if (card) {
      card.focus({preventScroll:true});
      card.closest('.entry').scrollIntoView({block:'nearest'});
    }
  }
});
setInterval(()=>{const bar=document.querySelector('#ms-fill');if(bar){const pct=progress().toFixed(1);bar.style.width=pct+'%';bar.parentElement.setAttribute('aria-valuenow',pct);document.querySelector('#ms-pct').textContent=pct+'%'}},60000);
// Keep source order while allowing the next photo to occupy the shorter column.
function galleryRowSpan(height,gap){return Math.ceil((height+gap)/(1+gap));}
let galleryResizeObserver;
function layoutGalleries(){
  galleryResizeObserver?.disconnect();
  const grids=document.querySelectorAll('.gallery-team');
  const update=()=>{
    grids.forEach(grid=>{
      const gap=parseFloat(getComputedStyle(grid).rowGap)||24;
      grid.classList.add('masonry-ready');
      grid.querySelectorAll('figure').forEach(figure=>{
        figure.style.gridRowEnd='span '+galleryRowSpan(figure.getBoundingClientRect().height,gap);
      });
    });
  };
  update();
  if(typeof ResizeObserver!=='undefined'){
    galleryResizeObserver=new ResizeObserver(update);
    grids.forEach(grid=>{galleryResizeObserver.observe(grid);grid.querySelectorAll('figure').forEach(f=>galleryResizeObserver.observe(f));});
  }
}
function openVideoPreview(button){
  const figure=button.closest('.project-demo');
  const original=figure.querySelector('video');
  const startTime=original.currentTime;
  const wasPlaying=!original.paused&&!original.ended;
  original.pause();
  const dialog=document.createElement('dialog');
  dialog.className='photo-preview video-preview';
  dialog.setAttribute('aria-label',t(['Video preview','视频预览']));
  dialog.innerHTML=`<button type="button" class="photo-preview-close" autofocus aria-label="${label('Close preview','关闭预览')}">×</button><figure></figure>`;
  const player=original.cloneNode(true);
  player.removeAttribute('autoplay');
  player.preload='auto';
  player.volume=original.volume;
  player.muted=original.muted;
  player.playbackRate=original.playbackRate;
  const caption=document.createElement('figcaption');
  caption.textContent=figure.querySelector('figcaption').textContent;
  const enlargedFigure=dialog.querySelector('figure');
  enlargedFigure.append(player,caption);
  player.addEventListener('loadedmetadata',()=>{
    if(!dialog.open)return;
    player.currentTime=startTime;
    if(wasPlaying)player.play().catch(()=>{});
  },{once:true});
  const overflow=document.documentElement.style.overflow;
  const close=()=>dialog.close();
  dialog.querySelector('button').addEventListener('click',close);
  dialog.addEventListener('click',e=>{if(e.target===dialog)close();});
  dialog.addEventListener('close',()=>{
    const resume=player.readyState>0?!player.paused&&!player.ended:wasPlaying;
    const time=player.readyState>0?player.currentTime:startTime;
    player.pause();
    if(original.isConnected){
      if(original.readyState>0)original.currentTime=time;
      else original.addEventListener('loadedmetadata',()=>{original.currentTime=time;},{once:true});
      original.volume=player.volume;
      original.muted=player.muted;
      original.playbackRate=player.playbackRate;
      if(resume)original.play().catch(()=>{});
    }
    dialog.remove();
    document.documentElement.style.overflow=overflow;
    window.removeEventListener('hashchange',close);
    if(button.isConnected)button.focus({preventScroll:true});
  },{once:true});
  document.body.append(dialog);
  dialog.showModal();
  document.documentElement.style.overflow='hidden';
  window.addEventListener('hashchange',close);
}
document.addEventListener('click',event=>{
  const videoButton=event.target.closest('[data-video-preview]');
  if(videoButton){openVideoPreview(videoButton);return;}
  const link=event.target.closest('[data-gallery-preview]');
  if(!link||!window.PhotoSwipe||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  openGalleryPreview(link);
});
// Observe only route content replacement; gallery sizing does not modify children.
if(typeof MutationObserver!=='undefined'){
  new MutationObserver(layoutGalleries).observe(document.querySelector('#main'),{childList:true});
}
render();
