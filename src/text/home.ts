import type { ReactNode } from 'react';
import type { IconType } from 'react-icons';
import type { ShotId } from '../components';
import type { Lang } from '../site';
import { homeEn } from './home.en';
import { homeEs } from './home.es';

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

export const homeText: Record<Lang, HomeText> = { en: homeEn, es: homeEs };
