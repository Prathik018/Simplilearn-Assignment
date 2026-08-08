import type { HeaderContent } from "./schema";

export const header: HeaderContent = {
  logo: {
    src: "/images/logo.svg",
    alt: "Brand logo",
    width: 100,
    height: 24,
  },
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Feature", href: "#features" },
    { label: "Product", href: "#products" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ],
  actions: [
    { label: "Log in", href: "/log-in", variant: "ghost" },
    { label: "Sign up", href: "/sign-up", variant: "primary" },
  ],
};