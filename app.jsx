import {useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {motion,useScroll} from 'framer-motion'
import * as T from 'three'
import './app.css'
// Put your real links and email here
const EMAIL='your-email@example.com', YT='https://youtube.com/@anyawebstudio'
const vids=['shorts/9q8gWssLL00','AolZej9JXZ4','1MLLCQtqwDk','iwrS7zoqjxk','LKhA_q1D7Vc','oCBb14WRHu4','5cNjF8r0Qmg','BiC791j0JTo']
const arts=['gta','style','anime','villa','xmas']
const projects=vids.map((v,i)=>({title:i?`Project ${i+1}`:'Harbor Crew',text:i?'Watch this project in action on YouTube.':'An adventure and strategy game: recruit a crew, complete missions and rescue hostages.',art:arts[i%5],mark:'▶',url:v.startsWith('shorts')?'https://youtube.com/'+v:'https://youtu.be/'+v}))
const skills=['HTML','CSS','JavaScript','AI Website Development','3D Website Design','UI/UX Design','Responsive Web Design','Creative Animation']
const steps=[['Idea','Find the story and the goal.'],['Design','Shape the layout, colour and motion.'],['Develop','Build it, then test and refine.'],['Launch','Put it online and keep improving.']]
const services=['Modern Website Design','AI-Powered Website Creation','3D Animated Website Design','Landing Page Design','Creative Web Experiences']
const nav=['Home','About','Skills','Projects','Process','Services','Contact']
const go=id=>document.getElementById(id.toLowerCase()).scrollIntoView({behavior:'smooth'})
const Rise=({children,i=0,...p})=><motion.div initial={{opacity:0,y:50}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.7,delay:i*.08}} {...p}>{children}</motion.div>
function Orb(){
 const ref=useRef()
 useEffect(()=>{
  const el=ref.current,s=new T.Scene(),c=new T.PerspectiveCamera(45,1,.1,100);c.position.z=8
  let r;try{r=new T.WebGLRenderer({antialias:true,alpha:true})}catch{return}
  r.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(r.domElement)
  const g=new T.Group();s.add(g)
  const core=new T.Mesh(new T.TorusKnotGeometry(1.25,.4,160,24),new T.MeshStandardMaterial({color:0x6a4cff,metalness:.7,roughness:.2}));g.add(core)
  const shell=new T.Mesh(new T.IcosahedronGeometry(2.6,1),new T.MeshBasicMaterial({color:0x35d5ff,wireframe:true,transparent:true,opacity:.25}));g.add(shell)
  const pts=new Float32Array(1800).map(()=>(Math.random()-.5)*11)
  const dots=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(pts,3)),new T.PointsMaterial({color:0xff8fd8,size:.035}));s.add(dots)
  const a=new T.PointLight(0x00c8ff,80);a.position.set(-4,3,3);const b=new T.PointLight(0xff3fb4,80);b.position.set(4,-2,3);s.add(a,b,new T.AmbientLight(0xffffff,.4))
  let x=0,y=0,id
  const move=e=>{x=e.clientX/innerWidth-.5;y=e.clientY/innerHeight-.5}
  const size=()=>{r.setSize(el.clientWidth,el.clientHeight);c.aspect=el.clientWidth/el.clientHeight;c.updateProjectionMatrix()}
  size();addEventListener('pointermove',move);addEventListener('resize',size)
  const loop=t=>{core.rotation.set(t*.0003,t*.0005,0);shell.rotation.y=-t*.00015;dots.rotation.y=t*.00005;g.rotation.x+=(y-g.rotation.x)*.05;g.rotation.y+=(x*1.5-g.rotation.y)*.05;r.render(s,c);id=requestAnimationFrame(loop)}
  id=requestAnimationFrame(loop)
  return()=>{cancelAnimationFrame(id);removeEventListener('pointermove',move);removeEventListener('resize',size);r.dispose();r.domElement.remove()}
 },[])
 return <div className="orb" ref={ref} aria-hidden="true"/>
}
const tilt=e=>{const el=e.currentTarget,b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;el.style.transform=`perspective(900px) rotateX(${(.5-y)*6}deg) rotateY(${(x-.5)*6}deg)`;el.style.setProperty('--x',x*100+'%');el.style.setProperty('--y',y*100+'%')}
const flat=e=>e.currentTarget.style.transform=''
function App(){
 const {scrollYProgress}=useScroll()
 const [open,setOpen]=useState(false),[toast,setToast]=useState(''),[f,setF]=useState({name:'',email:'',message:''})
 useEffect(()=>{const m=e=>{const s=document.documentElement.style;s.setProperty('--cx',e.clientX+'px');s.setProperty('--cy',e.clientY+'px')};addEventListener('pointermove',m);return()=>removeEventListener('pointermove',m)},[])
 useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),3500);return()=>clearTimeout(t)},[toast])
 const link=u=>u?window.open(u,'_blank','noopener'):setToast('This link is coming soon.')
 const send=e=>{e.preventDefault();if(EMAIL.includes('example.com'))return setToast('Demo form: add your email in the code to receive messages.');location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Hello from '+f.name)}&body=${encodeURIComponent(f.message+'\n\n'+f.email)}`}
 return <>
  <motion.div className="bar" style={{scaleX:scrollYProgress}}/><div className="glow"/>
  <header><button className="logo" onClick={()=>go('Home')}>ANYA<span> WEB STUDIO</span></button><button className="menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button>
   <nav className={open?'open':''}>{nav.map(n=><button key={n} onClick={()=>{setOpen(false);go(n)}}>{n}</button>)}</nav></header>
  <section id="home" className="hero"><Rise><h1>ANYA<br/>WEB STUDIO</h1><p className="tag">Creating Digital Experiences Beyond Imagination.</p>
   <p className="roles">Creative Web Designer | AI Website Creator | 3D Web Experience Designer</p><p>Hi, welcome to my studio. I turn ideas into interactive websites with AI tools, motion and 3D.</p>
   <button className="btn" onClick={()=>go('Projects')}>View My Projects</button><button className="btn line" onClick={()=>go('Contact')}>Contact Me</button></Rise><Orb/></section>
  <section id="about"><Rise className="glass about"><h2>About me</h2><p>I’m an aspiring creative web developer who loves building modern websites. I mix AI tools, interactive animation and creative design to make pages that feel alive, and I’m learning with every project.</p></Rise></section>
  <section id="skills"><h2>My skills</h2><div className="skills">{skills.map((s,i)=><Rise key={s} i={i%4}><div className="glass skill" onMouseMove={tilt} onMouseLeave={flat}><i>{['</>','#','JS','AI','3D','UX','▣','✦'][i]}</i>{s}</div></Rise>)}</div></section>
  <section id="projects"><h2>My projects</h2><div className="projects">{projects.map((p,i)=><Rise key={p.title} i={i%2}><article className="glass card" onMouseMove={tilt} onMouseLeave={flat}>
   <a className={'art '+p.art} href={p.url} target="_blank" rel="noopener" aria-label={'Watch '+p.title}><span>▶</span></a><h3>{p.title}</h3><p>{p.text}</p><a className="btn" href={p.url} target="_blank" rel="noopener">Watch on YouTube</a></article></Rise>)}</div></section>
  <section id="process"><h2>My creative process</h2><div className="steps">{steps.map(([t,d],i)=><Rise key={t} i={i*2}><b>0{i+1}</b><h3>{t}</h3><p>{d}</p></Rise>)}</div></section>
  <section id="services"><h2>Services</h2><p>Services I’m developing and offering.</p>{services.map((s,i)=><Rise key={s} i={i}><button className="service" onClick={()=>{setF({...f,message:`I’m interested in ${s}.`});go('Contact')}}>{s}<span>↗</span></button></Rise>)}</section>
  <section id="contact" className="contact"><Rise><h2>Have an Amazing Idea? Let’s Build It Together.</h2><p>Email: {EMAIL}</p><p><a href={YT} target="_blank" rel="noopener">YouTube: @anyawebstudio</a></p><p className="social">{['Instagram','LinkedIn','GitHub'].map(n=><button key={n} onClick={()=>link('')}>{n}</button>)}</p></Rise>
   <form className="glass" onSubmit={send}>{['name','email'].map(k=><input key={k} type={k==='email'?'email':'text'} required placeholder={'Your '+k} aria-label={k} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}/>)}<textarea required rows="5" placeholder="Your message" aria-label="message" value={f.message} onChange={e=>setF({...f,message:e.target.value})}/><button className="btn">Send message</button></form></section>
  <footer><h3>ANYA WEB STUDIO</h3>Create. Explore. Innovate.</footer>
  {toast&&<div className="toast" role="status">{toast}</div>}
 </>
}
createRoot(document.getElementById('root')).render(<App/>)
