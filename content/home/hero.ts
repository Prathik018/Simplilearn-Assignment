import type { HeroContent } from "./schema";

export const hero: HeroContent = {
  titleLines: [
    { text: "Lessons and insights", color: "heading" },
    { text: "from 8 years", color: "brand" },
  ],
  description:
    "Where to grow your business as a photographer: site or social media?",
  primaryCta: {
    label: "Register",
    href: "/register",
    variant: "primary",
  },
  dots: {
    count: 3,
    size: 10,
    gap: 8,
    activeOpacity: 1,
    inactiveOpacity: 0.3,
  },
  image: {
    src: "/images/hero.png",
    alt: "Hero illustration",
    width: 391,
    height: 407,
  },
};