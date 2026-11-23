import type { Metadata } from "next";
import { getSiteContent } from "@/lib/content";
import { buildJsonLd, serializeJsonLd } from "@/lib/jsonLd";
import { openGraphBase, twitterBase } from "@/lib/site";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Partners } from "@/components/Partners";
import { Projects } from "@/components/Projects";
import { WhyUs } from "@/components/WhyUs";
import { Contact } from "@/components/Contact";
import { SmoothScroll } from "@/components/SmoothScroll";

const clip = (text: string, max = 160) => (text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`);

export async function generateMetadata(): Promise<Metadata> {
  try {
    const { settings } = await getSiteContent();
    const description = clip(settings.intro);
    return {
      description,
      openGraph: { ...openGraphBase, description },
      twitter: { ...twitterBase, description },
    };
  } catch {
    return {};
  }
}

export default async function Home() {
  const content = await getSiteContent();
  const { settings, services, projects, partners } = content;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildJsonLd(content)) }} />
      <SmoothScroll />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero settings={settings} services={services} projects={projects} partners={partners} />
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
