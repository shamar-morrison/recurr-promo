import { useEffect, useRef, useSyncExternalStore, type PropsWithChildren } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaApple, FaSignal, FaWifi, FaBatteryFull, FaSpotify, FaYoutube, FaDropbox, FaXbox, FaPlaystation, FaAmazon, FaAudible, FaTwitch, FaGoogle } from 'react-icons/fa';
import { SiNetflix } from 'react-icons/si';
import { FiArrowUpRight, FiArrowUp, FiChevronRight } from 'react-icons/fi';
import { PLAY_URL, type Crumb } from './site';

const assets = import.meta.glob<string>('../images/*.jpg', { eager: true, import: 'default' });
export type ShotId = 205 | 206 | 207 | 208 | 209 | 210;
export const shot = (id: ShotId) => assets[`../images/telegram-cloud-photo-size-1-4954391385104650${id}-y.jpg`];

const reducedQuery = '(prefers-reduced-motion: reduce)';
function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia(reducedQuery);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}
/**
 * True once hydrated, when the visitor allows motion. The server and the first
 * client render both see `false`, so pre-rendered HTML always hydrates cleanly.
 */
export function useAllowMotion() {
  return useSyncExternalStore(subscribeReduced, () => !window.matchMedia(reducedQuery).matches, () => false);
}

/** Fades content in as it scrolls into view. Content is visible without JavaScript. */
export function FadeIn({ className = '', children }: PropsWithChildren<{ className?: string }>) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || window.matchMedia(reducedQuery).matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('fade-pending');
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.classList.remove('fade-pending'); io.disconnect(); }
    }, { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`fade-in ${className}`}>{children}</div>;
}

export function Brand() {
  return <a className="brand" href="/" aria-label="Recurr home"><img src="/recurr.png" alt="" width="37" height="37" />Recurr</a>;
}

export function Stores() {
  return <div className="stores">
    <a href={PLAY_URL} aria-label="Get Recurr on Google Play"><img src="/google-play.svg" alt="Get it on Google Play" width="180" height="53" /></a>
    <span className="apple"><FaApple /><span><small>Coming soon on the</small>App Store</span></span>
  </div>;
}

export function Phone({ image, alt, className = '', id }: { image: ShotId; alt: string; className?: string; id?: string }) {
  const motionOk = useAllowMotion();
  return <div id={id} className={'phone ' + className}>
    <i className="side" />
    <div className="glass">
      <div className="status" aria-hidden="true"><b>9:41</b><i /><span><FaSignal /><FaWifi /><FaBatteryFull /></span></div>
      <div className="screen"><AnimatePresence initial={false}>
        <motion.img key={image} src={shot(image)} alt={alt} width="576" height="1280"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: motionOk ? .22 : 0 }} />
      </AnimatePresence></div>
    </div>
  </div>;
}

function Header() {
  return <header id="top"><nav className="wrap" aria-label="Main"><Brand />
    <div className="nav-right">
      <a href="/#features">Features</a>
      <a href="/guides">Guides</a>
      <a className="get" href="#download">Get Recurr <FiArrowUpRight /></a>
    </div>
  </nav></header>;
}

const subscriptionMarks = [FaSpotify, SiNetflix, FaDropbox, FaXbox, FaAmazon, FaYoutube, FaApple, FaPlaystation, FaTwitch, FaGoogle, FaAudible];
export function Download() {
  return <section className="download" id="download">
    <div className="subscription-pattern" aria-hidden="true">{[0, 1].map(side => <div className="logo-field" key={side}>{Array.from({ length: 30 }, (_, i) => {
      const Mark = subscriptionMarks[(i + side * 4) % subscriptionMarks.length];
      return <span key={i}><Mark focusable="false" /></span>;
    })}</div>)}</div>
    <FadeIn className="wrap"><img src="/recurr.png" alt="" width="56" height="56" /><h2>Track every payment.</h2><p>Bring your recurring payments together with Recurr. Free on Android.</p><Stores /></FadeIn>
  </section>;
}

function Footer() {
  return <footer className="site-footer"><div className="wrap">
    <div className="footer-grid">
      <div><Brand /><p>Your subscriptions and renewals, at a glance. A subscription tracker and bill reminder for Android.</p></div>
      <div className="footer-links"><h2>Product</h2>
        <a href="/#features">Features</a>
        <a href="/bill-reminders">Bill reminders</a>
        <a href="/free-trial-tracker">Free trial tracker</a>
        <a href="/subscription-cost-calculator">Cost calculator</a>
        <a href={PLAY_URL}>Google Play <FiArrowUpRight /></a>
      </div>
      <div className="footer-links"><h2>Guides</h2>
        <a href="/guides/how-to-track-subscriptions">Track your subscriptions</a>
        <a href="/guides/cancel-subscriptions-android">Cancel subscriptions on Android</a>
        <a href="/guides">All guides</a>
      </div>
      <div className="footer-links"><h2>Legal</h2>
        <a href="https://privacy-policies-psi.vercel.app/recurr/privacy">Privacy policy</a>
        <a href="https://privacy-policies-psi.vercel.app/recurr/terms">Terms of service</a>
      </div>
    </div>
    <div className="footer-base"><small>© {new Date().getFullYear()} Recurr</small><a href="#top">Back to top <FiArrowUp /></a></div>
  </div></footer>;
}

export function Layout({ children }: PropsWithChildren) {
  return <><Header /><main>{children}</main><Download /><Footer /></>;
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return <nav className="crumbs" aria-label="Breadcrumb"><ol>
    {crumbs.map((c, i) => <li key={c.path}>
      {i < crumbs.length - 1 ? <><a href={c.path}>{c.name}</a><FiChevronRight aria-hidden="true" /></> : <span aria-current="page">{c.name}</span>}
    </li>)}
  </ol></nav>;
}

/** The opening block of an inner page: breadcrumbs, heading and intro. */
export function PageHero({ crumbs, title, intro }: { crumbs: Crumb[]; title: React.ReactNode; intro: string }) {
  return <section className="page-hero"><div className="wrap page-col">
    <Breadcrumbs crumbs={crumbs} />
    <h1>{title}</h1>
    <p className="lede">{intro}</p>
  </div></section>;
}

/** The body of an inner page, in the same column as its PageHero. */
export function PageBody({ children, as: Tag = 'section' }: PropsWithChildren<{ as?: 'section' | 'article' }>) {
  return <Tag className="page-body"><div className="wrap page-col prose">{children}</div></Tag>;
}

/** A phone screenshot with a caption, centered in a page body. */
export function PhoneFigure({ image, alt, caption }: { image: ShotId; alt: string; caption: string }) {
  return <figure className="page-figure"><Phone className="feature-phone" image={image} alt={alt} /><figcaption>{caption}</figcaption></figure>;
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return <div className="faq">{items.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>;
}
