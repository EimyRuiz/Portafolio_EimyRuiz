import CountUp from "./CountUp";
import ArchPhoto from "./ArchPhoto";
import Reveal from "./Reveal";
import Statement from "./Statement";
import { PORTFOLIO, ALL_SKILLS } from "@/data/portfolio";

const STATEMENT =
  "Construyo software con calma, criterio y cariño por el detalle. Me gusta entender el problema, ordenar las ideas y entregar algo que funcione, se vea bien y se pueda mantener.";

export default function About() {
  return (
    <section className="ab" id="sobre-mi">
      <Reveal className="ab__visual">
        <div className="ab__frame" aria-hidden="true" />
        <svg className="ab__orbit" viewBox="0 0 400 300" fill="none" aria-hidden="true"><ellipse cx="200" cy="150" rx="192" ry="92" transform="rotate(-20 200 150)" /></svg>
        <ArchPhoto srcs={["assets/foto-sobre-mi.jpg", "assets/foto.jpg"]} alt="Eimy Juliana Ruiz Torres" hint="assets/foto-sobre-mi.jpg" />
        <span className="ab__num" aria-hidden="true">01</span>
        <i className="sph ab__sph" aria-hidden="true" />
      </Reveal>

      <div className="ab__text">
        <Reveal as="h2" className="st">Sobre mí</Reveal>
        <Statement text={STATEMENT} />
        <Reveal as="p">
          Soy Eimy Juliana, aprendiz del programa Análisis y Desarrollo de Software del SENA. Además de
          programar, adiestro perros y doy clases a clientes particulares. De ahí nació EDUCAN, mi proyecto
          más personal: una plataforma hecha desde la experiencia real de quien usa el servicio.
        </Reveal>
        <Reveal as="p" className="signature"><span className="wipe">Eimy Ruiz</span></Reveal>
        <Reveal className="ab__stats">
          <div><CountUp to={PORTFOLIO.projects.length} /><span>proyectos documentados</span></div>
          <div><CountUp to={ALL_SKILLS.length} /><span>tecnologías y herramientas</span></div>
        </Reveal>
      </div>
    </section>
  );
}
