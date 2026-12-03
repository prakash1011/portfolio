import { About } from "@/components/about/About";
import { Contact } from "@/components/contact/Contact";
import { Expertise } from "@/components/expertise/Expertise";
import { Hero } from "@/components/hero/Hero";
import { Nav } from "@/components/nav/Nav";
import { Work } from "@/components/work/Work";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="content">
        <Hero />
        <Work />
        <About />
        <Expertise />
        <Contact />
      </main>
    </>
  );
}
