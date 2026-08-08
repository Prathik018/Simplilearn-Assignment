import HomePage from "@/components/home/home-page";
import { getHomeContent } from "@/lib/get-home-content";

export default function Home() {
  const content = getHomeContent();

  return <HomePage content={content} />;
}