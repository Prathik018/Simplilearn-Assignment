import Header from "@/components/sections/header";
import Hero from "@/components/sections/hero";
import Clients from "@/components/sections/clients";
import Community from "@/components/sections/community";
import Unlock from "@/components/sections/unlock";
import Achievements from "@/components/sections/achievements";
import Calendar from "@/components/sections/calendar";
import Customers from "@/components/sections/customers";
import CommunityUpdate from "@/components/sections/community-update";
import Cta from "@/components/sections/cta";
import Footer from "@/components/sections/footer";
import type { HomeContent } from "@/content/home";

interface HomePageProps {
  content: HomeContent;
}

export default function HomePage({ content }: HomePageProps) {
  return (
    <>
      <Header content={content.header} />
      <main className="flex-1">
        <Hero content={content.hero} />
        <Clients content={content.clients} />
        <Community content={content.community} />
        <Unlock content={content.unlock} />
        <Achievements content={content.achievements} />
        <Calendar content={content.calendar} />
        <Customers content={content.customers} />
        <CommunityUpdate content={content.communityUpdate} />
        <Cta content={content.cta} />
      </main>
      <Footer content={content.footer} />
    </>
  );
}