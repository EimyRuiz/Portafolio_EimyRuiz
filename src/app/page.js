import AppProvider from "@/components/AppProvider";
import SmoothScroll from "@/components/SmoothScroll";
import Loader from "@/components/Loader";
import Backdrop from "@/components/Backdrop";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <AppProvider>
      <SmoothScroll />
      <Loader />
      <Backdrop />
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <Hero />
        {/* Panel crema con la franja rosa a la derecha */}
        <div className="sheet">
          <div className="sheet__panel">
            <About />
            <div className="duo">
              <Skills />
              <Timeline />
            </div>
          </div>
        </div>
        {/* Zona oscura: proyectos a la izquierda; proceso (montado sobre el panel) y contacto a la derecha */}
        <div className="finale">
          <Projects />
          <div className="finale__right">
            <Process />
            <Contact />
            <Footer />
          </div>
        </div>
      </main>
    </AppProvider>
  );
}
