import type { CommunityContent } from "./schema";

export const community: CommunityContent = {
  headingLines: ["Manage your entire community", "in a single system"],
  description: "Who is Nextcent suitable for?",
  items: [
    {
      icon: {
        src: "/images/community-icon-1.png",
        alt: "Membership Organisations icon",
        width: 48,
        height: 49,
      },
      title: "Membership Organisations",
      description:
        "Our membership management software provides full automation of membership renewals and payments",
    },
    {
      icon: {
        src: "/images/community-icon-2.png",
        alt: "National Associations icon",
        width: 48,
        height: 49,
      },
      title: "National Associations",
      description:
        "Our membership management software provides full automation of membership renewals and payments",
    },
    {
      icon: {
        src: "/images/community-icon-3.png",
        alt: "Clubs And Groups icon",
        width: 48,
        height: 49,
      },
      title: "Clubs And Groups",
      description:
        "Our membership management software provides full automation of membership renewals and payments",
    },
  ],
};