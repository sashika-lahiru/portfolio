import About from "@/components/About";
import Contact from "@/components/Contact";
import Process from "@/components/Process";
import Showcase from "@/components/Showcase";
import Toolkit from "@/components/Toolkit";

export default function Home() {
  return (
    <>
      <div className="loader" aria-hidden="true">
        <b>SARANGA</b>
        <i />
        <span className="kicker">PORTFOLIO</span>
      </div>
      <nav className="nav">
        <a href="#work"><b>SARANGA.</b></a>
        <div>
          <a href="#about">ABOUT</a>
          <a href="#skills">SKILLS</a>
          <a href="#process">PROCESS</a>
          <a href="#contact">CONTACT</a>
        </div>
      </nav>
      <main>
        <Showcase />
        <About />
        <Toolkit />
        <Process />
        <Contact />
      </main>
    </>
  );
}
