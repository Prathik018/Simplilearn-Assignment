import type { CommunityUpdateContent } from "./schema";

export const communityUpdate: CommunityUpdateContent = {
  heading: "Caring is the new marketing",
  description:
    "The Nexcent blog is the best place to read about the latest membership insights, trends and more. See who's joining the community, read about how our community are increasing their membership income and lot's more.",
  items: [
    {
      image: {
        src: "/images/updates1.png",
        alt: "Creating Streamlined Safeguarding Processes with OneRen",
        width: 368,
        height: 286,
      },
      title: "Creating Streamlined Safeguarding Processes with OneRen",
      cta: { label: "Readmore", href: "/blog/one-safeguarding", variant: "link", showArrow: true },
    },
    {
      image: {
        src: "/images/updates2.png",
        alt: "Safeguarding responsibilities",
        width: 368,
        height: 286,
      },
      title: "What are your safeguarding responsibilities and how can you manage them?",
      cta: { label: "Readmore", href: "/blog/safeguarding-responsibilities", variant: "link", showArrow: true },
    },
    {
      image: {
        src: "/images/updates3.png",
        alt: "Revamping the Membership Model with Triathlon Australia",
        width: 368,
        height: 286,
      },
      title: "Revamping the Membership Model with Triathlon Australia",
      cta: { label: "Readmore", href: "/blog/triathlon-australia", variant: "link", showArrow: true },
    },
  ],
};
