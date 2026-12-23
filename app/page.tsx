import About from "../components/About";
import Certificates from "../components/Certificates";
import Contact from "../components/Contact";
import Edge from "../components/Edge";
import Experience from "../components/Experience";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Loader from "../components/Loader";
import Nav from "../components/Nav";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Terminal from "../components/Terminal";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Edge />
      <Nav />
      <main id="main">
        <Hero />
        <Loader />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      <Terminal />
    </>
  );
}
