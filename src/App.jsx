import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Resume from "./sections/Resume";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <About />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
      </main>
      {/* <Footer /> */}
    </>
  );
}