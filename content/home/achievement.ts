import type { AchievementContent } from "./schema";

export const achievements: AchievementContent = {
  titleLines: [
    { text: "Helping a local", color: "heading" },
    { text: "business reinvent itself", color: "brand" },
  ],
  description: "We reached here with our hard work and dedication",
  stats: [
    {
      value: "2,245,341",
      label: "Members",
      icon: {
        src: "/images/achivement1.png",
        alt: "Members icon",
        width: 48,
        height: 48,
      },
    },
    {
      value: "46,328",
      label: "Clubs",
      icon: {
        src: "/images/achivement2.png",
        alt: "Clubs icon",
        width: 48,
        height: 48,
      },
    },
    {
      value: "828,867",
      label: "Event Booking",
      icon: {
        src: "/images/achivement3.png",
        alt: "Event Booking icon",
        width: 48,
        height: 48,
      },
    },
    {
      value: "1,926,436",
      label: "Payments",
      icon: {
        src: "/images/achivement4.png",
        alt: "Payments icon",
        width: 48,
        height: 48,
      },
    },
  ],
};