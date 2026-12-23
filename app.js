'use strict';
const skills={
interface:{index:'01',kicker:'INTERFACE ENGINEERING',name:'Make the complex feel natural.',description:'Interfaces should explain the system, not make people learn its complexity. I care about interaction design, visual hierarchy and clear feedback.',techniques:['Responsive layouts and clear visual hierarchy','Contextual feedback and interactive guidance','Turn complex workflows into manageable steps'],tools:['Figma','HTML / CSS','React','TypeScript','Next.js','Tailwind CSS'],evidence:'I design interactions around how players naturally use a tool. In BuildScape, that means making settings intuitive inside the game. A private add-on explores the distinct feel of a notepad interface.',link:'https://github.com/HoYin1600p/Buildscape',filter:'interface'},
systems:{index:'02',kicker:'SYSTEM DESIGN',name:'Design the right abstraction.',description:'I break complex requirements into testable components, choose data structures and algorithms for the problem, and keep policies configurable rather than hardcoded.',techniques:['Model constraints and choose suitable data structures','Separate rules, state and integration boundaries','Design reusable components and reason about tradeoffs'],tools:['Java','Rust','Python','TypeScript','SQL'],evidence:'Sandbagged Fleets is a private GitHub-based AI collaboration platform I design and coordinate: a lead organizes scoped skills, implementation, testing, review and finalization through defined channels.',link:null,filter:'systems'},
automation:{index:'03',kicker:'AUTOMATION / INFRASTRUCTURE',name:'Remove repeated manual work.',description:'I enjoy making common development steps reproducible, so the focus stays on the problem rather than repetitive setup.',techniques:['Automate builds and continuous integration','Keep environments and configuration reproducible','Verify compatibility before releasing changes'],tools:['Linux','Docker','Git','GitHub Actions','Gradle','Bash'],evidence:'BuildScape requires reproducible builds, compatibility checks and release verification. Sandbagged Fleets explores coordinated development workflows and review.',link:'https://github.com/HoYin1600p/Buildscape',filter:'automation'},
minecraft:{index:'04',kicker:'MINECRAFT DEVELOPMENT',name:'Build systems people can play.',description:'Minecraft still connects creativity and engineering for me: gameplay features, modding tools, version compatibility and useful client or server utilities.',techniques:['Gameplay and server rules','Cross-version and loader compatibility','In-world feedback, visualizations and build tools'],tools:['Java','Gradle','Fabric','Forge','NeoForge'],evidence:'BuildScape is my collaborative building and decoration work; DimToggle and LootGameSolver explore separate server and client problems.',link:'https://github.com/HoYin1600p/Buildscape',filter:'minecraft'},
toolkit:{index:'05',kicker:'LANGUAGES / TOOLKIT',name:'The language is a tool, not the goal.',description:'I choose the stack to match the project requirements. If I need a new language or framework to finish it, I will learn it.',techniques:['Java, Rust, Python, TypeScript, JavaScript, SQL and Bash','HTML/CSS, React, Next.js, Node.js, Vite, Figma and Tailwind','Linux, Docker, Git, GitHub Actions, Gradle and SQLite'],tools:['VS Code','JSON / YAML','Batch','Shell'],evidence:'My public repositories show the projects and code that put the toolkit in context.',link:'https://github.com/KyroXova?tab=repositories',filter:'all'}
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
 $('ui-showcase').hidden=key!=='interface';
 $('skill-evidence').textContent=data.evidence;const link=$('skill-link');link.hidden=!data.link;if(data.link)link.href=data.link;else link.removeAttribute('href');
}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectSkill(tab.dataset.skill));tab.addEventListener('keydown',e=>{let next;if(['ArrowDown','ArrowRight'].includes(e.key))next=(i+1)%tabs.length;else if(['ArrowUp','ArrowLeft'].includes(e.key))next=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();selectSkill(tabs[next].dataset.skill,true);});});
function filterProjects(key,focus=false){let n=0;projects.forEach(project=>{project.hidden=key!=='all'&&!project.dataset.caps.split(' ').includes(key);if(!project.hidden)n++;});filterButtons.forEach(button=>{const active=button.dataset.filter===key;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));if(active&&focus)button.focus();});$('project-count').textContent=n+(n===1?' project':' projects');}
filterButtons.forEach(button=>button.addEventListener('click',()=>filterProjects(button.dataset.filter)));
$('filter-related').addEventListener('click',()=>{filterProjects(skills[activeSkill].filter,true);$('projects').scrollIntoView({block:'start'});});

// A public project icon may fail to load; retain the original local mark as a fallback.
document.querySelectorAll('img.official-buildscape').forEach(img=>{
 const fallback=()=>{if(img.getAttribute('src')!=='assets/buildscape.svg')img.src='assets/buildscape.svg';};
 img.addEventListener('error',fallback);
 if(img.complete&&img.naturalWidth===0)fallback();
});
// Frame-based 3D render atlas. The original approved avatar remains the idle image.
const avatarStage=$('avatar-stage'),avatarAtlas=$('avatar-atlas');
const greetingStatus=$('avatar-announcement');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const spriteUrl='assets/mascot-atlas.webp?v=9.2';
const frames={
 blink:[[1,120],[2,100],[1,100],[0,110]],
 curious:[[1,130],[3,460],[1,140],[8,180]],
 greeting:[[1,160],[4,170],[5,290],[6,240],[5,260],[6,240],[7,480],[8,230]]
};
let atlasReady=false,frameTimer=null,idleTimer=null,pose='idle',generation=0;
const preload=new Image();
function restoreIdle(){
 generation++;
 clearTimeout(frameTimer);
 frameTimer=null;
 pose='idle';
 avatarStage.dataset.pose='idle';
 avatarStage.classList.remove('show-atlas');
 avatarAtlas.dataset.frame='0';
 greetingStatus.textContent='';
}
function playPose(name){
 if(!frames[name])return;
 if(name!=='greeting'&&pose!=='idle')return;
 if(name==='greeting'&&pose==='greeting')return;
 restoreIdle();
 pose=name;
 avatarStage.dataset.pose=name;
 if(name==='greeting')greetingStatus.textContent='Kyro says hello!';
 const cycle=generation;
 if(reducedMotion.matches||!atlasReady){
  if(name==='greeting')frameTimer=setTimeout(restoreIdle,1600);else restoreIdle();
  return;
 }
 avatarStage.classList.add('show-atlas');
 let index=0;
 function step(){
  if(cycle!==generation||document.hidden)return restoreIdle();
  if(index>=frames[name].length)return restoreIdle();
  const [frame,duration]=frames[name][index++];
  avatarAtlas.dataset.frame=String(frame);
  frameTimer=setTimeout(step,duration);
 }
 step();
}
function scheduleIdle(){
 clearTimeout(idleTimer);
 if(reducedMotion.matches||!atlasReady||document.hidden)return;
 idleTimer=setTimeout(()=>{if(pose==='idle')playPose('blink');scheduleIdle();},8200);
}
preload.onload=()=>{
 if(preload.naturalWidth!==preload.naturalHeight||preload.naturalWidth<300||preload.naturalWidth%3!==0)return;
 avatarAtlas.style.backgroundImage='url("'+spriteUrl+'")';
 atlasReady=true;
 avatarStage.dataset.atlasReady='true';
 scheduleIdle();
};
preload.onerror=()=>{atlasReady=false;avatarStage.dataset.atlasReady='false';restoreIdle();};
preload.src=spriteUrl;
avatarStage.addEventListener('click',()=>playPose('greeting'));
avatarStage.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'&&!reducedMotion.matches)playPose('curious');});
avatarStage.addEventListener('focus',()=>{if(avatarStage.matches(':focus-visible')&&!reducedMotion.matches)playPose('curious');});
reducedMotion.addEventListener('change',()=>{restoreIdle();scheduleIdle();});
document.addEventListener('visibilitychange',()=>{restoreIdle();scheduleIdle();});
