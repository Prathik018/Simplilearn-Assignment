import type { FooterContent } from "./schema";

export const footer: FooterContent = {
  brand: "Nexcent",
  logo: {
    src: "/images/Logo.png",
    alt: "Nexcent logo",
    width: 191,
    height: 30,
  },  copyrightLines: ["Copyright © 2020 Nexcent ltd.", "All rights reserved"],
  socialImage: {
    src: "/images/social-links.png",
    alt: "Social links",
    width: 176,
    height: 32,
  },
  columns: [
    {
      title: "Company",
      links: [
        { label: "About us", href: "/about" },
        { label: "Blog", href: "/blog" },
        { label: "Contact us", href: "/contact" },
        { label: "Pricing", href: "/pricing" },
        { label: "Testimonials", href: "/testimonials" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Help center", href: "/help" },
        { label: "Terms of service", href: "/terms" },
        { label: "Legal", href: "/legal" },
        { label: "Privacy policy", href: "/privacy" },
        { label: "Status", href: "/status" },
      ],
    },
  ],
  newsletter: {
    title: "Stay up to date",
    placeholder: "Your email address",
  },
};