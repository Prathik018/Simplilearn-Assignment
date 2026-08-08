export interface NavLink {
  label: string;
  href: string;
}

export interface CtaLink {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost" | "link";
  showArrow?: boolean;
}

export interface ImageData {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Logo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface StatItem {
  value: string;
  label: string;
  icon: ImageData;
}

export interface HeaderContent {
  logo: Logo;
  navLinks: NavLink[];
  actions: CtaLink[];
}

export interface TitleSegment {
  text: string;
  color: "heading" | "brand";
}

export interface HeroDotsConfig {
  count: number;
  size: number;
  gap: number;
  activeOpacity: number;
  inactiveOpacity: number;
}

export interface HeroContent {
  titleLines: TitleSegment[];
  description: string;
  primaryCta: CtaLink;
  image?: ImageData;
  dots: HeroDotsConfig;
}

export interface ClientContent {
  heading: string;
  description: string;
  logosImage: ImageData;
}

export interface CommunityItem {
  icon: ImageData;
  title: string;
  description: string;
}

export interface CommunityContent {
  headingLines: string[];
  description: string;
  items: CommunityItem[];
}

export interface UnlockContent {
  image: ImageData;
  title: string;
  description: string;
  cta: CtaLink;
}

export interface AchievementContent {
  titleLines: TitleSegment[];
  description: string;
  stats: StatItem[];
}

export interface CalendarContent {
  image: ImageData;
  title: string;
  description: string;
  cta: CtaLink;
}

export interface CustomersContent {
  profile: ImageData;
  quote: string;
  name: string;
  designation: string;
  logosImage: ImageData;
  meetText: string;
  meetHref: string;
}

export interface CommunityUpdateItem {
  image: ImageData;
  title: string;
  cta: CtaLink;
}

export interface CommunityUpdateContent {
  heading: string;
  description: string;
  items: CommunityUpdateItem[];
}

export interface CtaContent {
  title: string;
  cta: CtaLink;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface FooterNewsletter {
  title: string;
  placeholder: string;
}

export interface FooterContent {
  brand: string;
  logo: Logo;
  copyrightLines: string[];
  socialImage: ImageData;
  columns: FooterColumn[];
  newsletter: FooterNewsletter;
}