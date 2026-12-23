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
// Deliberate 3D-rendered gestures. The original image is always the quiet idle pose.
const avatarStage=$('avatar-stage');
const spriteLayers=[$('avatar-atlas-a'),$('avatar-atlas-b')];
const greetingStatus=$('avatar-announcement');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const spriteUrl='assets/mascot-atlas.webp?v=9.2';
const FADE=180, DWELL=450, COOLDOWN=1400, QUIET=30000;
const greetingArc=[[4,400],[5,750],[6,470],[8,280]];
let atlasReady=false,pose='idle',front=-1,transitioning=false,hovered=false;
let pendingGreeting=false,cooldownUntil=0,serial=0;
let stepTimer=null,fadeTimer=null,dwellTimer=null,idleTimer=null;
const preload=new Image();
function setPose(name){pose=name;avatarStage.dataset.pose=name;}
function clearTimers(){
 clearTimeout(stepTimer);clearTimeout(fadeTimer);clearTimeout(dwellTimer);clearTimeout(idleTimer);
 stepTimer=fadeTimer=dwellTimer=idleTimer=null;
}
function hideLayers(){
 spriteLayers.forEach(layer=>{layer.style.transitionDuration='0ms';layer.style.opacity='0';layer.style.zIndex='1';});
 front=-1;
 transitioning=false;
}
function cancelAndReset(){
 serial++;clearTimers();hideLayers();pendingGreeting=false;
 setPose('idle');greetingStatus.textContent='';
}
function fadeTo(frame,duration,done){
 const previous=front, ticket=serial;
 transitioning=true;
 if(frame===null&&previous===-1){transitioning=false;done();return;}
 if(frame===null){
  spriteLayers[previous].style.transitionDuration=duration+'ms';
  spriteLayers[previous].style.opacity='0';
 }else{
  const next=previous===0?1:0, layer=spriteLayers[next];
  // Keep the old image fully visible underneath until the new frame finishes fading in.
  layer.style.transitionDuration='0ms';layer.style.opacity='0';layer.style.zIndex='2';
  if(previous!==-1)spriteLayers[previous].style.zIndex='1';
  layer.dataset.frame=String(frame);
  void layer.offsetWidth;
  layer.style.transitionDuration=duration+'ms';layer.style.opacity='1';
  front=next;
 }
 fadeTimer=setTimeout(()=>{
  if(ticket!==serial)return;
  transitioning=false;fadeTimer=null;
  if(previous!==-1){spriteLayers[previous].style.transitionDuration='0ms';spriteLayers[previous].style.opacity='0';}
  if(frame===null)front=-1;
  done();
 },duration+20);
}
function finishIdle(){
 setPose('idle');greetingStatus.textContent='';
 if(pendingGreeting&&Date.now()>=cooldownUntil){pendingGreeting=false;startGreeting();return;}
 pendingGreeting=false;scheduleQuietBlink();
}
function settleToIdle(){
 setPose('settling');
 fadeTo(null,FADE,finishIdle);
}
function beginCuriosity(){
 if(pose!=='idle'||!hovered||!atlasReady||reducedMotion.matches||Date.now()<cooldownUntil)return;
 clearTimeout(idleTimer);
 setPose('curiosity-enter');
 fadeTo(3,FADE,()=>{
  if(pendingGreeting){pendingGreeting=false;startGreeting();}
  else if(hovered)setPose('curious');
  else settleToIdle();
 });
}
function startGreeting(){
 if(document.hidden||Date.now()<cooldownUntil)return;
 clearTimeout(dwellTimer);clearTimeout(idleTimer);
 setPose('greeting');greetingStatus.textContent='Kyro says hello!';
 const ticket=serial;
 function complete(){
  if(ticket!==serial)return;
  cooldownUntil=Date.now()+COOLDOWN;
  finishIdle();
 }
 if(reducedMotion.matches||!atlasReady){stepTimer=setTimeout(complete,1800);return;}
 let index=0;
 function nextPose(){
  if(ticket!==serial)return;
  if(index===greetingArc.length){fadeTo(null,FADE,complete);return;}
  const [frame,hold]=greetingArc[index++];
  fadeTo(frame,FADE,()=>{stepTimer=setTimeout(nextPose,hold);});
 }
 nextPose();
}
function requestGreeting(){
 if(document.hidden||pose==='greeting'||Date.now()<cooldownUntil)return;
 if(transitioning||pose==='blink'||pose==='settling'){pendingGreeting=true;return;}
 pendingGreeting=false;startGreeting();
}
function scheduleQuietBlink(){
 clearTimeout(idleTimer);
 if(!atlasReady||reducedMotion.matches||document.hidden)return;
 idleTimer=setTimeout(()=>{
  if(pose!=='idle'||hovered||Date.now()<cooldownUntil){scheduleQuietBlink();return;}
  setPose('blink');
  fadeTo(2,75,()=>{stepTimer=setTimeout(()=>fadeTo(null,75,finishIdle),90);});
 },QUIET);
}
preload.onload=()=>{
 if(preload.naturalWidth!==preload.naturalHeight||preload.naturalWidth<300||preload.naturalWidth%3!==0)return;
 spriteLayers.forEach(layer=>{layer.style.backgroundImage='url("'+spriteUrl+'")';});
 atlasReady=true;avatarStage.dataset.atlasReady='true';scheduleQuietBlink();
};
preload.onerror=()=>{atlasReady=false;avatarStage.dataset.atlasReady='false';cancelAndReset();};
preload.src=spriteUrl;
avatarStage.addEventListener('click',requestGreeting);
avatarStage.addEventListener('pointerenter',event=>{
 if(event.pointerType!=='mouse'||hovered)return;
 hovered=true;clearTimeout(dwellTimer);
 if(pose==='idle'&&!reducedMotion.matches)dwellTimer=setTimeout(beginCuriosity,DWELL);
});
avatarStage.addEventListener('pointerleave',()=>{
 hovered=false;clearTimeout(dwellTimer);
 if(pose==='curious')settleToIdle();
});
reducedMotion.addEventListener('change',()=>{cancelAndReset();scheduleQuietBlink();});
document.addEventListener('visibilitychange',()=>{cancelAndReset();hovered=false;scheduleQuietBlink();});
