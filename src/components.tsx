import { createContext, useContext, useEffect, useRef, useSyncExternalStore, type PropsWithChildren, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaApple, FaSignal, FaWifi, FaBatteryFull, FaSpotify, FaYoutube, FaDropbox, FaXbox, FaPlaystation, FaAmazon, FaAudible, FaTwitch, FaGoogle } from 'react-icons/fa';
import { SiNetflix } from 'react-icons/si';
import { FiArrowUpRight, FiArrowUp, FiChevronRight } from 'react-icons/fi';
import { langOf, playUrl, translationsOf, type Crumb } from './site';
import { commonText } from './text/common';

// WebP copies, 400 and 576 pixels wide, of the original captures in images/.
const assets = import.meta.glob<string>('../images/webp/*.webp', { eager: true, import: 'default' });
const shotNames = { 206: 'recurr-renewal-calendar', 208: 'recurr-spending-insights', 209: 'recurr-payment-history', 210: 'recurr-subscriptions' } as const;
export type ShotId = keyof typeof shotNames;
const shot = (id: ShotId, width: 400 | 576) => assets[`../images/webp/${shotNames[id]}-${width}.webp`];

/** Path of the page being shown. */
export const PageContext = createContext('/');
export const useLang = () => langOf(useContext(PageContext));
const useCommonText = () => commonText[useLang()];

/** An internal link. On Spanish pages it labels links to pages that only exist in English. */
export function PageLink({ href, className, icon, children }: PropsWithChildren<{ href: string; className?: string; icon?: ReactNode }>) {
  const englishOnly = useLang() === 'es' && langOf(href.split('#')[0]) === 'en';
  return <a className={className} href={href} hrefLang={englishOnly ? 'en' : undefined}>{children}{englishOnly && ' (en inglés)'}{icon && <> {icon}</>}</a>;
}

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
  const t = useCommonText();
  return <a className="brand" href={t.home} aria-label={t.homeLabel}><img src="/recurr.png" alt="" width="37" height="37" />Recurr</a>;
}

export function Stores() {
  const t = useCommonText();
  return <div className="stores">
    <a href={playUrl(useLang())} aria-label={t.getLabel}><img src={t.badge} alt={t.badgeAlt} width="180" height="53" /></a>
    <span className="apple"><FaApple /><span><small>{t.comingSoon}</small>App Store</span></span>
  </div>;
}

/** `eager` is for phones visible on load; the rest load as they near the screen. */
export function Phone({ image, alt, className = '', id, sizes = 'clamp(220px, 20vw, 280px)', eager = false }: { image: ShotId; alt: string; className?: string; id?: string; sizes?: string; eager?: boolean }) {
  const motionOk = useAllowMotion();
  return <div id={id} className={'phone ' + className}>
    <i className="side" />
    <div className="glass">
      <div className="status" aria-hidden="true"><b>9:41</b><i /><span><FaSignal /><FaWifi /><FaBatteryFull /></span></div>
      <div className="screen"><AnimatePresence initial={false}>
        <motion.img key={image} loading={eager ? 'eager' : 'lazy'} sizes={sizes} srcSet={`${shot(image, 400)} 400w, ${shot(image, 576)} 576w`} src={shot(image, 576)} alt={alt} width="576" height="1280"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: motionOk ? .22 : 0 }} />
      </AnimatePresence></div>
    </div>
  </div>;
}

/** Links to this page in the other language, on pages that have one. */
function LanguageSwitcher() {
  const pair = translationsOf(useContext(PageContext));
  if (!pair) return null;
  const [lang, name] = useLang() === 'es' ? ['en', 'English'] as const : ['es', 'Español'] as const;
  return <a className="lang-switch" href={pair[lang]} hrefLang={lang} lang={lang}>
    <span className="lang-name">{name}</span><span className="lang-code" aria-hidden="true">{lang.toUpperCase()}</span>
  </a>;
}

function Header() {
  const t = useCommonText();
  return <header id="top"><nav className="wrap" aria-label={t.mainNav}><Brand />
    <div className="nav-right">
      <a href={t.featuresHref}>{t.features}</a>
      <PageLink className="nav-guides" href="/guides">{t.guides}</PageLink>
      <LanguageSwitcher />
      <a className="get" href={playUrl(useLang())} aria-label={t.getLabel}>{t.get} <FiArrowUpRight /></a>
    </div>
  </nav></header>;
}

const subscriptionMarks = [FaSpotify, SiNetflix, FaDropbox, FaXbox, FaAmazon, FaYoutube, FaApple, FaPlaystation, FaTwitch, FaGoogle, FaAudible];
export function Download() {
  const t = useCommonText();
  return <section className="download" id="download">
    <div className="subscription-pattern" aria-hidden="true">{[0, 1].map(side => <div className="logo-field" key={side}>{Array.from({ length: 30 }, (_, i) => {
      const Mark = subscriptionMarks[(i + side * 4) % subscriptionMarks.length];
      return <span key={i}><Mark focusable="false" /></span>;
    })}</div>)}</div>
    <FadeIn className="wrap"><img src="/recurr.png" alt="" width="56" height="56" /><h2>{t.downloadTitle}</h2><p>{t.downloadText}</p><Stores /></FadeIn>
  </section>;
}

function Footer() {
  const t = useCommonText();
  return <footer className="site-footer"><div className="wrap">
    <div className="footer-grid">
      <div><Brand /><p>{t.footerText}</p></div>
      <div className="footer-links"><h2>{t.product}</h2>
        <a href={t.featuresHref}>{t.features}</a>
        <PageLink href="/bill-reminders">{t.billReminders}</PageLink>
        <PageLink href="/free-trial-tracker">{t.trialTracker}</PageLink>
        <a href={t.calculatorHref}>{t.calculator}</a>
        <a href={playUrl(useLang())}>Google Play <FiArrowUpRight /></a>
      </div>
      <div className="footer-links"><h2>{t.guides}</h2>
        <PageLink href="/guides/how-to-track-subscriptions">{t.guideTrack}</PageLink>
        <PageLink href="/guides/cancel-subscriptions-android">{t.guideCancel}</PageLink>
        <PageLink href="/guides">{t.allGuides}</PageLink>
      </div>
      <div className="footer-links"><h2>{t.legal}</h2>
        <PageLink href="/privacy">{t.privacy}</PageLink>
        <PageLink href="/terms">{t.terms}</PageLink>
      </div>
    </div>
    <div className="footer-base"><small>© {new Date().getFullYear()} Recurr</small><a href="#top">{t.backToTop} <FiArrowUp /></a></div>
  </div></footer>;
}

export function Layout({ children }: PropsWithChildren) {
  return <><Header /><main>{children}</main><Download /><Footer /></>;
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return <nav className="crumbs" aria-label={useCommonText().breadcrumb}><ol>
    {crumbs.map((c, i) => <li key={c.path}>
      {i < crumbs.length - 1 ? <><a href={c.path}>{c.name}</a><FiChevronRight aria-hidden="true" /></> : <span aria-current="page">{c.name}</span>}
    </li>)}
  </ol></nav>;
}

/** The opening block of an inner page: breadcrumbs, heading and intro. */
export function PageHero({ crumbs, title, intro, note }: { crumbs: Crumb[]; title: React.ReactNode; intro: string; note?: string }) {
  return <section className="page-hero"><div className="wrap page-col">
    <Breadcrumbs crumbs={crumbs} />
    <h1>{title}</h1>
    <p className="lede">{intro}</p>
    {note && <p className="page-note">{note}</p>}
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
