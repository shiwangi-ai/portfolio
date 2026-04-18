import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Education from "@/components/Education";
import Career from "@/components/Career";
import Projects from "@/components/Projects";
import Languages from "@/components/Languages";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Education />
        <Career />
        <Projects />
        <Languages />
      </main>
    </>
  );
}
