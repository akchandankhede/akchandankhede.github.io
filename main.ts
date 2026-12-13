const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const role=document.getElementById('role') as HTMLElement,roles=['DevOps Engineer','Cloud Engineer','Site Reliability Engineer'];
if(!still){let r=0,n=0,d=1;(function type(){const w=roles[r];n+=d;role.textContent=w.slice(0,n)+'_';let t=d>0?80:40;if(n==w.length){d=-1;t=1500}else if(n==0){d=1;r=(r+1)%3}setTimeout(type,t)})();
const io=new IntersectionObserver((es: IntersectionObserverEntry[])=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('hide');io.unobserve(e.target)}}));
document.querySelectorAll('article,ol>li').forEach(e=>{e.classList.add('hide');io.observe(e)})}
const c=document.getElementById('net') as HTMLCanvasElement,x=c.getContext('2d')!;type Point={x:number;y:number};
type Dot=Point&{a:number;b:number};
let p:Dot[]=[],m:Point={x:-999,y:-999};
function size():void{c.width=innerWidth;c.height=innerHeight;p=Array.from({length:Math.min(90,innerWidth/14|0)},()=>({x:Math.random()*c.width,y:Math.random()*c.height,a:Math.random()-.5,b:Math.random()-.5}));draw()}
function line(a:Point,b:Point):void{const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){x.globalAlpha=1-d/130;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
function draw():void{x.clearRect(0,0,c.width,c.height);x.strokeStyle=x.fillStyle='#ff2633';p.forEach((a,i)=>{if(!still){a.x=(a.x+a.a*.5+c.width)%c.width;a.y=(a.y+a.b*.5+c.height)%c.height}x.globalAlpha=1;x.fillRect(a.x-1,a.y-1,2,2);for(let j=i+1;j<p.length;j++)line(a,p[j]);line(a,m)})}
onresize=size;onpointermove=(e: PointerEvent)=>m={x:e.clientX,y:e.clientY};size();
if(!still)(function loop(){draw();requestAnimationFrame(loop)})();

const nav=document.querySelector('nav') as HTMLElement;
const menu=document.getElementById('menu') as HTMLButtonElement;
function setMenu(open:boolean):void{nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu'}
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
nav.onclick=(e:MouseEvent)=>{if((e.target as HTMLElement).tagName==='A')setMenu(false)};
addEventListener('keydown',(e:KeyboardEvent)=>{if(e.key==='Escape')setMenu(false)});
const links=Array.from(nav.querySelectorAll('a'));
function spy():void{let current='';links.forEach(a=>{const h=document.querySelector(a.getAttribute('href')!)!;if(h.getBoundingClientRect().top<innerHeight*.4)current=a.hash});links.forEach(a=>a.classList.toggle('on',a.hash===current));
const max=document.documentElement.scrollHeight-innerHeight;(document.getElementById('bar') as HTMLElement).style.width=(max>0?scrollY/max*100:0)+'%'}
addEventListener('scroll',spy,{passive:true});spy();

const title=document.querySelector('h1') as HTMLElement;
const full=(title.textContent||'').trim();
if(!still){title.setAttribute('aria-label',full);title.textContent='';let i=0;
full.split(' ').forEach((word,w)=>{if(w)title.append(' ');const s=document.createElement('span');s.className='word';s.setAttribute('aria-hidden','true');
Array.from(word).forEach(ch=>{const l=document.createElement('b');l.textContent=ch;l.style.animationDelay=(1.2+i++*.07)+'s';s.append(l)});title.append(s)})}

const log=document.getElementById('log') as HTMLElement;
const hour=new Date().getHours();
const hello=(hour<12?'Good morning':hour<17?'Good afternoon':'Good evening')+'. Welcome to Akshay’s profile.';
const msg=hello+' 5+ years in DevOps. 250+ APIs migrated to Apigee X. Scroll to explore.';
if(still)log.textContent=msg;else{let k=0;(function say(){log.textContent=msg.slice(0,++k);if(k<msg.length)setTimeout(say,35);else (document.getElementById('ai') as HTMLElement).classList.add('done')})()}
