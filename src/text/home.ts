import type { ReactNode } from 'react';
import type { IconType } from 'react-icons';
import type { ShotId } from '../components';
import { calculatorPaths, type Lang } from '../site';
import { de } from './de';
import { fr } from './fr';
import { homeEn } from './home.en';
import { homeEs } from './home.es';
import { it } from './it';
import { pt } from './pt';

export interface Feature { icon: IconType; name: string; text: string; link?: { href: string; label: string } }
interface PlanItem { icon: IconType; text: string }

export interface HomeText {
  heroTitle: ReactNode; heroText: string; heroNote: string; calendarAlt: string; listAlt: string;
  showcaseTitle: ReactNode; showcaseAlt: (name: string) => string;
  showcase: { name: string; text: string; image: ShotId; icon: IconType }[];
  noBankTitle: ReactNode; noBankText: string; noBankLink: Feature[];
  moreTitle: ReactNode; moreText: string; moreFeatures: Feature[];
  pricingTitle: ReactNode; pricingText: string;
  free: { name: string; price: string; note: string; button: string }; freePlan: PlanItem[];
  premium: { badge: string; price: string; note: string; button: string; includes: string }; premiumPlan: PlanItem[];
  faqTitle: string; faq: { q: string; a: string }[]; moreReading: ReactNode;
}

type FeatureCopy = [name: string, text: string, linkLabel?: string];

/** A translation: the lists follow the order of the English ones, which supply icons, screenshots and links. */
export type HomeCopy = Omit<HomeText, 'showcase' | 'noBankLink' | 'moreFeatures' | 'freePlan' | 'premiumPlan'> & {
  showcase: FeatureCopy[]; noBankLink: FeatureCopy[]; moreFeatures: FeatureCopy[]; freePlan: string[]; premiumPlan: string[];
};

function merge<T, C, R>(english: T[], copy: C[], fn: (item: T, copy: C) => R): R[] {
  if (english.length !== copy.length) throw new Error(`Translation has ${copy.length} items, English has ${english.length}`);
  return english.map((item, i) => fn(item, copy[i]));
}

function buildHome(lang: Lang, copy: HomeCopy): HomeText {
  const feature = ({ icon, link }: Feature, [name, text, label]: FeatureCopy): Feature => {
    if (!link !== !label) throw new Error(`"${name}" in ${lang} should ${link ? '' : 'not '}have a link label`);
    return { icon, name, text, link: link && { href: link.href === calculatorPaths.en ? calculatorPaths[lang] : link.href, label: label! } };
  };
  return {
    ...copy,
    showcase: merge(homeEn.showcase, copy.showcase, (item, [name, text]) => ({ ...item, name, text })),
    noBankLink: merge(homeEn.noBankLink, copy.noBankLink, feature),
    moreFeatures: merge(homeEn.moreFeatures, copy.moreFeatures, feature),
    freePlan: merge(homeEn.freePlan, copy.freePlan, ({ icon }, text) => ({ icon, text })),
    premiumPlan: merge(homeEn.premiumPlan, copy.premiumPlan, ({ icon }, text) => ({ icon, text })),
  };
}

export const homeText: Record<Lang, HomeText> = {
  en: homeEn, es: homeEs, pt: buildHome('pt', pt.home), fr: buildHome('fr', fr.home), de: buildHome('de', de.home), it: buildHome('it', it.home),
};
