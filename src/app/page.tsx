import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Process from "@/components/Process";
import Showcase from "@/components/Showcase";
import TextFx from "@/components/TextFx";
import Toolkit from "@/components/Toolkit";

export default function Home() {
  return (
    <>
      <div className="loader" aria-hidden="true">
        <b>SARANGA</b>
        <i />
        <span className="kicker">PORTFOLIO</span>
      </div>
      <Header />
      <TextFx />
      <main>
        <Showcase />
        <Toolkit />
        <Process />
        <Contact />
      </main>
    </>
  );
}
