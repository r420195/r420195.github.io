const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
window.addEventListener('load',()=>setTimeout(()=>$('#loader')?.classList.add('done'),650));
$('#year').textContent=new Date().getFullYear();
const progress=$('#scrollProgress');
window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';},{passive:true});

// Animated role line
const roles=['Python','Backend APIs','Generative AI','Problem solving'];
let roleIndex=0,charIndex=0,deleting=false;
const roleNode=$('#typedRole');
function typeRole(){if(!roleNode)return;const word=roles[roleIndex];charIndex+=deleting?-1:1;roleNode.textContent=word.slice(0,charIndex);let delay=deleting?45:85;if(!deleting&&charIndex===word.length){deleting=true;delay=1250;}else if(deleting&&charIndex===0){deleting=false;roleIndex=(roleIndex+1)%roles.length;delay=300;}setTimeout(typeRole,delay)}
setTimeout(typeRole,900);

// Mobile menu
$('#menuToggle').addEventListener('click',()=>$('#mainNav').classList.toggle('open'));
$$('#mainNav a').forEach(a=>a.addEventListener('click',()=>$('#mainNav').classList.remove('open')));

// Theme switch
$('#themeToggle').addEventListener('click',()=>document.body.classList.toggle('light'));

// Custom cursor on desktop
if(matchMedia('(pointer:fine)').matches){const dot=$('#cursorDot'),ring=$('#cursorRing');let x=0,y=0,rx=0,ry=0;window.addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;dot.style.left=x+'px';dot.style.top=y+'px'});function follow(){rx+=(x-rx)*.16;ry+=(y-ry)*.16;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(follow)}follow();$$('a,button').forEach(el=>{el.addEventListener('mouseenter',()=>ring.classList.add('hover'));el.addEventListener('mouseleave',()=>ring.classList.remove('hover'))})}

// Reveal sections
const revealTargets=$$('.section-block,.stat-card,.project-card,.tool-card,.timeline-item');
revealTargets.forEach(el=>el.classList.add('reveal'));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
revealTargets.forEach(el=>observer.observe(el));

// Active nav section
const sections=$$('main section[id]');
const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){$$('.main-nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))}}),{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(s=>navObserver.observe(s));

// Skill category filters
$$('.tool-tab').forEach(btn=>btn.addEventListener('click',()=>{$$('.tool-tab').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const key=btn.dataset.tool;$$('.tool-card').forEach(card=>card.classList.toggle('hide',key!=='all'&&card.dataset.category!==key))}));

// Project filters
$$('.project-filter').forEach(btn=>btn.addEventListener('click',()=>{$$('.project-filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const key=btn.dataset.filter;$$('.project-card').forEach(card=>card.classList.toggle('hide',key!=='all'&&card.dataset.type!==key))}));

// Project case-study modals (descriptions intentionally avoid unverified metrics)
const projectData={
 rag:{tag:'01 / PYTHON & AI',title:'RAG Policy Chatbot',description:'A policy question-answering assistant concept designed to help users find relevant information across a collection of company policy documents. The portfolio case study can be expanded with your exact architecture, retrieval approach, evaluation method and personal contribution.',stack:'PYTHON · NLP · LLM · RETRIEVAL'},
 music:{tag:'02 / MOBILE APPLICATION',title:'Music Cafine',description:'A Flutter music application concept focused on a smooth listening experience, playlists and playback controls, with Firebase used for app services. Add screenshots and the exact features you personally implemented to complete this case study.',stack:'FLUTTER · DART · FIREBASE'},
 bmi:{tag:'03 / WEB PROJECT',title:'BMI Calculator',description:'A beginner-friendly utility project that demonstrates collecting user input, performing a calculation and displaying a result in a web interface. Add the source repository and a screenshot of your implementation.',stack:'HTML · CSS · PYTHON'}
};
const modal=$('#projectModal');
$$('[data-case]').forEach(btn=>btn.addEventListener('click',()=>{const d=projectData[btn.dataset.case];$('#modalTag').textContent=d.tag;$('#modalTitle').textContent=d.title;$('#modalDescription').textContent=d.description;$('#modalStack').textContent=d.stack;modal.classList.add('open');modal.setAttribute('aria-hidden','false')}));
$$('[data-close]').forEach(el=>el.addEventListener('click',()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}});
