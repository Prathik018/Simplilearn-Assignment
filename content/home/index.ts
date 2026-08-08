import { header } from "./header";
import { hero } from "./hero";
import { clients } from "./client";
import { community } from "./community";
import { unlock } from "./unlock";
import { achievements } from "./achievement";
import { calendar } from "./calendar";
import { customers } from "./customers";
import { communityUpdate } from "./community-update";
import { cta } from "./cta";
import { footer } from "./footer";
import type {
  HeaderContent,
  HeroContent,
  ClientContent,
  CommunityContent,
  UnlockContent,
  AchievementContent,
  CalendarContent,
  CustomersContent,
  CommunityUpdateContent,
  CtaContent,
  FooterContent,
} from "./schema";

export * from "./schema";

export interface HomeContent {
  header: HeaderContent;
  hero: HeroContent;
  clients: ClientContent;
  community: CommunityContent;
  unlock: UnlockContent;
  achievements: AchievementContent;
  calendar: CalendarContent;
  customers: CustomersContent;
  communityUpdate: CommunityUpdateContent;
  cta: CtaContent;
  footer: FooterContent;
}

export const homeContent: HomeContent = {
  header,
  hero,
  clients,
  community,
  unlock,
  achievements,
  calendar,
  customers,
  communityUpdate,
  cta,
  footer,
};
