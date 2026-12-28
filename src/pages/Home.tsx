import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSpotify, FaYoutube } from 'react-icons/fa';
import { SiNetflix } from 'react-icons/si';
import { FcGoogle } from 'react-icons/fc';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { Faq, FadeIn, PageLink, Phone, Stores, useAllowMotion, useLang } from '../components';
import { playUrl } from '../site';
import { homeText, type Feature } from '../text/home';

const useText = () => homeText[useLang()];

const heroSizes = '(max-width: 800px) 34vw, 19vw';
function HeroArt() {
  const t = useText();
  const motionOk = useAllowMotion();
  return <div className="hero-art">
    <div className="dot-field" /><div className="orbit orbit-a" /><div className="orbit orbit-b" />
    <Phone eager sizes={heroSizes} image={206} alt={t.calendarAlt} className="back" />
    <Phone eager sizes={heroSizes} image={210} alt={t.listAlt} className="front" />
    {[FaSpotify, SiNetflix, FcGoogle, FaYoutube].map((Icon, i) => <motion.span aria-hidden="true" key={i} className={'tile tile' + i}
      style={{ rotate: -5 + i * 3 }}
      animate={motionOk ? { y: [0, -5, 0], rotate: [-5 + i * 3, -2 + i * 3, -5 + i * 3] } : undefined}
      transition={{ duration: 4 + i * .65, repeat: Infinity, ease: 'easeInOut' }}><Icon /></motion.span>)}
  </div>;
}

function Hero() {
  const t = useText();
  return <section className="hero"><div className="wrap hero-grid">
    <div className="hero-copy">
      <h1>{t.heroTitle}</h1>
      <p>{t.heroText}</p>
      <Stores />
      <p className="hero-note">{t.heroNote}</p>
    </div>
    <HeroArt />
  </div></section>;
}

function Explorer() {
  const t = useText();
  const [index, setIndex] = useState(0);
  const current = t.showcase[index];
  return <section id="features" className="features"><FadeIn className="wrap explorer">
    <div><h2>{t.showcaseTitle}</h2>
      <div className="choices">{t.showcase.map(({ name, text, icon: Icon }, i) => <button key={name} type="button" aria-pressed={i === index} aria-controls="feature-screen" onClick={() => setIndex(i)} className={i === index ? 'selected' : ''}>
        <span className="choice-icon"><Icon /></span><span><strong>{name}</strong>{i === index && <small>{text}</small>}</span><FiArrowRight className="choice-arrow" />
      </button>)}</div>
    </div>
    <Phone id="feature-screen" className="feature-phone" image={current.image} alt={t.showcaseAlt(current.name)} />
  </FadeIn></section>;
}

function FeatureCards({ items }: { items: Feature[] }) {
  return <div className="card-grid">{items.map(({ icon: Icon, name, text, link }) => <article className="card" key={name}>
    <span className="choice-icon"><Icon /></span>
    <h3>{name}</h3>
    <p>{text}</p>
    {link && <PageLink className="card-link" href={link.href} icon={<FiArrowRight />}>{link.label}</PageLink>}
  </article>)}</div>;
}

function NoBankLink() {
  const t = useText();
  return <section className="section" aria-labelledby="no-bank-title"><FadeIn className="wrap">
    <h2 id="no-bank-title" className="section-title">{t.noBankTitle}</h2>
    <p className="section-intro">{t.noBankText}</p>
    <FeatureCards items={t.noBankLink} />
  </FadeIn></section>;
}

function MoreFeatures() {
  const t = useText();
  return <section className="section more-features" aria-labelledby="more-features-title"><FadeIn className="wrap">
    <h2 id="more-features-title" className="section-title">{t.moreTitle}</h2>
    <p className="section-intro">{t.moreText}</p>
    <FeatureCards items={t.moreFeatures} />
  </FadeIn></section>;
}

function Pricing() {
  const lang = useLang();
  const t = useText();
  return <section className="section pricing" aria-labelledby="pricing-title"><FadeIn className="wrap">
    <h2 id="pricing-title" className="section-title">{t.pricingTitle}</h2>
    <p className="section-intro">{t.pricingText}</p>
    <div className="plans">
      <article className="plan">
        <div className="plan-top">
          <h3>{t.free.name}</h3>
          <p className="plan-price">{t.free.price}</p>
          <p className="plan-note">{t.free.note}</p>
          <a className="plan-button" href={playUrl(lang)}>{t.free.button} <FiArrowUpRight /></a>
        </div>
        <ul>{t.freePlan.map(({ icon: Icon, text }) => <li key={text}><span className="plan-icon"><Icon aria-hidden="true" /></span>{text}</li>)}</ul>
      </article>
      <article className="plan plan-premium">
        <div className="plan-top">
          <h3>Premium <span className="plan-badge">{t.premium.badge}</span></h3>
          <p className="plan-price">{t.premium.price}</p>
          <p className="plan-note">{t.premium.note}</p>
          <a className="plan-button" href={playUrl(lang)}>{t.premium.button} <FiArrowUpRight /></a>
        </div>
        <p className="plan-includes">{t.premium.includes}</p>
        <ul>{t.premiumPlan.map(({ icon: Icon, text }) => <li key={text}><span className="plan-icon"><Icon aria-hidden="true" /></span>{text}</li>)}</ul>
      </article>
    </div>
  </FadeIn></section>;
}

function HomeFaq() {
  const t = useText();
  return <section className="section" aria-labelledby="faq-title"><FadeIn className="wrap narrow">
    <h2 id="faq-title" className="section-title">{t.faqTitle}</h2>
    <Faq items={t.faq} />
    <p className="more-reading">{t.moreReading}</p>
  </FadeIn></section>;
}

export default function Home() {
  return <><Hero /><Explorer /><NoBankLink /><MoreFeatures /><Pricing /><HomeFaq /></>;
}
