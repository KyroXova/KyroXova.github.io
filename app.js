'use strict';
const skills={
interface:{index:'01',kicker:'INTERFACE ENGINEERING',name:'Make the complex feel natural.',description:'Interfaces should explain the system, not make people learn its complexity. I care about interaction design, visual hierarchy and clear feedback.',techniques:['Responsive layouts and clear visual hierarchy','Contextual feedback and interactive guidance','Turn complex workflows into manageable steps'],tools:['Figma','HTML / CSS','React','TypeScript','Next.js','Tailwind CSS'],evidence:'BuildScape is a concrete UI/UX example: my authored UI-overhaul and cross-version parity work (PR #15), and a configuration-screen fix credited in its published changelog. A private notes-focused Minecraft add-on also features a notepad-inspired interface and visual components.',link:'https://github.com/HoYin1600p/Buildscape/pull/15',filter:'interface'},
systems:{index:'02',kicker:'SYSTEM DESIGN',name:'Design the right abstraction.',description:'I break complex requirements into testable components, choose data structures and algorithms for the problem, and keep policies configurable rather than hardcoded.',techniques:['Model constraints and choose suitable data structures','Separate rules, state and integration boundaries','Design reusable components and reason about tradeoffs'],tools:['Java','Rust','Python','TypeScript','SQL'],evidence:'Sandbagged Fleets is a private GitHub-based AI collaboration platform I design and coordinate: a lead organizes scoped skills, implementation, testing, review and finalization through defined channels.',link:null,filter:'systems'},
automation:{index:'03',kicker:'AUTOMATION / INFRASTRUCTURE',name:'Remove repeated manual work.',description:'I enjoy making common development steps reproducible, so the focus stays on the problem rather than repetitive setup.',techniques:['Automate builds and continuous integration','Keep environments and configuration reproducible','Verify compatibility before releasing changes'],tools:['Linux','Docker','Git','GitHub Actions','Gradle','Bash'],evidence:'BuildScape audit and parity work is documented in my PR #95, including compatibility and release-quality verification.',link:'https://github.com/HoYin1600p/Buildscape/pull/95',filter:'automation'},
minecraft:{index:'04',kicker:'MINECRAFT DEVELOPMENT',name:'Build systems people can play.',description:'Minecraft still connects creativity and engineering for me: gameplay features, modding tools, version compatibility and useful client or server utilities.',techniques:['Gameplay and server rules','Cross-version and loader compatibility','In-world feedback, visualizations and build tools'],tools:['Java','Gradle','Fabric','Forge','NeoForge'],evidence:'BuildScape is my collaborative building and decoration work; DimToggle and LootGameSolver explore separate server and client problems.',link:'https://github.com/HoYin1600p/Buildscape',filter:'minecraft'},
toolkit:{index:'05',kicker:'LANGUAGES / TOOLKIT',name:'The language is a tool, not the goal.',description:'I choose the stack by the project’s requirements. If it takes a language or framework I haven’t learned yet, I’ll learn it.',techniques:['Java, Rust, Python, TypeScript, JavaScript, SQL and Bash','HTML/CSS, React, Next.js, Node.js, Vite, Figma and Tailwind','Linux, Docker, Git, GitHub Actions, Gradle and SQLite'],tools:['VS Code','JSON / YAML','Batch','Shell'],evidence:'My public repositories show the projects and code that put the toolkit in context.',link:'https://github.com/KyroXova?tab=repositories',filter:'all'}
};
const $=id=>document.getElementById(id);
const tabs=[...document.querySelectorAll('[role=tab]')];
const filterButtons=[...document.querySelectorAll('[data-filter]')];
const projects=[...document.querySelectorAll('.project[data-caps]')];
let activeSkill='interface';
function selectSkill(key,focus=false){
 const data=skills[key]; if(!data)return; activeSkill=key;
 tabs.forEach(tab=>{const active=tab.dataset.skill===key;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;if(active&&focus)tab.focus();});
 $('skill-panel').setAttribute('aria-labelledby','tab-'+key);
 $('skill-kicker').textContent=data.kicker;$('skill-index').textContent=data.index+' / 05';$('skill-name').textContent=data.name;$('skill-description').textContent=data.description;
 $('skill-techniques').replaceChildren(...data.techniques.map(text=>{const el=document.createElement('li');el.textContent=text;return el;}));
 $('skill-tools').replaceChildren(...data.tools.map(text=>{const el=document.createElement('span');el.textContent=text;return el;}));
 $('skill-evidence').textContent=data.evidence;const link=$('skill-link');link.hidden=!data.link;if(data.link)link.href=data.link;else link.removeAttribute('href');
}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectSkill(tab.dataset.skill));tab.addEventListener('keydown',e=>{let next;if(['ArrowDown','ArrowRight'].includes(e.key))next=(i+1)%tabs.length;else if(['ArrowUp','ArrowLeft'].includes(e.key))next=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();selectSkill(tabs[next].dataset.skill,true);});});
function filterProjects(key,focus=false){let n=0;projects.forEach(project=>{project.hidden=key!=='all'&&!project.dataset.caps.split(' ').includes(key);if(!project.hidden)n++;});filterButtons.forEach(button=>{const active=button.dataset.filter===key;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));if(active&&focus)button.focus();});$('project-count').textContent=n+(n===1?' project':' projects');}
filterButtons.forEach(button=>button.addEventListener('click',()=>filterProjects(button.dataset.filter)));
$('filter-related').addEventListener('click',()=>{filterProjects(skills[activeSkill].filter,true);$('projects').scrollIntoView({block:'start'});});

// Approved local gallery assets only; entries are static HTML buttons with
// data-preview-src/title/caption and a genuine local file path, never remote.
const gallery=$('gallery-dialog');
let galleryOpener=null;
if(gallery){
 document.querySelectorAll('[data-preview-src]').forEach(btn=>btn.addEventListener('click',()=>{
  const src=btn.dataset.previewSrc;
  if(!/^assets\/[A-Za-z0-9_-]+\.(png|webp|jpg|jpeg)$/.test(src))return;
  galleryOpener=btn;
  $('gallery-title').textContent=btn.dataset.previewTitle||'Project preview';
  $('gallery-image').src=src;
  $('gallery-image').alt=btn.dataset.previewAlt||'';
  $('gallery-caption').textContent=btn.dataset.previewCaption||'';
  gallery.showModal();$('gallery-close').focus();
 }));
 $('gallery-close').addEventListener('click',()=>gallery.close());
 gallery.addEventListener('keydown',e=>{if(e.key==='Escape'&&gallery.open){e.preventDefault();gallery.close();}});
 gallery.addEventListener('close',()=>{ $('gallery-image').removeAttribute('src');if(galleryOpener)galleryOpener.focus();galleryOpener=null; });
}
