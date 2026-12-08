import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes, Link } from 'react-router';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FaApple, FaSpotify, FaYoutube, FaSignal, FaWifi, FaBatteryFull, FaDropbox, FaXbox, FaPlaystation, FaAmazon, FaAudible, FaTwitch, FaGoogle } from 'react-icons/fa';
import { SiNetflix } from 'react-icons/si';
import { FcGoogle } from 'react-icons/fc';
import { FiArrowUpRight, FiArrowRight, FiCalendar, FiLayers, FiPieChart, FiClock, FiArrowUp } from 'react-icons/fi';
import '@fontsource-variable/inter';
import './style.css';

const play = 'https://play.google.com/store/apps/details?id=com.horizon.recurr';
const assets = import.meta.glob<string>('../images/*.jpg', { eager: true, import: 'default' });
const shot = (id: number) => assets[`../images/telegram-cloud-photo-size-1-4954391385104650${id}-y.jpg`];
const features = [
  {name:'Subscriptions', text:'See your monthly total and the services behind it, all in one list.', image:210, icon:FiLayers},
  {name:'Renewal calendar', text:'Pick a day to see which payments are coming up and how much is due.', image:206, icon:FiCalendar},
  {name:'Spending insights', text:'Compare your spending by category and see what it adds up to over a year.', image:208, icon:FiPieChart},
  {name:'Payment history', text:'Open a subscription to check past payments, total spending, and the next charge.', image:209, icon:FiClock},
];
function Brand(){return <Link className="brand" to="/#overview" onClick={()=>window.scrollTo(0,0)} aria-label="Recurr home"><img src="/recurr.png" alt=""/>Recurr</Link>}
function Stores(){return <div className="stores"><a href={play} aria-label="Get Recurr on Google Play"><img src="/google-play.svg" alt="Get it on Google Play"/></a><span className="apple"><FaApple/><span><small>Coming soon on the</small>App Store</span></span></div>}
function Phone({index, className='', id}:{index:number,className?:string,id?:string}){const reduced=useReducedMotion();return <div id={id} className={'phone '+className}><i className="side"/><div className="glass"><div className="status" aria-hidden="true"><b>9:41</b><i/><span><FaSignal/><FaWifi/><FaBatteryFull/></span></div><div className="screen"><AnimatePresence initial={false}><motion.img key={index} src={shot(features[index].image)} alt={`Recurr ${features[index].name} screen`} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.22}}/></AnimatePresence></div></div></div>}
function HeroArt(){const reduced=useReducedMotion();return <div className="hero-art"><div className="dot-field"/><div className="orbit orbit-a"/><div className="orbit orbit-b"/><Phone index={1} className="back"/><Phone index={0} className="front"/>{[FaSpotify,SiNetflix,FcGoogle,FaYoutube].map((Icon,i)=><motion.span aria-hidden="true" key={i} className={'tile tile'+i} animate={reduced?{}:{y:[0,-5,0],rotate:[-5+i*3,-2+i*3,-5+i*3]}} transition={{duration:4+i*.65,repeat:Infinity,ease:'easeInOut'}}><Icon/></motion.span>)}</div>}
function FadeIn({className, children}: React.PropsWithChildren<{className: string}>){
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return <motion.div className={className} initial={{opacity:0}} whileInView={{opacity:1}}
    viewport={{once:true, amount:0.05}} transition={{duration:0.36, ease:'easeOut'}}>{children}</motion.div>;
}
function Explorer(){
  const [index,setIndex]=useState(0);
  return <section id="features" className="features"><FadeIn className="wrap explorer">
    <div><h2>Your subscriptions,<br/><span className="heading-accent">in focus.</span></h2><div className="choices">{features.map(({name,text,icon:Icon},i)=><button key={name} aria-pressed={i===index} aria-controls="feature-screen" onClick={()=>setIndex(i)} className={i===index?'selected':''}><span className="choice-icon"><Icon/></span><span><strong>{name}</strong>{i===index&&<small>{text}</small>}</span><FiArrowRight className="choice-arrow"/></button>)}</div></div>
    <Phone id="feature-screen" className="feature-phone" index={index}/>
  </FadeIn></section>;
}
function Hero(){return <section className="hero"><div className="wrap hero-grid">
  <div className="hero-copy"><h1>Track every subscription <em>in one place.</em></h1><p>See what you pay for, when it renews, and how much it all adds up to.</p><Stores/></div>
  <HeroArt/>
</div></section>}
const subscriptionMarks = [FaSpotify, SiNetflix, FaDropbox, FaXbox, FaAmazon, FaYoutube, FaApple, FaPlaystation, FaTwitch, FaGoogle, FaAudible];
function Download(){return <section className="download" id="download">
  <div className="subscription-pattern" aria-hidden="true">{[0,1].map(side=><div className="logo-field" key={side}>{Array.from({length:30},(_,i)=>{
    const Mark=subscriptionMarks[(i+side*4)%subscriptionMarks.length];
    return <span key={i}><Mark focusable="false"/></span>;
  })}</div>)}</div>
  <FadeIn className="wrap"><img src="/recurr.png" alt=""/><h2>Track every payment.</h2><p>Bring your recurring payments together with Recurr.</p><Stores/></FadeIn>
</section>}
function Home(){return <><header id="overview"><nav className="wrap" aria-label="Main"><Brand/><div className="nav-right"><a href="#features">Features</a><a className="get" href="#download">Get Recurr <FiArrowUpRight/></a></div></nav></header><main><Hero/><Explorer/><Download/></main><Footer/></>}
function Footer(){return <footer className="site-footer"><FadeIn className="wrap">
  <div className="footer-grid"><div><Brand/><p>Your subscriptions and renewals, at a glance.</p></div>
    <div className="footer-links"><h3>Product</h3><a href="#features">Features</a><a href={play}>Google Play <FiArrowUpRight/></a></div>
    <div className="footer-links"><h3>Legal</h3><a href="https://privacy-policies-psi.vercel.app/recurr/privacy">Privacy policy</a><a href="https://privacy-policies-psi.vercel.app/recurr/terms">Terms of service</a></div>
  </div><div className="footer-base"><small>© {new Date().getFullYear()} Recurr</small><a href="#overview">Back to top <FiArrowUp/></a></div>
</FadeIn></footer>}
function App(){return <BrowserRouter><Routes><Route path="/" element={<Home/>}/><Route path="*" element={<main className="wrap"><h1>Page not found.</h1><Link to="/">Return to Recurr</Link></main>}/></Routes></BrowserRouter>}
createRoot(document.getElementById('root')!).render(<App/>);
