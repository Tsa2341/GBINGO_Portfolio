import { getSiteContent } from "@/lib/content";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Partners } from "@/components/Partners";
import { Projects } from "@/components/Projects";
import { WhyUs } from "@/components/WhyUs";
import { Contact } from "@/components/Contact";
import { SmoothScroll } from "@/components/SmoothScroll";

export default async function Home() {
  const { settings, services, projects, partners } = await getSiteContent();

  return (
    <>
      <SmoothScroll />
      <Header />
      <main>
        <Hero tagline={settings.tagline} intro={settings.intro} services={services} />
        <About settings={settings} />
        <Services services={services} />
        <Partners partners={partners} />
        <Projects projects={projects} />
        <WhyUs advantages={settings.advantages} />
      </main>
      <Contact settings={settings} services={services} />
    </>
  );
}
