import Layout from "@/src/components/Layout";
import Hero from "@/src/components/Hero";
import About from "@/src/components/About";
import Projects from "@/src/components/Projects";
import TechStack from "@/src/components/TechStack";
import AITools from "@/src/components/AITools";
import Certifications from "@/src/components/Certifications";
import Contact from "@/src/components/Contact";

export default function Index() {
  return (
    <Layout>
      <Hero />
      <About />
      <Projects />
      <TechStack />
      <AITools />
      <Certifications />
      <Contact />
    </Layout>
  );
}
